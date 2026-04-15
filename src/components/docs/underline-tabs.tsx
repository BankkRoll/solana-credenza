"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface UnderlineTabsProps<T extends string> {
  tabs: { id: T; label: string }[];
  activeTab: T;
  onTabChange: (tab: T) => void;
  className?: string;
}

export function UnderlineTabs<T extends string>({
  tabs,
  activeTab,
  onTabChange,
  className,
}: UnderlineTabsProps<T>) {
  return (
    <div
      className={cn(
        "flex items-center gap-6 border-b border-border",
        className,
      )}
    >
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={cn(
            "relative pb-3 text-sm font-medium transition-colors",
            activeTab === tab.id
              ? "text-foreground"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          {tab.label}
          {activeTab === tab.id && (
            <span className="absolute bottom-0 left-0 right-0 h-px bg-foreground" />
          )}
        </button>
      ))}
    </div>
  );
}
