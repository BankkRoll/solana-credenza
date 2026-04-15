"use client";

import * as React from "react";

import {
  AppProvider,
  getDefaultConfig,
  getDefaultMobileConfig,
} from "@solana/connector";

export interface WalletProviderProps {
  children: React.ReactNode;
  cluster?: "mainnet" | "devnet" | "testnet";
  autoConnect?: boolean;
  walletConnect?: boolean;
  onError?: (error: Error) => void;
}

function getOrigin() {
  if (typeof window === "undefined") return "http://localhost:3000";
  return window.location.origin;
}

export function WalletProvider({
  children,
  cluster = "devnet",
  autoConnect = false,
  walletConnect = false,
  onError,
}: WalletProviderProps): React.JSX.Element {
  const connectorConfig = React.useMemo(
    () =>
      getDefaultConfig({
        appName: "Solana App",
        appUrl: getOrigin(),
        network: cluster,
        autoConnect,
        enableMobile: true,
        walletConnect,
        onError: onError
          ? (error) =>
              onError(error instanceof Error ? error : new Error(String(error)))
          : undefined,
      }),
    [cluster, autoConnect, walletConnect, onError],
  );

  const mobileConfig = React.useMemo(
    () =>
      getDefaultMobileConfig({
        appName: "Solana App",
        appUrl: getOrigin(),
      }),
    [],
  );

  return (
    <AppProvider connectorConfig={connectorConfig} mobile={mobileConfig}>
      {children}
    </AppProvider>
  );
}
