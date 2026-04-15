"use client";

import * as React from "react";
import { CodeBlock, ComponentPreview } from "@/components/docs/code-block";
import { InstallTabs } from "@/components/docs/install-tabs";
import { UnderlineTabs } from "@/components/docs/underline-tabs";
import { useRegistryCommands } from "@/components/docs/package-manager-tabs";
import { WalletProvider } from "@/components/solana/wallet-provider";
import { WalletConnect } from "@/components/solana/wallet-connect";

type UILibrary = "radix" | "base";

const usageCode = `import { WalletConnect } from "@/components/solana/wallet-connect"

export function Header() {
  return (
    <header className="flex items-center justify-between p-4">
      <h1>My dApp</h1>
      <WalletConnect />
    </header>
  )
}`;

const setupCode = `// app/providers.tsx
"use client"

import { WalletProvider } from "@/components/solana/wallet-provider"

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <WalletProvider cluster="devnet">
      {children}
    </WalletProvider>
  )
}`;

const controlledCode = `import { WalletConnect } from "@/components/solana/wallet-connect"

function MyComponent() {
  const [open, setOpen] = useState(false)

  return (
    <WalletConnect
      open={open}
      onOpenChange={setOpen}
      onConnect={(publicKey) => {
        console.log("Connected:", publicKey)
      }}
      onDisconnect={() => {
        console.log("Disconnected")
      }}
    />
  )
}`;

const uiTabs = [
  { id: "radix" as const, label: "Radix UI" },
  { id: "base" as const, label: "Base UI" },
];

function WalletConnectDemo() {
  return (
    <WalletProvider cluster="devnet">
      <div className="flex flex-col items-center gap-4">
        <WalletConnect />
        <p className="text-xs text-muted-foreground">
          Click to connect your Solana wallet
        </p>
      </div>
    </WalletProvider>
  );
}

