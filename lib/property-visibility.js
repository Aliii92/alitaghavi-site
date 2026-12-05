export function normalizeStatus(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .replace(/[_\s]+/g, "-");
}

export function isAvailableStatus(value) {
  const normalized = normalizeStatus(value);
  return !normalized || !["sold", "deleted", "hidden", "unavailable", "not-available", "withdrawn", "فروخته‌شده", "فروخته-شده"].includes(normalized);
}

export function isSoldStatus(value) {
  return ["sold", "فروخته‌شده", "فروخته-شده", "فروخته-شد"].includes(normalizeStatus(value));
}

export function isSoldProperty(property) {
  return isSoldStatus(property?.status);
}

// Sold listings stay on the site with a "Sold" label (social proof); hidden/withdrawn ones do not.
export function isPubliclyVisibleProperty(property) {
  return isAvailableStatus(property?.status) || isSoldStatus(property?.status);
}
