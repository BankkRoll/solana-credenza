# Solana Credenza

Beautiful, accessible wallet connection components for Solana dApps. Built on [Wallet Standard](https://github.com/anza-xyz/wallet-standard) with automatic wallet detection.

<img width="1921" height="1268" alt="image" src="https://github.com/user-attachments/assets/1434e7ce-79b2-449e-a068-fea0f46af154" />

## Features

- **Wallet Standard** - Auto-detects Phantom, Solflare, Backpack, and any compliant wallet
- **Responsive Design** - Dialog on desktop, Drawer on mobile
- **Two UI Libraries** - Choose between Radix UI or Base UI primitives
- **Modern Stack** - Next.js 16, React 19, Tailwind CSS v4
- **shadcn Registry** - One-command installation

## Quick Start

### Prerequisites

- React 18+
- Next.js 14+ (App Router)
- Tailwind CSS v4
- [shadcn/ui initialized](https://ui.shadcn.com/docs/installation)

### Install

**Radix UI (recommended):**

```bash
pnpm dlx shadcn@latest add https://your-domain.com/r/credenza-radix.json
```

**Base UI:**

```bash
pnpm dlx shadcn@latest add https://your-domain.com/r/credenza-base.json
```

### Setup

Wrap your app with `WalletProvider`:

```tsx
// app/providers.tsx
"use client";

import { WalletProvider } from "@/components/solana/wallet-provider";

export function Providers({ children }: { children: React.ReactNode }) {
  return <WalletProvider cluster="devnet">{children}</WalletProvider>;
}
```

### Usage

```tsx
import { WalletConnect } from "@/components/solana/wallet-connect";

export default function Page() {
  return <WalletConnect />;
}
```

## Components

### WalletConnect

The main wallet connection UI with two states:

**Disconnected:**

- Click to open wallet selection modal
- Dialog on desktop, Drawer on mobile
- Auto-detects installed wallets
- Loading states during connection

**Connected:**

- Wallet icon + truncated address
- Dropdown with balance display
- Copy address to clipboard
- One-click disconnect

### WalletProvider Props

| Prop            | Type                                 | Default    |
| --------------- | ------------------------------------ | ---------- |
| `cluster`       | `"mainnet" \| "devnet" \| "testnet"` | `"devnet"` |
| `autoConnect`   | `boolean`                            | `false`    |
| `walletConnect` | `boolean`                            | `false`    |
| `onError`       | `(error: Error) => void`             | -          |

### WalletConnect Props

| Prop               | Type                              | Default                                        |
| ------------------ | --------------------------------- | ---------------------------------------------- |
| `className`        | `string`                          | -                                              |
| `connectLabel`     | `string`                          | `"Connect Wallet"`                             |
| `modalTitle`       | `string`                          | `"Connect Wallet"`                             |
| `modalDescription` | `string`                          | `"Choose a wallet to connect to this application."` |
| `open`             | `boolean`                         | -                                              |
| `onOpenChange`     | `(open: boolean) => void`         | -                                              |
| `onWalletSelect`   | `(wallet: WalletInfo) => void`    | -                                              |
| `onConnect`        | `(publicKey: string) => void`     | -                                              |
| `onDisconnect`     | `() => void`                      | -                                              |

## Hooks

### useWallet

Access wallet state and actions:

```tsx
import { useWallet } from "@/hooks/use-wallet";

function MyComponent() {
  const { connected, publicKey, balance, connect, disconnect } = useWallet();

  return <div>{connected ? publicKey : "Not connected"}</div>;
}
```

#### Return Values

| Property               | Type                                        | Description                          |
| ---------------------- | ------------------------------------------- | ------------------------------------ |
| `wallets`              | `WalletInfo[]`                              | Available wallets                    |
| `status`               | `"disconnected" \| "connecting" \| "connected" \| "error"` | Connection status    |
| `publicKey`            | `string \| null`                            | Connected wallet address             |
| `connected`            | `boolean`                                   | Whether wallet is connected          |
| `connecting`           | `boolean`                                   | Whether connection is in progress    |
| `walletName`           | `string \| null`                            | Name of connected wallet             |
| `walletIcon`           | `string \| null`                            | Icon URL of connected wallet         |
| `formattedAddress`     | `string`                                    | Truncated address (e.g., "ABC...XYZ")|
| `copyAddress`          | `() => Promise<{ success: boolean }>`       | Copy address to clipboard            |
| `copied`               | `boolean`                                   | Whether address was just copied      |
| `connect`              | `(walletId: string) => Promise<void>`       | Connect to a wallet                  |
| `disconnect`           | `() => Promise<void>`                       | Disconnect wallet                    |
| `disconnecting`        | `boolean`                                   | Whether disconnect is in progress    |
| `signMessage`          | `((msg: Uint8Array) => Promise<Uint8Array>) \| null` | Sign a message            |
| `signTransaction`      | `(<T>(tx: T) => Promise<T>) \| null`        | Sign a transaction                   |
| `signAndSendTransaction` | `(<T>(tx: T) => Promise<string>) \| null` | Sign and send transaction            |
| `balance`              | `{ sol, lamports, formatted, isLoading, refetch } \| null` | Wallet balance      |

## Supported Wallets

Built on the [Wallet Standard](https://github.com/anza-xyz/wallet-standard) protocol. Automatically detects and supports any wallet that implements the standard, including:

- Phantom
- Solflare
- Backpack
- Glow
- And any other Wallet Standard compliant wallet

## Development

```bash
pnpm install
pnpm dev
```

## License

MIT
