import { useRef, useState } from "react";
import { ImagePlus, Loader2, Trash2, FileText } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";

const BUCKET = "site-media";
const MAX_EDGE = 1600;

/** Resize to at most 1600px on the long edge and re-encode as WebP in the browser. */
async function compressImage(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_EDGE / Math.max(bitmap.width, bitmap.height));
  const w = Math.max(1, Math.round(bitmap.width * scale));
  const h = Math.max(1, Math.round(bitmap.height * scale));
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Your browser could not process the image.");
  ctx.drawImage(bitmap, 0, 0, w, h);
  bitmap.close();
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/webp", 0.85));
  if (!blob) throw new Error("Your browser could not convert the image.");
  return blob;
}

function safeName(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "file";
}

export async function uploadToSiteMedia(folder: "products" | "news", name: string, body: Blob, ext: "webp" | "pdf") {
  const path = `${folder}/${safeName(name)}-${Date.now()}.${ext}`;
  const { error } = await supabase.storage.from(BUCKET).upload(path, body, {
    contentType: ext === "pdf" ? "application/pdf" : "image/webp",
    cacheControl: "31536000",
    upsert: false,
  });
  if (error) {
    if (/row-level security|not authorized|policy/i.test(error.message)) {
      throw new Error("You do not have permission to upload here. Products need an administrator account.");
    }
    throw new Error(`Upload failed: ${error.message}`);
  }
  return supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
}

interface ImageUploadProps {
  folder: "products" | "news";
  /** Used to name the stored file, e.g. the product or article title. */
  name: string;
  value: string | null;
  onChange: (url: string | null) => void;
  label?: string;
}

export function ImageUpload({ folder, name, value, onChange, label = "Image" }: ImageUploadProps) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);

  async function pick(file: File | undefined) {
    if (!file) return;
    if (!/^image\/(png|jpe?g|webp|heic|gif)$/i.test(file.type)) {
      toast.error("Choose a JPG, PNG or WebP photo.");
      return;
    }
    if (file.size > 25 * 1024 * 1024) {
      toast.error("That photo is over 25 MB. Choose a smaller one.");
      return;
    }
    setBusy(true);
    try {
      const blob = await compressImage(file);
      const url = await uploadToSiteMedia(folder, name || file.name, blob, "webp");
      onChange(url);
      toast.success("Image uploaded. Remember to save.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setBusy(false);
      if (input.current) input.current.value = "";
    }
  }

  return (
    <div>
      <p className="text-sm font-medium">{label}</p>
      <div className="mt-2 flex flex-wrap items-start gap-4">
        <div className="flex size-36 items-center justify-center overflow-hidden rounded-xl border bg-surface">
          {value ? <img src={value} alt="" className="size-full object-cover" /> : <ImagePlus className="size-8 text-muted-foreground" />}
        </div>
        <div className="space-y-2">
          <input ref={input} type="file" accept="image/png,image/jpeg,image/webp,image/gif" className="sr-only" onChange={(e) => pick(e.target.files?.[0])} />
          <Button type="button" variant="outline" disabled={busy} onClick={() => input.current?.click()}>
            {busy ? <Loader2 className="animate-spin" /> : <ImagePlus />}
            {value ? "Replace image" : "Upload image"}
          </Button>
          {value && (
            <Button type="button" variant="ghost" size="sm" disabled={busy} onClick={() => onChange(null)}>
              <Trash2 /> Remove
            </Button>
          )}
          <p className="max-w-xs text-xs text-muted-foreground">Photos are resized and compressed automatically. Square or landscape images work best.</p>
        </div>
      </div>
    </div>
  );
}

interface PdfUploadProps {
  name: string;
  url: string | null;
  fileName: string | null;
  onChange: (url: string | null, fileName: string | null) => void;
}

export function PdfUpload({ name, url, fileName, onChange }: PdfUploadProps) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);

  async function pick(file: File | undefined) {
    if (!file) return;
    if (file.type !== "application/pdf") {
      toast.error("Attachments must be PDF files.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error("The PDF is over 5 MB. Compress it and try again.");
      return;
    }
    setBusy(true);
    try {
      const href = await uploadToSiteMedia("news", name || file.name.replace(/\.pdf$/i, ""), file, "pdf");
      onChange(href, file.name);
      toast.success("PDF uploaded. Remember to save.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setBusy(false);
      if (input.current) input.current.value = "";
    }
  }

  return (
    <div>
      <p className="text-sm font-medium">Attachment (optional PDF, up to 5 MB)</p>
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <input ref={input} type="file" accept="application/pdf" className="sr-only" onChange={(e) => pick(e.target.files?.[0])} />
        <Button type="button" variant="outline" disabled={busy} onClick={() => input.current?.click()}>
          {busy ? <Loader2 className="animate-spin" /> : <FileText />}
          {url ? "Replace PDF" : "Upload PDF"}
        </Button>
        {url && (
          <>
            <a href={url} target="_blank" rel="noopener noreferrer" className="max-w-[16rem] truncate text-sm text-navy underline">
              {fileName || "Attachment"}
            </a>
            <Button type="button" variant="ghost" size="sm" onClick={() => onChange(null, null)}>
              <Trash2 /> Remove
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
