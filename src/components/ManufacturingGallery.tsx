"use client";

import Image, { getImageProps } from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./HomepageManufacturing.module.css";

type Photo = { src: string; alt: string; position: string };
type Process = { id: string; label: string; caption: string; primary: Photo; detail?: Photo };

const detailMedia = "(min-width: 640px)";
const detailSizes = "(min-width: 1360px) 371px, (min-width: 1024px) 31vw, 34vw";
const emptyImage = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1' height='1'/%3E";

export function ManufacturingGallery({ processes, initialId }: { processes: Process[]; initialId: string }) {
  const initial = Math.max(0, processes.findIndex((process) => process.id === initialId));
  const [visible, setVisible] = useState(initial);
  const [requested, setRequested] = useState(initial);
  const [opened, setOpened] = useState([initial]);
  const [enhanced, setEnhanced] = useState(false);
  const [notice, setNotice] = useState("");
  const [withoutDetails, setWithoutDetails] = useState<number[]>([]);
  const latest = useRef(initial);
  const loaded = useRef<Record<number, { primary?: boolean; detail?: boolean }>>({});
  const [unavailable, setUnavailable] = useState<number[]>([]);

  const revealIfReady = useCallback((index: number) => {
    const images = loaded.current[index];
    if (latest.current !== index || !images?.primary) return;
    if (processes[index].detail && window.matchMedia(detailMedia).matches && !images.detail) return;
    setVisible(index);
    setNotice("");
  }, [processes]);

  useEffect(() => {
    setEnhanced(true);
    const media = window.matchMedia(detailMedia);
    const sync = () => revealIfReady(latest.current);
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, [revealIfReady]);

  function choose(index: number) {
    latest.current = index;
    setRequested(index);
    setNotice("");
    setOpened((items) => items.includes(index) ? items : [...items, index]);
    revealIfReady(index);
  }

  function settle(index: number, photo: "primary" | "detail", ok: boolean) {
    const images = loaded.current[index] ?? (loaded.current[index] = {});
    if (!ok && photo === "primary") {
      images.primary = false;
      setUnavailable((items) => items.includes(index) ? items : [...items, index]);
      if (latest.current === index) {
        setNotice("This photograph is unavailable.");
        setRequested(visible);
      }
      return;
    }
    if (!ok) setWithoutDetails((items) => items.includes(index) ? items : [...items, index]);
    if (ok && photo === "primary") setUnavailable((items) => items.includes(index) ? items.filter((item) => item !== index) : items);
    images[photo] = true;
    revealIfReady(index);
  }

  if (!processes.length) return null;

  return (
    <div className={styles.gallery}>
      <figure id="manufacturing-photographs" aria-busy={requested !== visible && !notice} className={styles.figure}>
        <div className={styles.photos}>
          {opened.map((index) => {
            const { id, primary, detail } = processes[index];
            const detailImage = detail && getImageProps({ src: detail.src, alt: detail.alt, fill: true, sizes: detailSizes }).props;
            return (
              <div key={id} className={styles.pair} data-process={id} data-visible={index === visible}
                data-detail={Boolean(detail) && !withoutDetails.includes(index)} aria-hidden={index !== visible}>
                <div className={styles.primary}>
                  <Image src={primary.src} alt={primary.alt} fill sizes="(min-width: 1360px) 862px, (min-width: 1024px) 63vw, (min-width: 640px) 60vw, 92vw"
                    style={{ objectPosition: primary.position }} loading={index === initial ? "lazy" : "eager"}
                    onLoad={() => settle(index, "primary", true)} onError={() => settle(index, "primary", false)} />
                </div>
                {detail && detailImage && !withoutDetails.includes(index) && (
                  <picture className={styles.detail}>
                    <source media={detailMedia} srcSet={detailImage.srcSet} sizes={detailImage.sizes} />
                    {/* The empty mobile source avoids requesting a detail photo that is not displayed. */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={emptyImage} alt={detail.alt} loading={index === initial ? "lazy" : "eager"}
                      decoding="async" style={{ objectPosition: detail.position }}
                      onLoad={(event) => {
                        if (event.currentTarget.currentSrc.startsWith("data:")) return;
                        void event.currentTarget.decode().then(() => settle(index, "detail", true), () => settle(index, "detail", false));
                      }}
                      onError={() => settle(index, "detail", false)} />
                  </picture>
                )}
              </div>
            );
          })}
          {unavailable.includes(visible) && <p className={styles.fallback}>Photograph unavailable</p>}
        </div>
        <figcaption className={styles.captions} aria-live="polite">
          {processes.map(({ id, caption }, index) => (
            <span key={id} className={styles.caption} data-visible={index === visible} aria-hidden={index !== visible}>
              {caption}
            </span>
          ))}
        </figcaption>
      </figure>

      <ul className={styles.processes} aria-label="Manufacturing processes">
        {processes.map(({ id, label }, index) => (
          <li key={id} className={styles.process}>
            <button type="button" className={styles.processButton} disabled={!enhanced}
              aria-pressed={index === visible} aria-controls="manufacturing-photographs" onClick={() => choose(index)}>
              <span className={styles.number} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              {label}
            </button>
          </li>
        ))}
        <li role="presentation" aria-hidden="true" className={styles.indicator} style={{ "--selected-process": visible } as React.CSSProperties} />
      </ul>
      <span role="status" className={styles.notice}>{notice}</span>
    </div>
  );
}
