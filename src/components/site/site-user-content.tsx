"use client";

import React from "react";
import Link from "next/link";
import { SettingsDialog } from "@/src/components/common/settings/settings-dialog";
import { PRIVATE_ROUTES_CONFIG } from "@/src/constants/router/privateRouter";
import { useAvatarSrc } from "@/src/hooks/use-avatar-src";
import { extractInitials } from "@/src/lib/helper/format-common";
import { IUser } from "@/src/types/next-auth";
import { LogOut, Settings, ShieldCheck } from "lucide-react";
import { signOut } from "next-auth/react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Dialog, DialogTrigger } from "@/components/ui/dialog";
import {
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";

type SiteUserContentProps = {
	user: IUser;
};

export default function SiteUserContent({ user }: SiteUserContentProps) {
	const [open, setOpen] = React.useState(false);
	const { src } = useAvatarSrc(user?.avatar);

	return (
		<React.Fragment>
			<DropdownMenuLabel className="p-0 font-normal">
				<div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
					<Avatar className="border-border size-6 sm:size-8">
						<AvatarImage src={src} alt={user?.username ?? "user"} />
						<AvatarFallback className="rounded-lg">{extractInitials(user?.username) || "?"}</AvatarFallback>
					</Avatar>
					<div className="grid flex-1 text-left text-sm leading-tight">
						<span className="truncate font-semibold">{user?.username}</span>
						<span className="truncate text-xs">{user?.email}</span>
					</div>
				</div>
			</DropdownMenuLabel>
			<DropdownMenuSeparator />
			{(user?.role === "admin" || user?.role === "root") && (
				<>
					<DropdownMenuGroup>
						<DropdownMenuItem asChild>
							<Link href={PRIVATE_ROUTES_CONFIG.adminOverview.url.toString()} className="flex cursor-pointer">
								{/* {PRIVATE_ROUTES_CONFIG.adminOverview.icon && (
								<PRIVATE_ROUTES_CONFIG.adminOverview.icon />
							)}
							{PRIVATE_ROUTES_CONFIG.adminOverview.label.toString()} */}
								<ShieldCheck />
								Quản trị
							</Link>
						</DropdownMenuItem>
					</DropdownMenuGroup>
					<DropdownMenuSeparator />
				</>
			)}
			<DropdownMenuGroup>
				<DropdownMenuItem asChild>
					<Link href={PRIVATE_ROUTES_CONFIG.userProfile.url.toString()} className="flex cursor-pointer">
						{PRIVATE_ROUTES_CONFIG.userProfile.icon && <PRIVATE_ROUTES_CONFIG.userProfile.icon />}
						{PRIVATE_ROUTES_CONFIG.userProfile.label.toString()}
					</Link>
				</DropdownMenuItem>
				<DropdownMenuItem asChild>
					<Link href={PRIVATE_ROUTES_CONFIG.notification.url.toString()} className="flex cursor-pointer">
						{PRIVATE_ROUTES_CONFIG.notification.icon && <PRIVATE_ROUTES_CONFIG.notification.icon />}
						{PRIVATE_ROUTES_CONFIG.notification.label.toString()}
					</Link>
				</DropdownMenuItem>
				{/* Thay thế DropdownMenuItem bằng Dialog */}
				<DropdownMenuItem asChild>
					<Dialog open={open} onOpenChange={setOpen}>
						<DialogTrigger asChild>
							<div className="hover:bg-accent hover:text-accent-foreground flex w-full cursor-pointer items-center gap-2 rounded-sm px-2 py-1.5 text-sm">
								<Settings className="size-4" />
								<span>Thiết lập</span>
							</div>
						</DialogTrigger>
						<SettingsDialog />
					</Dialog>
				</DropdownMenuItem>
			</DropdownMenuGroup>
			<DropdownMenuSeparator />
			<DropdownMenuItem onClick={() => signOut()}>
				<LogOut />
				Đăng xuất
			</DropdownMenuItem>
		</React.Fragment>
	);
}
