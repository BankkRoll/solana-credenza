"use client";

import {
  ArrowRight,
  Check,
  ChevronRight,
  Code2,
  Copy,
  Layers,
  Link2,
  Monitor,
  Smartphone,
  Sparkles,
  Wallet,
} from "lucide-react";
import {
  WalletButton,
  WalletConnect,
} from "@/components/solana/wallet-connect";

import { Button } from "@/components/ui/base/button";
import Link from "next/link";
import { useState } from "react";

export default function Home() {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<
    "components" | "hooks" | "providers"
  >("components");
  const [activeFramework, setActiveFramework] = useState<"radix" | "base">(
    "radix",
  );
  const [packageManager, setPackageManager] = useState<
    "npm" | "pnpm" | "yarn" | "bun"
  >("pnpm");
  const [walletOpen, setWalletOpen] = useState(false);

  const pmCommands = {
    npm: "npx",
    pnpm: "pnpm dlx",
    yarn: "yarn dlx",
    bun: "bunx",
  };

  const installCommand = `${pmCommands[packageManager]} shadcn@latest add https://solana-credenza.dev/r/wallet-connect-${activeFramework}.json`;

  const handleCopy = () => {
    navigator.clipboard.writeText(installCommand);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col">
      {/* Hero with pattern */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 diagonal-pattern opacity-60" />
        <div className="relative w-full max-w-6xl mx-auto px-6 md:px-8 py-24 md:py-32 lg:py-40">
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-8 text-center">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-normal tracking-tight leading-[1.1]">
              Solana Credenza
            </h1>

            <p className="max-w-xl text-lg md:text-xl text-muted-foreground leading-relaxed">
              Beautiful wallet connection components for Solana.
              <br className="hidden sm:block" />
              Responsive modals, two UI libraries, shadcn CLI ready.
            </p>

            {/* Install command */}
            <div className="w-full max-w-2xl rounded-lg border border-border overflow-hidden">
              {/* Tabs */}
              <div className="flex items-center justify-between border-b border-border bg-muted/30 px-1 py-1">
                {/* Package manager tabs */}
                <div className="flex items-center gap-0.5">
                  {(["pnpm", "npm", "yarn", "bun"] as const).map((pm) => (
                    <button
                      key={pm}
                      onClick={() => setPackageManager(pm)}
                      className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                        packageManager === pm
                          ? "bg-background text-foreground shadow-sm"
                          : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                      }`}
                    >
                      <PackageManagerIcon
                        manager={pm}
                        className="h-3.5 w-3.5"
                      />
                      {pm}
                    </button>
                  ))}
                </div>

                {/* UI Framework tabs + Copy button */}
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-0.5">
                    <button
                      onClick={() => setActiveFramework("radix")}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                        activeFramework === "radix"
                          ? "bg-background text-foreground shadow-sm"
                          : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                      }`}
                    >
                      Radix UI
                    </button>
                    <button
                      onClick={() => setActiveFramework("base")}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                        activeFramework === "base"
                          ? "bg-background text-foreground shadow-sm"
                          : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                      }`}
                    >
                      Base UI
                    </button>
                  </div>
                  <button
                    onClick={handleCopy}
                    className="flex h-7 w-7 items-center justify-center rounded-md mr-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                    aria-label={copied ? "Copied" : "Copy command"}
                  >
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-green-500" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Command */}
              <div className="flex items-center px-4 py-3 bg-muted/20 overflow-hidden">
                <span className="text-muted-foreground mr-2 select-none shrink-0">
                  $
                </span>
                <code className="text-sm text-foreground font-mono whitespace-nowrap overflow-hidden text-ellipsis">
                  {pmCommands[packageManager]} shadcn@latest add
                  https://solana-credenza.dev/r/credenza-{activeFramework}.json
                </code>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 mt-2">
              <Link href="/docs">
                <Button size="lg" className="gap-2 px-6">
                  Get Started
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid - What we actually have */}
      <section className="border-y border-border">
        <div className="w-full max-w-6xl mx-auto px-6 md:px-8 py-16 md:py-24">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-10">
            <Feature
              icon={<Layers className="h-5 w-5" />}
              title="Responsive Credenza"
              description="Dialog on desktop, Drawer on mobile. One component that adapts to screen size automatically."
            />
            <Feature
              icon={<Sparkles className="h-5 w-5" />}
              title="Two UI Libraries"
              description="Choose Radix UI for full accessibility or Base UI for headless primitives. Same API, your choice."
            />
            <Feature
              icon={<Wallet className="h-5 w-5" />}
              title="Full Wallet Integration"
              description="Auto-detects all Wallet Standard wallets. Connected state shows balance, copy address, and disconnect dropdown."
            />
            <Feature
              icon={<Code2 className="h-5 w-5" />}
              title="shadcn CLI Ready"
              description="Install with one command. Components drop into your project with proper dependencies."
            />
            <Feature
              icon={<Monitor className="h-5 w-5" />}
              title="SSR Safe"
              description="Works with Next.js App Router. No hydration errors, proper client/server boundaries."
            />
            <Feature
              icon={<Smartphone className="h-5 w-5" />}
              title="Mobile Support"
              description="Solana Mobile adapter support built-in. Same API for desktop and mobile wallets."
            />
          </div>
        </div>
      </section>

      {/* Playground Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 diagonal-pattern opacity-40" />
        <div className="relative w-full max-w-6xl mx-auto px-6 md:px-8 py-20 md:py-28">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-serif font-normal tracking-tight mb-4">
              Playground
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Explore our components and hooks.
              <br />
              Copy any example and customize it for your app.
            </p>
          </div>

          {/* Tabs */}
          <div className="flex items-center justify-between border-b border-border mb-8">
            <div className="flex gap-1">
              <TabButton
                active={activeTab === "components"}
                onClick={() => setActiveTab("components")}
                icon={<Layers className="h-4 w-4" />}
              >
                Components
              </TabButton>
              <TabButton
                active={activeTab === "hooks"}
                onClick={() => setActiveTab("hooks")}
                icon={<Code2 className="h-4 w-4" />}
              >
                Hooks
              </TabButton>
              <TabButton
                active={activeTab === "providers"}
                onClick={() => setActiveTab("providers")}
                icon={<Wallet className="h-4 w-4" />}
              >
                Providers
              </TabButton>
            </div>
            <WalletConnect
              open={walletOpen}
              onOpenChange={setWalletOpen}
              connectLabel="Connect Wallet"
            />
          </div>

          {/* Tab Content */}
          <div className="space-y-8">
            {activeTab === "components" && (
              <>
                {/* Component Cards */}
                <div className="grid gap-8">
                  <ComponentCard
                    title="WalletConnect"
                    description="Complete wallet connection UI. Button opens responsive modal with wallet list. When connected, shows dropdown with balance, copy address, and disconnect."
                    code={`import { WalletConnect } from "@/components/solana/wallet-connect";

// Basic usage - handles all states
<WalletConnect />

// With custom labels
<WalletConnect
  connectLabel="Sign In"
  modalTitle="Select Wallet"
  modalDescription="Choose your Solana wallet"
/>

// Controlled mode with callbacks
<WalletConnect
  open={isOpen}
  onOpenChange={setIsOpen}
  onConnect={(publicKey) => console.log(publicKey)}
  onDisconnect={() => console.log("Disconnected")}
/>`}
                  >
                    <div className="flex items-center justify-center py-12">
                      <WalletConnect connectLabel="Connect Wallet" />
                    </div>
                  </ComponentCard>
                </div>
              </>
            )}

            {activeTab === "hooks" && (
              <div className="grid gap-8">
                <ComponentCard
                  title="useWallet"
                  description="Complete wallet state and actions. Connection status, balance with auto-refresh, formatted address, copy to clipboard, wallet info, and all signing functions."
                  code={`const {
  // Connection state
  connected,
  connecting,
  disconnecting,
  publicKey,
  wallets,

  // Wallet info
  walletName,
  walletIcon,
  formattedAddress,

  // Actions
  connect,
  disconnect,
  copyAddress,
  copied,

  // Balance (auto-fetches when connected)
  balance, // { sol, lamports, formatted, isLoading, refetch }

  // Signing
  signMessage,
  signTransaction,
  signAndSendTransaction,
} = useWallet();`}
                >
                  <div className="flex items-center justify-center py-12">
                    <p className="text-sm text-muted-foreground">
                      Core wallet hook for all state and actions
                    </p>
                  </div>
                </ComponentCard>
                <ComponentCard
                  title="useMediaQuery"
                  description="Responsive detection hook used by Credenza. Returns boolean for media query match state with SSR support."
                  code={`const isDesktop = useMediaQuery("(min-width: 768px)");

// Common breakpoints
const isMobile = useMediaQuery("(max-width: 639px)");
const isTablet = useMediaQuery("(min-width: 640px) and (max-width: 1023px)");`}
                >
                  <div className="flex items-center justify-center py-12">
                    <p className="text-sm text-muted-foreground">
                      Responsive breakpoint detection
                    </p>
                  </div>
                </ComponentCard>
              </div>
            )}

            {activeTab === "providers" && (
              <div className="grid gap-8">
                <ComponentCard
                  title="WalletProvider"
                  description="Context provider that wraps your app. Handles wallet detection, connection state, balance fetching, and provides useWallet hook access to all children."
                  code={`import { WalletProvider } from "@/components/solana/wallet-provider";

export default function App({ children }) {
  return (
    <WalletProvider
      cluster="mainnet-beta" // or "devnet", "testnet"
      autoConnect={false}
      walletConnect={true}
      onConnect={(publicKey) => console.log("Connected:", publicKey)}
      onDisconnect={() => console.log("Disconnected")}
      onError={(error) => console.error(error)}
    >
      {children}
    </WalletProvider>
  );
}`}
                >
                  <div className="flex items-center justify-center py-12">
                    <p className="text-sm text-muted-foreground">
                      Wrap your app with this provider
                    </p>
                  </div>
                </ComponentCard>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

function Feature({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <span className="text-muted-foreground">{icon}</span>
        <h3 className="font-medium">{title}</h3>
      </div>
      <p className="text-sm text-muted-foreground leading-relaxed">
        {description}
      </p>
    </div>
  );
}

function TabButton({
  children,
  active,
  onClick,
  icon,
}: {
  children: React.ReactNode;
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-4 py-3 text-sm font-medium transition-colors border-b-2 -mb-px ${
        active
          ? "border-foreground text-foreground"
          : "border-transparent text-muted-foreground hover:text-foreground"
      }`}
    >
      {icon}
      {children}
    </button>
  );
}

