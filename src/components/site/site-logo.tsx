import React from "react";
import Link from "next/link";

import { cn } from "@/lib/utils";
import { SiteIcons } from "@/components/site/site-icons";

interface LogoBrandProps {
	href?: string;
	className?: string;
	children?: React.ReactNode;
}

/**
 * Component chính hiển thị logo và thương hiệu.
 * @param {LogoBrandProps & React.HTMLAttributes<HTMLDivElement>} props - Props của component
 * @returns {React.JSX.Element} - Giao diện logo/thương hiệu
 */
function LogoBrand({
	href = "/",
	className,
	children,
	...props
}: LogoBrandProps & React.HTMLAttributes<HTMLDivElement>): React.JSX.Element {
	// Kiểm tra lỗi tiềm ẩn: children không tồn tại
	if (!children) {
		console.warn(
			"LogoBrand: thiếu thuộc tính 'children'. Vui lòng cung cấp LogoBrandImage hoặc LogoBrandText.",
		);
	}

	const content = (
		<div
			className={cn("flex cursor-pointer items-center", className)}
			{...props}
		>
			{children}
		</div>
	);

	return href ? (
		<Link href={href} className="inline-flex">
			{content}
		</Link>
	) : (
		content
	);
}

interface LogoBrandImageProps {
	width?: number;
	height?: number;
	className?: string;
}

/**
 * Component hiển thị hình ảnh logo dưới dạng SVG.
 * @param {LogoBrandImageProps & React.HTMLAttributes<HTMLDivElement>} props - Props của component
 * @returns {React.JSX.Element} - Hình ảnh logo
 */
function LogoBrandImage({
	width = 40,
	height = 40,
	className,
	...props
}: LogoBrandImageProps &
	React.HTMLAttributes<HTMLDivElement>): React.JSX.Element {
	// Kiểm tra lỗi tiềm ẩn: width/height không hợp lệ
	if (width <= 0 || height <= 0) {
		console.warn(
			"LogoBrandImage: 'chiều rộng' và 'chiều cao' phải là số dương. Sử dụng giá trị mặc định.",
		);
		width = 40;
		height = 40;
	}

	return (
		<div {...props}>
			<SiteIcons.syncbim2
				className={cn(
					`size-8 justify-center object-contain transition-all md:size-10`,
					className,
				)}
			/>
		</div>
	);
}

interface LogoBrandTextProps {
	brand?: string;
	flip?: boolean;
	className?: string;
}

/**
 * Component hiển thị văn bản thương hiệu.
 * @param {LogoBrandTextProps & React.HTMLAttributes<HTMLHeadingElement>} props - Props của component
 * @returns {React.JSX.Element} - Văn bản thương hiệu
 */
function LogoBrandText({
	brand = "yncBIM",
	flip = false, // Giữ để tương thích nhưng không dùng
	className,
	...props
}: LogoBrandTextProps &
	React.HTMLAttributes<HTMLHeadingElement>): React.JSX.Element {
	// Kiểm tra lỗi tiềm ẩn: brand rỗng
	if (!brand) {
		console.warn(
			"LogoBrandText: thuộc tính 'brand' trống. Sử dụng 'SyncBIM' mặc định.",
		);
		brand = "SyncBIM";
	}

	return (
		<h2
			className={cn(
				"text-primary font-bold",
				"text-2xl md:text-3xl", // Responsive cho kích thước chữ
				flip && "flex-row-reverse", // Hỗ trợ flip nếu cần trong tương lai
				className,
			)}
			{...props}
		>
			{brand}
		</h2>
	);
}

export { LogoBrand, LogoBrandImage, LogoBrandText };
