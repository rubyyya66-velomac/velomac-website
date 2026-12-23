import frame from "./HomepageFrame.module.css";
import { homepage } from "@/content/homepage";

export function TrustStrip() {
  return (
    <section className="relative z-10 bg-white">
      <div className={frame.frame}>
        <div className="grid divide-y divide-metal-200 bg-white sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {homepage.trustPoints.map((item, index) => (
            <div
              key={item.title}
              className="grid grid-cols-[auto_1fr] items-baseline gap-x-3 py-4 sm:block sm:px-4 sm:py-5 sm:first:pl-0 sm:last:pr-0 lg:px-7"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-industrial-700">
                {String(index + 1).padStart(2, "0")}
              </p>
              <p className="text-sm font-semibold uppercase text-navy-950 sm:mt-2">{item.title}</p>
              <p className="col-start-2 mt-1 text-sm leading-6 text-slate-600">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
