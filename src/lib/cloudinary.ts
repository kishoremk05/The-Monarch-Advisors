import { getCloudinarySignature } from "@/lib/cloudinary-sign";

const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME as string | undefined;
const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET as string | undefined;

export const isCloudinaryConfigured = Boolean(cloudName);

export type CloudinaryUploadResult = {
  secure_url: string;
  public_id: string;
  original_filename?: string;
};

export async function uploadToCloudinary(file: File): Promise<CloudinaryUploadResult> {
  if (!cloudName) {
    throw new Error("Cloudinary is not configured. Set VITE_CLOUDINARY_CLOUD_NAME.");
  }

  const formData = new FormData();
  formData.append("file", file);

  let targetCloud = cloudName;
  if (uploadPreset) {
    formData.append("upload_preset", uploadPreset);
  } else {
    const signed = await getCloudinarySignature();
    targetCloud = signed.cloudName;
    formData.append("api_key", signed.apiKey);
    formData.append("timestamp", String(signed.timestamp));
    formData.append("folder", signed.folder);
    formData.append("signature", signed.signature);
  }

  const response = await fetch(`https://api.cloudinary.com/v1_1/${targetCloud}/image/upload`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Cloudinary upload failed: ${text}`);
  }

  const data = (await response.json()) as CloudinaryUploadResult;
  return {
    secure_url: data.secure_url,
    public_id: data.public_id,
    original_filename: data.original_filename,
  };
}

export function optimizeCloudinaryUrl(url: string): string {
  if (!url.includes("res.cloudinary.com") || url.includes("/f_auto,q_auto/")) {
    return url;
  }
  return url.replace("/upload/", "/upload/f_auto,q_auto/");
}
