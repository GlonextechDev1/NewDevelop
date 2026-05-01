"use client";

import {
  CloudUpload,
  FileText,
  ListChecks,
  Tag,
  UserCircle,
} from "lucide-react";
import {
  type ChangeEvent,
  type DragEvent,
  type KeyboardEvent,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import { Button } from "@/components/ui/Button";
import { Drawer } from "@/components/ui/Drawer";
import {
  type StepDefinition,
  StepProgress,
} from "@/components/ui/StepProgress";

import {
  UploadCategorizeStep,
  UploadFilesStep,
  UploadMetadataStep,
  UploadProfileStep,
  UploadReviewStep,
  UploadSuccessStep,
} from "./steps";
import { UPLOAD_PROFILE_OPTIONS } from "./steps/UploadProfileStep";
import {
  formatUploadRecordStepAnnouncement,
  type UploadCategory,
  type UploadMethod,
  type UploadRecordMetadataFieldErrors,
  type UploadUrgencyFlag,
  UPLOADS_COPY,
  validateUploadFiles,
  validateUploadRecordMetadata,
} from "./uploads-copy";
import {
  type UploadFlowStepIndex,
  useUploadFlowStepper,
} from "./useUploadFlowStepper";

export interface UploadRecordDrawerProps {
  open: boolean;
  onClose: () => void;
  /** Increments each open so the flow resets predictably. */
  sessionId: number;
  sourceMethod: UploadMethod | null;
  profileId: string | null;
  profileName: string | null;
  initialFiles: File[] | null;
  onComplete: (
    files: File[],
    details: {
      category: UploadCategory;
      provider: string;
      facility: string;
      serviceDate: string;
      notes: string;
      urgencyFlag: UploadUrgencyFlag;
    },
  ) => void;
}

export default function UploadRecordDrawer({
  open,
  onClose,
  sessionId,
  sourceMethod,
  profileId,
  profileName,
  initialFiles,
  onComplete,
}: UploadRecordDrawerProps) {
  const fileInputId = useId();
  const fieldBaseId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const categoryId = `${fieldBaseId}-category`;
  const categoryHintId = `${fieldBaseId}-cat-hint`;
  const providerId = `${fieldBaseId}-provider`;
  const providerHintId = `${fieldBaseId}-prov-hint`;
  const facilityId = `${fieldBaseId}-facility`;
  const facilityHintId = `${fieldBaseId}-facility-hint`;
  const serviceDateId = `${fieldBaseId}-svc`;
  const serviceDateHintId = `${fieldBaseId}-svc-hint`;
  const serviceDateErrorId = `${fieldBaseId}-svc-err`;
  const notesId = `${fieldBaseId}-notes`;
  const notesHintId = `${fieldBaseId}-notes-hint`;
  const notesErrorId = `${fieldBaseId}-notes-err`;
  const stepTitleId = useId();
  const stepRegionId = useId();
  const stepHeadingRef = useRef<HTMLHeadingElement>(null);
  const lastStepSession = useRef<{ open: boolean; step: number } | null>(null);
  const lastSessionIdRef = useRef(sessionId);
  const { step, setStep, goToStep, lastStepIndex } = useUploadFlowStepper({
    open,
    sessionId,
  });
  const [files, setFiles] = useState<File[]>([]);
  const [fileRejectionErrors, setFileRejectionErrors] = useState<string[]>([]);
  const [filesStepError, setFilesStepError] = useState<string | null>(null);
  const [metadataFieldErrors, setMetadataFieldErrors] =
    useState<UploadRecordMetadataFieldErrors>({});
  const [selectedProfileId, setSelectedProfileId] = useState<string | null>(
    null,
  );
  const [category, setCategory] =
    useState<UploadCategory>("consultation-notes");
  const [provider, setProvider] = useState("");
  const [facility, setFacility] = useState("");
  const [serviceDate, setServiceDate] = useState("");
  const [notes, setNotes] = useState("");
  const [urgencyFlag, setUrgencyFlag] = useState<UploadUrgencyFlag>("none");
  const [successFiles, setSuccessFiles] = useState<File[] | null>(null);

  useEffect(() => {
    if (!open) return;
    setFileRejectionErrors([]);
    setFilesStepError(null);
    setMetadataFieldErrors({});
    setSuccessFiles(null);

    if (initialFiles?.length) {
      const { valid, errors } = validateUploadFiles(initialFiles);
      setFiles(valid);
      setFileRejectionErrors(errors);
    } else {
      setFiles([]);
    }

    const initialProfile =
      (profileId
        ? UPLOAD_PROFILE_OPTIONS.find((profile) => profile.id === profileId)
        : null) ??
      (profileName
        ? UPLOAD_PROFILE_OPTIONS.find((profile) => profile.name === profileName)
        : null) ??
      null;

    setSelectedProfileId(initialProfile?.id ?? null);
    setCategory("consultation-notes");
    setProvider("");
    setFacility("");
    setServiceDate("");
    setNotes("");
    setUrgencyFlag("none");

    if (sourceMethod?.id === "provider-response") {
      setCategory("consultation-notes");
      setProvider("Provider response");
      setFacility("");
      setNotes("Record received from provider response intake.");
    } else if (sourceMethod?.id === "family-member" && initialProfile) {
      setCategory("clinical-note");
      setNotes(`Upload prepared for ${initialProfile.name}'s profile.`);
    }
  }, [open, sessionId, sourceMethod, profileId, profileName, initialFiles]);

  useLayoutEffect(() => {
    if (!open) {
      lastStepSession.current = null;
      return;
    }
    if (lastSessionIdRef.current !== sessionId) {
      lastSessionIdRef.current = sessionId;
      lastStepSession.current = { open, step };
      return;
    }
    const prev = lastStepSession.current;
    if (prev && prev.open && prev.step !== step) {
      stepHeadingRef.current?.focus();
    }
    lastStepSession.current = { open, step };
  }, [open, step, sessionId]);

  const steps: StepDefinition[] = [
    {
      id: "profile",
      label: UPLOADS_COPY.uploadRecord.stepProfile,
      icon: UserCircle,
      description: "Who",
    },
    {
      id: "files",
      label: UPLOADS_COPY.uploadRecord.stepFiles,
      icon: CloudUpload,
      description: "Add files",
    },
    {
      id: "categorize",
      label: UPLOADS_COPY.uploadRecord.stepCategorize,
      icon: Tag,
      description: "Type",
    },
    {
      id: "metadata",
      label: UPLOADS_COPY.uploadRecord.stepMetadata,
      icon: FileText,
      description: "Context",
    },
    {
      id: "review",
      label: UPLOADS_COPY.uploadRecord.stepReview,
      icon: ListChecks,
      description: "Submit",
    },
  ];

  function addIncomingFilesList(next: FileList | File[]) {
    const list = Array.from(next);
    if (list.length === 0) return;
    const { valid, errors } = validateUploadFiles(list);
    setFiles((current) => {
      const merged = [...current, ...valid];
      const uniques: File[] = [];
      const seen = new Set<string>();
      for (const f of merged) {
        const k = `${f.name}-${f.size}`;
        if (seen.has(k)) continue;
        seen.add(k);
        uniques.push(f);
      }
      return uniques;
    });
    if (valid.length > 0) {
      setFilesStepError(null);
    }
    setFileRejectionErrors((prev) => [...new Set([...prev, ...errors])]);
  }

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    if (event.target.files) addIncomingFilesList(event.target.files);
    event.target.value = "";
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    addIncomingFilesList(event.dataTransfer.files);
  }

  function handleDropZoneKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    inputRef.current?.click();
  }

  function handleRemoveFile(index: number) {
    setFiles((current) => current.filter((_, i) => i !== index));
  }

  function goNext() {
    if (step === 1 && files.length === 0) {
      setFilesStepError(UPLOADS_COPY.uploadRecord.noFiles);
      return;
    }
    if (step === 3) {
      const result = validateUploadRecordMetadata({
        serviceDate,
        notes,
      });
      if (!result.ok) {
        setMetadataFieldErrors(result.errors);
        return;
      }
      setMetadataFieldErrors({});
    }
    if (step < lastStepIndex) {
      setStep((s) => (s + 1) as UploadFlowStepIndex);
    }
  }

  function goBack() {
    if (step > 0) {
      setStep((s) => (s - 1) as UploadFlowStepIndex);
    }
  }

  function handleReviewEditStep(
    target: "profile" | "files" | "categorize" | "metadata",
  ) {
    const targetIndexByStep = {
      profile: 0,
      files: 1,
      categorize: 2,
      metadata: 3,
    } satisfies Record<typeof target, UploadFlowStepIndex>;

    goToStep(targetIndexByStep[target]);
  }

  function resetUploadFormForAnother() {
    setFiles([]);
    setFileRejectionErrors([]);
    setFilesStepError(null);
    setMetadataFieldErrors({});
    setCategory("consultation-notes");
    setProvider("");
    setFacility("");
    setServiceDate("");
    setNotes("");
    setUrgencyFlag("none");
    setSuccessFiles(null);
    setStep(0);
  }

  function handleComplete() {
    if (files.length === 0) {
      setFilesStepError(UPLOADS_COPY.uploadRecord.noFiles);
      setStep(1);
      return;
    }
    const meta = validateUploadRecordMetadata({
      serviceDate,
      notes,
    });
    if (!meta.ok) {
      setMetadataFieldErrors(meta.errors);
      setStep(3);
      return;
    }
    setMetadataFieldErrors({});
    setSuccessFiles(files);
    onComplete(files, {
      category,
      provider: provider.trim(),
      facility: facility.trim(),
      serviceDate,
      notes,
      urgencyFlag,
    });
  }

  const selectedProfile =
    UPLOAD_PROFILE_OPTIONS.find(
      (profile) => profile.id === selectedProfileId,
    ) ?? null;

  return (
    <Drawer
      open={open}
      onClose={onClose}
      title={UPLOADS_COPY.uploadRecord.title}
      description={UPLOADS_COPY.uploadRecord.description}
      width="lg"
      bodyClassName="p-md sm:p-lg"
    >
      <div className="gap-lg flex min-h-0 flex-col">
        {!successFiles && (
          <div className="pb-xs overflow-x-auto [-webkit-overflow-scrolling:touch]">
            <StepProgress
              steps={steps}
              currentStep={step}
              compact
              listLabel={UPLOADS_COPY.uploadRecord.a11yStepperLabel}
              onStepClick={(index) => {
                if (index < step) {
                  goToStep(index);
                }
              }}
              className="min-w-[min(100%,52rem)]"
            />
          </div>
        )}

        <div
          id={stepRegionId}
          className="min-h-0"
          role="region"
          aria-labelledby={stepTitleId}
        >
          <h2
            id={stepTitleId}
            ref={stepHeadingRef}
            tabIndex={-1}
            className="sr-only focus:outline-none"
          >
            {formatUploadRecordStepAnnouncement(
              step + 1,
              steps.length,
              steps[step]?.label ?? "",
            )}
          </h2>
          {successFiles ? (
            <UploadSuccessStep
              files={successFiles}
              profileId={selectedProfile?.id ?? null}
              profileName={selectedProfile?.name ?? null}
              onUploadAnother={resetUploadFormForAnother}
            />
          ) : null}

          {!successFiles && step === 0 && (
            <UploadProfileStep
              selectedProfileId={selectedProfileId}
              onProfileChange={setSelectedProfileId}
            />
          )}

          {!successFiles && step === 1 && (
            <UploadFilesStep
              fileInputId={fileInputId}
              fileInputRef={inputRef}
              sourceMethod={sourceMethod}
              files={files}
              rejectedFileErrors={fileRejectionErrors}
              filesStepError={filesStepError}
              onFileChange={handleFileChange}
              onDrop={handleDrop}
              onDropZoneKeyDown={handleDropZoneKeyDown}
              onRemoveFile={handleRemoveFile}
              onBrowseClick={() => inputRef.current?.click()}
            />
          )}

          {!successFiles && step === 2 && (
            <UploadCategorizeStep
              categoryId={categoryId}
              categoryHintId={categoryHintId}
              category={category}
              onCategoryChange={setCategory}
            />
          )}

          {!successFiles && step === 3 && (
            <UploadMetadataStep
              providerId={providerId}
              providerHintId={providerHintId}
              facilityId={facilityId}
              facilityHintId={facilityHintId}
              serviceDateId={serviceDateId}
              serviceDateHintId={serviceDateHintId}
              serviceDateErrorId={serviceDateErrorId}
              notesId={notesId}
              notesHintId={notesHintId}
              notesErrorId={notesErrorId}
              provider={provider}
              facility={facility}
              serviceDate={serviceDate}
              notes={notes}
              urgencyFlag={urgencyFlag}
              fieldErrors={metadataFieldErrors}
              onProviderChange={setProvider}
              onFacilityChange={setFacility}
              onServiceDateChange={(v) => {
                setServiceDate(v);
                setMetadataFieldErrors((e) => {
                  if (!e.serviceDate) return e;
                  const { serviceDate: _s, ...rest } = e;
                  return rest;
                });
              }}
              onNotesChange={(v) => {
                setNotes(v);
                setMetadataFieldErrors((e) => {
                  if (!e.notes) return e;
                  const { notes: _n, ...rest } = e;
                  return rest;
                });
              }}
              onUrgencyFlagChange={setUrgencyFlag}
            />
          )}

          {!successFiles && step === 4 && (
            <UploadReviewStep
              profileName={selectedProfile?.name ?? null}
              profileRelationship={selectedProfile?.relationship}
              category={category}
              provider={provider}
              facility={facility}
              serviceDate={serviceDate}
              notes={notes}
              urgencyFlag={urgencyFlag}
              files={files}
              onEditStep={handleReviewEditStep}
            />
          )}
        </div>

        {!successFiles && (
          <div className="gap-sm border-border/50 pt-md flex flex-col border-t sm:flex-row sm:items-center sm:justify-between">
            <div className="gap-sm flex">
              {step > 0 && (
                <Button type="button" variant="secondary" onClick={goBack}>
                  {UPLOADS_COPY.uploadRecord.back}
                </Button>
              )}
            </div>
            <div className="gap-sm flex w-full flex-col sm:w-auto sm:flex-row">
              {step < lastStepIndex && (
                <Button
                  type="button"
                  className="min-h-11 w-full sm:w-auto"
                  onClick={goNext}
                >
                  {UPLOADS_COPY.uploadRecord.next}
                </Button>
              )}
              {step === lastStepIndex && (
                <Button
                  type="button"
                  className="min-h-11 w-full sm:w-auto"
                  onClick={handleComplete}
                  leftIcon={CloudUpload}
                >
                  {UPLOADS_COPY.uploadRecord.startUpload}
                </Button>
              )}
            </div>
          </div>
        )}
      </div>
    </Drawer>
  );
}
