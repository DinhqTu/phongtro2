"use client";

import { JSX, useState } from "react";
import Link from "next/link";
import { PRIVATE_ROUTES_CONFIG } from "@/src/constants/router/privateRouter";
import { PUBLIC_ROUTES_CONFIG } from "@/src/constants/router/publicRouter";

import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";

// Import từ Shadcn
import SiteCopyright from "./site-copyright";

interface FooterProps {
	companyName?: string;
	currentYear?: number;
	links?: Array<{ label: string; href: string }>;
}

/**
 * Component Footer đơn giản cho dự án xây dựng
 * @param {FooterProps} props - Các thuộc tính của component
 * @returns {JSX.Element} Component Footer hoàn chỉnh
 */
const SiteFooter = ({
	companyName = "SyncBIM",
	currentYear = new Date().getFullYear(),
	links = [
		{
			label: PUBLIC_ROUTES_CONFIG.home.label.toString(),
			href: PUBLIC_ROUTES_CONFIG.home.url.toString(),
		},
		{
			label: PUBLIC_ROUTES_CONFIG.contact.label.toString(),
			href: PUBLIC_ROUTES_CONFIG.contact.url.toString(),
		},
		{
			label: PRIVATE_ROUTES_CONFIG.feedback.label.toString(),
			href: PRIVATE_ROUTES_CONFIG.feedback.url.toString(),
		},
	],
}: FooterProps): JSX.Element => {
	const [isDialogOpen, setIsDialogOpen] = useState(false);

	return (
		<footer className="mt-6 border-t py-6">
			<div className="container mx-auto">
				<div className="flex flex-col items-center justify-between gap-6 md:flex-row">
					{/* Bản quyền - Trigger cho Dialog */}
					<Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
						<DialogTrigger asChild>
							<div
								className="hover:text-primary cursor-pointer text-sm transition-colors duration-200"
								onClick={() => setIsDialogOpen(true)}
							>
								© {currentYear} {companyName}. All rights reserved.
							</div>
						</DialogTrigger>

						<DialogContent className="sm:max-w-[625px]">
							<DialogHeader>
								<DialogTitle>Thông Tin Bản Quyền</DialogTitle>
							</DialogHeader>
							<SiteCopyright />
						</DialogContent>
					</Dialog>

					{/* Liên kết nhanh */}
					{links.length > 0 && (
						<nav className="flex flex-wrap justify-center gap-4 md:gap-6">
							{links.map((link, index) => (
								<Link
									key={index}
									href={link.href}
									className="hover:text-primary text-sm capitalize transition-colors duration-200 hover:font-bold"
								>
									{link.label}
								</Link>
							))}
						</nav>
					)}

					{/* Thông tin liên hệ */}
					<div className="text-sm">
						Email:{" "}
						<Link href="mailto:info@syncbim.com" target="_blank">
							info@syncbim.com
						</Link>
					</div>
				</div>
			</div>
		</footer>
	);
};

export default SiteFooter;
