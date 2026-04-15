"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Check, Copy, ChevronDown, Code } from "lucide-react";

interface CodeBlockProps {
  children: React.ReactNode;
  filename?: string;
  language?: string;
  maxHeight?: number;
  expandable?: boolean;
  className?: string;
}

function extractTextContent(node: React.ReactNode): string {
  if (typeof node === "string") return node;
  if (typeof node === "number") return String(node);
  if (!node) return "";

  if (Array.isArray(node)) {
    return node.map(extractTextContent).join("");
  }

  if (React.isValidElement(node)) {
    const element = node as React.ReactElement<{ children?: React.ReactNode }>;
    return extractTextContent(element.props.children);
  }

  return "";
}

export function CodeBlock({
  children,
  filename,
  language,
  maxHeight = 400,
  expandable = true,
  className,
}: CodeBlockProps) {
  const [copied, setCopied] = React.useState(false);
  const [expanded, setExpanded] = React.useState(false);
  const codeRef = React.useRef<HTMLDivElement>(null);
  const [isOverflowing, setIsOverflowing] = React.useState(false);

  React.useEffect(() => {
    if (codeRef.current && expandable) {
      setIsOverflowing(codeRef.current.scrollHeight > maxHeight);
    }
  }, [children, maxHeight, expandable]);

  const copyToClipboard = async () => {
    try {
      const text = extractTextContent(children);
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  const showHeader = filename || language;

  return (
    <div
      className={cn(
        "group/code relative my-4 overflow-hidden rounded-lg border border-border",
        className,
      )}
    >
      {/* Header - matches PackageManagerTabs style */}
      <div className="flex items-center justify-between border-b border-border bg-muted/30 px-3 py-2">
        <div className="flex items-center gap-2">
          <Code className="h-3.5 w-3.5 text-muted-foreground" />
          {showHeader && (
            <span className="text-xs font-medium text-muted-foreground">
              {filename || language}
            </span>
          )}
        </div>
        <button
          onClick={copyToClipboard}
          className={cn(
            "flex h-7 w-7 items-center justify-center rounded-md",
            "text-muted-foreground transition-colors",
            "hover:bg-muted hover:text-foreground",
          )}
          aria-label={copied ? "Copied" : "Copy code"}
        >
          {copied ? (
            <Check className="h-3.5 w-3.5 text-green-500" />
          ) : (
            <Copy className="h-3.5 w-3.5" />
          )}
        </button>
      </div>

      {/* Code Content */}
      <div
        ref={codeRef}
        className={cn(
          "overflow-hidden transition-all duration-300 bg-muted/20",
          !expanded && isOverflowing && expandable && "relative",
        )}
        style={{
          maxHeight: expanded || !expandable ? "none" : `${maxHeight}px`,
        }}
      >
        <div className="overflow-x-auto">
          {typeof children === "string" ? (
            <pre className="m-0 bg-transparent px-4 py-3 text-sm leading-relaxed">
              <code className="bg-transparent font-mono text-foreground whitespace-pre">
                {children}
              </code>
            </pre>
          ) : (
            <div className="[&>pre]:m-0! [&>pre]:bg-transparent! [&>pre]:px-4 [&>pre]:py-3 [&>pre]:text-sm [&>pre]:leading-relaxed [&_code]:bg-transparent!">
              {children}
            </div>
          )}
        </div>

        {/* Fade overlay */}
        {!expanded && isOverflowing && expandable && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-linear-to-t from-background to-transparent" />
        )}
      </div>

      {/* Expand Button */}
      {isOverflowing && expandable && (
        <button
          onClick={() => setExpanded(!expanded)}
          className={cn(
            "flex w-full items-center justify-center gap-1.5 border-t border-border py-2",
            "text-xs font-medium text-muted-foreground transition-colors",
            "hover:bg-muted/50 hover:text-foreground",
          )}
        >
          <ChevronDown
            className={cn(
              "h-4 w-4 transition-transform duration-200",
              expanded && "rotate-180",
            )}
          />
          {expanded ? "Collapse" : "Expand"}
        </button>
      )}
    </div>
  );
}

// Component preview wrapper with View Code toggle
interface ComponentPreviewProps {
  children: React.ReactNode;
  code: string;
  language?: string;
  className?: string;
  align?: "center" | "start" | "end";
}

export function ComponentPreview({
  children,
  code,
  language = "tsx",
  className,
  align = "center",
}: ComponentPreviewProps) {
  const [showCode, setShowCode] = React.useState(false);

  return (
    <div
      className={cn(
        "group/preview relative my-6 overflow-hidden rounded-xl border border-border",
        className,
      )}
    >
      {/* Preview */}
      <div
        data-align={align}
        className={cn(
          "relative flex min-h-72 w-full p-8",
          "data-[align=center]:items-center data-[align=center]:justify-center",
          "data-[align=start]:items-start",
          "data-[align=end]:items-end",
        )}
      >
        {children}
      </div>

      {/* Code section */}
      <div className="relative border-t border-border">
        {showCode ? (
          <div className="relative">
            <CodeBlock
              language={language}
              expandable={false}
              className="my-0 rounded-none border-0"
            >
              {code}
            </CodeBlock>
            <button
              onClick={() => setShowCode(false)}
              className={cn(
                "absolute right-12 top-2 z-20 rounded-md px-3 py-1.5",
                "bg-muted text-xs font-medium text-muted-foreground",
                "border border-border transition-colors",
                "hover:bg-muted/80 hover:text-foreground",
              )}
            >
              Hide Code
            </button>
          </div>
        ) : (
          <div className="relative">
            {/* Preview snippet */}
            <div className="h-24 overflow-hidden bg-muted/20">
              <pre className="px-4 py-3 text-sm leading-relaxed opacity-50">
                <code className="font-mono text-muted-foreground">
                  {code.split("\n").slice(0, 3).join("\n")}...
                </code>
              </pre>
            </div>
            {/* Gradient overlay with button */}
            <div className="absolute inset-0 flex items-center justify-center bg-linear-to-t from-background via-background/80 to-transparent">
              <button
                onClick={() => setShowCode(true)}
                className={cn(
                  "rounded-lg px-4 py-2 text-sm font-medium",
                  "bg-background text-foreground",
                  "border border-border shadow-sm transition-colors",
                  "hover:bg-muted",
                )}
              >
                View Code
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
