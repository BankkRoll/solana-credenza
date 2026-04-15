"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { CodeBlock } from "./code-block";
import { ChevronDown, FileCode, Loader2, AlertCircle } from "lucide-react";

interface RegistryFile {
  path: string;
  content: string;
  type: string;
  target: string;
}

interface RegistryData {
  name: string;
  title: string;
  description: string;
  dependencies: string[];
  registryDependencies: string[];
  files: RegistryFile[];
}

interface RegistryFilesProps {
  /** Registry URL to fetch (e.g., "/r/credenza-base.json") */
  registryUrl: string;
  /** Optional additional registry URLs for dependencies (e.g., use-wallet, use-media-query) */
  dependencyUrls?: string[];
  /** Class name for styling */
  className?: string;
}

/**
 * Fetches registry JSON and displays all files with full code.
 * Used for manual installation - always in sync with the registry.
 */
export function RegistryFiles({
  registryUrl,
  dependencyUrls = [],
  className,
}: RegistryFilesProps) {
  const [data, setData] = React.useState<RegistryData | null>(null);
  const [depData, setDepData] = React.useState<RegistryData[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const [expandedFiles, setExpandedFiles] = React.useState<Set<string>>(
    new Set(),
  );

  // Fetch main registry and dependencies
  React.useEffect(() => {
    async function fetchRegistry() {
      setLoading(true);
      setError(null);

      try {
        // Fetch main registry
        const mainRes = await fetch(registryUrl);
        if (!mainRes.ok) throw new Error(`Failed to fetch ${registryUrl}`);
        const mainData: RegistryData = await mainRes.json();
        setData(mainData);

        // Fetch dependency registries
        const deps = await Promise.all(
          dependencyUrls.map(async (url) => {
            const res = await fetch(url);
            if (!res.ok) return null;
            return res.json() as Promise<RegistryData>;
          }),
        );
        setDepData(deps.filter((d): d is RegistryData => d !== null));
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to fetch registry",
        );
      } finally {
        setLoading(false);
      }
    }

    fetchRegistry();
  }, [registryUrl, dependencyUrls]);

  const toggleFile = (target: string) => {
    setExpandedFiles((prev) => {
      const next = new Set(prev);
      if (next.has(target)) {
        next.delete(target);
      } else {
        next.add(target);
      }
      return next;
    });
  };

  const expandAll = () => {
    const allFiles = [
      ...(data?.files.map((f) => f.target) || []),
      ...depData.flatMap((d) => d.files.map((f) => f.target)),
    ];
    setExpandedFiles(new Set(allFiles));
  };

  const collapseAll = () => {
    setExpandedFiles(new Set());
  };

  if (loading) {
    return (
      <div className={cn("flex items-center justify-center py-12", className)}>
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        <span className="ml-2 text-sm text-muted-foreground">
          Loading registry...
        </span>
      </div>
    );
  }

  if (error) {
    return (
      <div
        className={cn(
          "flex items-center gap-2 rounded-lg border border-destructive/50 bg-destructive/10 p-4",
          className,
        )}
      >
        <AlertCircle className="h-5 w-5 text-destructive" />
        <span className="text-sm text-destructive">{error}</span>
      </div>
    );
  }

  if (!data) return null;

  // Combine all files from main registry and dependencies
  const allFiles = [...data.files, ...depData.flatMap((d) => d.files)];

  // Group files by category
  const componentFiles = allFiles.filter((f) =>
    f.target.includes("components/"),
  );
  const hookFiles = allFiles.filter((f) => f.target.includes("hooks/"));
  const libFiles = allFiles.filter((f) => f.target.includes("lib/"));

  const renderFileSection = (title: string, files: RegistryFile[]) => {
    if (files.length === 0) return null;

    return (
      <div className="space-y-3">
        <h4 className="text-sm font-medium text-muted-foreground">{title}</h4>
        <div className="space-y-2">
          {files.map((file) => {
            const isExpanded = expandedFiles.has(file.target);
            const filename = file.target.split("/").pop() || file.target;

            return (
              <div
                key={file.target}
                className="rounded-lg border border-border overflow-hidden"
              >
                <button
                  onClick={() => toggleFile(file.target)}
                  className={cn(
                    "flex w-full items-center justify-between px-4 py-3",
                    "bg-muted/30 transition-colors hover:bg-muted/50",
                    "text-left",
                  )}
                >
                  <div className="flex items-center gap-3">
                    <FileCode className="h-4 w-4 text-muted-foreground" />
                    <div className="flex flex-col">
                      <code className="font-mono text-sm">{file.target}</code>
                      <span className="text-xs text-muted-foreground">
                        {filename}
                      </span>
                    </div>
                  </div>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 text-muted-foreground transition-transform duration-200",
                      isExpanded && "rotate-180",
                    )}
                  />
                </button>

                {isExpanded && (
                  <CodeBlock
                    filename={file.target}
                    language="tsx"
                    className="my-0 rounded-none border-0 border-t"
                    expandable={false}
                  >
                    {file.content}
                  </CodeBlock>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className={cn("space-y-6", className)}>
      {/* Expand/Collapse controls */}
      <div className="flex items-center justify-between">
        <span className="text-sm text-muted-foreground">
          {allFiles.length} files from registry
        </span>
        <div className="flex items-center gap-2">
          <button
            onClick={expandAll}
            className="text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            Expand all
          </button>
          <span className="text-muted-foreground/50">|</span>
          <button
            onClick={collapseAll}
            className="text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            Collapse all
          </button>
        </div>
      </div>

      {/* File sections */}
      {renderFileSection("Components", componentFiles)}
      {renderFileSection("Hooks", hookFiles)}
      {renderFileSection("Utilities", libFiles)}
    </div>
  );
}
