export interface PromoTarget {
  url: string;
  displayPath: string;
  label: string;
  bannerText: string;
  ctaText: string;
}

export const ASHVA_CROP_BASE_URL = "https://crop.ashvainfo.co.in";

const EXACT_PATH_MAP: Record<string, Omit<PromoTarget, "url">> = {
  "/": {
    displayPath: "crop.ashvainfo.co.in",
    label: "Ashva Crop — Free Shipping Label Cropper",
    bannerText:
      "Try our upgraded, faster A4-to-4×6 shipping label cropper for Indian sellers on Ashva Crop",
    ctaText: "Visit Ashva Crop",
  },
  "/flipkart-label": {
    displayPath: "crop.ashvainfo.co.in/flipkart-label",
    label: "Flipkart Label Cropper",
    bannerText:
      "Crop Flipkart A4 labels to 4×6 thermal stickers even faster on Ashva Crop",
    ctaText: "Open Flipkart Tool",
  },
  "/meesho-label": {
    displayPath: "crop.ashvainfo.co.in/meesho-label",
    label: "Meesho Label Cropper",
    bannerText:
      "Try our upgraded Meesho Label Cropper + Invoice Separator on Ashva Crop",
    ctaText: "Open Meesho Tool",
  },
  "/myntra-label": {
    displayPath: "crop.ashvainfo.co.in/myntra-label",
    label: "Myntra Label Cropper",
    bannerText:
      "Crop Myntra shipping labels cleanly for 4×6 thermal printers on Ashva Crop",
    ctaText: "Open Myntra Tool",
  },
  "/amazon-label": {
    displayPath: "crop.ashvainfo.co.in/amazon-label",
    label: "Amazon Label Cropper",
    bannerText:
      "Format Amazon Easy Ship & Self-Ship labels in one click on Ashva Crop",
    ctaText: "Open Amazon Tool",
  },
  "/snapdeal-label": {
    displayPath: "crop.ashvainfo.co.in/snapdeal-label",
    label: "Snapdeal Label Cropper",
    bannerText:
      "Crop Snapdeal shipping labels to crisp 4×6 thermal format on Ashva Crop",
    ctaText: "Open Snapdeal Tool",
  },
  "/about": {
    displayPath: "crop.ashvainfo.co.in/about",
    label: "About Ashva Crop",
    bannerText:
      "Learn more about Ashva Crop by Ashva Infotech — our upgraded label cropper suite",
    ctaText: "About Ashva Crop",
  },
  "/privacy-policy": {
    displayPath: "crop.ashvainfo.co.in/privacy-policy",
    label: "Privacy Policy",
    bannerText:
      "Explore our upgraded 100% client-side shipping label cropper on Ashva Crop",
    ctaText: "Visit Ashva Crop",
  },
  "/terms": {
    displayPath: "crop.ashvainfo.co.in/terms",
    label: "Terms of Service",
    bannerText:
      "Explore our upgraded 100% client-side shipping label cropper on Ashva Crop",
    ctaText: "Visit Ashva Crop",
  },
  "/contact": {
    displayPath: "crop.ashvainfo.co.in/contact",
    label: "Contact Ashva Crop",
    bannerText:
      "Reach our team or try our upgraded shipping label cropper on Ashva Crop",
    ctaText: "Contact on Ashva Crop",
  },
};

const CONTEXTUAL_REDIRECT_MAP: Record<
  string,
  { targetPath: string } & Omit<PromoTarget, "url" | "displayPath">
> = {
  "/blog/meesho-supplier-panel-invoice-settings": {
    targetPath: "/meesho-invoice-label-separator",
    label: "Meesho Invoice & Label Separator",
    bannerText:
      "Automatically separate Meesho tax invoices from 4×6 labels on Ashva Crop",
    ctaText: "Try Meesho Separator",
  },
  "/blog/amazon-india-self-ship-vs-easy-ship": {
    targetPath: "/amazon-label",
    label: "Amazon Label Cropper",
    bannerText:
      "Crop Amazon Easy Ship & Self-Ship labels directly in your browser on Ashva Crop",
    ctaText: "Open Amazon Tool",
  },
  "/blog/flipkart-assured-badge-packing-rules": {
    targetPath: "/flipkart-label",
    label: "Flipkart Label Cropper",
    bannerText:
      "Format Flipkart labels cleanly for thermal printing on Ashva Crop",
    ctaText: "Open Flipkart Tool",
  },
  "/blog/crop-a4-pdf-to-4x6-label": {
    targetPath: "/thermal-printer-4x6-label",
    label: "4×6 Thermal Label Cropper",
    bannerText:
      "Convert A4 PDFs directly to 4×6 thermal printer stickers on Ashva Crop",
    ctaText: "Open 4×6 Tool",
  },
  "/blog/optimal-thermal-printer-settings": {
    targetPath: "/thermal-printer-4x6-label",
    label: "4×6 Thermal Label Cropper",
    bannerText:
      "Print crisp 4×6 thermal shipping labels with Ashva Crop's dedicated tool",
    ctaText: "Open 4×6 Tool",
  },
  "/blog/why-thermal-printer-prints-blank": {
    targetPath: "/thermal-printer-4x6-label",
    label: "4×6 Thermal Label Cropper",
    bannerText:
      "Need calibrated 4×6 thermal label PDFs? Try Ashva Crop's thermal tool",
    ctaText: "Open 4×6 Tool",
  },
  "/blog/thermal-vs-laser-printer-shipping": {
    targetPath: "/thermal-printer-4x6-label",
    label: "4×6 Thermal Label Cropper",
    bannerText:
      "Optimize your A4 PDFs for 4×6 thermal printers on Ashva Crop",
    ctaText: "Open 4×6 Tool",
  },
  "/blog/shipping-label-troubleshooting": {
    targetPath: "/thermal-printer-4x6-label",
    label: "4×6 Thermal Label Cropper",
    bannerText:
      "Eliminate alignment & margin errors with Ashva Crop's 4×6 Thermal Tool",
    ctaText: "Open 4×6 Tool",
  },
  "/blog/shipping-label-standards": {
    targetPath: "/thermal-printer-4x6-label",
    label: "4×6 Thermal Label Cropper",
    bannerText:
      "Generate standard 4×6 (A6) thermal labels in seconds on Ashva Crop",
    ctaText: "Open 4×6 Tool",
  },
  "/blog/shipping-label-best-practices": {
    targetPath: "/thermal-printer-4x6-label",
    label: "4×6 Thermal Label Cropper",
    bannerText:
      "Crop carrier-ready 4×6 thermal labels in one click on Ashva Crop",
    ctaText: "Open 4×6 Tool",
  },
  "/blog/barcode-scan-errors-logistics": {
    targetPath: "/thermal-printer-4x6-label",
    label: "4×6 Thermal Label Cropper",
    bannerText:
      "Keep vector barcodes razor-sharp for 4×6 thermal printers on Ashva Crop",
    ctaText: "Open 4×6 Tool",
  },
};

