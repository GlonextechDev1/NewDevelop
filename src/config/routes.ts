export const ROUTES = {
  home: "/",

  // Auth
  login: "/login",
  register: "/register",
  forgotPassword: "/forgot-password",

  // Protected
  dashboard: "/dashboard",
  familyVault: "/family-vault",
  familyVaultProfile: (profileId: string) => `/family-vault/${profileId}`,
  /** @param sectionId must match a registry id (e.g. health-basics). */
  familyVaultProfileSection: (profileId: string, sectionId: string) =>
    `/family-vault/${profileId}/${sectionId}`,
  /** Placeholder destination for a future guardian → independent handover (PD-940). */
  familyVaultProfileIndependentTransfer: (profileId: string) =>
    `/family-vault/${profileId}/independent-transfer`,
  familyVaultUiStandards: "/family-vault/ui-standards",
  familyVaultUiStandardsScreen: (screenId: string) =>
    `/family-vault/ui-standards/${screenId}`,
  uploads: "/uploads",
  incomingVault: "/incoming-vault",
  timeline: "/timeline",
  requests: "/requests",
  requestDetail: (requestId: string) => `/requests/${requestId}`,
  shares: "/shares",
  providers: "/providers",
  prescriptions: "/prescriptions",
  insurance: "/insurance",
  settings: "/settings",
  help: "/help",

  // Public
  providerUpload: (token: string) => `/provider-upload/${token}`,

  // Admin
  admin: "/admin",
} as const;

/**
 * When set to `1` on `/uploads`, the page opens the upload record intake
 * drawer. Removed client-side after handling so refresh does not re-open
 * (PD-997).
 */
export const UPLOADS_START_FLOW_PARAM = "startUpload" as const;

/**
 * Build `/uploads` with common query parameters. Set `startUpload: true` for
 * primary "add/upload" CTAs (dashboard, profile hero, family vault, etc.).
 */
export function uploadsHref(options?: {
  profileId?: string | null;
  profileName?: string | null;
  /** Legacy: some entry points use `profile` (CreateProfileWizard). */
  profile?: string | null;
  startUpload?: boolean;
  filter?: string;
  type?: string;
  template?: string;
}): string {
  const p = new URLSearchParams();
  if (options?.profileId) p.set("profileId", options.profileId);
  if (options?.profileName) p.set("profileName", options.profileName);
  if (options?.profile) p.set("profile", options.profile);
  if (options?.startUpload) p.set(UPLOADS_START_FLOW_PARAM, "1");
  if (options?.filter) p.set("filter", options.filter);
  if (options?.type) p.set("type", options.type);
  if (options?.template) p.set("template", options.template);
  const q = p.toString();
  return q ? `${ROUTES.uploads}?${q}` : ROUTES.uploads;
}
