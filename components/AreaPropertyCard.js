"use client";

import PropertySaveActions from "./PropertySaveActions";
import PropertyDealBadge from "./PropertyDealBadge";
import { usePathname } from "next/navigation";
import LeadWhatsAppButton from "./LeadWhatsAppButton";
import ProjectImage from "./ProjectImage";
import { advisorForOwner } from "../lib/advisors.js";
import { advisorFromPathname } from "../lib/public-context.js";
import { getPropertyImage } from "../lib/get-image-src.js";
import { formatPriceDisplay } from "../lib/price.js";
import { isSoldProperty } from "../lib/property-visibility.js";

const defaultWhatsAppNumber = "971522950316";

const cardCopy = {
  en: {
    available: "Available",
    vacant: "Vacant",
    rented: "Rented",
    vot: "VOT",
    ready: "Ready",
    resaleOffPlan: "Resale Off-Plan",
    offPlan: "Off-Plan",
    bedrooms: "Bedrooms",
    br: "BR",
    price: "Price",
    button: "View Details",
    language: "EN",
    whatsappIntro: (name) => `Hello ${name}, I would like the full details for this property:`,
    property: "Property",
    location: "Location",
    type: "Type",
    messageClose: "Please share availability, viewing options, and similar units if available.",
    leadPreview: (title, area) => `Full details requested for ${title || "a property"} in ${area}.`,
    offPlanCopy: (building) => `A carefully selected off-plan opportunity in ${building} for buyers planning ahead with confidence.`,
    upgradedCopy: (type, view) => `A ready ${type} with ${view}, upgraded presentation, and strong appeal for end-users or investors.`,
    readyCopy: (type, building, view) => `A ready ${type} in ${building} with ${view}, selected for lifestyle quality and buyer confidence.`,
    home: "home",
    residence: "residence"
  },
  fa: {
    available: "موجود",
    vacant: "خالی",
    rented: "اجاره رفته",
    vot: "خالی در زمان انتقال",
    ready: "آماده",
    resaleOffPlan: "ریسل آف‌پلن",
    offPlan: "آف‌پلن",
    bedrooms: "خواب",
    br: "خواب",
    price: "قیمت",
    button: "مشاهده جزئیات",
    language: "FA",
    whatsappIntro: (name) => `سلام ${name}، لطفاً جزئیات کامل این ملک را ارسال کنید:`,
    property: "ملک",
    location: "لوکیشن",
    type: "نوع",
    messageClose: "لطفاً موجودی، امکان بازدید و گزینه‌های مشابه را هم ارسال کنید.",
    leadPreview: (title, area) => `درخواست جزئیات کامل برای ${title || "یک ملک"} در ${area}.`,
    offPlanCopy: (building) => `فرصتی آف‌پلن و منتخب در ${building} برای خریدارانی که با دید بلندمدت تصمیم می‌گیرند.`,
    upgradedCopy: (type, view) => `${type} آماده با ${view}، با ارائه ارتقایافته و جذابیت خوب برای سکونت یا سرمایه‌گذاری.`,
    readyCopy: (type, building, view) => `${type} آماده در ${building} با ${view}، منتخب برای کیفیت زندگی و تصمیم‌گیری مطمئن.`,
    home: "خانه",
    residence: "اقامتگاه"
  }
};

function advisorForProperty(property, fallbackName, fallbackPhone) {
  const advisor = advisorForOwner(property.owner);
  return {
    owner: advisor.owner,
    name: advisor.name || fallbackName,
    firstName: advisor.firstName || advisor.name?.split(" ")[0] || "Ali",
    phoneNumber: advisor.phoneNumber || fallbackPhone || defaultWhatsAppNumber
  };
}

function normalizedInventoryType(property) {
  return String(property?.inventory_type || property?.category || "")
    .toLowerCase()
    .trim()
    .replace(/[_\s]+/g, "-");
}

function categoryLabelForProperty(property, copy) {
  const raw = normalizedInventoryType(property);
  if (raw === "off-plan" || raw === "offplan") return copy.offPlan;
  if (raw === "resale-off-plan" || raw === "resale-offplan" || raw === "resaleoffplan") return copy.resaleOffPlan;
  return copy.ready;
}

function occupancyLabelForProperty(property, copy) {
  const raw = String(property?.status || "").toLowerCase().trim();
  if (raw === "vacant") return copy.vacant;
  if (raw === "rented") return copy.rented;
  if (raw === "vot") return copy.vot;
  return ["available", "ready", ""].includes(raw) ? copy.available : property.status;
}

function titleIncludesBedroomInfo(title, bedrooms) {
  const normalizedTitle = String(title || "").toLowerCase();
  const normalizedBedrooms = String(bedrooms || "").toLowerCase().trim();

  if (!normalizedTitle || !normalizedBedrooms) return false;
  if (normalizedBedrooms.includes("studio")) return normalizedTitle.includes("studio");

  const count = normalizedBedrooms.match(/\d+/)?.[0];
  if (!count) return false;

  return new RegExp(`\\b${count}\\s*(bed|beds|bedroom|bedrooms|br|bhk)\\b`, "i").test(normalizedTitle);
}

function buildAreaWhatsAppUrl(property, areaName, advisor, locale = "en") {
  const copy = cardCopy[locale === "fa" ? "fa" : "en"];
  const propertyArea = property.area || areaName;
  const location = [propertyArea, property.building].filter(Boolean).join(" / ");
  const type = [
    property.property_type,
    property.bedrooms && !titleIncludesBedroomInfo(property.title, property.bedrooms)
      ? `${property.bedrooms} ${copy.bedrooms}`
      : ""
  ].filter(Boolean).join(" / ");
  const displayPrice = formatPriceDisplay(property.price, { locale });
  const message = [
    copy.whatsappIntro(advisor.firstName),
    "",
    `${copy.property}: ${property.title || "-"}`,
    `${copy.location}: ${location || "-"}`,
    `${copy.type}: ${type || "-"}`,
    `${copy.price}: ${displayPrice}`,
    "",
    copy.messageClose
  ].join("\n");
  return `https://wa.me/${advisor.phoneNumber}?text=${encodeURIComponent(message)}`;
}

