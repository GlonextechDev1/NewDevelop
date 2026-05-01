import {
  BadgeCheck,
  Building2,
  Camera,
  CloudUpload,
  ClipboardList,
  FileArchive,
  FileImage,
  FileText,
  Hospital,
  type LucideIcon,
  Mail,
  Microscope,
  Pill,
  ReceiptText,
  Scissors,
  Send,
  ShieldCheck,
  Syringe,
  UsersRound,
} from "lucide-react";

export type UploadCategory =
  | "consultation-notes"
  | "prescription"
  | "lab-results"
  | "imaging"
  | "admission-discharge"
  | "procedure-surgery"
  | "immunization"
  | "referral-letter"
  | "insurance"
  | "invoice-billing"
  | "medical-aid-authorization"
  | "clinical-note";

export type UploadStatus = "uploading" | "done" | "review" | "error";
export type UploadUrgencyFlag = "none" | "needs-review";
export type UploadMethodId =
  | "device"
  | "scan"
  | "provider-response"
  | "family-member"
  | "email-forward";
export type UploadMethodAction =
  | "file-picker"
  | "provider-intake"
  | "family-intake"
  | "placeholder";

export interface UploadMethod {
  id: UploadMethodId;
  title: string;
  eyebrow: string;
  description: string;
  ctaLabel: string;
  statusLabel: string;
  action: UploadMethodAction;
  icon: LucideIcon;
  tone: string;
  featured?: boolean;
}

export interface RecentUpload {
  id: string;
  fileName: string;
  profileName: string;
  category: UploadCategory;
  status: UploadStatus;
  uploadedAt: string;
  size: string;
  icon: LucideIcon;
}

export interface UploadCategoryOption {
  value: UploadCategory;
  label: string;
  description: string;
  icon: LucideIcon;
  tone: string;
}

