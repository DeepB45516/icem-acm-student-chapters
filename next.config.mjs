import { PHASE_DEVELOPMENT_SERVER } from "next/constants.js";

const deploymentPath = process.env.NEXT_PUBLIC_BASE_PATH || "/icem-acm";
const isVercel = process.env.VERCEL === "1" || Boolean(process.env.NEXT_PUBLIC_VERCEL_ENV);

/** @type {import('next').NextConfig} */
const sharedConfig = {
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default function nextConfig(phase) {
  if (phase === PHASE_DEVELOPMENT_SERVER) {
    const allowedDevOrigins = (process.env.NEXT_DEV_ALLOWED_ORIGINS || "")
      .split(",")
      .map((hostname) => hostname.trim())
      .filter(Boolean);

    return {
      ...sharedConfig,
      ...(allowedDevOrigins.length ? { allowedDevOrigins } : {}),
      async redirects() {
        return [
          { source: deploymentPath, destination: "/", permanent: false },
          { source: `${deploymentPath}/:path+`, destination: "/:path+/", permanent: false },
        ];
      },
    };
  }

  return {
    ...sharedConfig,
    ...(isVercel ? {} : { output: "export", basePath: deploymentPath }),
  };
}
