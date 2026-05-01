import { Card, CardContent } from "@/components/ui/Card";

/**
 * Security / access digest for the profile workspace right rail
 * (Stitch — compact, text-first).
 */
export default function ProfileAccessLedger() {
  return (
    <Card className="border-border/60">
      <CardContent className="p-3 sm:p-3.5">
        <h2 className="text-sm font-semibold text-foreground">Access</h2>
        <ul className="mt-3 space-y-3 text-sm">
          <li>
            <p className="font-medium text-foreground">Session</p>
            <p className="text-muted-foreground">Signed in to this vault</p>
          </li>
          <li>
            <p className="font-medium text-foreground">Device</p>
            <p className="text-muted-foreground">This browser, current session</p>
          </li>
        </ul>
      </CardContent>
    </Card>
  );
}
