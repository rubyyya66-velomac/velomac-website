import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { homepage } from "@/content/homepage";
import { articles } from "@/content/resources";
import { buyerToolsHref } from "./BuyerTools";
import { WorksheetPreview } from "./WorksheetPreview";
import frame from "./HomepageFrame.module.css";
import s from "./HomepageResources.module.css";

const copy = homepage.resourcesPreview;
const sheet = "/downloads/quotation-scope-landed-cost-comparison-sheet";

function selectInsights() {
  const slots = copy.featuredArticles.slice(0, 3);
  const available = new Map(articles.map(article => [article.slug, article]));
  // Reserve exact matches before filling missing slots.
  const selected = slots.map(({ slug }) => {
    const article = available.get(slug);
    available.delete(slug);
    return article;
  });
  return slots.flatMap(({ category, label }, i) => {
    const rest = Array.from(available.values());
    const article = selected[i] ?? rest.find(item => item.category === category) ?? rest[0];
    if (!article) return [];
    available.delete(article.slug);
    return [{ article, label: selected[i] ? label : article.category }];
  });
}

export function HomepageResources() {
  return (
    <section id="resources" aria-labelledby="resources-title" className={s.section} data-application-review-entry>
      <div className={frame.frame}>
        <div className={s.grid}>
          <div className={s.heading}>
            <p className={s.label}>{copy.eyebrow}</p>
            <h2 id="resources-title">{copy.title}</h2>
            <p>{copy.description}</p>
          </div>
          <div className={s.tool}>
            <p className={s.label}>Buyer Tool</p>
            <h3>Compare Flowmeter Quotations Beyond the Unit Price.</h3>
            <p>Compare up to three supplier quotations across instrument scope, accessories, freight and delivery terms.</p>
            <WorksheetPreview />
            <div className={s.actions}>
              {(["xlsx", "pdf"] as const).map(ext => (
                <a key={ext} href={sheet + "." + ext} download data-asset-id={"quotation_sheet_" + ext}
                  id={"buyer-tools-quotation-sheet-" + ext} title="Quotation Scope & Landed-Cost Comparison Sheet">
                  <Download size={16} aria-hidden /> Download {ext === "xlsx" ? "Excel" : "PDF"}
                </a>
              ))}
            </div>
            <Link className={s.link} href={buyerToolsHref}>How to Compare Quotations <ArrowRight size={17} aria-hidden /></Link>
          </div>
          <div className={s.insights}>
            <h3 className={s.label}>Engineering Insights</h3>
            {selectInsights().map(({ article, label }, i) => (
              <Link key={article.slug} href={"/resources/" + article.slug} className={s.story}>
                <span aria-hidden>0{i + 1}</span>
                <div><p className={s.label}>{label}</p><h4>{article.title}</h4></div>
                <ArrowRight size={22} aria-hidden />
              </Link>
            ))}
          </div>
          <Link className={s.link + " " + s.all} href={copy.buttonHref}>{copy.buttonLabel} <ArrowRight size={18} aria-hidden /></Link>
        </div>
      </div>
    </section>
  );
}
