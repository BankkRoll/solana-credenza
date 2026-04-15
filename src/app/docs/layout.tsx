"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const sidebarNav = [
  {
    title: "Getting Started",
    items: [
      { title: "Introduction", href: "/docs" },
      { title: "Installation", href: "/docs/installation" },
    ],
  },
  {
    title: "Component",
    items: [{ title: "Credenza", href: "/docs/components/credenza" }],
  },
  {
    title: "Hooks",
    items: [
      { title: "useMediaQuery", href: "/docs/hooks/use-media-query" },
      { title: "useWallet", href: "/docs/hooks/use-wallet" },
    ],
  },
];

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="w-full max-w-7xl mx-auto px-4 md:px-8 flex-1 items-start md:grid md:grid-cols-[220px_minmax(0,1fr)] md:gap-6 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-10">
      {/* Sidebar */}
      <aside className="fixed top-14 z-30 -ml-2 hidden h-[calc(100vh-3.5rem)] w-full shrink-0 md:sticky md:block">
        <div className="h-full overflow-y-auto py-6 pr-6 lg:py-8">
          <nav className="flex flex-col gap-6">
            {sidebarNav.map((section) => (
              <div key={section.title}>
                <h4 className="mb-2 px-2 text-sm font-semibold tracking-tight">
                  {section.title}
                </h4>
                <div className="flex flex-col gap-1">
                  {section.items.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "group flex w-full items-center rounded-md px-2 py-1.5 text-sm transition-colors",
                        pathname === item.href
                          ? "bg-accent text-accent-foreground font-medium"
                          : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
                      )}
                    >
                      {item.title}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </nav>
        </div>
      </aside>

      {/* Main content */}
      <main className="relative py-6 lg:py-8">
        <div className="mx-auto w-full min-w-0 max-w-3xl">{children}</div>
      </main>
    </div>
  );
}
