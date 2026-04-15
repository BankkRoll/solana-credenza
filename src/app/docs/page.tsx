"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  PackageManagerTabs,
  useRegistryCommands,
} from "@/components/docs/package-manager-tabs";
import { UnderlineTabs } from "@/components/docs/underline-tabs";

type UILibrary = "radix" | "base";

const uiTabs = [
  { id: "radix" as const, label: "Radix UI (recommended)" },
  { id: "base" as const, label: "Base UI" },
];

export default function DocsPage() {
  const [activeUI, setActiveUI] = React.useState<UILibrary>("radix");
  const registryCommands = useRegistryCommands();

  const installCommands =
    activeUI === "radix"
      ? registryCommands.credenzaRadix
      : registryCommands.credenzaBase;

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-4xl font-bold tracking-tight mb-4">Introduction</h1>
        <p className="text-xl text-muted-foreground">
          Beautiful, accessible wallet connection components for Solana dApps.
          Built with modern React and your choice of UI primitives.
        </p>
      </div>

      {/* Features */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight">Features</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-lg border border-border p-4 space-y-1">
            <h3 className="font-medium">Two UI Libraries</h3>
            <p className="text-sm text-muted-foreground">
              Radix UI or Base UI primitives
            </p>
          </div>
          <div className="rounded-lg border border-border p-4 space-y-1">
            <h3 className="font-medium">Responsive Design</h3>
            <p className="text-sm text-muted-foreground">
              Dialog on desktop, Drawer on mobile
            </p>
          </div>
          <div className="rounded-lg border border-border p-4 space-y-1">
            <h3 className="font-medium">Latest Stack</h3>
            <p className="text-sm text-muted-foreground">
              Next.js 16, React 19, Tailwind v4
            </p>
          </div>
          <div className="rounded-lg border border-border p-4 space-y-1">
            <h3 className="font-medium">Registry Ready</h3>
            <p className="text-sm text-muted-foreground">
              Install via shadcn CLI
            </p>
          </div>
        </div>
      </section>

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

      {/* Quick Start */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight">Quick Start</h2>
        <UnderlineTabs
          tabs={uiTabs}
          activeTab={activeUI}
          onTabChange={setActiveUI}
        />
        <PackageManagerTabs commands={installCommands} />
      </section>

      {/* Component */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight">Component</h2>
        <Link
          href="/docs/components/credenza"
          className="group flex items-center justify-between rounded-lg border border-border p-4 transition-colors hover:border-foreground/20"
        >
          <div>
            <h3 className="font-semibold group-hover:text-primary transition-colors">
              Credenza
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              Complete Solana wallet connection with responsive modal
            </p>
          </div>
          <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
        </Link>
      </section>

      {/* Hooks */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight">Hooks</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Link
            href="/docs/hooks/use-wallet"
            className="group flex items-center justify-between rounded-lg border border-border p-4 transition-colors hover:border-foreground/20"
          >
            <div>
              <h3 className="font-semibold group-hover:text-primary transition-colors">
                useWallet
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                Wallet state and transactions
              </p>
            </div>
            <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
          </Link>

          <Link
            href="/docs/hooks/use-media-query"
            className="group flex items-center justify-between rounded-lg border border-border p-4 transition-colors hover:border-foreground/20"
          >
            <div>
              <h3 className="font-semibold group-hover:text-primary transition-colors">
                useMediaQuery
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                Responsive media queries
              </p>
            </div>
            <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
          </Link>
        </div>
      </section>
    </div>
  );
}
