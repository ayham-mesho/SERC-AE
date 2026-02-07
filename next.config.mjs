import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin();

/** @type {import('next').NextConfig} */

const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "serc-dashboard.ejudge.ae",
        port: "",
        pathname: "/storage/**",
      },
    ],
  },
};

export default withNextIntl(nextConfig);
