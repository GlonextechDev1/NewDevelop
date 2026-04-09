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
  uploads: "/uploads",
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

