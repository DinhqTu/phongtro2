"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Play, XIcon } from "lucide-react";
import { useTheme } from "next-themes";

import { cn } from "@/lib/utils";

type AnimationStyle =
	| "from-bottom"
	| "from-center"
	| "from-top"
	| "from-left"
	| "from-right"
	| "fade"
	| "top-in-bottom-out"
	| "left-in-right-out";

interface SiteVideoProps {
	animationStyle?: AnimationStyle;
	videoSrc: string;
	thumbnailSrc: string;
	thumbnailAlt?: string;
	className?: string;
}

const animationVariants = {
	"from-bottom": {
		initial: { y: "100%", opacity: 0 },
		animate: { y: 0, opacity: 1 },
		exit: { y: "100%", opacity: 0 },
	},
	"from-center": {
		initial: { scale: 0.5, opacity: 0 },
		animate: { scale: 1, opacity: 1 },
		exit: { scale: 0.5, opacity: 0 },
	},
	"from-top": {
		initial: { y: "-100%", opacity: 0 },
		animate: { y: 0, opacity: 1 },
		exit: { y: "-100%", opacity: 0 },
	},
	"from-left": {
		initial: { x: "-100%", opacity: 0 },
		animate: { x: 0, opacity: 1 },
		exit: { x: "-100%", opacity: 0 },
	},
	"from-right": {
		initial: { x: "100%", opacity: 0 },
		animate: { x: 0, opacity: 1 },
		exit: { x: "100%", opacity: 0 },
	},
	fade: {
		initial: { opacity: 0 },
		animate: { opacity: 1 },
		exit: { opacity: 0 },
	},
	"top-in-bottom-out": {
		initial: { y: "-100%", opacity: 0 },
		animate: { y: 0, opacity: 1 },
		exit: { y: "100%", opacity: 0 },
	},
	"left-in-right-out": {
		initial: { x: "-100%", opacity: 0 },
		animate: { x: 0, opacity: 1 },
		exit: { x: "100%", opacity: 0 },
	},
};

// Chuyển đổi URL YouTube thành URL nhúng
const getEmbedUrl = (url: string) => {
	const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
	const match = url.match(regExp);
	const videoId = match && match[2].length === 11 ? match[2] : null;
	return videoId ? `https://www.youtube.com/embed/${videoId}` : url;
};

export default function SiteVideoDialog({
	animationStyle = "from-center",
	videoSrc,
	thumbnailSrc,
	thumbnailAlt = "Video thumbnail",
	className,
}: SiteVideoProps) {
	const { theme } = useTheme();
	const embedUrl = getEmbedUrl(videoSrc);
	const [isVideoOpen, setIsVideoOpen] = useState(false);
	const selectedAnimation = animationVariants[animationStyle];

	const handleOpenVideo = () => setIsVideoOpen(true);
	const handleCloseVideo = () => setIsVideoOpen(false);

	return (
		<div className={cn("relative", className)}>
			<div className="group relative cursor-pointer" onClick={handleOpenVideo} role="button" aria-label="Play video">
				<Image
					src={thumbnailSrc}
					alt={thumbnailAlt}
					width={1920}
					height={1080}
					priority
					className="w-full rounded-md border shadow-lg transition-all duration-300 ease-out group-hover:brightness-[0.8]"
				/>
				<div className="absolute inset-0 flex scale-[0.9] items-center justify-center rounded-2xl transition-all duration-300 ease-out group-hover:scale-100">
					<div className="bg-primary/10 dark:bg-primary/20 flex size-28 items-center justify-center rounded-full backdrop-blur-md">
						<div className="from-primary/30 to-primary dark:from-primary/50 dark:to-primary/80 relative flex size-20 scale-100 items-center justify-center rounded-full bg-gradient-to-b shadow-md transition-all duration-300 ease-out group-hover:scale-[1.2]">
							<Play
								className="size-8 scale-100 fill-white text-white transition-transform duration-300 ease-out group-hover:scale-105"
								style={{
									filter: "drop-shadow(0 4px 3px rgb(0 0 0 / 0.07)) drop-shadow(0 2px 2px rgb(0 0 0 / 0.06))",
								}}
							/>
						</div>
					</div>
				</div>
			</div>

			{/* Center text with link */}
			{/* <div className="mt-4 text-center">
				<motion.a
					href="#"
					onClick={(e) => {
						e.preventDefault();
						handleOpenVideo();
					}}
					whileHover={{ scale: 1.05 }}
					className="inline-block font-medium underline text-primary decoration-dotted underline-offset-4 hover:text-primary/80 dark:text-primary-foreground dark:hover:text-primary-foreground/80"
				>
					Watch our BIM integration video
				</motion.a>
			</div> */}

			<AnimatePresence>
				{isVideoOpen && (
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						onClick={handleCloseVideo}
						className={cn(
							"fixed inset-0 flex items-center justify-center backdrop-blur-md",
							theme === "dark" ? "bg-black/60" : "bg-black/50",
						)}
					>
						<motion.div
							{...selectedAnimation}
							onClick={(e) => e.stopPropagation()}
							transition={{ type: "spring", damping: 30, stiffness: 300 }}
							className="relative mx-4 aspect-video w-full max-w-4xl md:mx-0"
						>
							<motion.button
								onClick={handleCloseVideo}
								className={cn(
									"absolute -top-16 right-0 rounded-full p-2 text-xl backdrop-blur-md transition-colors",
									theme === "dark"
										? "bg-neutral-800/70 text-white hover:bg-neutral-700/70"
										: "bg-white/70 text-neutral-900 hover:bg-white/90",
								)}
								whileHover={{ scale: 1.1 }}
								whileTap={{ scale: 0.95 }}
							>
								<XIcon className="size-5" />
							</motion.button>
							<div
								className={cn(
									"relative isolate z-[1] size-full overflow-hidden rounded-2xl",
									theme === "dark" ? "border-2 border-neutral-700" : "border-2 border-white",
								)}
							>
								<iframe
									src={embedUrl}
									className="size-full rounded-2xl"
									title="YouTube video player"
									allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
									allowFullScreen
								/>
							</div>
						</motion.div>
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	);
}
