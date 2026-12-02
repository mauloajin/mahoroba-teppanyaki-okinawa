export const dynamic="force-static";
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://mahoroba-teppanyaki-okinawa.vercel.app/sitemap.xml",
  };
}