export const UPLOADS_COPY = {
  page: {
    kicker: "Records",
    title: "Uploads",
    description:
      "Securely transfer medical records, imaging, prescriptions, and lab results into your private health vault.",
  },
  header: {
    badge: "Secure intake hub",
    title: "Uploads",
    description:
      "Add clinical records, review recent activity, and route documents into the right health archive.",
    uploadCta: "Upload Record",
    bulkUpload: "Bulk Upload",
    bulkStatus: "Coming soon",
    searchLabel: "Search uploads from the page header",
    statusLabel: "Filter uploads by status from the page header",
    categoryLabel: "Filter uploads by category from the page header",
    activeQueueLabel: "Active queue",
    archiveLabel: "Archive preview",
  },
  cta: {
    title: "Start a secure upload",
    body: "Choose a source, add record details, and track each file through the intake queue.",
    button: "Choose files",
    methodsLabel: "Supported upload methods",
    activeBadge: "Available now",
    placeholderBadge: "Coming soon",
    placeholderHelp:
      "Use an available upload path while this method is prepared.",
    announcementPrefix: "Upload method selected",
  },
  details: {
    title: "Document details",
    description:
      "Add context now so the record is easier to find in the health archive later.",
    categoryLabel: "Document category",
    providerLabel: "Provider name (optional)",
    facilityLabel: "Facility name (optional)",
    dateLabel: "Date of service",
    notesLabel: "Additional notes (optional)",
    urgencyLabel: "Urgency flag placeholder",
  },
  queue: {
    title: "Active queue",
    empty: "No active uploads yet. Drag files here or browse to begin.",
  },
  recent: {
    title: "Recent uploads",
    description: "Review documents recently added to the vault.",
    searchPlaceholder: "Search uploads, providers, or profiles...",
  },
  archive: {
    title: "Enter health archive",
    body: "Jump from upload intake to the clinical record library for this profile.",
    genericBody:
      "Open Family Vault to choose a profile and review their medical records.",
    cta: "Open archive",
  },
  security: {
    title: "Vault security protocol",
    points: [
      "End-to-end encryption active",
      "Identity verified",
      "Files scanned before archive entry",
    ],
    cta: "Initialize secure upload",
    footer: "By uploading, you agree to private vault handling rules.",
  },
  bestResults: {
    eyebrow: "Best results",
    title: "Help your records stay readable",
    description:
      "Small upload choices make records easier to review, search, and share later.",
    tips: [
      {
        title: "Use clear scans or photos",
        body: "Keep the page flat, well lit, and in focus before adding it to the vault.",
      },
      {
        title: "Keep one document type together",
        body: "Upload labs, prescriptions, insurance cards, or notes as separate groups when you can.",
      },
      {
        title: "Include every page",
        body: "Add the front and back of cards, multi-page summaries, and any attached result pages.",
      },
      {
        title: "Avoid cropped text",
        body: "Make sure names, dates, provider details, and page edges are visible.",
      },
    ],
    footer:
      "You can still upload imperfect records. These tips just help the vault process them cleanly.",
  },
  /** Guided upload record drawer (PD-993) */
  uploadRecord: {
    title: "Upload a record",
    description:
      "A guided flow: confirm profile, add files, choose a category, add details, then review and send to the upload queue (PD-1002).",
    stepProfile: "Profile",
    stepFiles: "Files",
    stepCategorize: "Category",
    stepMetadata: "Details",
    stepDetails: "Details",
    stepReview: "Review",
    profileStepIntro:
      "Confirm where this upload should land. The vault uses this to file records in the right health archive.",
    profileSelectedLabel: "This upload is for",
    profileGeneralIntake:
      "No family profile in context. Files will go to the general intake queue. You can assign them later from the main Uploads page or open Family Vault to pick a profile first.",
    profileViewFamilyVault: "Open Family Vault",
    profileViewProfile: "View this profile",
    categorizeStepHelp:
      "Choose the type that best matches the documents. This powers search and the medical records layout.",
    metadataStepHelp:
      "Add optional provider, facility, date, notes, or urgency context. Skip anything you do not know yet.",
    back: "Back",
    next: "Continue",
    addFiles: "Browse files",
    startUpload: "Start secure upload",
    dropLabel: "Drop files here or browse from your device",
    dropActiveLabel: "Release to add files to this upload",
    /** Native `title` on browse / drop target for quick reference (PD-1005) */
    fileQuickHint:
      "Types: PDF, JPEG, PNG, DICOM, ZIP. Max 50MB per file. Drag, drop, or use Browse files.",
    fileHelp:
      "Supported: PDF, JPG, PNG, DICOM, or ZIP, up to 50MB per file. Drag in or use Browse files.",
    multipleFilesTitle: "Multiple files",
    multipleFilesHelp:
      "You can add more than one file now. Bulk archive review and grouped submissions are prepared as a placeholder.",
    selectedFilesCount: (count: number) =>
      `${count} selected file${count === 1 ? "" : "s"}`,
    detailsHelp:
      "Add context so this record is easy to find later in the health archive. You can edit these in the right panel after upload too.",
    reviewHelp:
      "Confirm the files and context, then we will add them to the active upload queue and begin intake.",
    noFiles: "Add at least one valid file to continue.",
    fileListHeading: "Selected files",
    reviewHeading: "Review and confirm",
    reviewSummary: "Intake context",
    removeFile: "Remove",
    fileValidationPartial:
      "Some files were not added. Fix or remove the issues and try again.",
    /** Step validation copy (PD-1004) */
    validation: {
      serviceDateInvalid:
        "Use a real calendar date, or clear the field if the visit date is unknown.",
      formatNotesTooLong: (max: number, current: number) =>
        `Notes must be at most ${max} characters (current: ${current.toLocaleString()}).`,
    },
    /** Aria label for the file drop + browse region (PD-998) */
    a11yDropzoneLabel: "Add files by dropping them here or using Browse files",
    /** `aria-label` on the stepper list */
    a11yStepperLabel: "Upload record steps",
    /** Contextual help — PD-999 / PD-1005 (per-step guidance) */
    help: {
      profileTitle: "How profile context works",
      profileTips: [
        "The vault uses this to show uploads under the right person or household when you or your care team look them up later.",
        "With no family profile in context, files join the general intake list first. You can assign or move them from the main Uploads page, or use Family Vault to pick a person before you upload.",
        "Use a link in the card when you need to double-check a profile or open Family Vault without leaving the flow.",
      ],
      filesTitle: "Tips for this step",
      filesTips: [
        "You can add more files on this step before you continue, or return here from a later step.",
        "Clear photos of paper records and exported PDFs from your portal both work well.",
        "If a file is rejected, you will see why. Remove it or try a different export.",
      ],
      categorizeCalloutTitle: "Choosing a document type",
      categorizeTips: [
        "When in doubt, pick the type you would use to find this file in a year (lab work vs. imaging vs. a visit or letter).",
        '"Clinical note" includes discharge summaries and referral letters; "Prescription" covers medication printouts; "Insurance" is for plan cards, authorizations, and benefit statements.',
        "You can still change the category in the right-hand document details on Uploads after the file is in the queue.",
      ],
      detailsTitle: "Why we ask for these details",
      detailsBody:
        "Context travels with the file in your vault, but every field on this step is optional. Add what you know now and continue when you are ready.",
      detailsTipsTitle: "Hints for each field",
      categoryHint:
        "Pick the type that best matches the document. This powers filters and the health archive.",
      providerHint:
        "Clinician, care team, lab reviewer, or provider named on the report.",
      facilityHint:
        "Hospital, clinic, lab, pharmacy, imaging centre, or portal source.",
      serviceDateHint:
        "The visit, draw, or study date. Approximate is fine; leave blank if unknown.",
      notesHint:
        "Short labels help your future self: e.g. “pre-op” or “new medication list”.",
      urgencyHint:
        "Placeholder only for now. Mark when this document may need faster review later.",
      reviewTitle: "What happens next",
      reviewBody:
        "We add the files to your active upload queue with the context you entered, using the same secure intake as the rest of the vault. You can go Back to adjust files or details.",
      reviewTips: [
        "If something does not look right, use Back to return to the step you need. Nothing is added to the queue until you start the secure upload below.",
        "The active upload queue on this page is where you can watch intake and add more context while files process.",
      ],
    },
  },
} as const;

