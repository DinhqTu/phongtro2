import React from "react";
import {
	AlertTriangle,
	ArrowLeft,
	HelpCircle,
	History,
	Home,
	Info,
	Mail,
	RefreshCw,
	XCircle,
} from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";

interface ErrorPageProps {
	statusCode: number;
	title?: string;
	description?: string;
	onRetry?: () => void;
	onHome?: () => void;
	onContact?: () => void;
	onBack?: () => void;
	onHelp?: () => void;
	customAction?: {
		label: string;
		onClick: () => void;
		icon?: React.ReactNode;
	};
	variant?: "default" | "minimal" | "full";
}

const getErrorDetails = (statusCode: number) => {
	switch (statusCode) {
		case 400:
			return {
				title: "Bad Request",
				description: "Yêu cầu không hợp lệ. Vui lòng kiểm tra lại thông tin.",
				icon: (
					<AlertTriangle className="size-12 animate-bounce text-yellow-500" />
				),
				severity: "warning",
				bgColor: "bg-yellow-50",
			};
		case 401:
			return {
				title: "Unauthorized",
				description: "Bạn cần đăng nhập để truy cập trang này.",
				icon: <Info className="size-12 animate-pulse text-blue-500" />,
				severity: "info",
				bgColor: "bg-blue-50",
			};
		case 403:
			return {
				title: "Forbidden",
				description: "Bạn không có quyền truy cập trang này.",
				icon: <XCircle className="size-12 animate-spin text-red-500" />,
				severity: "error",
				bgColor: "bg-red-50",
			};
		case 404:
			return {
				title: "Not Found",
				description: "Trang bạn đang tìm kiếm không tồn tại.",
				icon: <XCircle className="size-12 animate-none text-red-500" />,
				severity: "error",
				bgColor: "bg-red-50",
			};
		case 408:
			return {
				title: "Request Timeout",
				description: "Yêu cầu đã hết thời gian chờ. Vui lòng thử lại.",
				icon: <History className="size-12 animate-spin text-orange-500" />,
				severity: "warning",
				bgColor: "bg-orange-50",
			};
		case 429:
			return {
				title: "Too Many Requests",
				description: "Bạn đã gửi quá nhiều yêu cầu. Vui lòng thử lại sau.",
				icon: (
					<AlertTriangle className="size-12 animate-pulse text-yellow-500" />
				),
				severity: "warning",
				bgColor: "bg-yellow-50",
			};
		case 500:
			return {
				title: "Internal Server Error",
				description: "Đã xảy ra lỗi. Vui lòng thử lại sau.",
				icon: <XCircle className="size-12 animate-spin text-red-500" />,
				severity: "error",
				bgColor: "bg-red-50",
			};
		case 502:
			return {
				title: "Bad Gateway",
				description: "Máy chủ gặp lỗi khi xử lý yêu cầu của bạn.",
				icon: <XCircle className="size-12 animate-bounce text-red-500" />,
				severity: "error",
				bgColor: "bg-red-50",
			};
		case 503:
			return {
				title: "Service Unavailable",
				description: "Dịch vụ hiện không khả dụng. Vui lòng thử lại sau.",
				icon: (
					<AlertTriangle className="size-12 animate-pulse text-yellow-500" />
				),
				severity: "warning",
				bgColor: "bg-yellow-50",
			};
		case 504:
			return {
				title: "Gateway Timeout",
				description: "Máy chủ không phản hồi trong thời gian cho phép.",
				icon: <History className="size-12 animate-spin text-orange-500" />,
				severity: "warning",
				bgColor: "bg-orange-50",
			};
		default:
			return {
				title: "Error",
				description: "Đã xảy ra lỗi không xác định.",
				icon: <XCircle className="size-12 animate-bounce text-red-500" />,
				severity: "error",
				bgColor: "bg-red-50",
			};
	}
};

