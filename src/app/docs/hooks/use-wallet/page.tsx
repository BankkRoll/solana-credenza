"use client";

import { CodeBlock } from "@/components/docs/code-block";
import { InstallTabs } from "@/components/docs/install-tabs";

const usageCode = `import { useWallet } from "@/hooks/use-wallet"

function WalletStatus() {
  const {
    connected,
    publicKey,
    formattedAddress,
    walletName,
    walletIcon,
    balance,
    connect,
    disconnect,
    wallets,
  } = useWallet()

  if (!connected) {
    return (
      <div>
        {wallets.map((wallet) => (
          <button key={wallet.id} onClick={() => connect(wallet.id)}>
            Connect {wallet.name}
          </button>
        ))}
      </div>
    )
  }

  return (
    <div>
      <img src={walletIcon} alt={walletName} />
      <p>{formattedAddress}</p>
      <p>{balance?.formatted} SOL</p>
      <button onClick={disconnect}>Disconnect</button>
    </div>
  )
}`;

const balanceCode = `const { balance } = useWallet()

// Balance properties
balance?.sol        // number - SOL balance
balance?.formatted  // string - "1.2345" formatted display
balance?.lamports   // bigint - raw lamports
balance?.isLoading  // boolean - loading state
balance?.refetch()  // function - refresh balance`;

const copyAddressCode = `const { publicKey, formattedAddress, copyAddress, copied } = useWallet()

function AddressDisplay() {
  return (
    <div>
      <span>{formattedAddress}</span>
      <button onClick={copyAddress}>
        {copied ? "Copied!" : "Copy"}
      </button>
    </div>
  )
}`;

const signMessageCode = `const { signMessage } = useWallet()

const handleSign = async () => {
  const message = new TextEncoder().encode("Hello, Solana!")
  const signature = await signMessage(message)
  console.log("Signature:", Buffer.from(signature).toString("base64"))
}`;