function ComponentCard({
  title,
  description,
  code,
  children,
}: {
  title: string;
  description: string;
  code: string;
  children: React.ReactNode;
}) {
  const [showCode, setShowCode] = useState(false);
  const [codeCopied, setCodeCopied] = useState(false);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(code);
    setCodeCopied(true);
    setTimeout(() => setCodeCopied(false), 2000);
  };

  return (
    <div className="grid md:grid-cols-[300px_1fr] gap-8 items-start">
      <div>
        <h3 className="text-xl font-medium mb-2">{title}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {description}
        </p>
      </div>
      <div className="rounded-xl border border-border bg-card overflow-hidden">
        {/* Preview */}
        <div className="diagonal-pattern">{children}</div>
        {/* Collapsible Code */}
        <button
          onClick={() => setShowCode(!showCode)}
          className="w-full flex items-center justify-between px-4 py-2 border-t border-border bg-muted/20 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
        >
          <span>Code</span>
          <ChevronRight
            className={`h-4 w-4 transition-transform ${showCode ? "rotate-90" : ""}`}
          />
        </button>
        {showCode && (
          <div className="relative border-t border-border">
            <pre className="p-4 text-xs font-mono overflow-x-auto bg-zinc-950 dark:bg-zinc-900 text-zinc-100 max-h-64">
              <code>{code}</code>
            </pre>
            <button
              onClick={handleCopyCode}
              className="absolute top-2 right-2 p-1.5 rounded-md bg-zinc-800 border border-zinc-700 hover:bg-zinc-700 transition-colors"
            >
              {codeCopied ? (
                <Check className="h-3.5 w-3.5 text-green-500" />
              ) : (
                <Copy className="h-3.5 w-3.5 text-zinc-400" />
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function RegistryItem({
  name,
  type,
}: {
  name: string;
  type: "block" | "component" | "hook";
}) {
  return (
    <div className="flex items-center justify-between px-4 py-3 rounded-lg border border-border hover:bg-muted/50 transition-colors">
      <div className="flex items-center gap-3">
        <span className="text-muted-foreground">
          {type === "hook" ? (
            <Code2 className="h-4 w-4" />
          ) : type === "block" ? (
            <Layers className="h-4 w-4" />
          ) : (
            <Link2 className="h-4 w-4" />
          )}
        </span>
        <code className="text-sm font-mono">{name}</code>
      </div>
      <span className="text-xs text-muted-foreground">{type}</span>
    </div>
  );
}

// Package manager icons
function PackageManagerIcon({
  manager,
  className,
}: {
  manager: "pnpm" | "npm" | "yarn" | "bun";
  className?: string;
}) {
  const icons: Record<typeof manager, React.ReactNode> = {
    npm: (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor">
        <path d="M1.763 0C.786 0 0 .786 0 1.763v20.474C0 23.214.786 24 1.763 24h20.474c.977 0 1.763-.786 1.763-1.763V1.763C24 .786 23.214 0 22.237 0zM5.13 5.323l13.837.019-.009 13.836h-3.464l.01-10.382h-3.456L12.04 19.17H5.113z" />
      </svg>
    ),
    pnpm: (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor">
        <path d="M0 0v7.5h7.5V0zm8.25 0v7.5h7.498V0zm8.25 0v7.5H24V0zM8.25 8.25v7.5h7.498v-7.5zm8.25 0v7.5H24v-7.5zM0 16.5V24h7.5v-7.5zm8.25 0V24h7.498v-7.5zm8.25 0V24H24v-7.5z" />
      </svg>
    ),
    yarn: (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor">
        <path d="M12 0C5.375 0 0 5.375 0 12s5.375 12 12 12 12-5.375 12-12S18.625 0 12 0zm.768 4.105c.183 0 .363.053.525.157.125.083.287.185.755 1.154.31-.088.468-.042.551-.019.204.056.366.19.463.375.477.917.542 2.553.334 3.605-.241 1.232-.755 2.029-1.131 2.576.324.329.778.899 1.117 1.825.278.774.31 1.478.273 2.015a5.51 5.51 0 0 0 .602-.329c.593-.366 1.487-.917 2.553-.931.714-.009 1.269.445 1.353 1.103a1.23 1.23 0 0 1-.945 1.362c-.649.158-.95.278-1.821.843-1.232.797-2.539 1.242-3.012 1.39a1.686 1.686 0 0 1-.704.343c-.737.181-3.266.315-3.466.315h-.046c-.783 0-1.214-.241-1.45-.491-.658.329-1.51.19-2.122-.134a1.078 1.078 0 0 1-.58-1.153 1.243 1.243 0 0 1-.153-.195c-.162-.25-.528-.936-.454-1.946.056-.723.556-1.367.88-1.71a5.522 5.522 0 0 1 .408-2.256c.306-.727.885-1.348 1.32-1.737-.32-.537-.644-1.367-.329-2.21.227-.602.412-.936.82-1.08h-.005c.199-.074.389-.153.486-.259a3.418 3.418 0 0 1 2.298-1.103c.037-.093.079-.185.125-.283.31-.658.639-1.029 1.024-1.168a.94.94 0 0 1 .328-.06z" />
      </svg>
    ),
    bun: (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor">
        <path d="M12 22.596c5.523 0 10-4.477 10-10s-4.477-10-10-10-10 4.477-10 10 4.477 10 10 10zm-1.31-6.765c-.457.193-.96-.18-.96-.672V9.99c0-.285.16-.546.415-.676l4.476-2.283c.457-.233.987.122.987.636v5.088c0 .297-.172.567-.44.692l-4.478 2.384zm1.31-9.127a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z" />
      </svg>
    ),
  };

  return <>{icons[manager]}</>;
}
