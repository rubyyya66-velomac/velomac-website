"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import styles from "./ProductExplorer.module.css";

type ProductLink = { href: string; label: string };

export type ExplorerProduct = {
  id: string;
  name: string;
  label: string;
  technology: string;
  description: string;
  selection?: string;
  finish: "blue" | "steel" | "cyan";
  proportions: "full" | "upright" | "slim" | "wide";
  image: { src: string; alt: string };
  href: string;
  related?: ProductLink;
  featured?: boolean;
  isNew?: boolean;
  dualOutput?: ProductLink & { description: string };
};

const number = (value: number) => String(value).padStart(2, "0");

function scrollBehavior(): ScrollBehavior {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
}

export function ProductExplorer({ products, catalogHref, additionalLinks, heading, eyebrow, intro, catalogLabel }: {
  heading: string;
  eyebrow: string;
  intro: string;
  catalogLabel: string;
  products: ExplorerProduct[];
  catalogHref: string;
  additionalLinks: ProductLink[];
}) {
  const [enhanced, setEnhanced] = useState(false);
  const initial = Math.max(0, products.findIndex((product) => product.featured));
  const [selected, setSelected] = useState(initial);
  const [focused, setFocused] = useState(initial);
  const [requested, setRequested] = useState(() => new Set([initial]));
  const [replay, setReplay] = useState(0);
  const [edge, setEdge] = useState({ start: true, end: false });
  const railRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    setEnhanced(true);

    function sync() {
      if (!rail) return;
      const start = rail.scrollLeft <= 2;
      const end = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2;
      setEdge((previous) => previous.start === start && previous.end === end ? previous : { start, end });
    }

    function revealActive() {
      const activeIndex = tabRefs.current.findIndex((tab) => tab?.dataset.active === "true");
      reveal(activeIndex, "instant");
      sync();
    }
    const resize = new ResizeObserver(revealActive);
    resize.observe(rail);
    rail.addEventListener("scroll", sync, { passive: true });
    revealActive();
    return () => {
      resize.disconnect();
      rail.removeEventListener("scroll", sync);
    };
  }, []);

  function reveal(index: number, behavior = scrollBehavior()) {
    const rail = railRef.current;
    const tab = tabRefs.current[index];
    if (!rail || !tab) return;
    const bounds = rail.getBoundingClientRect();
    const item = tab.getBoundingClientRect();
    // Scroll just the thumbnail rail; switching products should not scroll the page vertically.
    if (item.left >= bounds.left && item.right <= bounds.right) return;
    // Align to a snap point so a partially visible final tile doesn't snap back out of view.
    const gap = parseFloat(getComputedStyle(rail).columnGap);
    const stride = item.width + gap;
    const visible = Math.max(1, Math.floor((rail.clientWidth + gap) / stride));
    const first = item.left < bounds.left ? index : Math.max(0, index - visible + 1);
    rail.scrollTo({ left: first * stride, behavior });
  }

  function select(index: number) {
    if (selected === index && products[index].dualOutput) setReplay((value) => value + 1);
    setSelected(index);
    setFocused(index);
    setRequested((previous) => previous.has(index) ? previous : new Set(Array.from(previous).concat(index)));
    reveal(index);
  }

  function onClick(event: MouseEvent<HTMLAnchorElement>, index: number) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    select(index);
  }

  function onKey(event: KeyboardEvent<HTMLAnchorElement>, index: number) {
    let next: number;
    if (event.key === "ArrowRight") next = (index + 1) % products.length;
    else if (event.key === "ArrowLeft") next = (index - 1 + products.length) % products.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = products.length - 1;
    else if (event.key === " ") {
      event.preventDefault();
      select(index);
      return;
    } else return;
    event.preventDefault();
    setFocused(next);
    tabRefs.current[next]?.focus({ preventScroll: true });
    reveal(next);
  }

  function pageRail(direction: -1 | 1) {
    const rail = railRef.current;
    if (rail) rail.scrollBy({ left: rail.clientWidth * 0.83 * direction, behavior: scrollBehavior() });
  }

  if (!products.length) return null;
  const active = products[selected];

  return (
    <section id="product-explorer" className={styles.explorer} aria-labelledby="product-explorer-title" data-floating-review-clear-zone>
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>{eyebrow}</p>
          <h2 id="product-explorer-title">{heading}</h2>
          <p className={styles.intro}>{intro}</p>
        </div>
        <Link href={catalogHref} className={`focus-ring ${styles.link} ${styles.catalog}`}>
          {catalogLabel} <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </header>

      <div className={styles.stage} data-showroom-stage data-finish={active.finish}>
        <div className={styles.scene} hidden={!!active.dualOutput}>
          {products.map((product, index) => !product.dualOutput && requested.has(index) && (
            <ExplorerImage key={product.id} product={product} active={index === selected} initial={index === initial} />
          ))}
        </div>

        {products.map((product, index) => (
          <article
            key={product.id}
            id={`explorer-panel-${product.id}`}
            role={enhanced ? "tabpanel" : undefined}
            aria-labelledby={enhanced ? `explorer-tab-${product.id}` : undefined}
            aria-hidden={index !== selected}
            inert={index !== selected}
            data-active={index === selected}
            data-dual={!!product.dualOutput}
            className={styles.panel}
          >
            {product.dualOutput ? (
              <>
                <div className={styles.identity}>
                  <p className={styles.technology}>{product.name}</p>
                  <h3>One Meter. <span>Two Signals.</span></h3>
                  <p className={styles.description}>{product.dualOutput.description}</p>
                </div>
                <div className={styles.instrument}>
                  <Image
                    src={product.image.src}
                    alt={product.image.alt}
                    width={1152}
                    height={3272}
                    sizes="(min-width: 980px) 140px, 110px"
                  />
                  {index === selected && <DualSignals key={replay} />}
                </div>
                <Link href={product.dualOutput.href} className={`focus-ring ${styles.launchLink}`} prefetch={false}>
                  {product.dualOutput.label} <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </>
            ) : (
              <>
                <div className={styles.identity}>
                  <p className={styles.technology}>{product.technology}</p>
                  <h3>{product.name}</h3>
                  <p className={styles.description}>{product.description}</p>
                </div>
                <div className={styles.specification}>
                  <div className={styles.selection}>
                    <p className={styles.technology}>Selection note</p>
                    <p>{product.selection}</p>
                  </div>
                  <div className={styles.actions}>
                    <Link href={product.href} className={`focus-ring ${styles.link}`} prefetch={false}>
                      View product details <ArrowRight size={17} aria-hidden="true" />
                    </Link>
                    {product.related && (
                      <Link href={product.related.href} className={`focus-ring ${styles.related}`} prefetch={false}>
                        {product.related.label} <ArrowRight size={13} aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </div>
              </>
            )}
          </article>
        ))}
      </div>

      <div className={styles.navigation}>
        <p className={styles.railTitle}>Product families</p>
        <div className={styles.controls} data-ready={enhanced}>
          <span className={styles.counter} aria-live="polite">{number(selected + 1)} / {number(products.length)}</span>
          <button
            type="button"
            className={`focus-ring ${styles.arrow}`}
            aria-label="Scroll to previous product families"
            aria-controls="explorer-categories"
            aria-disabled={edge.start}
            onClick={() => { if (!edge.start) pageRail(-1); }}
          >
            <ArrowLeft size={18} aria-hidden="true" />
          </button>
          <button
            type="button"
            className={`focus-ring ${styles.arrow}`}
            aria-label="Scroll to next product families"
            aria-controls="explorer-categories"
            aria-disabled={edge.end}
            onClick={() => { if (!edge.end) pageRail(1); }}
          >
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        id="explorer-categories"
        ref={railRef}
        className={styles.rail}
        role={enhanced ? "tablist" : undefined}
        aria-label="Product families"
      >
        {products.map((product, index) => (
          <a
            key={product.id}
            id={`explorer-tab-${product.id}`}
            href={product.href}
            ref={(node) => { tabRefs.current[index] = node; }}
            role={enhanced ? "tab" : undefined}
            aria-label={product.isNew ? `${product.name}, new` : product.name}
            aria-controls={enhanced ? `explorer-panel-${product.id}` : undefined}
            aria-selected={enhanced ? index === selected : undefined}
            tabIndex={enhanced ? (index === focused ? 0 : -1) : undefined}
            data-active={index === selected}
            className={styles.tab}
            onClick={(event) => onClick(event, index)}
            onKeyDown={(event) => onKey(event, index)}
          >
            {product.isNew && <span className={styles.newLabel}>New</span>}
            <span className={styles.thumbnail} data-soft-edges={product.id === "electromagnetic-flowmeter"}>
              <Image src={product.image.src} alt="" fill sizes="100px" loading="lazy" />
            </span>
            <span className={styles.family}>{product.label}</span>
          </a>
        ))}
      </div>

      {additionalLinks.length > 0 && (
        <nav className={styles.additional} aria-label="Additional product links">
          {additionalLinks.map(({ href, label }) => (
            <Link key={href} href={href} className={`focus-ring ${styles.link}`} prefetch={false}>
              {label} <ArrowRight size={17} aria-hidden="true" />
            </Link>
          ))}
        </nav>
      )}
    </section>
  );
}

function DualSignals() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const signals = ref.current;
    if (!signals || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    signals.dataset.motion = "waiting";
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      signals.dataset.motion = "play";
      observer.disconnect();
    }, { threshold: 0.35 });
    observer.observe(signals);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={styles.signals} ref={ref}>
      <svg viewBox="0 0 160 100" preserveAspectRatio="none" fill="none" aria-hidden="true">
        <path d="M0 24 H42 C66 24 72 0 100 0 H160 M42 24 C66 24 72 100 100 100 H160" />
      </svg>
      <p><span>01 —</span> Gas Flow</p>
      <p><span>02 —</span> Temperature</p>
    </div>
  );
}

function ExplorerImage({ product, active, initial }: { product: ExplorerProduct; active: boolean; initial: boolean }) {
  const [source, setSource] = useState<"optimized" | "original" | "missing">("optimized");

  return (
    <div
      className={styles.visual}
      data-active={active}
      data-proportions={product.proportions}
      data-soft-edges={product.id === "electromagnetic-flowmeter"}
      aria-hidden={!active}
    >
      {source !== "missing" ? (
        <Image
          src={product.image.src}
          alt={product.image.alt}
          fill
          sizes="(min-width: 1024px) 460px, (min-width: 640px) 390px, 82vw"
          loading={initial ? "lazy" : "eager"}
          unoptimized={source === "original"}
          onError={() => setSource((current) => current === "optimized" ? "original" : "missing")}
        />
      ) : <span role="status" className={styles.imageStatus}>Product image unavailable</span>}
    </div>
  );
}
