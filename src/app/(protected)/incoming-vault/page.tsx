import { FileStack, FileText, Inbox, Plus, Upload } from "lucide-react";
import Link from "next/link";

import { uploadsHref } from "@/config/routes";
import {
  INCOMING_VAULT_STATUS_META,
  getIncomingVaultItemKindIcon,
  getIncomingVaultPageData,
} from "@/components/incoming-vault/incoming-vault-data";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import PageShell from "@/components/ui/PageShell";
import SectionCard from "@/components/ui/SectionCard";

export default function IncomingVaultPage() {
  const { workflowAreas, items } = getIncomingVaultPageData();
  const pendingItemLabel = `${items.length} item${items.length === 1 ? "" : "s"}`;
  const incomingUploadHref = uploadsHref({
    startUpload: true,
    type: "incoming-vault",
    template: "general-intake",
  });

  return (
    <PageShell
      kicker="Records intake"
      title="Incoming Vault"
      description="Review inbound provider files, unreviewed documents, AI-separated scan packs, and items awaiting confirmation before they enter the family vault."
      badge="New workflow"
      maxWidth="7xl"
      actions={
        <>
          <Button asChild variant="outline" size="md">
            <Link href={uploadsHref({ filter: "incoming-vault" })}>
              <Upload size={16} aria-hidden="true" />
              Open uploads
            </Link>
          </Button>
          <Button asChild size="md">
            <Link href={incomingUploadHref}>
              <FileStack size={16} aria-hidden="true" />
              Add incoming item
            </Link>
          </Button>
        </>
      }
    >
      <div className="gap-lg grid xl:grid-cols-[minmax(0,1fr)_340px]">
        <section
          className="gap-md grid sm:grid-cols-2"
          aria-label="Incoming vault workflow areas"
        >
          {workflowAreas.map(
            ({ id, title, description, icon: Icon, uploadTemplate }) => {
              const matchingItems = items.filter((item) => item.kind === id);
              const areaUploadHref = uploadsHref({
                startUpload: true,
                type: "incoming-vault",
                template: uploadTemplate,
              });

              return (
                <SectionCard
                  key={title}
                  title={title}
                  className="glass-sm"
                  headerActions={
                    <Badge variant="outline" className="glass-sm">
                      {matchingItems.length} item
                      {matchingItems.length === 1 ? "" : "s"}
                    </Badge>
                  }
                >
                  <div className="gap-md flex">
                    <span
                      className="glass-sm text-primary flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl"
                      aria-hidden="true"
                    >
                      <Icon size={22} />
                    </span>
                    <p className="text-foreground-secondary text-sm leading-relaxed">
                      {description}
                    </p>
                  </div>
                  <Button
                    asChild
                    variant="outline"
                    size="sm"
                    className="mt-md w-full"
                  >
                    <Link href={areaUploadHref}>
                      <Plus size={14} aria-hidden="true" />
                      Add to this queue
                    </Link>
                  </Button>
                </SectionCard>
              );
            },
          )}
        </section>

        <aside className="glass p-lg rounded-3xl shadow-md">
          <div className="mb-md flex items-center justify-between">
            <div>
              <p className="text-muted-foreground text-[10px] font-bold tracking-[0.1em] uppercase">
                Intake queue
              </p>
              <h2 className="font-display text-foreground text-xl font-bold tracking-[-0.01em]">
                Ready for routing
              </h2>
            </div>
            <Badge variant="info" className="glass-sm">
              {pendingItemLabel}
            </Badge>
          </div>

          {items.length > 0 ? (
            <div className="space-y-sm" role="list">
              {items.map((item) => {
                const Icon = getIncomingVaultItemKindIcon(item.kind);
                const statusMeta = INCOMING_VAULT_STATUS_META[item.status];
                const documentLabel = `${item.documentCount} document${
                  item.documentCount === 1 ? "" : "s"
                }`;

                return (
                  <article
                    key={item.id}
                    className="glass-sm p-md rounded-2xl"
                    role="listitem"
                    aria-labelledby={`incoming-vault-item-${item.id}`}
                  >
                    <div className="gap-sm flex items-start">
                      <span
                        className="glass-sm text-primary flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                        aria-hidden="true"
                      >
                        <Icon size={20} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="gap-xs flex flex-wrap items-start justify-between">
                          <h3
                            id={`incoming-vault-item-${item.id}`}
                            className="text-foreground text-sm font-bold"
                          >
                            {item.title}
                          </h3>
                          <Badge
                            variant={statusMeta.badgeVariant}
                            className="glass-sm"
                            aria-label={`${statusMeta.description}: ${statusMeta.label}`}
                          >
                            {statusMeta.label}
                          </Badge>
                        </div>
                        <p className="text-muted-foreground mt-0.5 text-xs">
                          {item.source} • {item.receivedLabel}
                        </p>
                        <p className="text-foreground-secondary mt-xs text-xs leading-relaxed">
                          {item.summary}
                        </p>
                        <div className="gap-xs mt-sm flex flex-wrap">
                          <Badge variant="outline" className="glass-sm">
                            {item.ownerLabel}
                          </Badge>
                          <Badge variant="outline" className="glass-sm">
                            <FileText size={12} aria-hidden="true" />
                            {documentLabel}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="glass-sm p-lg flex flex-col items-center rounded-3xl text-center">
              <span
                className="glass-sm text-primary mb-md flex h-14 w-14 items-center justify-center rounded-full"
                aria-hidden="true"
              >
                <Inbox size={26} />
              </span>
              <h3 className="text-foreground text-base font-bold">
                No incoming items yet
              </h3>
              <p className="text-foreground-secondary mt-xs text-sm leading-relaxed">
                New provider files, scan packs, and user-confirmation tasks will
                appear here before they are filed into the vault.
              </p>
            </div>
          )}
        </aside>
      </div>
    </PageShell>
  );
}
