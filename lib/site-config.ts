const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://example.com").replace(/\/$/, "");

export const siteConfig = {
  name: "Prasidhika Shakya",
  title: "Digital Marketing Strategist",
  description: "Practical digital marketing and AI-powered growth strategies to help small and medium-sized businesses attract customers and generate qualified leads.",
  email: "prasidhikashakya@gmail.com",
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL || "",
  siteUrl,
  social: { linkedin: "", instagram: "" },
};

export function consultationHref() {
  return siteConfig.bookingUrl || "/contact";
}
