"use client";

import SiteUserContent from "@/src/components/site/site-user-content";
import { useAvatarSrc } from "@/src/hooks/use-avatar-src";
import { extractInitials } from "@/src/lib/helper/format-common";
import { IUser } from "@/src/types/next-auth";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

export function SiteUserDropdown({ user }: { user: IUser }) {
	const { src } = useAvatarSrc(user?.avatar);

	return (
		<DropdownMenu>
			<DropdownMenuTrigger asChild>
				<Button variant="outline" size="icon" className="bg-muted flex items-center gap-2 rounded-full p-1">
					<Avatar className="border-border size-6 sm:size-8">
						<AvatarImage src={src} alt={user?.username} />
						<AvatarFallback>{extractInitials(user?.fullName)}</AvatarFallback>
					</Avatar>
				</Button>
			</DropdownMenuTrigger>
			<DropdownMenuContent className="w-56 rounded-lg" align="end" sideOffset={4}>
				<SiteUserContent user={user} />
			</DropdownMenuContent>
		</DropdownMenu>
	);
}
