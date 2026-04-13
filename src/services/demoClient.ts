import { z } from "zod";

export const DemoHealthSchema = z.object({
  ok: z.boolean(),
  module: z.string(),
  message: z.string(),
});

export type DemoHealth = z.infer<typeof DemoHealthSchema>;

export async function fetchDemoHealth(): Promise<DemoHealth> {
  const raw = {
    ok: true,
    module: "demo",
    message: "Feature module boundary OK",
  };

  return DemoHealthSchema.parse(raw);
}
