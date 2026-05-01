import { AlertCircle, CheckCircle2, FileText, Info } from "lucide-react";

import {
  FamilyVaultTextarea,
  FamilyVaultTextField,
} from "@/components/family-vault";
import FamilyVaultStandardsShell from "@/components/family-vault/FamilyVaultStandardsShell";
import { Badge } from "@/components/ui/Badge";
import { Card, CardContent } from "@/components/ui/Card";

const FIELD_STATES = [
  {
    title: "Neutral guidance",
    description: "Keep helper copy short and concrete before the user commits.",
    icon: Info,
    className: "bg-secondary/10 text-secondary ring-secondary/15",
  },
  {
    title: "Actionable error",
    description: "Explain what is wrong and how to repair it in the same line.",
    icon: AlertCircle,
    className: "bg-error/10 text-error ring-error/15",
  },
  {
    title: "Positive confirmation",
    description: "Use sparingly when the field unlocks confidence or progress.",
    icon: CheckCircle2,
    className: "bg-trust/10 text-trust ring-trust/15",
  },
] as const;

export default function FamilyVaultValidationStandardsPage() {
  return (
    <FamilyVaultStandardsShell activeId="validation">
      <div className="flex flex-col gap-xl">
        <Card className="overflow-hidden border-error/10 bg-gradient-to-br from-card via-card to-surface-mint/60">
          <CardContent className="grid gap-lg p-lg lg:grid-cols-[minmax(0,1fr)_320px] lg:p-xl">
            <div className="flex flex-col justify-center gap-md">
              <Badge variant="trust" dot className="w-fit">
                PD-949 foundation
              </Badge>
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-foreground">
                  Clear fields, calm recovery
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-foreground-secondary">
                  Family Vault forms should make the next best action obvious:
                  explain the field before entry, point to one repair when invalid,
                  and keep optional health details pressure-free.
                </p>
              </div>
            </div>
            <div className="rounded-3xl border border-border/70 bg-card/80 p-md shadow-sm">
              <div className="flex items-center gap-sm">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-error/10 text-error ring-1 ring-error/15">
                  <FileText size={30} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">
                    Validation contract
                  </p>
                  <p className="text-sm font-semibold text-foreground">
                    Label + hint + exact error + recovery path
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-lg lg:grid-cols-[minmax(0,1fr)_320px]">
          <Card>
            <CardContent className="flex flex-col gap-lg p-lg">
              <div>
                <h2 className="text-lg font-bold text-foreground">
                  Field-state examples
                </h2>
                <p className="mt-1 text-sm text-foreground-secondary">
                  The create-profile wizard now shares this field chrome for
                  text inputs, including `aria-invalid`, described-by wiring,
                  icon-led helper text, and `role=&quot;alert&quot;` errors.
                </p>
              </div>

              <div className="grid gap-md sm:grid-cols-2">
                <FamilyVaultTextField
                  id="validation-first-name"
                  label="First name"
                  required
                  value="Sophia"
                  readOnly
                  success="Ready to use on cards and records."
                />
                <FamilyVaultTextField
                  id="validation-id-number"
                  label="ID / Passport number"
                  value="920101500908"
                  readOnly
                  error="SA ID numbers are exactly 13 digits — for passports, include letters"
                  hint="Encrypted and only visible to you."
                />
                <FamilyVaultTextField
                  id="validation-provider"
                  label="Primary care provider"
                  optional
                  value=""
                  readOnly
                  placeholder="e.g. Dr Naidoo"
                  hint="Add a doctor, clinic, or practice name if you have it."
                />
                <FamilyVaultTextarea
                  id="validation-notes"
                  label="Health notes"
                  optional
                  value="Asthma plan kept with school nurse."
                  readOnly
                  rows={3}
                  hint="Use short facts that help another caregiver understand context."
                />
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-md">
            {FIELD_STATES.map((state) => {
              const Icon = state.icon;
              return (
                <Card key={state.title} className="border-border/70">
                  <CardContent className="flex gap-sm p-md">
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ring-1 ${state.className}`}
                    >
                      <Icon size={22} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-foreground">
                        {state.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-foreground-secondary">
                        {state.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </FamilyVaultStandardsShell>
  );
}
