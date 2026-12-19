"use client";

import {
  BankIcon,
  ChampionIcon,
  Comment01Icon,
  Home01Icon,
  UserIcon,
} from "hugeicons-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/utils";
import { ProgressiveBlur } from "./progressive-blur";
import UserMenu from "./user-menu";

const NAV_ITEMS = [
  { label: "Dashboard", href: "/", icon: Home01Icon },
  { label: "Town Square", href: "/feed", icon: Comment01Icon },
  { label: "Leaderboard", href: "/leaderboard", icon: ChampionIcon },
];

export function Header() {
  const pathname = usePathname();
  const { data: session } = authClient.useSession();

  return (
    <header className="pointer-events-none fixed bottom-0 z-30 h-24 w-full py-4 md:pointer-events-auto md:sticky md:top-0">
      <ProgressiveBlur
        blurAmount="20px"
        className="absolute bottom-0 h-48 md:hidden"
        position="bottom"
      />
      <ProgressiveBlur
        blurAmount="20px"
        className="top-0 hidden h-48 md:block"
      />
      <div className="pointer-events-auto relative z-10 mx-auto flex h-full max-w-5xl items-center justify-center gap-6 px-4 md:justify-between md:gap-0">
        {/* Logo */}
        <Link className="hidden items-center gap-2 md:flex" href="/">
          <div className="flex size-9 items-center justify-center rounded-xl p-0.5">
            <BankIcon className="text-secondary-foreground" size={24} />
          </div>
        </Link>

        {/* Center Nav Icons */}
        <nav
          className={cn(
            "flex items-center gap-5",
            pathname?.startsWith("/season") && "hidden"
          )}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                className={cn(
                  "rounded-2xl p-2 transition-colors",
                  isActive
                    ? "text-foreground"
                    : "text-muted-foreground/50 transition-colors duration-300 hover:bg-muted"
                )}
                href={item.href as any}
                key={item.href}
                title={item.label}
              >
                <item.icon
                  className={cn("size-6", isActive && "fill-current")}
                  strokeWidth={2}
                />
              </Link>
            );
          })}

          {session && (
            <Link
              className={cn(
                "rounded-2xl p-2 transition-colors",
                pathname.startsWith(`/${session.user.id}`)
                  ? "text-foreground"
                  : "text-muted-foreground/50 transition-colors duration-300 hover:bg-muted"
              )}
              href={`/${session.user.id}` as any}
              title="Your Profile"
            >
              <UserIcon
                className={cn(
                  "size-6",
                  pathname.startsWith(`/${session.user.id}`) && "fill-current"
                )}
                strokeWidth={2}
              />
            </Link>
          )}
        </nav>

        {/* Right side - Auth */}
        <UserMenu />
      </div>
    </header>
  );
}
