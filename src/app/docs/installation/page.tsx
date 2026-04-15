"use client";

import * as React from "react";
import {
  PackageManagerTabs,
  useRegistryCommands,
} from "@/components/docs/package-manager-tabs";
import { CodeBlock } from "@/components/docs/code-block";
import { InstallTabs } from "@/components/docs/install-tabs";
import { UnderlineTabs } from "@/components/docs/underline-tabs";

type UILibrary = "radix" | "base";

const uiTabs = [
  { id: "radix" as const, label: "Radix UI" },
  { id: "base" as const, label: "Base UI" },
];

// Registry configuration for each UI library
const registryConfig = {
  radix: {
    url: "/r/credenza-radix.json",
    dependencies: [
      { name: "@solana/kit" },
      { name: "@solana/connector" },
      { name: "vaul" },
    ],
    shadcnDeps: ["button", "dialog", "drawer"],
  },
  base: {
    url: "/r/credenza-base.json",
    dependencies: [
      { name: "@solana/kit" },
      { name: "@solana/connector" },
      { name: "@base-ui-components/react" },
    ],
    shadcnDeps: ["button"],
  },
};

// Shared dependency registry URLs (hooks, types)
const sharedRegistryUrls = [
  "/r/use-wallet.json",
  "/r/use-media-query.json",
  "/r/solana-types.json",
];

export default function InstallationPage() {
  const [activeUI, setActiveUI] = React.useState<UILibrary>("radix");
  const registryCommands = useRegistryCommands();

  const config = registryConfig[activeUI];
  const installCommands =
    activeUI === "radix"
      ? registryCommands.credenzaRadix
      : registryCommands.credenzaBase;

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-4xl font-bold tracking-tight mb-4">Installation</h1>
        <p className="text-xl text-muted-foreground">
          Install Solana Credenza in your project.
        </p>
      </div>

      {/* Supported Wallets */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight">
          Supported Wallets
        </h2>
        <p className="text-muted-foreground">
          Built on the{" "}
          <a
            href="https://github.com/anza-xyz/wallet-standard"
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground underline underline-offset-4 hover:text-primary"
          >
            Wallet Standard
          </a>{" "}
          protocol. Automatically detects Phantom, Solflare, Backpack, and any
          compliant wallet.
        </p>
      </section>

      {/* Prerequisites */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight">Prerequisites</h2>
        <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-2">
          <li>React 18+</li>
          <li>Next.js 14+ (App Router)</li>
          <li>Tailwind CSS v4</li>
          <li>shadcn/ui initialized</li>
        </ul>
        <PackageManagerTabs
          commands={{
            pnpm: "pnpm dlx shadcn@latest init",
            npm: "npx shadcn@latest init",
            yarn: "yarn dlx shadcn@latest init",
            bun: "bunx shadcn@latest init",
          }}
        />
      </section>

      {/* Install */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight">Install</h2>

        <UnderlineTabs
          tabs={uiTabs}
          activeTab={activeUI}
          onTabChange={setActiveUI}
        />

        <InstallTabs
          commands={installCommands}
          dependencies={config.dependencies}
          registryDependencies={config.shadcnDeps}
          registryUrl={config.url}
          registryDependencyUrls={sharedRegistryUrls}
          files={[
            { path: "components/ui/credenza.tsx", description: "Modal" },
            {
              path: "components/solana/wallet-connect.tsx",
              description: "Main UI",
            },
            {
              path: "components/solana/wallet-provider.tsx",
              description: "Provider",
            },
            {
              path: "components/solana/wallet-button.tsx",
              description: "Button",
            },
            { path: "hooks/use-wallet.ts", description: "Hook" },
            { path: "hooks/use-media-query.ts", description: "Hook" },
            { path: "lib/solana/types.ts", description: "Types" },
          ]}
        />
      </section>

      {/* Setup */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight">Setup</h2>
        <CodeBlock
          language="tsx"
          filename="app/providers.tsx"
          expandable={false}
        >
          {`"use client"

import { WalletProvider } from "@/components/solana/wallet-provider"

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <WalletProvider cluster="devnet">
      {children}
    </WalletProvider>
  )
}`}
        </CodeBlock>

        <CodeBlock language="tsx" filename="app/page.tsx" expandable={false}>
          {`import { WalletConnect } from "@/components/solana/wallet-connect"

export default function Page() {
  return <WalletConnect />
}`}
        </CodeBlock>
      </section>
    </div>
  );
}
