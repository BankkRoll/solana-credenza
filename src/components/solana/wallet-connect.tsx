"use client";

import * as React from "react";
import { Popover } from "@base-ui/react/popover";
import { useWallet, type WalletInfo } from "@/hooks/use-wallet";
import {
  Credenza,
  CredenzaContent,
  CredenzaHeader,
  CredenzaTitle,
  CredenzaDescription,
  CredenzaBody,
  CredenzaFooter,
} from "@/components/ui/base/credenza";
import { WalletButton } from "./wallet-button";
import { Button } from "@/components/ui/base/button";
import { cn } from "@/lib/utils";

export interface WalletConnectProps {
  className?: string;
  connectLabel?: string;
  modalTitle?: string;
  modalDescription?: string;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  onWalletSelect?: (wallet: WalletInfo) => void;
  onConnect?: (publicKey: string) => void;
  onDisconnect?: () => void;
}

interface WalletItemProps {
  wallet: WalletInfo;
  onSelect: (wallet: WalletInfo) => void;
  isConnecting: boolean;
  isSelected: boolean;
}

function WalletItem({
  wallet,
  onSelect,
  isConnecting,
  isSelected,
}: WalletItemProps): React.JSX.Element {
  return (
    <button
      type="button"
      onClick={() => onSelect(wallet)}
      disabled={isConnecting}
      className={cn(
        "group relative flex w-full items-center gap-4 rounded-xl p-4 text-left",
        "border border-border/50 bg-background/50",
        "transition-all duration-200 ease-out",
        "hover:bg-accent/50 hover:border-accent-foreground/20 hover:shadow-sm",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        "disabled:pointer-events-none disabled:opacity-50",
        isSelected && "border-primary bg-primary/5 shadow-sm",
      )}
    >
      <div
        className={cn(
          "relative flex h-12 w-12 shrink-0 items-center justify-center",
          "rounded-xl bg-muted/50 ring-1 ring-border/50",
          "transition-transform duration-200 group-hover:scale-105",
        )}
      >
        {wallet.icon ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={wallet.icon}
            alt={`${wallet.name} icon`}
            width={28}
            height={28}
            className="rounded-lg"
          />
        ) : (
          <span className="text-lg font-semibold text-muted-foreground">
            {wallet.name[0]}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-0.5">
        <span className="font-medium text-foreground">{wallet.name}</span>
        <span className="text-xs text-muted-foreground">
          {wallet.installed ? (
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
              Detected
            </span>
          ) : (
            "Not installed"
          )}
        </span>
      </div>

      <div className="flex h-8 w-8 items-center justify-center">
        {isConnecting && isSelected ? (
          <span className="h-5 w-5 animate-spin rounded-full border-2 border-primary border-t-transparent" />
        ) : (
          <svg
            className="h-5 w-5 text-muted-foreground/50 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-foreground"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 5l7 7-7 7"
            />
          </svg>
        )}
      </div>
    </button>
  );
}

function ConnectedDropdown({
  className,
  onDisconnect,
}: {
  className?: string;
  onDisconnect?: () => void;
}): React.JSX.Element {
  const [dropdownOpen, setDropdownOpen] = React.useState(false);
  const {
    walletName,
    walletIcon,
    formattedAddress,
    copyAddress,
    copied,
    balance,
    disconnect,
    disconnecting,
  } = useWallet();

  const handleDisconnect = React.useCallback(async () => {
    await disconnect();
    setDropdownOpen(false);
    onDisconnect?.();
  }, [disconnect, onDisconnect]);

  const handleCopy = React.useCallback(async () => {
    await copyAddress();
  }, [copyAddress]);

  return (
    <Popover.Root open={dropdownOpen} onOpenChange={setDropdownOpen}>
      <Popover.Trigger
        className={cn(
          "inline-flex items-center gap-2 h-9 px-3 rounded-lg",
          "border border-border bg-background",
          "hover:bg-accent hover:border-accent-foreground/20",
          "transition-colors duration-200",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          className,
        )}
      >
        {walletIcon ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={walletIcon}
            alt={walletName || "Wallet"}
            className="h-5 w-5 rounded-full"
          />
        ) : (
          <div className="h-5 w-5 rounded-full bg-primary/20 flex items-center justify-center">
            <svg
              className="h-3 w-3"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 12a2.25 2.25 0 00-2.25-2.25H15a3 3 0 11-6 0H5.25A2.25 2.25 0 003 12m18 0v6a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 18v-6m18 0V9M3 12V9m18 0a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 9m18 0V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v3"
              />
            </svg>
          </div>
        )}
        <span className="text-sm font-medium">{formattedAddress}</span>
        <svg
          className={cn(
            "h-4 w-4 text-muted-foreground transition-transform duration-200",
            dropdownOpen && "rotate-180",
          )}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </Popover.Trigger>

      <Popover.Portal>
        <Popover.Positioner sideOffset={8} align="end">
          <Popover.Popup
            className={cn(
              "z-50 w-72 rounded-xl border border-border bg-popover p-4 shadow-lg",
              "animate-in fade-in-0 zoom-in-95",
            )}
          >
            {/* Header */}
            <div className="flex items-center gap-3 mb-4">
              {walletIcon ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={walletIcon}
                  alt={walletName || "Wallet"}
                  className="h-10 w-10 rounded-full"
                />
              ) : (
                <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21 12a2.25 2.25 0 00-2.25-2.25H15a3 3 0 11-6 0H5.25A2.25 2.25 0 003 12m18 0v6a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 18v-6m18 0V9M3 12V9m18 0a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 9m18 0V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v3"
                    />
                  </svg>
                </div>
              )}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold truncate">
                  {formattedAddress}
                </p>
                <p className="text-xs text-muted-foreground">{walletName}</p>
              </div>
              <button
                onClick={handleCopy}
                className={cn(
                  "h-8 w-8 rounded-lg flex items-center justify-center",
                  "border border-border hover:bg-accent transition-colors",
                )}
              >
                {copied ? (
                  <svg
                    className="h-4 w-4 text-green-500"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                ) : (
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                    />
                  </svg>
                )}
              </button>
            </div>

            {/* Balance */}
            {balance && (
              <div className="rounded-lg border border-border bg-muted/30 p-3 mb-4">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-muted-foreground">Balance</span>
                  <button
                    onClick={() => balance.refetch()}
                    className="p-1 rounded hover:bg-accent transition-colors"
                    disabled={balance.isLoading}
                  >
                    <svg
                      className={cn(
                        "h-3 w-3",
                        balance.isLoading && "animate-spin",
                      )}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                      />
                    </svg>
                  </button>
                </div>
                <p className="text-lg font-bold">{balance.formatted} SOL</p>
              </div>
            )}

            {/* Disconnect */}
            <button
              onClick={handleDisconnect}
              disabled={disconnecting}
              className={cn(
                "w-full flex items-center justify-center gap-2 h-10 rounded-lg",
                "bg-destructive text-destructive-foreground",
                "hover:bg-destructive/90 transition-colors",
                "disabled:opacity-50 disabled:cursor-not-allowed",
              )}
            >
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                />
              </svg>
              {disconnecting ? "Disconnecting..." : "Disconnect"}
            </button>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}

