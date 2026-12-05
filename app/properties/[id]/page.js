import { cache } from "react";
import { notFound } from "next/navigation";
import Image from "next/image";
import { readProperties, isPubliclyVisibleProperty } from "../../../lib/properties";
import { isSoldProperty } from "../../../lib/property-visibility.js";
import { getRequestLocale } from "../../../lib/server-locale";
import { localizePath } from "../../../lib/locale";
import { safePropertyReturnPath } from "../../../lib/property-return-path.js";
import PropertyGallery from "../../../components/PropertyGallery";
import PropertySaveActions from "../../../components/PropertySaveActions";
import PropertyDealBadge from "../../../components/PropertyDealBadge";
import { formatPriceDisplay } from "../../../lib/price";
import { getPropertyImage } from "../../../lib/get-image-src";
import ResponsiveNavbar from "../../../components/ResponsiveNavbar";
import LeadWhatsAppButton from "../../../components/LeadWhatsAppButton";

const findProperty = cache(async id => (await readProperties()).find(p => p.id === id && isPubliclyVisibleProperty(p)));
export async function generateMetadata({ params }) {
  const { id } = await params;
  const property = await findProperty(id);
  if (!property) return { title: "Property unavailable", robots: { index: false } };
  const locale = await getRequestLocale();
  const url = `https://www.alitaghavi.ae${localizePath(`/properties/${encodeURIComponent(id)}`, locale)}`;
  return { title: property.title, description: property.short_description || `${property.building} · ${property.area} · ${property.size} · ${formatPriceDisplay(property.price)}`,
    alternates: { canonical: url, languages: { en: `https://www.alitaghavi.ae/properties/${encodeURIComponent(id)}`, fa: `https://www.alitaghavi.ae/fa/properties/${encodeURIComponent(id)}` } },
    openGraph: { title: property.title, url, images: property.image_url ? [{ url: new URL(property.image_url, "https://www.alitaghavi.ae").href }] : [] },
    twitter: { title: property.title, images: property.image_url ? [new URL(property.image_url, "https://www.alitaghavi.ae").href] : [] }
  };
}
export default async function PropertyPage({ params, searchParams }) {
  const { id } = await params;
  const [property, locale, queryParams] = await Promise.all([findProperty(id), getRequestLocale(), searchParams]);
  if (!property) notFound();
  const fa = locale === "fa";
  const sold = isSoldProperty(property);
  const href = path => localizePath(path, locale);
  const backHref = safePropertyReturnPath(queryParams?.from, locale, "/listings");
  const pageUrl = `https://www.alitaghavi.ae${href(`/properties/${encodeURIComponent(id)}`)}`;
  const message = `${sold ? (fa ? "سلام علی، این ملک فروخته شده؛ گزینه‌های مشابه را برایم بفرست:" : "Hi Ali, this one is sold. Please send me similar options:") : fa ? "سلام علی، درباره این ملک اطلاعات بیشتری می‌خواهم:" : "Hi Ali, I would like more details about this property:"}\n${property.title}\n${property.building} · ${property.area}\n${formatPriceDisplay(property.price, { locale })}\n${pageUrl}`;
  const whatsapp = `https://wa.me/971522950316?text=${encodeURIComponent(message)}`;
  const specs = [[fa ? "تعداد خواب" : "Bedrooms",property.bedrooms], [fa ? "زیربنا (فوت مربع)" : "Built-up area (sq ft)",property.size], [fa ? "پلات (فوت مربع)" : "Plot (sq ft)",property.plot_size], [fa ? "چشم‌انداز" : "View",property.view], [fa ? "مبلمان" : "Furnishing",property.furnishing], [fa ? "وضعیت" : "Status",({Available:fa?"موجود":"Available",ready:fa?"آماده":"Ready",vacant:fa?"خالی":"Vacant"})[property.status]||property.status], [fa ? "تحویل" : "Handover",property.handover]].filter(([,v])=>v);
  const galleryImages = Array.isArray(property.gallery_images) ? property.gallery_images : [];
  const images = [...new Set([getPropertyImage(property, ""), ...galleryImages].filter(Boolean))];
  if (!images.length) images.push(getPropertyImage(property));
  return <main className={`luxury-page property-detail ${fa ? "rtl" : ""}`}>
    <ResponsiveNavbar brandLabel="Ali Taghavi" brandHref={href("/")} locale={locale} links={[{ href:href("/ready-properties"),label:fa ? "املاک آماده" : "Ready properties" },{href:href("/resale-off-plan"),label:fa ? "ریسل آف‌پلن" : "Resale off-plan"},{href:href("/#contact"),label:fa ? "مشاوره" : "Consultation"}]} />
    <div className="content-shell detail-shell">
      <a className="detail-back" href={backHref}>{fa ? "بازگشت به نتایج جستجو" : "Back to search results"}</a>
      {sold ? <span className="lx-detail-sold">{fa ? "فروخته شد" : "Sold"}</span> : <PropertyDealBadge property={property} locale={locale} details />}
      <div className="detail-heading"><div><p className="section-eyebrow">{property.area} / {property.building}</p><h1>{property.title}</h1></div><strong className="detail-price" dir="ltr">{sold ? (fa ? "فروخته شد" : "Sold") : formatPriceDisplay(property.price,{locale})}</strong></div>
      <PropertySaveActions propertyId={id} locale={locale} />
      <PropertyGallery images={images} title={property.title} locale={locale} />
      <div className="detail-columns"><section><h2>{fa ? "جزئیات ملک" : "The details"}</h2><dl className="detail-specs">{specs.map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>{property.short_description && <p className="detail-description">{property.short_description}</p>}
        {property.floor_plan_url && <a className="button secondary-button" href={property.floor_plan_url} target="_blank" rel="noopener noreferrer">{fa ? "مشاهده پلان کامل PDF" : "View full floor plan PDF"}</a>}
        <a className="button secondary-button" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([property.building,property.area,"Dubai"].join(", "))}`} target="_blank" rel="noopener noreferrer">{fa ? "جست‌وجوی ساختمان روی نقشه" : "Find the building on Maps"}</a>
        {property.video_url && <a className="button secondary-button" href={property.video_url} target="_blank" rel="noopener noreferrer">{fa ? "تماشای ویدئوی ملک" : "Watch property video"}</a>}
      </section><aside className="detail-enquiry"><p className="section-eyebrow">ALI TAGHAVI</p><h2>{sold ? (fa ? "این واحد فروخته شد" : "This residence has been sold.") : fa ? "این ملک را بیشتر بشناسید" : "Picture yourself here."}</h2><p>{sold ? (fa ? "گزینه‌های مشابه در همین ساختمان یا منطقه را برایتان پیدا می‌کنم." : "I can find you comparable options in the same building or area.") : fa ? "برای تأیید موجودی، هماهنگی بازدید و بررسی گزینه‌های مشابه، مستقیم با من گفتگو کنید." : "Ask about availability, arrange a viewing, or discuss similar properties."}</p><LeadWhatsAppButton className="button whatsapp-button" href={whatsapp} lead={{ property_id:id,property_title:property.title,area:property.area,building:property.building,price:property.price,source_page:"Property details",language_mode:locale.toUpperCase(),message_preview:message }}>{fa ? "گفتگو با علی در واتساپ" : "Enquire with Ali"}</LeadWhatsAppButton><a className="detail-phone" href="tel:+971522950316" dir="ltr">+971 52 295 0316</a></aside></div>
    </div>
    <div className="mobile-property-contact"><span>{sold ? (fa ? "فروخته شد" : "Sold") : formatPriceDisplay(property.price,{locale})}</span><LeadWhatsAppButton href={whatsapp} lead={{property_id:id,property_title:property.title,source_page:"Mobile property details",language_mode:locale.toUpperCase()}}>{fa ? "جزئیات این ملک را می‌خواهم" : "Send me the details"}</LeadWhatsAppButton></div>
  </main>;
}
