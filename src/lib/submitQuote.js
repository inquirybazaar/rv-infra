import { company } from "@/data/site";

const FORM_API = "https://brandbnalo.com/api/form/add";
const FALLBACK_ERROR = "Something went wrong. Please try again or call us directly.";

const clean = (v) => (typeof v === "string" ? v.trim() : "");

// Sends an enquiry from any public form. Throws an Error with a user-facing message on failure.
export async function submitQuote(form) {
  // The API has no company field, so it is carried inside the message.
  const message = [clean(form.company) && `Company: ${clean(form.company)}`, clean(form.message)]
    .filter(Boolean)
    .join("\n");

  const payload = {
    platform:
      window.location.hostname + window.location.pathname ||
      "RV Infrastructural Private Limited",
    platformEmail: company.email,
    name: clean(form.name),
    phone: clean(form.phone),
    email: clean(form.email) || "N/A",
    place: clean(form.place) || "N/A",
    product: clean(form.product) || "N/A",
    message: message || "N/A",
  };

  let res;
  try {
    res = await fetch(FORM_API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch (err) {
    console.error("Form submission error:", err);
    throw new Error(FALLBACK_ERROR);
  }

  const data = await res.json().catch(() => null);
  if (!res.ok || !data?.success) throw new Error(data?.message || FALLBACK_ERROR);
  return data;
}
