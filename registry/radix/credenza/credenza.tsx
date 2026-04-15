"use client";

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
} from "@/components/ui/dialog";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { useMediaQuery, DESKTOP_QUERY } from "@/hooks/use-media-query";
import { cn } from "@/lib/utils";

interface CredenzaContextValue {
  isDesktop: boolean;
}

const CredenzaContext = React.createContext<CredenzaContextValue>({
  isDesktop: true,
});

const useCredenza = () => React.useContext(CredenzaContext);

export interface CredenzaProps {
  children: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

function Credenza({ children, ...props }: CredenzaProps) {
  const isDesktop = useMediaQuery(DESKTOP_QUERY);
  const Component = isDesktop ? Dialog : Drawer;

  return (
    <CredenzaContext.Provider value={{ isDesktop }}>
      <Component {...props}>{children}</Component>
    </CredenzaContext.Provider>
  );
}

function CredenzaTrigger({
  children,
  className,
  ...props
}: React.ComponentProps<typeof DialogTrigger>) {
  const { isDesktop } = useCredenza();
  const Component = isDesktop ? DialogTrigger : DrawerTrigger;

  return (
    <Component className={className} {...props}>
      {children}
    </Component>
  );
}

function CredenzaContent({
  children,
  className,
  ...props
}: React.ComponentProps<typeof DialogContent>) {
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
      <div className="mx-auto mt-4 mb-2 h-1.5 w-12 shrink-0 rounded-full bg-muted-foreground/20" />
      {children}
    </DrawerContent>
  );
}

function CredenzaHeader({
  children,
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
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

function CredenzaTitle({
  children,
  className,
  ...props
}: React.ComponentProps<typeof DialogTitle>) {
  const { isDesktop } = useCredenza();
  const Component = isDesktop ? DialogTitle : DrawerTitle;

  return (
    <Component
      className={cn(
        "text-lg font-semibold tracking-tight text-foreground",
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
}

function CredenzaDescription({
  children,
  className,
  ...props
}: React.ComponentProps<typeof DialogDescription>) {
  const { isDesktop } = useCredenza();
  const Component = isDesktop ? DialogDescription : DrawerDescription;

  return (
    <Component
      className={cn("text-sm text-muted-foreground leading-relaxed", className)}
      {...props}
    >
      {children}
    </Component>
  );
}

function CredenzaBody({
  children,
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("px-6 py-5 flex-1 overflow-y-auto min-h-0", className)}
      {...props}
    >
      {children}
    </div>
  );
}

function CredenzaFooter({
  children,
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  const { isDesktop } = useCredenza();
  const Component = isDesktop ? DialogFooter : DrawerFooter;

  return (
    <Component
      className={cn(
        "mx-0 mb-0 px-6 py-4",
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

function CredenzaClose({
  children,
  className,
  ...props
}: React.ComponentProps<typeof DialogClose>) {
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
