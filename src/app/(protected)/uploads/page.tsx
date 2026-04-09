"use client";

import { Upload } from "lucide-react";

import EmptyState from "@/components/ui/EmptyState";
import PageShell from "@/components/ui/PageShell";

export default function UploadsPage() {
  return (
    <PageShell
      title="Uploads"
      description="Upload and manage clinical documents and records."
    >
      <EmptyState
        icon={Upload}
        title="No uploads yet"
        message="Upload clinical documents, lab results, or imaging files to keep your health records organised and accessible."
        ctaLabel="Upload File"
        ctaAction={() => {}}
      />
    </PageShell>
  );
}
