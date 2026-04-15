"use client";

import * as React from "react";

import { Check, Copy } from "lucide-react";

import { cn } from "@/lib/utils";

type PackageManager = "pnpm" | "npm" | "yarn" | "bun";

interface PackageManagerTabsProps {
  commands: {
    pnpm: string;
    npm: string;
    yarn: string;
    bun: string;
  };
  className?: string;
}

const STORAGE_KEY = "preferred-package-manager";

const packageManagers: { id: PackageManager; label: string }[] = [
  { id: "pnpm", label: "pnpm" },
  { id: "npm", label: "npm" },
  { id: "yarn", label: "yarn" },
  { id: "bun", label: "bun" },
];

export function PackageManagerTabs({
  commands,
  className,
}: PackageManagerTabsProps) {
  const [activeManager, setActiveManager] =
    React.useState<PackageManager>("pnpm");
  const [copied, setCopied] = React.useState(false);

  // Load preference from localStorage on mount
  React.useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY) as PackageManager | null;
    if (saved && packageManagers.some((pm) => pm.id === saved)) {
      setActiveManager(saved);
    }
  }, []);

  const handleSelect = (manager: PackageManager) => {
    setActiveManager(manager);
    localStorage.setItem(STORAGE_KEY, manager);
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(commands[activeManager]);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  return (
    <div
      className={cn(
        "rounded-lg border border-border overflow-hidden my-4",
        className,
      )}
    >
      {/* Tabs */}
      <div className="flex items-center justify-between border-b border-border bg-muted/30 px-1 py-1">
        <div className="flex items-center gap-0.5">
          {packageManagers.map((pm) => (
            <button
              key={pm.id}
              onClick={() => handleSelect(pm.id)}
              className={cn(
                "flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors",
                activeManager === pm.id
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/50",
              )}
            >
              <PackageManagerIcon manager={pm.id} className="h-3.5 w-3.5" />
              {pm.label}
            </button>
          ))}
        </div>
        <button
          onClick={copyToClipboard}
          className={cn(
            "flex h-7 w-7 items-center justify-center rounded-md mr-1",
            "text-muted-foreground transition-colors",
            "hover:bg-muted hover:text-foreground",
          )}
          aria-label={copied ? "Copied" : "Copy command"}
        >
          {copied ? (
            <Check className="h-3.5 w-3.5 text-green-500" />
          ) : (
            <Copy className="h-3.5 w-3.5" />
          )}
        </button>
      </div>

      {/* Command */}
      <div className="flex items-center px-4 py-3 bg-muted/20">
        <span className="text-muted-foreground mr-2 select-none">$</span>
        <code className="text-sm text-foreground font-mono overflow-x-auto">
          {commands[activeManager]}
        </code>
      </div>
    </div>
  );
}

// Package manager icons
function PackageManagerIcon({
  manager,
  className,
}: {
  manager: PackageManager;
  className?: string;
}) {
  const icons: Record<PackageManager, React.ReactNode> = {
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

// Helper to generate commands for shadcn registry
export function createRegistryCommands(
  registryUrl: string,
): PackageManagerTabsProps["commands"] {
  return {
    pnpm: `pnpm dlx shadcn@latest add ${registryUrl}`,
    npm: `npx shadcn@latest add ${registryUrl}`,
    yarn: `yarn dlx shadcn@latest add ${registryUrl}`,
    bun: `bunx shadcn@latest add ${registryUrl}`,
  };
}

// Helper to generate install commands for packages
export function createInstallCommands(
  packages: string,
): PackageManagerTabsProps["commands"] {
  return {
    pnpm: `pnpm add ${packages}`,
    npm: `npm install ${packages}`,
    yarn: `yarn add ${packages}`,
    bun: `bun add ${packages}`,
  };
}

// Registry paths (relative)
export const REGISTRY_PATHS = {
  credenzaRadix: "/r/credenza-radix.json",
  credenzaBase: "/r/credenza-base.json",
  useWallet: "/r/use-wallet.json",
  useMediaQuery: "/r/use-media-query.json",
} as const;

// Hook to get registry commands with current origin
export function useRegistryCommands() {
  const [origin, setOrigin] = React.useState("http://localhost:3000");

  React.useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  return React.useMemo(
    () => ({
      credenzaRadix: createRegistryCommands(
        `${origin}${REGISTRY_PATHS.credenzaRadix}`,
      ),
      credenzaBase: createRegistryCommands(
        `${origin}${REGISTRY_PATHS.credenzaBase}`,
      ),
      useWallet: createRegistryCommands(`${origin}${REGISTRY_PATHS.useWallet}`),
      useMediaQuery: createRegistryCommands(
        `${origin}${REGISTRY_PATHS.useMediaQuery}`,
      ),
    }),
    [origin],
  );
}

// Installation steps component for multi-step installs
interface InstallationStepsProps {
  steps: {
    title: string;
    description?: string;
    commands: PackageManagerTabsProps["commands"];
  }[];
  className?: string;
}

export function InstallationSteps({
  steps,
  className,
}: InstallationStepsProps) {
  return (
    <div className={cn("space-y-6", className)}>
      {steps.map((step, index) => (
        <div key={index}>
          <div className="flex items-start gap-3 mb-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-medium shrink-0 mt-0.5">
              {index + 1}
            </span>
            <div>
              <h4 className="text-sm font-medium text-foreground">
                {step.title}
              </h4>
              {step.description && (
                <p className="text-xs text-muted-foreground mt-0.5">
                  {step.description}
                </p>
              )}
            </div>
          </div>
          <div className="ml-9">
            <PackageManagerTabs commands={step.commands} />
          </div>
        </div>
      ))}
    </div>
  );
}

// Dependencies list component
interface DependenciesListProps {
  title?: string;
  dependencies: {
    name: string;
    version?: string;
    description: string;
    optional?: boolean;
  }[];
  className?: string;
}

export function DependenciesList({
  title = "Dependencies",
  dependencies,
  className,
}: DependenciesListProps) {
  return (
    <div
      className={cn(
        "rounded-lg border border-border overflow-hidden my-4",
        className,
      )}
    >
      <div className="px-4 py-2 bg-muted/30 border-b border-border">
        <h4 className="text-sm font-medium text-foreground">{title}</h4>
      </div>
      <div className="divide-y divide-border">
        {dependencies.map((dep) => (
          <div
            key={dep.name}
            className="flex items-start justify-between px-4 py-3"
          >
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <code className="text-sm font-mono text-foreground">
                  {dep.name}
                </code>
                {dep.version && (
                  <span className="text-xs text-muted-foreground">
                    {dep.version}
                  </span>
                )}
                {dep.optional && (
                  <span className="text-xs px-1.5 py-0.5 rounded bg-muted text-muted-foreground">
                    optional
                  </span>
                )}
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">
                {dep.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
