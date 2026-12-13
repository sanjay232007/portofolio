import { RotateCcw } from "lucide-react";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const palette = ["background","secondary","card","foreground","muted-foreground","primary","primary-hover","primary-foreground","accent","border","input","success","destructive","warning"];
const spacing = [1, 2, 4, 6, 8, 12] as const;

export const metadata = { title: "Design system" };

export default function DesignSystem() {
  return (
    <main id="main" className="py-12 sm:py-20">
      <Container className="space-y-10">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">Design system</h1>
        <section className="space-y-4">
          <SectionHeading>Palette</SectionHeading>
          <div className="grid gap-4 lg:grid-cols-2">
            {(["dark", "light"] as const).map(theme => (
              <Card key={theme} data-theme={theme} className="bg-background text-foreground">
                <h3 className="mb-5 text-xl font-medium capitalize">{theme}</h3>
                <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {palette.map(name => <li key={name} className="min-w-0">
                    <div className="h-8 rounded-md border border-border" style={{ background: `var(--${name})` }} />
                    <span className="break-words font-mono text-xs">{name}</span>
                  </li>)}
                </ul>
              </Card>
            ))}
          </div>
        </section>
        <Separator />
        <section className="grid gap-6 md:grid-cols-2">
          <Card className="space-y-4">
            <SectionHeading>Controls</SectionHeading>
            <p className="text-muted-foreground">Edit the label, then reset it. Tab through the controls to inspect focus.</p>
            <form className="space-y-4">
              <label className="block text-sm font-medium">Sample label
                <input name="label" defaultValue="Portfolio" className="mt-2 block min-h-11 w-full rounded-md border border-input bg-background px-3" />
              </label>
              <div className="flex flex-wrap gap-3">
                <Button type="reset"><RotateCcw size={16} aria-hidden="true" />Reset</Button>
                <Button type="reset" variant="outline">Reset label</Button>
                <Button disabled>Disabled</Button>
              </div>
            </form>
          </Card>
          <Card className="space-y-4">
            <SectionHeading>Type and status</SectionHeading>
            <h3 className="text-xl font-medium">Card heading</h3>
            <p className="leading-relaxed text-muted-foreground">Body text uses the system sans serif. Short labels use a monospace face.</p>
            <div className="flex flex-wrap gap-2">
              <Badge>Draft</Badge><Badge tone="success">Ready</Badge>
              <Badge tone="warning">Pending</Badge><Badge tone="error">Error</Badge>
            </div>
          </Card>
        </section>
        <section className="space-y-4">
          <SectionHeading>Spacing</SectionHeading>
          <ul className="flex flex-wrap items-end gap-6">
            {spacing.map(step => <li key={step} className="space-y-2 font-mono text-xs">
              <div className="w-6 rounded-sm bg-primary" style={{ height: `${step / 4}rem` }} />
              {step / 4} rem
            </li>)}
          </ul>
        </section>
      </Container>
    </main>
  );
}
