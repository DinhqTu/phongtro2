"use client";

// import { ThemeToggle } from "@/src/components/common/theme/theme-toggle";
import { SiteUserDropdown } from "@/components/site/site-user-dropdown";
// import { IUser } from "@/src/types/next-auth";

import {
  LogoBrand,
  LogoBrandImage,
  LogoBrandText,
} from "@/components/site/site-logo";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

import type { IUser } from "@/lib/dbUser";
// import NotificationPopover from "../common/notification/notification-popover";

export default function SiteHeader({
  className,
  user,
}: {
  className?: string;
  user?: IUser;
}) {
  return (
    <div className="bg-background/95 supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 mb-6 w-full border-b backdrop-blur">
      <header
        className={cn(
          "container mx-auto px-4 [--header-height:calc(theme(spacing.16))]",
          className
        )}
      >
        <div className="flex h-[--header-height] items-center justify-between">
          <LogoBrand>
            <LogoBrandImage />
            <LogoBrandText />
          </LogoBrand>

          <div className="flex items-center gap-1">
            {/* Utility Buttons */}
            <div className="flex h-8 items-center gap-2">
              {/* <NotificationPopover userId={user?.id ?? ""} /> */}

              {/* <ThemeToggle /> */}

              <Separator orientation="vertical" className="hidden md:block" />

              <SiteUserDropdown user={user as IUser} />
            </div>
          </div>
        </div>
      </header>
    </div>
  );
}