/** Screen reader announcement when the upload flow step changes (PD-998). */
export function formatUploadRecordStepAnnouncement(
  oneBased: number,
  total: number,
  stepLabel: string,
): string {
  return `Step ${oneBased} of ${total}, ${stepLabel}`;
}

export const UPLOAD_MAX_BYTES = 50 * 1024 * 1024;

/** Notes field limit for upload record metadata (PD-1004). */
export const UPLOAD_NOTES_MAX_CHARS = 2000;

export const UPLOAD_ALLOWED_EXTENSIONS = [
  ".pdf",
  ".jpg",
  ".jpeg",
  ".png",
  ".dcm",
  ".dicom",
  ".zip",
] as const;

export const UPLOAD_METHODS: UploadMethod[] = [
  {
    id: "device",
    title: "Upload from device",
    eyebrow: "Fastest path",
    description:
      "Choose PDFs, imaging, photos, or zipped records from this device.",
    ctaLabel: "Choose files",
    statusLabel: "Available now",
    action: "file-picker",
    icon: CloudUpload,
    tone: "bg-secondary/10 text-secondary ring-secondary/15",
    featured: true,
  },
  {
    id: "scan",
    title: "Scan / photo capture",
    eyebrow: "Mobile-ready",
    description:
      "Capture paper records as images, then review before archive entry.",
    ctaLabel: "Use photo upload",
    statusLabel: "Web placeholder",
    action: "placeholder",
    icon: Camera,
    tone: "bg-primary/10 text-primary ring-primary/15",
  },
  {
    id: "provider-response",
    title: "Upload provider response",
    eyebrow: "Clinical inbox",
    description:
      "Add documents received from a care team, request, or provider portal.",
    ctaLabel: "Add response",
    statusLabel: "Available now",
    action: "provider-intake",
    icon: Building2,
    tone: "bg-trust/10 text-trust ring-trust/15",
  },
  {
    id: "family-member",
    title: "Upload to family member",
    eyebrow: "Profile-specific",
    description:
      "Attach records directly to the selected family member intake context.",
    ctaLabel: "Upload for profile",
    statusLabel: "Profile-aware",
    action: "family-intake",
    icon: UsersRound,
    tone: "bg-accent/20 text-secondary ring-accent/30",
  },
  {
    id: "email-forward",
    title: "Add from email",
    eyebrow: "Future channel",
    description:
      "Forwarded documents will appear here once email intake is enabled.",
    ctaLabel: "Coming soon",
    statusLabel: "Future placeholder",
    action: "placeholder",
    icon: Mail,
    tone: "bg-warning/10 text-warning ring-warning/15",
  },
];

