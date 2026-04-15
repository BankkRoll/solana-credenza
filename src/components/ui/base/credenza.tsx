"use client";

/**
 * Credenza - Responsive modal component (Base UI)
 * Dialog on desktop (768px+), Drawer on mobile
 * Super clean, detailed styling with proper separation
 */

import * as React from "react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/base/dialog";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/base/drawer";
import { useMediaQuery, DESKTOP_QUERY } from "@/hooks/use-media-query";
import { cn } from "@/lib/utils";

interface CredenzaContextValue {
  isDesktop: boolean;
}

const CredenzaContext = React.createContext<CredenzaContextValue>({
  isDesktop: true,
});

const useCredenza = (): CredenzaContextValue =>
  React.useContext(CredenzaContext);

export interface CredenzaProps {
  children: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

function Credenza({ children, ...props }: CredenzaProps): React.JSX.Element {
  const isDesktop = useMediaQuery(DESKTOP_QUERY);
  const Component = isDesktop ? Dialog : Drawer;

  return (
    <CredenzaContext.Provider value={{ isDesktop }}>
      <Component {...props}>{children}</Component>
    </CredenzaContext.Provider>
  );
}

export type CredenzaTriggerProps = React.ComponentProps<typeof DialogTrigger>;

function CredenzaTrigger({
  children,
  className,
  ...props
}: CredenzaTriggerProps): React.JSX.Element {
  const { isDesktop } = useCredenza();
  const Component = isDesktop ? DialogTrigger : DrawerTrigger;

  return (
    <Component className={className} {...props}>
      {children}
    </Component>
  );
}

export type CredenzaContentProps = React.ComponentProps<typeof DialogContent>;

function CredenzaContent({
  children,
  className,
  ...props
}: CredenzaContentProps): React.JSX.Element {
  const { isDesktop } = useCredenza();

  if (isDesktop) {
    return (
      <DialogContent
        className={cn(
          "sm:max-w-[425px] p-0 gap-0 overflow-hidden",
          "border border-border/50 shadow-2xl shadow-black/10",
          "bg-background/95 backdrop-blur-xl",
          "rounded-2xl",
          className,
        )}
        {...props}
      >
        {children}
      </DialogContent>
    );
  }

  return (
    <DrawerContent
      className={cn(
        "px-0 pb-0 pt-0 gap-0",
        "border-t border-border/50",
        "bg-background/95 backdrop-blur-xl",
        "rounded-t-[20px]",
        className,
      )}
      {...props}
    >
      {/* Drawer handle */}
      <div className="mx-auto mt-4 mb-2 h-1.5 w-12 shrink-0 rounded-full bg-muted-foreground/20" />
      {children}
    </DrawerContent>
  );
}

export type CredenzaHeaderProps = React.HTMLAttributes<HTMLDivElement>;

function CredenzaHeader({
  children,
  className,
  ...props
}: CredenzaHeaderProps): React.JSX.Element {
  const { isDesktop } = useCredenza();
  const Component = isDesktop ? DialogHeader : DrawerHeader;

  return (
    <Component
      className={cn(
        "px-6 py-5",
        "border-b border-border/50",
        "bg-muted/30",
        "space-y-1.5",
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
}

export type CredenzaTitleProps = React.ComponentProps<typeof DialogTitle>;

function CredenzaTitle({
  children,
  className,
  ...props
}: CredenzaTitleProps): React.JSX.Element {
  const { isDesktop } = useCredenza();
  const Component = isDesktop ? DialogTitle : DrawerTitle;

  return (
    <Component
      className={cn(
        "text-lg font-semibold tracking-tight",
        "text-foreground",
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
}

export type CredenzaDescriptionProps = React.ComponentProps<
  typeof DialogDescription
>;

function CredenzaDescription({
  children,
  className,
  ...props
}: CredenzaDescriptionProps): React.JSX.Element {
  const { isDesktop } = useCredenza();
  const Component = isDesktop ? DialogDescription : DrawerDescription;

  return (
    <Component
      className={cn(
        "text-sm text-muted-foreground",
        "leading-relaxed",
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
}

export type CredenzaBodyProps = React.HTMLAttributes<HTMLDivElement>;

function CredenzaBody({
  children,
  className,
  ...props
}: CredenzaBodyProps): React.JSX.Element {
  return (
    <div
      className={cn(
        "px-6 py-5",
        "flex-1 overflow-y-auto",
        "min-h-0",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export type CredenzaFooterProps = React.HTMLAttributes<HTMLDivElement>;

function CredenzaFooter({
  children,
  className,
  ...props
}: CredenzaFooterProps): React.JSX.Element {
  const { isDesktop } = useCredenza();
  const Component = isDesktop ? DialogFooter : DrawerFooter;

  return (
    <Component
      className={cn(
        // Reset dialog footer negative margins
        "mx-0 mb-0",
        "px-6 py-4",
        "border-t border-border/50",
        "bg-muted/20",
        "flex-row gap-3",
        isDesktop
          ? "justify-end rounded-b-2xl"
          : "flex-col-reverse rounded-b-[20px]",
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
}

export type CredenzaCloseProps = React.ComponentProps<typeof DialogClose>;

function CredenzaClose({
  children,
  className,
  ...props
}: CredenzaCloseProps): React.JSX.Element {
  const { isDesktop } = useCredenza();
  const Component = isDesktop ? DialogClose : DrawerClose;

  return (
    <Component className={className} {...props}>
      {children}
    </Component>
  );
}

export {
  Credenza,
  CredenzaTrigger,
  CredenzaContent,
  CredenzaHeader,
  CredenzaTitle,
  CredenzaDescription,
  CredenzaBody,
  CredenzaFooter,
  CredenzaClose,
};