export default function CredenzaPage() {
  const [activeUI, setActiveUI] = React.useState<UILibrary>("radix");
  const registryCommands = useRegistryCommands();

  const installCommands =
    activeUI === "radix"
      ? registryCommands.credenzaRadix
      : registryCommands.credenzaBase;

  const dependencies =
    activeUI === "radix"
      ? [
          { name: "@solana/kit" },
          { name: "@solana/connector" },
          { name: "vaul" },
        ]
      : [
          { name: "@solana/kit" },
          { name: "@solana/connector" },
          { name: "@base-ui/react" },
        ];

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-4xl font-bold tracking-tight mb-4">Credenza</h1>
        <p className="text-xl text-muted-foreground">
          Complete Solana wallet connection with responsive modal and connected
          state dropdown.
        </p>
      </div>

      {/* UI Library Tabs */}
      <UnderlineTabs
        tabs={uiTabs}
        activeTab={activeUI}
        onTabChange={setActiveUI}
      />

      {/* Preview */}
      <ComponentPreview code={usageCode} language="tsx">
        <WalletConnectDemo />
      </ComponentPreview>

      {/* Installation */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight">Installation</h2>
        <InstallTabs
          commands={installCommands}
          dependencies={dependencies}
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
        <p className="text-muted-foreground">
          Wrap your app with{" "}
          <code className="text-xs bg-muted px-1.5 py-0.5 rounded font-mono">
            WalletProvider
          </code>
          :
        </p>
        <CodeBlock
          language="tsx"
          filename="app/providers.tsx"
          expandable={false}
        >
          {setupCode}
        </CodeBlock>
      </section>

      {/* Usage */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight">Usage</h2>
        <CodeBlock language="tsx" expandable={false}>
          {usageCode}
        </CodeBlock>
      </section>

      {/* Features */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight">Features</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-border p-4">
            <h3 className="font-semibold mb-2">Disconnected State</h3>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Click to open wallet selection modal</li>
              <li>• Dialog on desktop, Drawer on mobile</li>
              <li>• Auto-detects installed wallets</li>
              <li>• Loading states during connection</li>
            </ul>
          </div>
          <div className="rounded-lg border border-border p-4">
            <h3 className="font-semibold mb-2">Connected State</h3>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Wallet icon + truncated address</li>
              <li>• Dropdown with balance display</li>
              <li>• Copy address to clipboard</li>
              <li>• One-click disconnect</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Controlled Mode */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight">
          Controlled Mode
        </h2>
        <p className="text-muted-foreground">
          Control the modal state and handle connection events:
        </p>
        <CodeBlock language="tsx" expandable={false}>
          {controlledCode}
        </CodeBlock>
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

      {/* WalletConnect Props */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight">
          WalletConnect Props
        </h2>
        <div className="rounded-lg border border-border overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/30">
                <th className="py-2.5 px-4 text-left font-medium">Prop</th>
                <th className="py-2.5 px-4 text-left font-medium">Type</th>
                <th className="py-2.5 px-4 text-left font-medium">Default</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border">
                <td className="py-2.5 px-4 font-mono text-xs">connectLabel</td>
                <td className="py-2.5 px-4 font-mono text-xs text-muted-foreground">
                  string
                </td>
                <td className="py-2.5 px-4 font-mono text-xs text-muted-foreground">
                  &quot;Connect Wallet&quot;
                </td>
              </tr>
              <tr className="border-b border-border">
                <td className="py-2.5 px-4 font-mono text-xs">modalTitle</td>
                <td className="py-2.5 px-4 font-mono text-xs text-muted-foreground">
                  string
                </td>
                <td className="py-2.5 px-4 font-mono text-xs text-muted-foreground">
                  &quot;Connect Wallet&quot;
                </td>
              </tr>
              <tr className="border-b border-border">
                <td className="py-2.5 px-4 font-mono text-xs">
                  modalDescription
                </td>
                <td className="py-2.5 px-4 font-mono text-xs text-muted-foreground">
                  string
                </td>
                <td className="py-2.5 px-4 font-mono text-xs text-muted-foreground">
                  &quot;Choose a wallet...&quot;
                </td>
              </tr>
              <tr className="border-b border-border">
                <td className="py-2.5 px-4 font-mono text-xs">open</td>
                <td className="py-2.5 px-4 font-mono text-xs text-muted-foreground">
                  boolean
                </td>
                <td className="py-2.5 px-4 text-muted-foreground">-</td>
              </tr>
              <tr className="border-b border-border">
                <td className="py-2.5 px-4 font-mono text-xs">onOpenChange</td>
                <td className="py-2.5 px-4 font-mono text-xs text-muted-foreground">
                  (open) =&gt; void
                </td>
                <td className="py-2.5 px-4 text-muted-foreground">-</td>
              </tr>
              <tr className="border-b border-border">
                <td className="py-2.5 px-4 font-mono text-xs">onConnect</td>
                <td className="py-2.5 px-4 font-mono text-xs text-muted-foreground">
                  (publicKey) =&gt; void
                </td>
                <td className="py-2.5 px-4 text-muted-foreground">-</td>
              </tr>
              <tr>
                <td className="py-2.5 px-4 font-mono text-xs">onDisconnect</td>
                <td className="py-2.5 px-4 font-mono text-xs text-muted-foreground">
                  () =&gt; void
                </td>
                <td className="py-2.5 px-4 text-muted-foreground">-</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* WalletProvider Props */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight">
          WalletProvider Props
        </h2>
        <div className="rounded-lg border border-border overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/30">
                <th className="py-2.5 px-4 text-left font-medium">Prop</th>
                <th className="py-2.5 px-4 text-left font-medium">Type</th>
                <th className="py-2.5 px-4 text-left font-medium">Default</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border">
                <td className="py-2.5 px-4 font-mono text-xs">cluster</td>
                <td className="py-2.5 px-4 font-mono text-xs text-muted-foreground">
                  &quot;mainnet&quot; | &quot;devnet&quot; | &quot;testnet&quot;
                </td>
                <td className="py-2.5 px-4 font-mono text-xs text-muted-foreground">
                  &quot;devnet&quot;
                </td>
              </tr>
              <tr className="border-b border-border">
                <td className="py-2.5 px-4 font-mono text-xs">autoConnect</td>
                <td className="py-2.5 px-4 font-mono text-xs text-muted-foreground">
                  boolean
                </td>
                <td className="py-2.5 px-4 font-mono text-xs text-muted-foreground">
                  false
                </td>
              </tr>
              <tr className="border-b border-border">
                <td className="py-2.5 px-4 font-mono text-xs">walletConnect</td>
                <td className="py-2.5 px-4 font-mono text-xs text-muted-foreground">
                  boolean
                </td>
                <td className="py-2.5 px-4 font-mono text-xs text-muted-foreground">
                  false
                </td>
              </tr>
              <tr>
                <td className="py-2.5 px-4 font-mono text-xs">onError</td>
                <td className="py-2.5 px-4 font-mono text-xs text-muted-foreground">
                  (error) =&gt; void
                </td>
                <td className="py-2.5 px-4 text-muted-foreground">-</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
