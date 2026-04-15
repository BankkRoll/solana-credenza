"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { PackageManagerTabs } from "./package-manager-tabs";
import { RegistryFiles } from "./registry-files";

type InstallMethod = "cli" | "manual";

interface Dependency {
  name: string;
  version?: string;
}

interface InstallTabsProps {
  commands: {
    pnpm: string;
    npm: string;
    yarn: string;
    bun: string;
  };
  dependencies?: Dependency[];
  registryDependencies?: string[];
  files?: {
    path: string;
    description?: string;
  }[];
  /** Registry URL for fetching full file contents (e.g., "/r/credenza-base.json") */
  registryUrl?: string;
  /** Additional registry URLs for dependencies */
  registryDependencyUrls?: string[];
  className?: string;
}

const STORAGE_KEY = "preferred-install-method";

// Generate shadcn install commands for registry dependencies
function getShadcnCommands(deps: string[]) {
  const depList = deps.join(" ");
  return {
    pnpm: `pnpm dlx shadcn@latest add ${depList}`,
    npm: `npx shadcn@latest add ${depList}`,
    yarn: `yarn dlx shadcn@latest add ${depList}`,
    bun: `bunx shadcn@latest add ${depList}`,
  };
}

export function InstallTabs({
  commands,
  dependencies = [],
  registryDependencies = [],
  files = [],
  registryUrl,
  registryDependencyUrls = [],
  className,
}: InstallTabsProps) {
  const [activeMethod, setActiveMethod] = React.useState<InstallMethod>("cli");

  React.useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY) as InstallMethod | null;
    if (saved && (saved === "cli" || saved === "manual")) {
      setActiveMethod(saved);
    }
  }, []);

  const handleMethodChange = (method: InstallMethod) => {
    setActiveMethod(method);
    localStorage.setItem(STORAGE_KEY, method);
  };

  const manualInstallCommand = React.useMemo(() => {
    if (dependencies.length === 0) return null;
    const deps = dependencies
      .map((d) => (d.version ? `${d.name}@${d.version}` : d.name))
      .join(" ");
    return {
      pnpm: `pnpm add ${deps}`,
      npm: `npm install ${deps}`,
      yarn: `yarn add ${deps}`,
      bun: `bun add ${deps}`,
    };
  }, [dependencies]);

  const shadcnCommands = React.useMemo(() => {
    if (registryDependencies.length === 0) return null;
    return getShadcnCommands(registryDependencies);
  }, [registryDependencies]);

  // Calculate step numbers
  let stepNumber = 0;
  const getStepNumber = () => ++stepNumber;

  return (
    <div className={cn("space-y-4", className)}>
      {/* Underline tabs for CLI / Manual */}
      <div className="flex items-center gap-6 border-b border-border">
        <button
          onClick={() => handleMethodChange("cli")}
          className={cn(
            "relative pb-3 text-sm font-medium transition-colors",
            activeMethod === "cli"
              ? "text-foreground"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          CLI
          {activeMethod === "cli" && (
            <span className="absolute inset-x-0 bottom-0 h-px bg-foreground" />
          )}
        </button>
        <button
          onClick={() => handleMethodChange("manual")}
          className={cn(
            "relative pb-3 text-sm font-medium transition-colors",
            activeMethod === "manual"
              ? "text-foreground"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          Manual
          {activeMethod === "manual" && (
            <span className="absolute inset-x-0 bottom-0 h-px bg-foreground" />
          )}
        </button>
      </div>

      {/* CLI Content */}
      {activeMethod === "cli" && (
        <div className="space-y-4">
          <PackageManagerTabs commands={commands} />

          {/* Files that will be installed */}
          {files.length > 0 && (
            <div className="rounded-lg border border-border overflow-hidden">
              <div className="border-b border-border bg-muted/30 px-4 py-2">
                <h4 className="text-sm font-medium">Files</h4>
              </div>
              <div className="divide-y divide-border">
                {files.map((file) => (
                  <div
                    key={file.path}
                    className="flex items-center justify-between px-4 py-2.5"
                  >
                    <code className="font-mono text-xs">{file.path}</code>
                    {file.description && (
                      <span className="text-xs text-muted-foreground">
                        {file.description}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Manual Content */}
      {activeMethod === "manual" && (
        <div className="space-y-8">
          {/* Step: Install npm dependencies */}
          {dependencies.length > 0 && manualInstallCommand && (
            <StepSection
              step={getStepNumber()}
              title="Install dependencies"
              description="Install the required npm packages"
            >
              <PackageManagerTabs commands={manualInstallCommand} />
            </StepSection>
          )}

          {/* Step: Install shadcn registry dependencies */}
          {registryDependencies.length > 0 && shadcnCommands && (
            <StepSection
              step={getStepNumber()}
              title="Install shadcn components"
              description={`Required: ${registryDependencies.join(", ")}`}
            >
              <PackageManagerTabs commands={shadcnCommands} />
            </StepSection>
          )}

          {/* Step: Copy files */}
          <StepSection
            step={getStepNumber()}
            title="Copy component files"
            description="Add these files to your project"
          >
            {registryUrl ? (
              <RegistryFiles
                registryUrl={registryUrl}
                dependencyUrls={registryDependencyUrls}
              />
            ) : files.length > 0 ? (
              <div className="rounded-lg border border-border overflow-hidden">
                <div className="divide-y divide-border">
                  {files.map((file) => (
                    <div
                      key={file.path}
                      className="flex items-center justify-between px-4 py-2.5"
                    >
                      <code className="font-mono text-xs">{file.path}</code>
                      {file.description && (
                        <span className="text-xs text-muted-foreground">
                          {file.description}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </StepSection>
        </div>
      )}
    </div>
  );
}

// Step section component for cleaner rendering
interface StepSectionProps {
  step: number;
  title: string;
  description?: string;
  children: React.ReactNode;
}

function StepSection({ step, title, description, children }: StepSectionProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-start gap-4">
        <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-foreground text-sm font-semibold text-background">
          {step}
        </span>
        <div className="pt-0.5">
          <h4 className="font-medium">{title}</h4>
          {description && (
            <p className="mt-0.5 text-sm text-muted-foreground">
              {description}
            </p>
          )}
        </div>
      </div>
      <div className="ml-11">{children}</div>
    </div>
  );
}
