"use client";

/**
 * React hook for Solana wallet connections and transactions.
 * Wraps @solana/connector hooks with a clean, unified API.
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
  wallets: WalletInfo[];
  status: "disconnected" | "connecting" | "connected" | "error";
  publicKey: string | null;
  connected: boolean;
  connecting: boolean;

  walletName: string | null;
  walletIcon: string | null;
  formattedAddress: string;
  copyAddress: () => Promise<{ success: boolean }>;
  copied: boolean;

  connect: (walletId: string) => Promise<void>;
  disconnect: () => Promise<void>;
  disconnecting: boolean;

  signMessage: ((message: Uint8Array) => Promise<Uint8Array>) | null;
  signTransaction: (<T>(tx: T) => Promise<T>) | null;
  signAndSendTransaction: (<T>(tx: T) => Promise<string>) | null;

  balance: {
    sol: number;
    lamports: bigint;
    formatted: string;
    isLoading: boolean;
    refetch: () => Promise<void>;
  } | null;
}

export function useWallet(): UseWalletReturn {
  const wallet = useConnectorWallet();
  const { connect: connectWallet, isConnecting } = useConnectWallet();
  const { disconnect: disconnectWallet, isDisconnecting } =
    useDisconnectWallet();
  const connectors = useWalletConnectors();
  const { signer, ready: signerReady } = useTransactionSigner();
  const balanceData = useBalance();
  const walletInfo = useWalletInfo();
  const account = useAccount();

  const wallets: WalletInfo[] = connectors.map(
    (c: WalletConnectorMetadata) => ({
      id: c.id,
      name: c.name,
      icon: c.icon || "",
      installed: c.ready,
      ready: c.ready,
    }),
  );

  const status =
    wallet.status === "connected"
      ? "connected"
      : wallet.status === "connecting" || isConnecting
        ? "connecting"
        : wallet.status === "error"
          ? "error"
          : "disconnected";

  const connect = React.useCallback(
    async (walletId: string): Promise<void> => {
      await connectWallet(walletId as WalletConnectorId);
    },
    [connectWallet],
  );

  const disconnect = React.useCallback(async (): Promise<void> => {
    await disconnectWallet();
  }, [disconnectWallet]);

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

    walletName: walletInfo.name,
    walletIcon: walletInfo.icon,
    formattedAddress: account.formatted,
    copyAddress: account.copy,
    copied: account.copied,

    connect,
    disconnect,
    disconnecting: isDisconnecting,

    signMessage,
    signTransaction,
    signAndSendTransaction,

    balance,
  };
}
