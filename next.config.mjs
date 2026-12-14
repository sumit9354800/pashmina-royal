/** @type {import('next').NextConfig} */
const nextConfig = {
  // Set STATIC_EXPORT=1 to build a static preview (the enquiry API then falls back to WhatsApp/email links).
  ...(process.env.STATIC_EXPORT ? { output: 'export', trailingSlash: true } : {}),
  images: {
    unoptimized: !!process.env.STATIC_EXPORT,
  },
};
export default nextConfig;
