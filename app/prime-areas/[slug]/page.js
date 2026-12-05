import AreaPropertyFilters from "../../../components/AreaPropertyFilters";
import ResponsiveNavbar from "../../../components/ResponsiveNavbar";
import { readAreas, sanitizeAreaHtml } from "../../../lib/areas.js";
import { getImageSrc } from "../../../lib/get-image-src";
import { readProperties } from "../../../lib/properties";
import { isSoldProperty } from "../../../lib/property-visibility.js";
import { localizePath } from "../../../lib/locale";
import { getRequestLocale } from "../../../lib/server-locale";

function NavBar({ owner = "ali", locale = "en" }) {
  const homeHref = localizePath("/", locale);
  const readyHref = localizePath("/ready-properties", locale);
  const offPlanHref = localizePath("/off-plan-projects", locale);
  const resaleHref = localizePath("/resale-off-plan", locale);
  const areasHref = `${homeHref}#areas`;
  const contactHref = `${homeHref}#contact`;
  const aboutHref = `${homeHref}#advisory`;

  return (
    <ResponsiveNavbar
      brandLabel="Dubai Luxury Properties"
      brandHref={homeHref}
      links={[
        { href: readyHref, label: "Ready Properties" },
        { href: offPlanHref, label: "Off-Plan Projects" },
        { href: resaleHref, label: "Resale Off-Plan" },
        { href: areasHref, label: "Prime Areas" },
        { href: contactHref, label: "Contact" },
        { href: aboutHref, label: "About Me" }
      ]}
      locale={locale}
    />
  );
}

