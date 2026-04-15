import * as React from "react";
import { cn } from "@/lib/utils";
import { AlertCircle, AlertTriangle, Info, CheckCircle2 } from "lucide-react";

type CalloutType = "default" | "info" | "warning" | "danger" | "success";

interface CalloutProps {
  type?: CalloutType;
  title?: string;
  children: React.ReactNode;
  className?: string;
}

const calloutConfig: Record<
  CalloutType,
  { icon: React.ElementType; styles: string }
> = {
  default: {
    icon: Info,
    styles: "border-border bg-muted/50 text-foreground",
  },
  info: {
    icon: Info,
    styles:
      "border-blue-500/50 bg-blue-500/10 text-blue-700 dark:text-blue-300",
  },
  warning: {
    icon: AlertTriangle,
    styles:
      "border-yellow-500/50 bg-yellow-500/10 text-yellow-700 dark:text-yellow-300",
  },
  danger: {
    icon: AlertCircle,
    styles: "border-red-500/50 bg-red-500/10 text-red-700 dark:text-red-300",
  },
  success: {
    icon: CheckCircle2,
    styles:
      "border-green-500/50 bg-green-500/10 text-green-700 dark:text-green-300",
  },
};

export function Callout({
  type = "default",
  title,
  children,
  className,
}: CalloutProps) {
  const config = calloutConfig[type];
  const Icon = config.icon;

  return (
    <div
      className={cn(
        "my-6 flex gap-4 rounded-lg border p-4",
        config.styles,
        className,
      )}
      role="alert"
    >
      <Icon className="h-5 w-5 shrink-0 mt-0.5" />
      <div className="flex-1 space-y-2">
        {title && <p className="font-semibold">{title}</p>}
        <div className="text-sm [&>p]:mt-0">{children}</div>
      </div>
    </div>
  );
}
