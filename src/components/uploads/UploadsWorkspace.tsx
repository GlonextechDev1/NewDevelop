"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { type DragEvent, useEffect, useMemo, useRef, useState } from "react";

import DocumentDetailsCard from "@/components/uploads/overview/DocumentDetailsCard";
import RecentUploadsCard from "@/components/uploads/overview/RecentUploadsCard";
import UploadMethodsCard from "@/components/uploads/overview/UploadMethodsCard";
import UploadQueueCard, {
  type UploadQueueItem,
} from "@/components/uploads/overview/UploadQueueCard";
import UploadsHeroCard from "@/components/uploads/overview/UploadsHeroCard";
import UploadsQuickActions from "@/components/uploads/overview/UploadsQuickActions";
import UploadsSidebar from "@/components/uploads/overview/UploadsSidebar";
import UploadsStatsRow from "@/components/uploads/overview/UploadsStatsRow";
import { ROUTES, UPLOADS_START_FLOW_PARAM } from "@/config/routes";

import UploadRecordDrawer from "./UploadRecordDrawer";
import {
  CATEGORY_OPTIONS,
  formatUploadCategory,
  RECENT_UPLOADS,
  UPLOAD_METHODS,
  type UploadCategory,
  type UploadMethod,
  type UploadMethodId,
  UPLOADS_COPY,
  type UploadStatus,
  validateUploadFiles,
} from "./uploads-copy";

type RecentView = "list" | "grid";

interface UploadContext {
  profileId: string | null;
  profileName: string | null;
}

const STORAGE_TOTAL_GB = 8;
const STORAGE_TOTAL_LABEL = `${STORAGE_TOTAL_GB} GB`;