export function WalletConnect({
  className,
  connectLabel = "Connect Wallet",
  modalTitle = "Connect Wallet",
  modalDescription = "Choose a wallet to connect to this application.",
  open: controlledOpen,
  onOpenChange: controlledOnOpenChange,
  onWalletSelect,
  onConnect,
  onDisconnect,
}: WalletConnectProps): React.JSX.Element {
  const [internalOpen, setInternalOpen] = React.useState(false);
  const [selectedWalletId, setSelectedWalletId] = React.useState<string | null>(
    null,
  );

  const { wallets, connected, connecting, publicKey, connect } = useWallet();

  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen : internalOpen;
  const setOpen = isControlled
    ? controlledOnOpenChange ?? (() => {})
    : setInternalOpen;

  React.useEffect(() => {
    if (connected && publicKey) {
      setOpen(false);
      setSelectedWalletId(null);
      onConnect?.(publicKey);
    }
  }, [connected, publicKey, setOpen, onConnect]);

  const handleWalletSelect = React.useCallback(
    async (wallet: WalletInfo) => {
      setSelectedWalletId(wallet.id);
      onWalletSelect?.(wallet);
      await connect(wallet.id);
    },
    [connect, onWalletSelect],
  );

  if (connected && publicKey) {
    return (
      <ConnectedDropdown className={className} onDisconnect={onDisconnect} />
    );
  }

  return (
    <Credenza open={open} onOpenChange={setOpen}>
      <WalletButton
        className={className}
        connectLabel={connectLabel}
        onClick={() => setOpen(true)}
      />

      <CredenzaContent>
        <CredenzaHeader>
          <CredenzaTitle>{modalTitle}</CredenzaTitle>
          <CredenzaDescription>{modalDescription}</CredenzaDescription>
        </CredenzaHeader>

        <CredenzaBody>
          {wallets.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-muted/50">
                <svg
                  className="h-8 w-8 text-muted-foreground"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 12a2.25 2.25 0 00-2.25-2.25H15a3 3 0 11-6 0H5.25A2.25 2.25 0 003 12m18 0v6a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 18v-6m18 0V9M3 12V9m18 0a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 9m18 0V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v3"
                  />
                </svg>
              </div>
              <p className="text-sm font-medium text-foreground">
                No wallets found
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Install a Solana wallet extension to continue
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              {wallets.map((wallet) => (
                <WalletItem
                  key={wallet.id}
                  wallet={wallet}
                  onSelect={handleWalletSelect}
                  isConnecting={connecting}
                  isSelected={selectedWalletId === wallet.id}
                />
              ))}
            </div>
          )}
        </CredenzaBody>

        <CredenzaFooter>
          <Button
            variant="outline"
            className="w-full sm:w-auto"
            onClick={() => setOpen(false)}
          >
            Cancel
          </Button>
        </CredenzaFooter>
      </CredenzaContent>
    </Credenza>
  );
}

export { WalletButton } from "./wallet-button";
export { WalletProvider } from "./wallet-provider";
