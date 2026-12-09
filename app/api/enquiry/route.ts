type Fields = {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  interest: string;
  subject: string;
  message: string;
};
function validate(value: unknown): {
  data?: Fields;
  errors: Record<string, string>;
} {
  const errors: Record<string, string> = {};
  if (!value || typeof value !== "object" || Array.isArray(value))
    return { errors: { form: "Invalid enquiry." } };
  const source = value as Record<string, unknown>;
  const get = (key: string, max: number) =>
    typeof source[key] === "string"
      ? (source[key] as string).trim().slice(0, max + 1)
      : "";
  const data: Fields = {
    name: get("name", 120),
    email: get("email", 254),
    phone: get("phone", 30),
    company: get("company", 160),
    interest: get("interest", 50),
    subject: get("subject", 160),
    message: get("message", 5000),
  };
  if (data.name.length < 2 || data.name.length > 120)
    errors.name = "Enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) || data.email.length > 254)
    errors.email = "Enter a valid email address.";
  if (data.phone && !/^[+\d\s().-]{7,24}$/.test(data.phone))
    errors.phone = "Enter a valid phone number.";
  if (data.company && data.company.length > 160)
    errors.company = "Company name is too long.";
  if (
    ![
      "Petrol",
      "Diesel",
      "CNG",
      "Auto LPG",
      "Station experience",
      "General enquiry",
    ].includes(data.interest)
  )
    errors.interest = "Select an area of interest.";
  if (data.subject.length < 3 || data.subject.length > 160)
    errors.subject = "Enter a short subject.";
  if (data.message.length < 15 || data.message.length > 5000)
    errors.message = "Enter a message between 15 and 5000 characters.";
  return { data, errors };
}
export async function POST(request: Request) {
  if (Number(request.headers.get("content-length") || 0) > 12000)
    return Response.json({ message: "Enquiry is too large." }, { status: 413 });
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ message: "Invalid request." }, { status: 400 });
  }
  const { data, errors } = validate(body);
  if (Object.keys(errors).length)
    return Response.json(
      { message: "Please correct the highlighted fields.", errors },
      { status: 400 },
    );
  const endpoint = process.env.CONTACT_WEBHOOK_URL;
  if (!endpoint)
    return Response.json(
      {
        message:
          "Enquiry delivery is not configured yet. Please try again after contact details are published.",
      },
      { status: 503 },
    );
  try {
    const url = new URL(endpoint);
    if (url.protocol !== "https:") throw new Error("HTTPS required");
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
      signal: AbortSignal.timeout(10000),
      cache: "no-store",
    });
    if (!response.ok) throw new Error("Delivery rejected");
    return Response.json({ message: "Enquiry delivered." });
  } catch {
    return Response.json(
      { message: "Delivery failed. Please try again later." },
      { status: 502 },
    );
  }
}
