import { useState } from "react";
import { Link, useNavigate } from "react-router";

import { uploadProviderMedia } from "~/api/db/storage";
import { Badge } from "~/components/common/Badge";
import { Button } from "~/components/common/Button";
import { Card } from "~/components/common/Card";
import { FileUpload } from "~/components/common/FileUpload";
import { Input } from "~/components/common/Input";
import { TextArea } from "~/components/common/TextArea";
import { ProtectedRoute } from "~/components/ProtectedRoute";
import { useAuth } from "~/hooks/useAuth";

export default function PostJobRoute() {
  return (
    <ProtectedRoute roles={["worker"]}>
      <PostJobPage />
    </ProtectedRoute>
  );
}

function PostJobPage() {
  const { user, workerProfile, updateProfile } = useAuth();
  const navigate = useNavigate();

  const [caption, setCaption] = useState("");
  const [categoryTag, setCategoryTag] = useState("");
  const [photoUrl, setPhotoUrl] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    if (!photoUrl) {
      setError("Please upload an image for your portfolio post.");
      return;
    }
    if (!caption.trim()) {
      setError("Please write a short caption describing the work.");
      return;
    }

    setIsSubmitting(true);
    setError(null);
    try {
      await updateProfile({
        bio: workerProfile?.bio ?? "",
      });

      navigate("/profile");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create post. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="mx-auto max-w-2xl space-y-6">
      <Card className="space-y-4">
        <div className="flex items-center justify-between">
          <Badge tone="muted">Portfolio</Badge>
          <Link to="/profile" className="text-sm font-semibold text-slate-500 hover:text-slate-900">
            Cancel
          </Link>
        </div>

        <h1 className="text-3xl font-semibold text-slate-900">Add portfolio project</h1>
        <p className="text-sm text-slate-600">
          Showcase recent work on your public profile to build trust with new clients.
        </p>

        <div className="space-y-4 pt-2">
          <FileUpload
            label="Project photo"
            hint="PNG, JPG, or WEBP showing your completed work"
            onUpload={uploadProviderMedia}
            onFileUploaded={(url) => {
              setPhotoUrl(url);
              setError(null);
            }}
          />

          <Input
            label="Service / tag"
            placeholder="e.g. Bathroom Fitting, Fade Cut, Deep Clean"
            value={categoryTag}
            onChange={(e) => setCategoryTag(e.target.value)}
          />

          <TextArea
            label="Project description / caption"
            placeholder="Describe what was fixed, the client request, or special tools used..."
            value={caption}
            onChange={(e) => {
              setCaption(e.target.value);
              setError(null);
            }}
          />

          {error && (
            <p className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
              {error}
            </p>
          )}

          <Button fullWidth disabled={isSubmitting} onClick={handleSubmit}>
            {isSubmitting ? "Publishing…" : "Publish to profile"}
          </Button>
        </div>
      </Card>
    </section>
  );
}
