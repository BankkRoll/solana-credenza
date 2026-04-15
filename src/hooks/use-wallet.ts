"use client";

/**
 * Wallet hook that wraps @solana/connector hooks
 * Provides wallet state, connection, and signing capabilities
 */

import * as React from "react";
import {
  useWallet as useConnectorWallet,
  useConnectWallet,
  useDisconnectWallet,
  useWalletConnectors,
  useTransactionSigner,
  useBalance,
  useWalletInfo,
  useAccount,
  type WalletConnectorMetadata,
  type WalletConnectorId,
} from "@solana/connector";

export interface WalletInfo {
  id: string;
  name: string;
  icon: string;
  installed: boolean;
  ready: boolean;
}

export interface UseWalletReturn {
  // State
  wallets: WalletInfo[];
  status: "disconnected" | "connecting" | "connected" | "error";
  publicKey: string | null;
  connected: boolean;
  connecting: boolean;

  // Connected wallet info
  walletName: string | null;
  walletIcon: string | null;
  formattedAddress: string;
  copyAddress: () => Promise<{ success: boolean }>;
  copied: boolean;

  // Actions
  connect: (walletId: string) => Promise<void>;
  disconnect: () => Promise<void>;
  disconnecting: boolean;

  // Signing (available when connected)
  signMessage: ((message: Uint8Array) => Promise<Uint8Array>) | null;
  signTransaction: (<T>(tx: T) => Promise<T>) | null;
  signAndSendTransaction: (<T>(tx: T) => Promise<string>) | null;

  // Balance
  balance: {
    sol: number;
    lamports: bigint;
    formatted: string;
    isLoading: boolean;
    refetch: () => Promise<void>;
  } | null;
}

// Legacy context for backwards compatibility
export const WalletContext = React.createContext<UseWalletReturn | null>(null);
WalletContext.displayName = "WalletContext";

/**
 * Hook for accessing wallet state and methods
 *
 * Must be used within a WalletProvider (which uses AppProvider from @solana/connector)
 *
 * @example
 * ```tsx
 * function WalletStatus() {
 *   const { connected, publicKey, connect, disconnect, wallets } = useWallet()
 *
 *   if (!connected) {
 *     return (
 *       <div>
 *         {wallets.map(wallet => (
 *           <button key={wallet.id} onClick={() => connect(wallet.id)}>
 *             {wallet.name}
 *           </button>
 *         ))}
 *       </div>
 *     )
 *   }
 *
 *   return (
 *     <div>
 *       <p>Connected: {publicKey}</p>
 *       <button onClick={disconnect}>Disconnect</button>
 *     </div>
 *   )
 * }
 * ```
 */
export function useWallet(): UseWalletReturn {
  // Connector hooks
  const wallet = useConnectorWallet();
  const { connect: connectWallet, isConnecting } = useConnectWallet();
  const { disconnect: disconnectWallet, isDisconnecting } =
    useDisconnectWallet();
  const connectors = useWalletConnectors();
  const { signer, ready: signerReady } = useTransactionSigner();
  const balanceData = useBalance();
  const walletInfo = useWalletInfo();
  const account = useAccount();

  // Transform connectors to our wallet format
  const wallets: WalletInfo[] = connectors.map(
    (c: WalletConnectorMetadata) => ({
      id: c.id,
      name: c.name,
      icon: c.icon || "",
      installed: c.ready,
      ready: c.ready,
    }),
  );

  // Map status
  const status =
    wallet.status === "connected"
      ? "connected"
      : wallet.status === "connecting" || isConnecting
        ? "connecting"
        : wallet.status === "error"
          ? "error"
          : "disconnected";

  // Connect function
  const connect = React.useCallback(
    async (walletId: string): Promise<void> => {
      await connectWallet(walletId as WalletConnectorId);
    },
    [connectWallet],
  );

  // Disconnect function
  const disconnect = React.useCallback(async (): Promise<void> => {
    await disconnectWallet();
  }, [disconnectWallet]);

  // Signing functions (only available when connected)
  const signMessage = React.useMemo(() => {
    if (!signerReady || !signer?.signMessage) return null;
    return async (message: Uint8Array): Promise<Uint8Array> => {
      return signer.signMessage!(message);
    };
  }, [signerReady, signer]);

  const signTransaction = React.useMemo(() => {
    if (!signerReady || !signer?.signTransaction) return null;
    return async <T>(tx: T): Promise<T> => {
      return signer.signTransaction(
        tx as Parameters<typeof signer.signTransaction>[0],
      ) as T;
    };
  }, [signerReady, signer]);

  const signAndSendTransaction = React.useMemo(() => {
    if (!signerReady || !signer?.signAndSendTransaction) return null;
    return async <T>(tx: T): Promise<string> => {
      const result = await signer.signAndSendTransaction(
        tx as Parameters<typeof signer.signAndSendTransaction>[0],
      );
      return String(result);
    };
  }, [signerReady, signer]);

  // Balance with refetch
  const balance = React.useMemo(() => {
    if (!balanceData) return null;
    return {
      sol: balanceData.solBalance ?? 0,
      lamports: balanceData.lamports ?? BigInt(0),
      formatted: balanceData.formattedSol ?? "0",
      isLoading: balanceData.isLoading,
      refetch: balanceData.refetch,
    };
  }, [balanceData]);

  return {
    wallets,
    status,
    publicKey: wallet.account ?? null,
    connected: status === "connected",
    connecting: status === "connecting",

    // Connected wallet info
    walletName: walletInfo.name,
    walletIcon: walletInfo.icon,
    formattedAddress: account.formatted,
    copyAddress: account.copy,
    copied: account.copied,

    // Actions
    connect,
    disconnect,
    disconnecting: isDisconnecting,

    // Signing
    signMessage,
    signTransaction,
    signAndSendTransaction,

    // Balance
    balance,
  };
}