/**
 * Resolves the current site pathname to the matching destination on
 * https://crop.ashvainfo.co.in/ so every link or redirect lands on a valid,
 * contextually relevant page with zero 404s.
 */
export function getAshvaCropTarget(pathname: string | null | undefined): PromoTarget {
  const normalized =
    pathname && pathname.length > 1 ? pathname.replace(/\/+$/, "") : "/";

  if (EXACT_PATH_MAP[normalized]) {
    const match = EXACT_PATH_MAP[normalized];
    const url =
      normalized === "/"
        ? `${ASHVA_CROP_BASE_URL}/`
        : `${ASHVA_CROP_BASE_URL}${normalized}`;
    return {
      url,
      ...match,
    };
  }

  if (CONTEXTUAL_REDIRECT_MAP[normalized]) {
    const match = CONTEXTUAL_REDIRECT_MAP[normalized];
    return {
      url: `${ASHVA_CROP_BASE_URL}${match.targetPath}`,
      displayPath: `crop.ashvainfo.co.in${match.targetPath}`,
      label: match.label,
      bannerText: match.bannerText,
      ctaText: match.ctaText,
    };
  }

  if (normalized.startsWith("/tutorials")) {
    return {
      url: `${ASHVA_CROP_BASE_URL}/thermal-printer-4x6-label`,
      displayPath: "crop.ashvainfo.co.in/thermal-printer-4x6-label",
      label: "4×6 Thermal Label Cropper",
      bannerText:
        "Put this guide into practice with our upgraded 4×6 Thermal Label Cropper on Ashva Crop",
      ctaText: "Try Ashva Crop",
    };
  }

  return {
    url: `${ASHVA_CROP_BASE_URL}/`,
    displayPath: "crop.ashvainfo.co.in",
    label: "Ashva Crop — Shipping Label Cropper",
    bannerText:
      "Try Ashva Crop — our fast, upgraded A4-to-4×6 shipping label cropper for Indian sellers",
    ctaText: "Visit Ashva Crop",
  };
}

export const ASHVA_CROP_FEATURED_TOOLS = [
  {
    name: "Flipkart Label Cropper",
    desc: "Instant A4-to-4×6 Ekart label extraction for Flipkart Seller Hub PDFs.",
    url: `${ASHVA_CROP_BASE_URL}/flipkart-label`,
    badge: "Popular",
  },
  {
    name: "Meesho Label Cropper",
    desc: "Fast thermal sticker cropping calibrated for Meesho supplier manifests.",
    url: `${ASHVA_CROP_BASE_URL}/meesho-label`,
    badge: "Popular",
  },
  {
    name: "Meesho Invoice & Label Separator",
    desc: "Automatically split Meesho shipping labels and tax invoices into separate pages.",
    url: `${ASHVA_CROP_BASE_URL}/meesho-invoice-label-separator`,
    badge: "Exclusive",
  },
  {
    name: "4×6 Thermal Printer Tool",
    desc: "Universal A4 PDF to 4×6 (100×150mm) thermal printer formatter.",
    url: `${ASHVA_CROP_BASE_URL}/thermal-printer-4x6-label`,
    badge: "New",
  },
  {
    name: "Amazon Label Cropper",
    desc: "Clean Easy Ship & Self-Ship label cropping ready for thermal rolls.",
    url: `${ASHVA_CROP_BASE_URL}/amazon-label`,
    badge: "Seller Tool",
  },
  {
    name: "Myntra & Snapdeal Croppers",
    desc: "Dedicated presets for Myntra and Snapdeal marketplace order labels.",
    url: `${ASHVA_CROP_BASE_URL}/myntra-label`,
    badge: "Presets",
  },
];
