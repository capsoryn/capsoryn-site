/** Static site: `next build` writes plain files to out/, servable from any host. */
/** @type {import('next').NextConfig} */
export default {
  output: "export",
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
  images: { unoptimized: true },
  outputFileTracingRoot: import.meta.dirname,
};