function formatFileSize(bytes: number): string {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function parseSizeToBytes(label: string): number {
  const match = /^(\d+(?:\.\d+)?)\s*(KB|MB|GB)$/i.exec(label.trim());
  if (!match) return 0;
  const value = Number(match[1] ?? 0);
  const unit = (match[2] ?? "").toUpperCase();
  if (unit === "KB") return value * 1024;
  if (unit === "MB") return value * 1024 * 1024;
  return value * 1024 * 1024 * 1024;
}

function useUploadContext(): UploadContext & {
  searchParams: ReturnType<typeof useSearchParams>;
} {
  const searchParams = useSearchParams();
  const profileId =
    searchParams.get("profileId") ?? searchParams.get("profile") ?? null;
  const profileName = searchParams.get("profileName");

  return { profileId, profileName, searchParams };
}

export default function UploadsWorkspace() {
  const { profileId, profileName, searchParams } = useUploadContext();
  const router = useRouter();
  const startUploadOnceRef = useRef(false);
  const [uploadDrawerOpen, setUploadDrawerOpen] = useState(false);
  const [uploadDrawerSession, setUploadDrawerSession] = useState(0);
  const [uploadDrawerSource, setUploadDrawerSource] =
    useState<UploadMethod | null>(null);
  const [uploadDrawerInitialFiles, setUploadDrawerInitialFiles] = useState<
    File[] | null
  >(null);
  const [queue, setQueue] = useState<UploadQueueItem[]>([
    {
      id: "seed-1",
      name: "MRI_Results_Lumbar_Spine.pdf",
      size: "5.4 MB",
      progress: 78,
      status: "uploading",
    },
    {
      id: "seed-2",
      name: "Lab_Bloodwork_Q3.jpg",
      size: "2.1 MB",
      progress: 100,
      status: "done",
    },
  ]);
  const [category, setCategory] =
    useState<UploadCategory>("consultation-notes");
  const [provider, setProvider] = useState("");
  const [serviceDate, setServiceDate] = useState("");
  const [notes, setNotes] = useState("");
  const [search, setSearch] = useState("");
  const [methodAnnouncement, setMethodAnnouncement] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | UploadStatus>("all");
  const [categoryFilter, setCategoryFilter] = useState<"all" | UploadCategory>(
    "all",
  );
  const [view, setView] = useState<RecentView>("list");

  const deviceMethod = useMemo(
    () => UPLOAD_METHODS.find((m) => m.id === "device") ?? null,
    [],
  );

  useEffect(() => {
    const interval = window.setInterval(() => {
      setQueue((items) =>
        items.map((item) => {
          if (item.status !== "uploading") return item;
          const progress = Math.min(100, item.progress + 4);
          return {
            ...item,
            progress,
            status: progress >= 100 ? "done" : "uploading",
          };
        }),
      );
    }, 1200);

    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (searchParams.get(UPLOADS_START_FLOW_PARAM) !== "1") {
      startUploadOnceRef.current = false;
      return;
    }
    if (startUploadOnceRef.current) return;
    startUploadOnceRef.current = true;
    setUploadDrawerSource(null);
    setUploadDrawerInitialFiles(null);
    setUploadDrawerSession((n) => n + 1);
    setUploadDrawerOpen(true);
    const next = new URLSearchParams(searchParams.toString());
    next.delete(UPLOADS_START_FLOW_PARAM);
    const path = next.toString()
      ? `${ROUTES.uploads}?${next.toString()}`
      : ROUTES.uploads;
    router.replace(path, { scroll: false });
  }, [router, searchParams]);

  /* ── Derived stats ──────────────────────────────────────────────── */

  const filteredUploads = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return RECENT_UPLOADS.filter((upload) => {
      const matchesStatus =
        statusFilter === "all" || upload.status === statusFilter;
      const matchesCategory =
        categoryFilter === "all" || upload.category === categoryFilter;
      const matchesSearch =
        normalizedSearch.length === 0 ||
        upload.fileName.toLowerCase().includes(normalizedSearch) ||
        upload.profileName.toLowerCase().includes(normalizedSearch) ||
        formatUploadCategory(upload.category)
          .toLowerCase()
          .includes(normalizedSearch);

      return matchesStatus && matchesCategory && matchesSearch;
    });
  }, [categoryFilter, search, statusFilter]);

  const totalUploads = RECENT_UPLOADS.length + queue.length;
  const pendingReview = RECENT_UPLOADS.filter(
    (u) => u.status === "review" || u.status === "error",
  ).length;
  const thisWeek = RECENT_UPLOADS.filter((u) =>
    /today|yesterday|apr 2[4-9]|apr 30/i.test(u.uploadedAt),
  ).length;
  const todayCount = RECENT_UPLOADS.filter((u) =>
    /today/i.test(u.uploadedAt),
  ).length;

  const totalBytes = RECENT_UPLOADS.reduce(
    (acc, u) => acc + parseSizeToBytes(u.size),
    0,
  );
  const queueBytes = queue.reduce(
    (acc, q) => acc + parseSizeToBytes(q.size),
    0,
  );
  const usedBytes = totalBytes + queueBytes;
  const usedGB = usedBytes / (1024 * 1024 * 1024);
  const storageUsedPct = Math.min(
    99,
    Math.max(1, Math.round((usedGB / STORAGE_TOTAL_GB) * 100) || 47),
  );
  const storageUsedLabel =
    usedGB >= 1
      ? `${usedGB.toFixed(1)} GB`
      : `${(usedGB * 1024).toFixed(0)} MB`;

  const categoryCounts = useMemo(() => {
    const counts = Object.fromEntries(
      CATEGORY_OPTIONS.map((option) => [option.value, 0]),
    ) as Record<UploadCategory, number>;
    for (const upload of RECENT_UPLOADS) {
      counts[upload.category] += 1;
    }
    return counts;
  }, []);

  /* ── Drawer + method actions ───────────────────────────────────── */

  const openUploadRecordDrawer = (
    method: UploadMethod | null,
    initialFiles?: File[],
  ) => {
    setUploadDrawerSource(method);
    setUploadDrawerInitialFiles(initialFiles ?? null);
    setUploadDrawerSession((n) => n + 1);
    setUploadDrawerOpen(true);
  };

  const closeUploadRecordDrawer = () => {
    setUploadDrawerOpen(false);
    setUploadDrawerSource(null);
    setUploadDrawerInitialFiles(null);
  };

  const handleUploadRecordComplete = (
    fileList: File[],
    details: {
      category: UploadCategory;
      provider: string;
      facility: string;
      serviceDate: string;
      notes: string;
      urgencyFlag: string;
    },
  ) => {
    addFiles(fileList);
    setCategory(details.category);
    setProvider(details.provider);
    setServiceDate(details.serviceDate);
    setNotes(details.notes);
  };

  function addFiles(files: FileList | File[]) {
    const nextItems = Array.from(files).map((file, index) => ({
      id: `${Date.now()}-${index}`,
      name: file.name,
      size: formatFileSize(file.size),
      progress: 12,
      status: "uploading" as const,
    }));

    if (nextItems.length === 0) return;
    setQueue((items) => [...nextItems, ...items]);
  }

  function handleDeviceMethodDrop(event: DragEvent<HTMLButtonElement>) {
    event.preventDefault();
    const { valid, errors } = validateUploadFiles(
      Array.from(event.dataTransfer.files),
    );
    if (valid.length) {
      openUploadRecordDrawer(deviceMethod, valid);
    }
    if (errors.length > 0) {
      setMethodAnnouncement(UPLOADS_COPY.uploadRecord.fileValidationPartial);
    }
  }

  function handleUploadMethodSelect(method: UploadMethod) {
    if (method.action === "placeholder") {
      setMethodAnnouncement(`${method.title} is ${method.statusLabel}.`);
      return;
    }

    setMethodAnnouncement(
      `${UPLOADS_COPY.cta.announcementPrefix}: ${method.title}.`,
    );
    openUploadRecordDrawer(method);
  }

  function selectMethodById(id: UploadMethodId) {
    const method = UPLOAD_METHODS.find((m) => m.id === id);
    if (!method) return;
    handleUploadMethodSelect(method);
  }

  function removeQueueItem(id: string) {
    setQueue((items) => items.filter((item) => item.id !== id));
  }

  function handleSuggestedAction(id: string) {
    if (id === "immunization") {
      setCategory("immunization");
      openUploadRecordDrawer(null);
    } else if (id === "ehr") {
      const provider = UPLOAD_METHODS.find((m) => m.id === "provider-response");
      if (provider) handleUploadMethodSelect(provider);
    } else {
      openUploadRecordDrawer(null);
    }
  }

  /* ── Render ─────────────────────────────────────────────────────── */

  return (
    <div className="gap-md mx-auto flex w-full flex-col">
      <UploadRecordDrawer
        open={uploadDrawerOpen}
        onClose={closeUploadRecordDrawer}
        sessionId={uploadDrawerSession}
        sourceMethod={uploadDrawerSource}
        profileId={profileId}
        profileName={profileName}
        initialFiles={uploadDrawerInitialFiles}
        onComplete={handleUploadRecordComplete}
      />

      <p className="sr-only" role="status" aria-live="polite">
        {methodAnnouncement}
      </p>

      <p className="text-muted-foreground mb-1 text-xs font-semibold tracking-[0.16em] uppercase">
        Records vault
      </p>

      <nav
        aria-label="Breadcrumb"
        className="mb-tight gap-sm text-foreground-secondary -mt-2 flex flex-wrap items-center text-sm font-medium"
      >
        <span className="gap-sm flex items-center">
          <span className="text-muted-foreground">Vault</span>
          <span aria-hidden="true" className="text-muted-foreground">
            ›
          </span>
          <span aria-current="page" className="text-foreground font-semibold">
            Uploads
          </span>
          {profileName && (
            <>
              <span aria-hidden="true" className="text-muted-foreground">
                ›
              </span>
              <span className="text-foreground-secondary">{profileName}</span>
            </>
          )}
        </span>
      </nav>

      <div className="gap-xl grid xl:grid-cols-[minmax(0,1fr)_300px]">
        <main className="gap-md flex min-w-0 flex-col">
          <UploadsHeroCard
            profileName={profileName}
            storageUsedPct={storageUsedPct}
            storageUsedLabel={storageUsedLabel}
            storageTotalLabel={STORAGE_TOTAL_LABEL}
            needsReviewCount={pendingReview}
            todayCount={todayCount}
          />

          <UploadsStatsRow
            totalUploads={totalUploads}
            pendingReview={pendingReview}
            thisWeek={thisWeek}
            storageUsedLabel={storageUsedLabel}
            isLive={queue.some((q) => q.status === "uploading")}
          />

          <UploadsQuickActions
            hasProfileContext={Boolean(profileId)}
            onUploadRecord={() => openUploadRecordDrawer(null)}
            onUploadFromDevice={() => selectMethodById("device")}
            onProviderRequest={() => selectMethodById("provider-response")}
            onFamilyMember={() => selectMethodById("family-member")}
            onEmailForward={() => selectMethodById("email-forward")}
          />

          <UploadMethodsCard
            methods={UPLOAD_METHODS}
            profileName={profileName}
            onSelect={handleUploadMethodSelect}
            onDeviceDrop={handleDeviceMethodDrop}
          />

          <UploadQueueCard queue={queue} onRemove={removeQueueItem} />

          <DocumentDetailsCard
            category={category}
            provider={provider}
            serviceDate={serviceDate}
            notes={notes}
            onCategoryChange={setCategory}
            onProviderChange={setProvider}
            onServiceDateChange={setServiceDate}
            onNotesChange={setNotes}
          />

          <RecentUploadsCard
            uploads={filteredUploads}
            view={view}
            search={search}
            statusFilter={statusFilter}
            categoryFilter={categoryFilter}
            onViewChange={setView}
            onSearchChange={setSearch}
            onSearchClear={() => setSearch("")}
            onStatusFilterChange={setStatusFilter}
            onCategoryFilterChange={setCategoryFilter}
          />
        </main>

        <aside
          aria-label="Uploads activity and tools"
          className="gap-md flex min-w-0 flex-col xl:sticky xl:top-[calc(var(--protected-topnav-height,4rem)+1rem)] xl:self-start"
        >
          <UploadsSidebar
            storageUsedLabel={storageUsedLabel}
            storageTotalLabel={STORAGE_TOTAL_LABEL}
            categoryCounts={categoryCounts}
            onSuggestedAction={handleSuggestedAction}
          />
        </aside>
      </div>
    </div>
  );
}
