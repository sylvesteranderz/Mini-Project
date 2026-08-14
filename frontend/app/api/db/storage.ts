import { supabase } from "../supabase";

export async function uploadFile(
  bucket: string,
  file: File,
  folder = "uploads",
): Promise<{ publicUrl: string; path: string }> {
  const { data: { user } } = await supabase.auth.getUser();
  const userId = user?.id || "anonymous";
  const fileExt = file.name.split(".").pop() || "png";
  const fileName = `${Math.random().toString(36).slice(2, 10)}-${Date.now()}.${fileExt}`;
  const filePath = `${userId}/${folder}/${fileName}`;

  const { error } = await supabase.storage.from(bucket).upload(filePath, file, {
    cacheControl: "3600",
    upsert: false,
  });

  if (error) {
    throw new Error(`Upload failed: ${error.message}`);
  }

  const { data } = supabase.storage.from(bucket).getPublicUrl(filePath);

  return {
    publicUrl: data.publicUrl,
    path: filePath,
  };
}

export async function uploadJobAttachment(file: File): Promise<string> {
  const result = await uploadFile("job-attachments", file, "jobs");
  return result.publicUrl;
}

export async function uploadProviderMedia(file: File): Promise<string> {
  const result = await uploadFile("provider-media", file, "portfolio");
  return result.publicUrl;
}

export async function uploadVerificationDocument(file: File): Promise<string> {
  const result = await uploadFile("verification-docs", file, "identity");
  return result.path;
}