export const CATEGORY_OPTIONS: UploadCategoryOption[] = [
  {
    value: "consultation-notes",
    label: "Consultation Notes",
    description: "Visit summaries, doctor notes, and care instructions.",
    icon: ClipboardList,
    tone: "bg-primary/10 text-primary ring-primary/15",
  },
  {
    value: "prescription",
    label: "Prescription",
    description: "Medication scripts, repeats, and pharmacy records.",
    icon: Pill,
    tone: "bg-secondary/10 text-secondary ring-secondary/15",
  },
  {
    value: "lab-results",
    label: "Lab Results",
    description: "Bloodwork, pathology, cultures, and diagnostic panels.",
    icon: Microscope,
    tone: "bg-accent/20 text-secondary ring-accent/30",
  },
  {
    value: "imaging",
    label: "Imaging / Radiology",
    description: "X-rays, MRI, CT, ultrasound, and radiology reports.",
    icon: FileImage,
    tone: "bg-trust/10 text-trust ring-trust/15",
  },
  {
    value: "admission-discharge",
    label: "Admission / Discharge",
    description: "Hospital admission notes and discharge summaries.",
    icon: Hospital,
    tone: "bg-primary/10 text-primary ring-primary/15",
  },
  {
    value: "procedure-surgery",
    label: "Procedure / Surgery",
    description: "Operation notes, procedure reports, and post-op plans.",
    icon: Scissors,
    tone: "bg-secondary/10 text-secondary ring-secondary/15",
  },
  {
    value: "immunization",
    label: "Immunization",
    description: "Vaccination cards, boosters, and immunization history.",
    icon: Syringe,
    tone: "bg-[#e1f5ee] text-[#0f6e56] ring-[#0f6e56]/15",
  },
  {
    value: "referral-letter",
    label: "Referral Letter",
    description: "Specialist referrals, motivation letters, and requests.",
    icon: Send,
    tone: "bg-[#e6f1fb] text-[#185fa5] ring-[#185fa5]/15",
  },
  {
    value: "insurance",
    label: "Insurance / Claim Document",
    description: "Plan documents, claims, benefit letters, and cards.",
    icon: ShieldCheck,
    tone: "bg-warning/10 text-warning ring-warning/15",
  },
  {
    value: "invoice-billing",
    label: "Invoice / Billing",
    description: "Invoices, receipts, statements, and payment records.",
    icon: ReceiptText,
    tone: "bg-[#faeeda] text-[#854f0b] ring-[#854f0b]/15",
  },
  {
    value: "medical-aid-authorization",
    label: "Medical Aid Authorization",
    description: "Pre-authorizations, approvals, and scheme decisions.",
    icon: BadgeCheck,
    tone: "bg-[#e1f5ee] text-[#0f6e56] ring-[#0f6e56]/15",
  },
  {
    value: "clinical-note",
    label: "General Medical Record",
    description: "Any medical document that does not fit another category.",
    icon: FileText,
    tone: "bg-border/20 text-foreground-secondary ring-border/40",
  },
];

