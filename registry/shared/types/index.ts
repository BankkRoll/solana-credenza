export interface Wallet {
  readonly id: string;
  readonly name: string;
  readonly icon: string;
  readonly installed?: boolean;
  readonly downloadUrl?: string;
}

export type ConnectionStatus =
  | "disconnected"
  | "connecting"
  | "connected"
  | "error";

export interface WalletBalance {
  readonly sol: number;
  readonly lamports: bigint;
  readonly formatted: string;
  readonly isLoading: boolean;
  refetch: () => Promise<void>;
}

export interface WalletContextValue {
  readonly wallets: readonly Wallet[];
  readonly selectedWallet: Wallet | null;
  readonly status: ConnectionStatus;
  readonly connecting: boolean;
  readonly connected: boolean;
  readonly disconnecting: boolean;
  readonly publicKey: string | null;

  // Connected wallet info
  readonly walletName: string | null;
  readonly walletIcon: string | null;
  readonly formattedAddress: string;
  copyAddress: () => Promise<{ success: boolean }>;
  readonly copied: boolean;

  // Balance
  readonly balance: WalletBalance | null;

  // Actions
  connect: (wallet: Wallet) => Promise<void>;
  disconnect: () => Promise<void>;
  select: (wallet: Wallet) => void;
}

export interface CredenzaProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: React.ReactNode;
}

export interface CredenzaContentProps {
  className?: string;
  children: React.ReactNode;
}

export const DESKTOP_BREAKPOINT = "(min-width: 768px)";
