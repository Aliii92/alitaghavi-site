import AreaPropertyCard from "./AreaPropertyCard";
import { getPropertyDeal, sortPropertiesByDeals } from "../lib/property-deals.js";
import { hasRealPhoto } from "../lib/get-image-src.js";

export default function PropertyDealsSection({ properties = [], locale = "en", limit = 6, requirePhoto = false }) {
  const deals = sortPropertiesByDeals(properties.filter(p => getPropertyDeal(p) && (!requirePhoto || hasRealPhoto(p)))).slice(0, limit);
  if (!deals.length) return null;
  const fa = locale === "fa";
  return <section className="section property-deals-section" id="special-opportunities">
    <div className="section-header"><p className="section-eyebrow">{fa ? "منتخب علی تقوی" : "Selected by Ali Taghavi"}</p>
      <h2>{fa ? "فرصت‌های ویژه‌ی خرید" : "Selected opportunities"}</h2>
      <p className="section-text">{fa ? "فروشندگانی که برای فروش آماده‌اند و فرصت‌های قیمتی منتخب. برای هر کدام مقایسه با معاملات اخیر را درخواست کنید." : "Motivated sellers and selected pricing opportunities. Ask for the recent-transaction comparison on any of them."}</p>
    </div>
    <div className="three-column-grid">{deals.map(property => <AreaPropertyCard key={property.id} property={property} areaName={property.area} locale={locale} sourcePage="Special opportunities" />)}</div>
  </section>;
}
