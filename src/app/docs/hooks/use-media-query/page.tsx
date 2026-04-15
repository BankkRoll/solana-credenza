"use client";

import { CodeBlock } from "@/components/docs/code-block";
import { InstallTabs } from "@/components/docs/install-tabs";

const usageCode = `import { useMediaQuery } from "@/hooks/use-media-query"

function ResponsiveComponent() {
  const isDesktop = useMediaQuery("(min-width: 768px)")

  return isDesktop ? <DesktopLayout /> : <MobileLayout />
}`;

const commonQueriesCode = `// Breakpoints
const isMobile = useMediaQuery("(max-width: 639px)")
const isTablet = useMediaQuery("(min-width: 640px) and (max-width: 1023px)")
const isDesktop = useMediaQuery("(min-width: 1024px)")

// Preferences
const prefersDark = useMediaQuery("(prefers-color-scheme: dark)")
const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)")`;

export default function UseMediaQueryPage() {
  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-4xl font-bold tracking-tight mb-4">
          useMediaQuery
        </h1>
        <p className="text-xl text-muted-foreground">
          React hook for responsive behavior with CSS media queries.
        </p>
      </div>

      {/* Installation */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight">Installation</h2>
        <InstallTabs
          commands={{
            pnpm: "pnpm dlx shadcn@latest add https://solana-credenza.dev/r/use-media-query.json",
            npm: "npx shadcn@latest add https://solana-credenza.dev/r/use-media-query.json",
            yarn: "yarn dlx shadcn@latest add https://solana-credenza.dev/r/use-media-query.json",
            bun: "bunx shadcn@latest add https://solana-credenza.dev/r/use-media-query.json",
          }}
          files={[{ path: "hooks/use-media-query.ts", description: "Hook" }]}
        />
      </section>

      {/* Usage */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight">Usage</h2>
        <CodeBlock language="tsx" expandable={false}>
          {usageCode}
        </CodeBlock>
      </section>

      {/* API */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight">API</h2>
        <div className="rounded-lg border border-border overflow-hidden">
          <div className="bg-muted/30 px-4 py-3 border-b border-border">
            <code className="text-sm font-semibold">
              useMediaQuery(query: string): boolean
            </code>
          </div>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/20">
                <th className="py-2.5 px-4 text-left font-medium">Parameter</th>
                <th className="py-2.5 px-4 text-left font-medium">Type</th>
                <th className="py-2.5 px-4 text-left font-medium">
                  Description
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border">
                <td className="py-2.5 px-4 font-mono text-xs">query</td>
                <td className="py-2.5 px-4 font-mono text-xs text-muted-foreground">
                  string
                </td>
                <td className="py-2.5 px-4 text-muted-foreground">
                  CSS media query string
                </td>
              </tr>
            </tbody>
          </table>
          <div className="p-4 border-t border-border bg-muted/10">
            <p className="text-sm">
              <span className="font-medium">Returns:</span>{" "}
              <code className="text-xs bg-muted px-1.5 py-0.5 rounded">
                boolean
              </code>{" "}
              — true if query matches
            </p>
          </div>
        </div>
      </section>

      {/* Common Queries */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight">
          Common Queries
        </h2>
        <CodeBlock language="tsx" expandable={false}>
          {commonQueriesCode}
        </CodeBlock>
      </section>
    </div>
  );
}