function paragraphs(text) {
  return String(text || "")
    .split(/\n{2,}|\r?\n/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function areaMatchesProperty(area, property) {
  const aliases = [area.area_name, area.name, ...(area.aliases || [])].filter(Boolean).map((item) => item.toLowerCase());
  const haystack = `${property.area || ""} ${property.building || ""}`.toLowerCase();
  return aliases.some((alias) => haystack.includes(alias));
}

export const dynamic = "force-dynamic";

export async function generateStaticParams() {
  const areas = await readAreas();
  return areas
    .filter((area) => area.active !== false)
    .map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const owner = "ali";
  const areaSlug = slug;
  const areas = await readAreas();
  const area = areas.find((item) => item.owner === owner && item.slug === areaSlug && item.active !== false);
  const title = area?.seo_title || (area ? `${area.area_name} Area Insight` : "Prime Area Insight");
  const description = area?.seo_description || area?.excerpt || area?.short_description || area?.note || "Read Dubai prime area insights, lifestyle overview, and investment commentary.";

  return {
    title,
    description,
    alternates: {
      canonical: area ? `/prime-areas/${area.slug}` : "/"
    },
    openGraph: {
      title,
      description,
      url: area ? `/prime-areas/${area.slug}` : "/"
    }
  };
}

export default async function PrimeAreaDetailPage({ params }) {
  const locale = await getRequestLocale();
  const { slug } = await params;
  const owner = "ali";
  const areaSlug = slug;
  const areas = await readAreas();
  const properties = await readProperties();
  const area = areas.find((item) => item.owner === owner && item.slug === areaSlug && item.active !== false);

  if (!area) {
    return (
      <main className="luxury-page listings-page">
        <NavBar owner={owner} locale={locale} />
        <div className="content-shell listings-page-shell">
          <section className="section listings-intro-section">
            <div className="section-header centered listings-page-header">
              <p className="section-eyebrow">Prime Areas</p>
              <h1>Area insight not found</h1>
              <p className="section-text">Return to the homepage to browse available prime area guides.</p>
              <a className="button secondary-button back-to-listings-button" href="/#areas">
                Back to Prime Areas
              </a>
            </div>
          </section>
        </div>
      </main>
    );
  }

  const relatedProperties = properties.filter((property) => property.owner === owner && areaMatchesProperty(area, property) && !isSoldProperty(property));
  const fa = locale === "fa" && area.fa;
  const t = fa ? { ...area, ...area.fa } : area;
  const L = locale === "fa"
    ? { eyebrow: "تحلیل منطقه", back: "بازگشت به مناطق", facts: "نکات کلیدی", overview: "سبک زندگی", invest: "دیدگاه سرمایه‌گذاری", related: "املاک موجود", available: `املاک موجود در ${area.area_name}`, asOf: "به‌روزرسانی", guide: "راهنمای منطقه", guideTitle: `زندگی در ${area.area_name}`, analysis: "تحلیل بازار" }
    : { eyebrow: "Prime Area Insight", back: "Back to Prime Areas", facts: "Key figures", overview: "Lifestyle", invest: "Investment view", related: "Related Listings", available: `Available properties in ${area.area_name}`, asOf: "Updated", guide: "Area guide", guideTitle: `Living in ${area.area_name}`, analysis: "Market analysis" };
  const highlights = t.bullet_points || area.notes || [];
  const articleBody = sanitizeAreaHtml(t.content_body || "");
  const featuredImage = getImageSrc(area);
  const homeHref = "/";
  const backHref = `${homeHref}#areas`;

  return (
    <main className={`luxury-page listings-page ${locale === "fa" ? "rtl" : ""}`}>
      <NavBar owner={owner} locale={locale} />
      <div className="content-shell listings-page-shell">
        <section className="section listings-intro-section">
          <div className="section-header centered listings-page-header">
            <p className="section-eyebrow">{L.eyebrow}</p>
            <h1>{t.hero_title || area.area_name}</h1>
            <p className="section-text">{t.excerpt || area.short_description || area.note}</p>
            {area.insight_as_of ? <p className="section-text area-insight-asof">{L.asOf}: {locale === "fa" ? "دسامبر ۲۰۲۶" : area.insight_as_of}</p> : null}
            <a className="back-to-listings-link" href={backHref}>
              {L.back}
            </a>
          </div>
        </section>

        <section className="section prime-area-editorial-section">
          <div className="prime-area-hero-card prime-area-editorial-hero">
            <div
              className="prime-area-detail-image"
              style={featuredImage ? { backgroundImage: `url("${featuredImage}")` } : undefined}
            ></div>
            <div className="prime-area-detail-copy">
              <p className="section-eyebrow">{t.short_title || area.area_name}</p>
              <h2>{area.area_name}</h2>
              {paragraphs(t.lifestyle_text || t.full_description).map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
          </div>
        </section>

        {t.guide?.length ? (
          <section className="section area-guide-section">
            <div className="section-header centered">
              <p className="section-eyebrow">{L.guide}</p>
              <h2>{L.guideTitle}</h2>
            </div>
            <div className="area-guide-grid">
              {t.guide.map((group) => (
                <article className="area-guide-card" key={group.title}>
                  <h3>{group.title}</h3>
                  <ul>
                    {group.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </article>
              ))}
            </div>
          </section>
        ) : null}

        <section className="section prime-area-article-section">
          <div className="section-header centered">
            <p className="section-eyebrow">{L.analysis}</p>
          </div>
          <div className="prime-area-article-layout">
            <article className="prime-area-article">
              <div className="prime-area-article-body" dangerouslySetInnerHTML={{ __html: articleBody }} />
            </article>
            <aside className="prime-area-sidebar">
              {highlights.length ? (
                <article className="contact-card prime-area-insight-card">
                  <p className="section-eyebrow">{L.facts}</p>
                  <h3>{area.area_name}</h3>
                  <div className="area-note-list">
                    {highlights.map((highlight) => (
                      <span key={highlight}>{highlight}</span>
                    ))}
                  </div>
                </article>
              ) : null}
              <article className="contact-card prime-area-insight-card">
                <p className="section-eyebrow">{L.invest}</p>
                {paragraphs(t.investment_analysis || area.full_description).map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </article>
            </aside>
          </div>
        </section>

        {relatedProperties.length ? (
          <section className="section listing-group">
            <div className="section-header listing-group-header">
              <p className="section-eyebrow">{L.related}</p>
              <h2>{L.available}</h2>
            </div>
            <AreaPropertyFilters
              properties={relatedProperties}
              areaName={area.area_name}
              sourcePage={`Prime Area Insight: ${area.area_name}`}
              groupByBuilding
              initialVisiblePerGroup={3}
            />
          </section>
        ) : null}
      </div>
    </main>
  );
}