export default function UseWalletPage() {
  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-4xl font-bold tracking-tight mb-4">useWallet</h1>
        <p className="text-xl text-muted-foreground">
          React hook for Solana wallet connections and transactions.
        </p>
      </div>

      {/* Installation */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight">Installation</h2>
        <InstallTabs
          commands={{
            pnpm: "pnpm dlx shadcn@latest add https://solana-credenza.dev/r/use-wallet.json",
            npm: "npx shadcn@latest add https://solana-credenza.dev/r/use-wallet.json",
            yarn: "yarn dlx shadcn@latest add https://solana-credenza.dev/r/use-wallet.json",
            bun: "bunx shadcn@latest add https://solana-credenza.dev/r/use-wallet.json",
          }}
          dependencies={[
            { name: "@solana/kit" },
            { name: "@solana/connector" },
          ]}
          files={[
            { path: "hooks/use-wallet.ts", description: "Hook" },
            { path: "lib/solana/types.ts", description: "Types" },
          ]}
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
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/30">
                <th className="py-2.5 px-4 text-left font-medium">Property</th>
                <th className="py-2.5 px-4 text-left font-medium">Type</th>
                <th className="py-2.5 px-4 text-left font-medium">
                  Description
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border">
                <td className="py-2.5 px-4 font-mono text-xs">wallets</td>
                <td className="py-2.5 px-4 font-mono text-xs text-muted-foreground">
                  WalletInfo[]
                </td>
                <td className="py-2.5 px-4 text-muted-foreground">
                  Available wallets
                </td>
              </tr>
              <tr className="border-b border-border">
                <td className="py-2.5 px-4 font-mono text-xs">publicKey</td>
                <td className="py-2.5 px-4 font-mono text-xs text-muted-foreground">
                  string | null
                </td>
                <td className="py-2.5 px-4 text-muted-foreground">
                  Full wallet address
                </td>
              </tr>
              <tr className="border-b border-border">
                <td className="py-2.5 px-4 font-mono text-xs">
                  formattedAddress
                </td>
                <td className="py-2.5 px-4 font-mono text-xs text-muted-foreground">
                  string
                </td>
                <td className="py-2.5 px-4 text-muted-foreground">
                  Truncated address (Abcd...wxyz)
                </td>
              </tr>
              <tr className="border-b border-border">
                <td className="py-2.5 px-4 font-mono text-xs">walletName</td>
                <td className="py-2.5 px-4 font-mono text-xs text-muted-foreground">
                  string | null
                </td>
                <td className="py-2.5 px-4 text-muted-foreground">
                  Connected wallet name
                </td>
              </tr>
              <tr className="border-b border-border">
                <td className="py-2.5 px-4 font-mono text-xs">walletIcon</td>
                <td className="py-2.5 px-4 font-mono text-xs text-muted-foreground">
                  string | null
                </td>
                <td className="py-2.5 px-4 text-muted-foreground">
                  Connected wallet icon URL
                </td>
              </tr>
              <tr className="border-b border-border">
                <td className="py-2.5 px-4 font-mono text-xs">connected</td>
                <td className="py-2.5 px-4 font-mono text-xs text-muted-foreground">
                  boolean
                </td>
                <td className="py-2.5 px-4 text-muted-foreground">
                  Is wallet connected
                </td>
              </tr>
              <tr className="border-b border-border">
                <td className="py-2.5 px-4 font-mono text-xs">connecting</td>
                <td className="py-2.5 px-4 font-mono text-xs text-muted-foreground">
                  boolean
                </td>
                <td className="py-2.5 px-4 text-muted-foreground">
                  Is connecting in progress
                </td>
              </tr>
              <tr className="border-b border-border">
                <td className="py-2.5 px-4 font-mono text-xs">disconnecting</td>
                <td className="py-2.5 px-4 font-mono text-xs text-muted-foreground">
                  boolean
                </td>
                <td className="py-2.5 px-4 text-muted-foreground">
                  Is disconnect in progress
                </td>
              </tr>
              <tr className="border-b border-border">
                <td className="py-2.5 px-4 font-mono text-xs">balance</td>
                <td className="py-2.5 px-4 font-mono text-xs text-muted-foreground">
                  WalletBalance | null
                </td>
                <td className="py-2.5 px-4 text-muted-foreground">
                  SOL balance with refetch
                </td>
              </tr>
              <tr className="border-b border-border">
                <td className="py-2.5 px-4 font-mono text-xs">copyAddress</td>
                <td className="py-2.5 px-4 font-mono text-xs text-muted-foreground">
                  () =&gt; Promise
                </td>
                <td className="py-2.5 px-4 text-muted-foreground">
                  Copy address to clipboard
                </td>
              </tr>
              <tr className="border-b border-border">
                <td className="py-2.5 px-4 font-mono text-xs">copied</td>
                <td className="py-2.5 px-4 font-mono text-xs text-muted-foreground">
                  boolean
                </td>
                <td className="py-2.5 px-4 text-muted-foreground">
                  Was address recently copied
                </td>
              </tr>
              <tr className="border-b border-border">
                <td className="py-2.5 px-4 font-mono text-xs">connect</td>
                <td className="py-2.5 px-4 font-mono text-xs text-muted-foreground">
                  (walletId) =&gt; Promise
                </td>
                <td className="py-2.5 px-4 text-muted-foreground">
                  Connect to wallet by ID
                </td>
              </tr>
              <tr className="border-b border-border">
                <td className="py-2.5 px-4 font-mono text-xs">disconnect</td>
                <td className="py-2.5 px-4 font-mono text-xs text-muted-foreground">
                  () =&gt; Promise
                </td>
                <td className="py-2.5 px-4 text-muted-foreground">
                  Disconnect wallet
                </td>
              </tr>
              <tr className="border-b border-border">
                <td className="py-2.5 px-4 font-mono text-xs">signMessage</td>
                <td className="py-2.5 px-4 font-mono text-xs text-muted-foreground">
                  (msg) =&gt; Promise | null
                </td>
                <td className="py-2.5 px-4 text-muted-foreground">
                  Sign a message
                </td>
              </tr>
              <tr className="border-b border-border">
                <td className="py-2.5 px-4 font-mono text-xs">
                  signTransaction
                </td>
                <td className="py-2.5 px-4 font-mono text-xs text-muted-foreground">
                  (tx) =&gt; Promise | null
                </td>
                <td className="py-2.5 px-4 text-muted-foreground">
                  Sign a transaction
                </td>
              </tr>
              <tr>
                <td className="py-2.5 px-4 font-mono text-xs">
                  signAndSendTransaction
                </td>
                <td className="py-2.5 px-4 font-mono text-xs text-muted-foreground">
                  (tx) =&gt; Promise | null
                </td>
                <td className="py-2.5 px-4 text-muted-foreground">
                  Sign and send transaction
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Balance */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight">Balance</h2>
        <p className="text-muted-foreground">
          Access the connected wallet&apos;s SOL balance with automatic refresh
          support.
        </p>
        <CodeBlock language="tsx" expandable={false}>
          {balanceCode}
        </CodeBlock>
      </section>

      {/* Copy Address */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight">Copy Address</h2>
        <p className="text-muted-foreground">
          Copy the wallet address to clipboard with built-in feedback state.
        </p>
        <CodeBlock language="tsx" expandable={false}>
          {copyAddressCode}
        </CodeBlock>
      </section>

      {/* Sign Message */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight">Sign Message</h2>
        <CodeBlock language="tsx" expandable={false}>
          {signMessageCode}
        </CodeBlock>
      </section>
    </div>
  );
}
