"use client";

import * as React from "react";

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/base/tabs";

import { cn } from "@/lib/utils";

interface ComponentPreviewProps {
  children: React.ReactNode;
  code?: string;
  className?: string;
  align?: "start" | "center" | "end";
}

export function ComponentPreview({
  children,
  code,
  className,
  align = "center",
}: ComponentPreviewProps) {
  return (
    <div className={cn("my-6 group relative", className)}>
      <Tabs defaultValue="preview" className="w-full">
        <TabsList className="w-full justify-start rounded-none border-b border-border bg-transparent p-0">
          <TabsTrigger
            value="preview"
            className="relative h-10 rounded-none border-b-2 border-b-transparent bg-transparent px-4 pb-3 pt-2 font-medium text-muted-foreground shadow-none transition-none data-[state=active]:border-b-primary data-[state=active]:text-foreground data-[state=active]:shadow-none"
          >
            Preview
          </TabsTrigger>
          <TabsTrigger
            value="code"
            className="relative h-10 rounded-none border-b-2 border-b-transparent bg-transparent px-4 pb-3 pt-2 font-medium text-muted-foreground shadow-none transition-none data-[state=active]:border-b-primary data-[state=active]:text-foreground data-[state=active]:shadow-none"
          >
            Code
          </TabsTrigger>
        </TabsList>
        <TabsContent value="preview" className="mt-0 border-0 p-0">
          <div
            className={cn(
              "flex min-h-[350px] w-full rounded-lg border border-border bg-background p-10",
              {
                "items-start justify-start": align === "start",
                "items-center justify-center": align === "center",
                "items-end justify-end": align === "end",
              },
            )}
          >
            <div className="w-full max-w-md">{children}</div>
          </div>
        </TabsContent>
        <TabsContent value="code" className="mt-0 border-0 p-0">
          <div className="rounded-lg border border-border bg-zinc-950 dark:bg-zinc-900">
            {code ? (
              <pre className="overflow-x-auto p-4 text-sm text-zinc-100">
                <code>{code}</code>
              </pre>
            ) : (
              <div className="p-4 text-sm text-muted-foreground">
                No code available
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

interface UITabsPreviewProps {
  radixPreview: React.ReactNode;
  basePreview: React.ReactNode;
  radixCode: string;
  baseCode: string;
  className?: string;
}

export function UITabsPreview({
  radixPreview,
  basePreview,
  radixCode,
  baseCode,
  className,
}: UITabsPreviewProps) {
  const [activeUI, setActiveUI] = React.useState<"radix" | "base">("radix");
  const [activeView, setActiveView] = React.useState<"preview" | "code">(
    "preview",
  );

  return (
    <div className={cn("my-6 group relative", className)}>
      <Tabs
        value={activeView}
        onValueChange={(v: string) => setActiveView(v as "preview" | "code")}
        className="w-full"
      >
        <div className="flex items-center justify-between border-b border-border">
          <TabsList className="justify-start rounded-none bg-transparent p-0">
            <TabsTrigger
              value="preview"
              className="relative h-10 rounded-none border-b-2 border-b-transparent bg-transparent px-4 pb-3 pt-2 font-medium text-muted-foreground shadow-none transition-none data-[state=active]:border-b-primary data-[state=active]:text-foreground data-[state=active]:shadow-none"
            >
              Preview
            </TabsTrigger>
            <TabsTrigger
              value="code"
              className="relative h-10 rounded-none border-b-2 border-b-transparent bg-transparent px-4 pb-3 pt-2 font-medium text-muted-foreground shadow-none transition-none data-[state=active]:border-b-primary data-[state=active]:text-foreground data-[state=active]:shadow-none"
            >
              Code
            </TabsTrigger>
          </TabsList>

          <div className="inline-flex rounded-md border border-border bg-muted/50 p-0.5">
            <button
              onClick={() => setActiveUI("radix")}
              className={cn(
                "px-3 py-1 text-xs font-medium rounded-sm transition-colors",
                activeUI === "radix"
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              Radix
            </button>
            <button
              onClick={() => setActiveUI("base")}
              className={cn(
                "px-3 py-1 text-xs font-medium rounded-sm transition-colors",
                activeUI === "base"
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              Base
            </button>
          </div>
        </div>

        <TabsContent value="preview" className="mt-0 border-0 p-0">
          <div className="flex min-h-[350px] w-full items-center justify-center rounded-lg border border-t-0 border-border rounded-t-none bg-background p-10">
            <div className="w-full max-w-md">
              {activeUI === "radix" ? radixPreview : basePreview}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="code" className="mt-0 border-0 p-0">
          <div className="rounded-lg rounded-t-none border border-t-0 border-border bg-zinc-950 dark:bg-zinc-900">
            <pre className="overflow-x-auto p-4 text-sm text-zinc-100">
              <code>{activeUI === "radix" ? radixCode : baseCode}</code>
            </pre>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
