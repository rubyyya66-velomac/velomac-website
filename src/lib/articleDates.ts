const publicationTimeZone = "Asia/Shanghai";

function publicationToday(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: publicationTimeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(new Date());
}

function isCalendarDate(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00.000Z`);
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

export function normalizeArticleDates(content: unknown, today = publicationToday()): Record<string, unknown>[] {
  if (!Array.isArray(content)) throw new Error("Article content must be an array.");

  return content.map((item, index) => {
    if (!item || typeof item !== "object" || Array.isArray(item)) throw new Error(`Article ${index + 1} must be an object.`);
    const article: Record<string, unknown> = item;
    const label = typeof article.slug === "string" && article.slug ? article.slug : `Article ${index + 1}`;
    const { publishedDate, modifiedDate } = article;
    const draft = article.status === "draft";
    const hasPublication = publishedDate !== undefined && publishedDate !== "";
    const hasRevision = modifiedDate !== undefined && modifiedDate !== "";

    if ((!draft || hasPublication) && !isCalendarDate(publishedDate)) {
      throw new Error(`${label}: enter a valid Published Date (YYYY-MM-DD).`);
    }
    if (!draft && typeof publishedDate === "string" && publishedDate > today) {
      throw new Error(`${label}: Published Date cannot be in the future for a published article.`);
    }
    if (hasRevision) {
      if (!isCalendarDate(modifiedDate) || modifiedDate > today) {
        throw new Error(`${label}: Last Updated must be a valid date no later than today.`);
      }
      if (!isCalendarDate(publishedDate) || modifiedDate < publishedDate) {
        throw new Error(`${label}: Last Updated must be on or after Published Date.`);
      }
    }

    if (modifiedDate === "") {
      const normalized = { ...article };
      delete normalized.modifiedDate;
      return normalized;
    }
    return article;
  });
}
