"use client";

import React from "react";
import Particles from "@/src/app/(public)/home/components/particles";
import { cn } from "@/src/lib/utils";
import { motion } from "framer-motion";

interface GridOverlayProps {
	isDark: boolean;
	className?: string;
	showGrid?: boolean;
	showAnimatedLines?: boolean;
	showParticles?: boolean;
	showBlueprint?: boolean;
	showGradients?: boolean;
}

const SiteGridOverlay: React.FC<GridOverlayProps> = ({
	isDark,
	className,
	showGrid = true,
	showAnimatedLines = false,
	showParticles = true,
	showBlueprint = true,
	showGradients = true,
}) => {
	const lightModeColor = "rgba(37, 99, 235, 0.1)";
	const darkModeColor = "rgba(59, 130, 246, 0.1)";
	const lineColor = isDark
		? "rgba(59, 130, 246, 0.3)"
		: "rgba(37, 99, 235, 0.3)";

	// Grid variants
	const gridVariants = {
		animate: {
			backgroundPosition: [
				"0px 0px",
				"100px 50px",
				"50px 100px",
				"100px 50px",
				"0px 0px",
			],
			transition: {
				repeat: Infinity,
				duration: 10,
				ease: "linear",
			},
		},
	};

	return (
		<div
			className={cn(
				"absolute inset-0 z-0 size-full overflow-hidden transition-colors",
				className,
			)}
		>
			{/* Grid background */}
			{showGrid && (
				<motion.div
					className={`bg-grid-pattern absolute inset-0 z-0 ${
						isDark ? "opacity-80" : "opacity-100"
					}`}
					style={{
						backgroundSize: "50px 50px",
						backgroundImage: `linear-gradient(to right, ${
							isDark ? darkModeColor : lightModeColor
						} 1px, transparent 1px), 
            linear-gradient(to bottom, ${
							isDark ? darkModeColor : lightModeColor
						} 1px, transparent 1px)`,
					}}
					variants={gridVariants}
					animate="animate"
				/>
			)}

			{/* Animated lines */}
			{showAnimatedLines && (
				<>
					{/* Vertical line */}
					<div
						className="absolute z-0 h-full w-px"
						style={{
							backgroundColor: lineColor,
							animation: "moveHorizontal 120s linear infinite",
						}}
					/>

					{/* Horizontal line */}
					<div
						className="absolute z-0 h-px w-full"
						style={{
							backgroundColor: lineColor,
							animation: "moveVertical 120s linear infinite",
						}}
					/>

					{/* Square at intersection */}
					<div
						className="absolute z-0 size-[20px] border-2"
						style={{
							backgroundColor: lineColor,
							borderColor: lineColor,
							transform: "translate(-50%, -50%)",
							animation:
								"moveHorizontal 120s linear infinite, moveVertical 120s linear infinite",
						}}
					/>
				</>
			)}

			{/* Particles */}
			{showParticles && <Particles />}

			{/* BIM-style blueprint background accent */}
			{showBlueprint && (
				<div
					className={`absolute bottom-0 left-0 h-[30%] w-full opacity-10 ${
						isDark ? "bg-blue-900/20" : "bg-blue-600/10"
					}`}
					style={{
						backgroundImage: `radial-gradient(circle, ${
							isDark ? "rgba(59, 130, 246, 0.2)" : "rgba(59, 130, 246, 0.1)"
						} 1px, transparent 1px)`,
						backgroundSize: "20px 20px",
					}}
				></div>
			)}

			{/* Accent gradients */}
			{showGradients && (
				<>
					<div
						className={`absolute -left-20 top-20 size-72 rounded-full blur-3xl ${
							isDark ? "bg-blue-900/20" : "bg-blue-400/10"
						}`}
					></div>

					<div
						className={`absolute bottom-20 right-20 size-80 rounded-full blur-3xl ${
							isDark ? "bg-blue-800/20" : "bg-blue-300/15"
						}`}
					></div>
				</>
			)}
		</div>
	);
};

export default SiteGridOverlay;