export const RECENT_UPLOADS: RecentUpload[] = [
  {
    id: "recent-1",
    fileName: "MRI_Results_Lumbar_Spine.pdf",
    profileName: "Sophia",
    category: "imaging",
    status: "done",
    uploadedAt: "Today",
    size: "5.4 MB",
    icon: FileImage,
  },
  {
    id: "recent-2",
    fileName: "Lab_Bloodwork_Q3.jpg",
    profileName: "Margaret",
    category: "lab-results",
    status: "review",
    uploadedAt: "Yesterday",
    size: "2.1 MB",
    icon: Microscope,
  },
  {
    id: "recent-3",
    fileName: "Medical_Aid_Card.pdf",
    profileName: "Daniel",
    category: "insurance",
    status: "done",
    uploadedAt: "Apr 24",
    size: "870 KB",
    icon: ShieldCheck,
  },
  {
    id: "recent-4",
    fileName: "Discharge_Summary.pdf",
    profileName: "You",
    category: "clinical-note",
    status: "error",
    uploadedAt: "Apr 21",
    size: "1.8 MB",
    icon: FileText,
  },
  {
    id: "recent-5",
    fileName: "Prescription_Archive.zip",
    profileName: "Sophia",
    category: "prescription",
    status: "done",
    uploadedAt: "Apr 19",
    size: "4.2 MB",
    icon: FileArchive,
  },
];

export function formatUploadCategory(category: UploadCategory): string {
  return (
    CATEGORY_OPTIONS.find((item) => item.value === category)?.label ?? category
  );
}

function getFileExtensionLower(name: string): string {
  const i = name.lastIndexOf(".");
  return i >= 0 ? name.slice(i).toLowerCase() : "";
}

/** Validates file type and size for upload intake (PD-995). */
export function validateUploadFiles(files: File[]): {
  valid: File[];
  errors: string[];
} {
  const allowed = new Set<string>(UPLOAD_ALLOWED_EXTENSIONS);
  const valid: File[] = [];
  const errors: string[] = [];

  for (const file of files) {
    if (file.size > UPLOAD_MAX_BYTES) {
      errors.push(
        `"${file.name}" is larger than ${(UPLOAD_MAX_BYTES / (1024 * 1024)).toFixed(0)}MB.`,
      );
      continue;
    }
    const ext = getFileExtensionLower(file.name);
    if (!allowed.has(ext)) {
      const allowedList = (UPLOAD_ALLOWED_EXTENSIONS as readonly string[]).join(
        ", ",
      );
      errors.push(
        `"${file.name}" is not a supported type. Allowed: ${allowedList}.`,
      );
      continue;
    }
    valid.push(file);
  }

  return { valid, errors };
}

function isValidIsoDateString(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const y = Number(value.slice(0, 4));
  const mo = Number(value.slice(5, 7));
  const d = Number(value.slice(8, 10));
  if (!Number.isInteger(y) || !Number.isInteger(mo) || !Number.isInteger(d))
    return false;
  const dt = new Date(Date.UTC(y, mo - 1, d));
  return (
    dt.getUTCFullYear() === y &&
    dt.getUTCMonth() === mo - 1 &&
    dt.getUTCDate() === d
  );
}

export type UploadRecordMetadataFieldErrors = Partial<{
  serviceDate: string;
  notes: string;
}>;

/**
 * Client-side validation for the upload record metadata step (PD-1004).
 * Service date is optional; provider is required; notes length is capped.
 */
export function validateUploadRecordMetadata(input: {
  serviceDate: string;
  notes: string;
}): { ok: true } | { ok: false; errors: UploadRecordMetadataFieldErrors } {
  const v = UPLOADS_COPY.uploadRecord.validation;
  const errors: UploadRecordMetadataFieldErrors = {};
  if (
    input.serviceDate.trim() !== "" &&
    !isValidIsoDateString(input.serviceDate)
  ) {
    errors.serviceDate = v.serviceDateInvalid;
  }
  if (input.notes.length > UPLOAD_NOTES_MAX_CHARS) {
    errors.notes = v.formatNotesTooLong(
      UPLOAD_NOTES_MAX_CHARS,
      input.notes.length,
    );
  }
  return Object.keys(errors).length === 0
    ? { ok: true }
    : { ok: false, errors };
}
