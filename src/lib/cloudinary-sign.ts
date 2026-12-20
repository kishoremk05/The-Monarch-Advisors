import { createServerFn } from "@tanstack/react-start";
import { createHash } from "node:crypto";

export const getCloudinarySignature = createServerFn({ method: "POST" }).handler(async () => {
  const cloudName = process.env.VITE_CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;

  if (!cloudName || !apiKey || !apiSecret) {
    throw new Error("Cloudinary server credentials are not configured.");
  }

  const timestamp = Math.floor(Date.now() / 1000);
  const folder = "monarch-advisors";
  const toSign = `folder=${folder}&timestamp=${timestamp}${apiSecret}`;
  const signature = createHash("sha1").update(toSign).digest("hex");

  return {
    cloudName,
    apiKey,
    timestamp,
    folder,
    signature,
  };
});