const SiteErrorPage: React.FC<ErrorPageProps> = ({
	statusCode,
	title,
	description,
	onRetry,
	onHome,
	onContact,
	onBack,
	onHelp,
	customAction,
	variant = "default",
}) => {
	const errorDetails = getErrorDetails(statusCode);

	const renderContent = () => {
		switch (variant) {
			case "minimal":
				return (
					<Alert
						variant={
							errorDetails.severity === "error" ? "destructive" : "default"
						}
						className="animate-fade-in z-50"
					>
						<AlertTitle className="text-secondary-foreground">
							{title || errorDetails.title}
						</AlertTitle>
						<AlertDescription>
							{description || errorDetails.description}
						</AlertDescription>
					</Alert>
				);

			case "full":
				return (
					<div className="animate-fade-in z-50 flex min-h-screen w-1/3 items-center justify-center p-4">
						<Card className="border-border w-full shadow-lg transition-transform duration-300">
							<CardHeader className="text-secondary-foreground space-y-4 text-center">
								<div className="flex justify-center">{errorDetails.icon}</div>
								<CardTitle className="text-3xl font-bold ">
									{title || errorDetails.title}
								</CardTitle>
								<p className="text-lg">
									{description || errorDetails.description}
								</p>
							</CardHeader>

							<CardContent>
								<Alert
									variant={
										errorDetails.severity === "error"
											? "destructive"
											: "default"
									}
									className="mb-4"
								>
									<AlertTitle>Error {statusCode}</AlertTitle>
									<AlertDescription className="mt-2">
										Mã lỗi chi tiết và thông tin bổ sung có thể được hiển thị ở
										đây.
									</AlertDescription>
								</Alert>
							</CardContent>

							<CardFooter className="flex flex-col gap-y-4">
								<div className="flex w-full flex-wrap justify-between gap-4">
									{onBack && (
										<Button
											variant="outline"
											onClick={onBack}
											className="group"
										>
											<ArrowLeft className="group-hover:animate-bounce-left mr-2 size-4" />
											Quay lại
										</Button>
									)}
									{onRetry && (
										<Button
											variant="outline"
											onClick={onRetry}
											className="group"
										>
											<RefreshCw className="mr-2 size-4 group-hover:animate-spin" />
											Thử lại
										</Button>
									)}
									{onHome && (
										<Button onClick={onHome} className="group">
											<Home className="mr-2 size-4 group-hover:animate-bounce" />
											Trang chủ
										</Button>
									)}
									{onContact && (
										<Button
											variant="outline"
											onClick={onContact}
											className="group"
										>
											<Mail className="mr-2 size-4 group-hover:animate-pulse" />
											Liên hệ
										</Button>
									)}
									{onHelp && (
										<Button variant="ghost" onClick={onHelp} className="group">
											<HelpCircle className="mr-2 size-4 group-hover:animate-bounce" />
											Trợ giúp
										</Button>
									)}
								</div>
								<div className="w-full">
									{customAction && (
										<Button
											variant="secondary"
											onClick={customAction.onClick}
											className="group w-full"
										>
											{customAction.icon && (
												<span className="mr-2">{customAction.icon}</span>
											)}
											{customAction.label}
										</Button>
									)}
								</div>
							</CardFooter>
						</Card>
					</div>
				);

			default:
				return (
					<div
						className={`z-50 flex min-h-screen items-center justify-center ${errorDetails.bgColor} animate-fade-in p-4`}
					>
						<Card className="w-full max-w-lg shadow-md">
							<CardHeader className="text-center">
								<div className="mb-4 flex justify-center">
									{errorDetails.icon}
								</div>
								<CardTitle className="text-2xl font-bold">
									{title || errorDetails.title}
								</CardTitle>
							</CardHeader>

							<CardContent>
								<Alert
									variant={
										errorDetails.severity === "error"
											? "destructive"
											: "default"
									}
								>
									<AlertTitle>Error {statusCode}</AlertTitle>
									<AlertDescription>
										{description || errorDetails.description}
									</AlertDescription>
								</Alert>
							</CardContent>

							<CardFooter className="flex flex-wrap justify-center gap-3">
								{onRetry && (
									<Button variant="outline" onClick={onRetry}>
										<RefreshCw className="mr-2 size-4" />
										Thử lại
									</Button>
								)}
								{onHome && (
									<Button onClick={onHome}>
										<Home className="mr-2 size-4" />
										Về trang chủ
									</Button>
								)}
								{customAction && (
									<Button variant="secondary" onClick={customAction.onClick}>
										{customAction.icon && (
											<span className="mr-2">{customAction.icon}</span>
										)}
										{customAction.label}
									</Button>
								)}
							</CardFooter>
						</Card>
					</div>
				);
		}
	};

	return <>{renderContent()}</>;
};

export default SiteErrorPage;
