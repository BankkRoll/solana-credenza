/**
 * Shared types for Solana Credenza components
 * Works with @solana/connector (ConnectorKit)
 */

/**
 * Represents a Solana wallet that can be connected
 */
export interface Wallet {
  /** Unique identifier for the wallet */
  readonly id: string;
  /** Display name of the wallet */
  readonly name: string;
  /** URL to the wallet's icon/logo */
  readonly icon: string;
  /** Whether the wallet is currently installed/available */
  readonly installed?: boolean;
  /** URL to download/install the wallet */
  readonly downloadUrl?: string;
}

/**
 * Connection status for the wallet
 */
export type ConnectionStatus =
  | "disconnected"
  | "connecting"
  | "connected"
  | "error";

/**
 * Configuration options for the wallet provider
 */
export interface WalletProviderConfig {
  /** Solana cluster to connect to */
  cluster?: "mainnet" | "devnet" | "testnet";
  /** Whether to automatically connect on mount */
  autoConnect?: boolean;
  /** Enable WalletConnect support */
  walletConnect?: boolean;
  /** Callback when an error occurs */
  onError?: (error: Error) => void;
}

/**
 * Balance information
 */
export interface WalletBalance {
  /** Balance in SOL */
  sol: number;
  /** Balance in lamports */
  lamports: bigint;
  /** Whether balance is loading */
  isLoading: boolean;
}

/**
 * Context value provided by the WalletProvider
 * Now uses @solana/connector under the hood
 */
export interface WalletContextValue {
  /** Available wallets from connector */
  readonly wallets: readonly Wallet[];
  /** Current connection status */
  readonly status: ConnectionStatus;
  /** Whether currently connecting */
  readonly connecting: boolean;
  /** Whether connected */
  readonly connected: boolean;
  /** Connected wallet's public key (address) */
  readonly publicKey: string | null;
  /** Connect to a specific wallet by ID */
  connect: (walletId: string) => Promise<void>;
  /** Disconnect from current wallet */
  disconnect: () => Promise<void>;
  /** Sign a message (available when connected) */
  signMessage: ((message: Uint8Array) => Promise<Uint8Array>) | null;
  /** Sign a transaction (available when connected) */
  signTransaction: (<T>(tx: T) => Promise<T>) | null;
  /** Sign and send a transaction (available when connected) */
  signAndSendTransaction: (<T>(tx: T) => Promise<string>) | null;
  /** Balance information */
  balance: WalletBalance | null;
}
