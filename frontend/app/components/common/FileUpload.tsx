import { useRef, useState } from "react";
import { Badge } from "./Badge";

type FileUploadProps = {
  label: string;
  hint?: string;
  accept?: string;
  maxSizeMb?: number;
  onUpload: (file: File) => Promise<string>;
  onFileUploaded: (url: string) => void;
  className?: string;
};

export function FileUpload({
  label,
  hint = "PNG, JPG, WEBP up to 5MB",
  accept = "image/*",
  maxSizeMb = 5,
  onUpload,
  onFileUploaded,
  className = "",
}: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);

  const handleFile = async (file: File) => {
    setError(null);
    if (file.size > maxSizeMb * 1024 * 1024) {
      setError(`File is too large. Maximum size is ${maxSizeMb}MB.`);
      return;
    }

    setFileName(file.name);
    if (file.type.startsWith("image/")) {
      const localPreview = URL.createObjectURL(file);
      setPreviewUrl(localPreview);
    }

    setUploading(true);
    try {
      const uploadedUrl = await onUpload(file);
      onFileUploaded(uploadedUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to upload file. Please try again.");
      setPreviewUrl(null);
      setFileName(null);
    } finally {
      setUploading(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPreviewUrl(null);
    setFileName(null);
    setError(null);
    onFileUploaded("");
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <div className={`space-y-2 ${className}`}>
      <label className="block text-sm font-medium text-slate-700">{label}</label>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        onClick={() => !uploading && inputRef.current?.click()}
        className={`relative flex min-h-32 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-4 text-center transition ${
          dragOver
            ? "border-[var(--color-primary)] bg-[var(--color-primary)]/5"
            : previewUrl
              ? "border-emerald-300 bg-emerald-50/40"
              : "border-slate-200 bg-white hover:border-[var(--color-primary)]/50"
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          className="hidden"
          onChange={(e) => {
            if (e.target.files && e.target.files[0]) {
              handleFile(e.target.files[0]);
            }
          }}
        />

        {previewUrl ? (
          <div className="flex items-center gap-4 w-full justify-between">
            <div className="flex items-center gap-3">
              <img src={previewUrl} alt="Preview" className="h-16 w-16 rounded-xl object-cover border border-slate-200" />
              <div className="text-left">
                <p className="text-xs font-semibold text-slate-800 truncate max-w-xs">{fileName}</p>
                <Badge tone="success" className="mt-1">Uploaded</Badge>
              </div>
            </div>
            <button
              type="button"
              onClick={handleClear}
              className="rounded-full bg-slate-200/80 px-3 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-300"
            >
              Remove
            </button>
          </div>
        ) : uploading ? (
          <div className="space-y-2">
            <div className="h-6 w-6 animate-spin rounded-full border-2 border-[var(--color-primary)] border-t-transparent mx-auto" />
            <p className="text-xs font-semibold text-slate-700">Uploading {fileName}...</p>
          </div>
        ) : (
          <div className="space-y-1">
            <p className="text-sm font-semibold text-slate-700">
              <span className="text-[var(--color-primary)]">Click to upload</span> or drag and drop
            </p>
            <p className="text-xs text-slate-500">{hint}</p>
          </div>
        )}
      </div>

      {error && (
        <p className="text-xs text-rose-600 font-medium">{error}</p>
      )}
    </div>
  );
}
