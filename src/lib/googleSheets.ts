import type { Property } from "@/data/properties";

const BASE_URL = import.meta.env.VITE_GOOGLE_SHEETS_WEBAPP_URL as string | undefined;

/**
 * Convert Google Drive "view" or "sharing" URLs to a direct image URL that works in <img src="...">.
 * Uses the thumbnail endpoint (works when uc?export=view is blocked by CORS/referrer).
 * Example: https://drive.google.com/file/d/FILE_ID/view?usp=sharing → https://drive.google.com/thumbnail?id=FILE_ID&sz=w1200
 */
function toDirectImageUrl(url: string): string {
  const trimmed = url.trim();
  // Match: drive.google.com/file/d/ID or drive.google.com/file/d/ID/view or /preview, with optional query
  const match = trimmed.match(
    /drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/,
  );
  if (match) {
    return `https://drive.google.com/thumbnail?id=${match[1]}&sz=w1200`;
  }
  return trimmed;
}

if (!BASE_URL) {
  // eslint-disable-next-line no-console
  console.warn(
    "[googleSheets] VITE_GOOGLE_SHEETS_WEBAPP_URL is not set. Google Sheets integration is disabled.",
  );
}

export async function fetchSheetProperties(): Promise<Property[]> {
  if (!BASE_URL) return [];

  const res = await fetch(`${BASE_URL}?action=properties`);

  if (!res.ok) {
    throw new Error("Failed to fetch properties from Google Sheets");
  }

  const data = (await res.json()) as any[];

  const safeString = (value: unknown, fallback = ""): string => {
    if (typeof value === "string") return value.trim();
    if (value === null || value === undefined) return fallback;
    return String(value).trim();
  };

  const parseImageList = (imageRaw: unknown): { primary: string; list: string[] } => {
    if (typeof imageRaw !== "string" || !imageRaw.trim()) {
      return { primary: "", list: [] };
    }
    const list = imageRaw
      .split("|")
      .map((s) => toDirectImageUrl(s.trim()))
      .filter(Boolean);
    return {
      primary: list[0] ?? toDirectImageUrl(imageRaw.trim()),
      list: list.length > 0 ? list : [],
    };
  };

  // Expect each row object to have keys matching the Property interface.
  // Image column can be a single URL or multiple URLs separated by |
  return data.map((row) => {
    const { primary: primaryImage, list: imageList } = parseImageList(row.image);

    const idNum = Number(row.id);
    const bedroomsNum = Number(row.bedrooms);
    const bathroomsNum = Number(row.bathrooms);

    const typeRaw = safeString(row.type).toLowerCase();
    const type: Property["type"] =
      typeRaw === "sell" || typeRaw === "rent" || typeRaw === "investment" || typeRaw === "sold"
        ? typeRaw
        : "sell";

    return {
      id: Number.isFinite(idNum) ? idNum : 0,
      title: safeString(row.title),
      slug: safeString(row.slug),
      price: safeString(row.price),
      location: safeString(row.location),
      bedrooms: Number.isFinite(bedroomsNum) ? bedroomsNum : 0,
      bathrooms: Number.isFinite(bathroomsNum) ? bathroomsNum : undefined,
      area: safeString(row.area),
      image: primaryImage,
      images: imageList.length > 0 ? imageList : undefined,
      type,
      featured: String(row.featured).toLowerCase() === "true",
      overview: safeString(row.overview),
      features: Array.isArray(row.features)
        ? row.features.map((f: unknown) => safeString(f)).filter(Boolean)
        : typeof row.features === "string" && row.features.length
          ? row.features.split("|").map((f: string) => f.trim()).filter(Boolean)
          : [],
      amenities: Array.isArray(row.amenities)
        ? row.amenities.map((a: unknown) => safeString(a)).filter(Boolean)
        : typeof row.amenities === "string" && row.amenities.length
          ? row.amenities.split("|").map((a: string) => a.trim()).filter(Boolean)
          : [],
    };
  });
}

export interface LeadPayload {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
  source?: string;
}

export async function submitLeadToSheet(payload: LeadPayload): Promise<void> {
  if (!BASE_URL) {
    // eslint-disable-next-line no-console
    console.warn(
      "[googleSheets] VITE_GOOGLE_SHEETS_WEBAPP_URL is not set. Lead will not be sent.",
    );
    return;
  }

  const formData = new FormData();
  formData.append("action", "lead");
  formData.append("name", payload.name);
  formData.append("email", payload.email);
  if (payload.phone) formData.append("phone", payload.phone);
  if (payload.subject) formData.append("subject", payload.subject);
  formData.append("message", payload.message);
  if (payload.source) formData.append("source", payload.source);

  await fetch(BASE_URL, {
    method: "POST",
    mode: "no-cors",
    body: formData,
  });
}

export interface BookingPayload {
  name: string;
  email: string;
  phone?: string;
  message: string;
  propertySlug: string;
  propertyTitle: string;
}

export async function submitBookingToSheet(payload: BookingPayload): Promise<void> {
  if (!BASE_URL) {
    // eslint-disable-next-line no-console
    console.warn(
      "[googleSheets] VITE_GOOGLE_SHEETS_WEBAPP_URL is not set. Booking will not be sent.",
    );
    return;
  }

  const formData = new FormData();
  formData.append("action", "booking");
  formData.append("name", payload.name);
  formData.append("email", payload.email);
  if (payload.phone) formData.append("phone", payload.phone);
  formData.append("message", payload.message);
  formData.append("propertySlug", payload.propertySlug);
  formData.append("propertyTitle", payload.propertyTitle);

  await fetch(BASE_URL, {
    method: "POST",
    mode: "no-cors",
    body: formData,
  });
}