function buildAreaLead(property, areaName, advisor, sourcePage, locale = "en") {
  const copy = cardCopy[locale === "fa" ? "fa" : "en"];
  const propertyArea = property.area || areaName;
  const message = copy.leadPreview(property.title, propertyArea);

  return {
    owner: advisor.owner,
    advisor_name: advisor.name,
    source_page: sourcePage || `Area Page: ${areaName}`,
    property_id: property.id || "",
    property_title: property.title || "",
    area: propertyArea,
    building: property.building || "",
    property_type: property.property_type || "",
    bedrooms: property.bedrooms || "",
    price: property.price || "",
    language_mode: copy.language,
    whatsapp_target_number: advisor.phoneNumber,
    message_preview: message
  };
}

function buildOpportunityCopy(property, areaName, locale = "en") {
  const copy = cardCopy[locale === "fa" ? "fa" : "en"];
  const propertyArea = property.area || areaName;
  const view = property.view || propertyArea;
  const building = property.building || propertyArea;
  const notes = String(property.notes || property.furnishing || "");
  const type = property.property_type === "villa" ? copy.home : copy.residence;

  if (normalizedInventoryType(property) === "off-plan") {
    return copy.offPlanCopy(building);
  }

  if (notes.toLowerCase().includes("upgraded")) {
    return copy.upgradedCopy(type, view);
  }

  return copy.readyCopy(type, building, view);
}

export default function AreaPropertyCard({
  property,
  areaName,
  advisorName = "Ali Taghavi",
  sourcePage = "",
  phoneNumber = defaultWhatsAppNumber,
  locale = "en",
  returnTo = ""
}) {
  const pathname = usePathname();
  const copy = cardCopy[locale === "fa" ? "fa" : "en"];
  const contextOwner = advisorFromPathname(pathname, "ali");
  const advisor = advisorForProperty({ owner: contextOwner }, advisorName, phoneNumber);
  const propertyArea = property.area || areaName;
  const bedroomLabel =
    property.bedrooms && !titleIncludesBedroomInfo(property.title, property.bedrooms)
      ? `${property.bedrooms} ${copy.br}`
      : "";
  const specLine = [property.bedrooms ? `${String(property.bedrooms).replace(/bedrooms?|beds?/gi, "").trim()} ${copy.br}` : "", property.size ? `${property.size} ${locale === "fa" ? "فوت مربع" : "sq ft"}` : ""].filter(Boolean).join(" • ");
  const displayPrice = formatPriceDisplay(property.price, { locale });
  const imageSrc = getPropertyImage(property);
  const categoryLabel = categoryLabelForProperty(property, copy);
  const occupancyLabel = occupancyLabelForProperty(property, copy);
  const listingPath = returnTo || pathname;
  const sold = isSoldProperty(property);
  const detailsHref = `${locale === "fa" ? "/fa" : ""}/properties/${encodeURIComponent(property.id)}${listingPath ? `?from=${encodeURIComponent(listingPath)}` : ""}`;

  return (
    <article className={`listing-card compact-listing-card${sold ? " is-sold" : ""}`}>
      {sold ? <span className="lx-sold-badge">{locale === "fa" ? "فروخته شد" : "Sold"}</span> : null}
      <a className="property-card-link-shell" href={detailsHref}>
        <ProjectImage
          className="listing-image compact-listing-image property-card-image"
          src={imageSrc}
          alt={property.title || "Property image"}
        />
      </a>
      <div className="listing-content">
        <PropertySaveActions propertyId={property.id} locale={locale} />
        <p className="lx-card-eyebrow">
          {[propertyArea, categoryLabel !== copy.ready ? categoryLabel : ""].filter(Boolean).join(" · ")}
        </p>
        <h3>
          <a className="property-card-link-shell property-card-title-link" href={detailsHref}>
            {property.building || property.title}
          </a>
        </h3>
        {specLine ? <p className="property-spec-line">{specLine}</p> : null}
        <div className="lx-card-footer">
          {sold ? <span className="lx-card-sold-note">{locale === "fa" ? "این واحد فروخته شده است" : "This residence has been sold"}</span> : <strong className="lx-card-price">{displayPrice}</strong>}
          {sold ? null : <LeadWhatsAppButton
            className="lx-wa-icon"
            href={buildAreaWhatsAppUrl(property, areaName, advisor, locale)}
            lead={buildAreaLead(property, areaName, advisor, sourcePage, locale)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12.04 2.4a9.54 9.54 0 0 0-8.2 14.43L2.4 21.6l4.92-1.29a9.47 9.47 0 0 0 4.7 1.2h.01A9.53 9.53 0 0 0 21.6 12 9.56 9.56 0 0 0 12.04 2.4Zm0 17.36a7.88 7.88 0 0 1-4.02-1.1l-.29-.17-2.9.76.78-2.82-.18-.3a7.89 7.89 0 0 1-1.21-4.2 7.83 7.83 0 0 1 7.83-7.82c2.09 0 4.06.81 5.53 2.29A7.76 7.76 0 0 1 19.4 12a7.83 7.83 0 0 1-7.36 7.76Z" /></svg>
            <span className="sr-only">WhatsApp</span>
          </LeadWhatsAppButton>}
        </div>
        {sold ? null : <PropertyDealBadge property={property} locale={locale} />}
      </div>
    </article>
  );
}


