import { JSX } from "react";
import Image from "next/image";
import Link from "next/link";
import giayphep from "@/public/assets/site/SyncBIM_8017_2024_QTG.png";

/**
 * @property {string} softwareName - Tên phần mềm đã đăng ký bản quyền
 * @property {string} licenseNumber - Số giấy phép bản quyền
 * @property {string} issuedDate - Ngày cấp giấy phép (định dạng: DD/MM/YYYY)
 * @property {string} licenseImage - URL của hình ảnh giấy phép
 * @property {string} [owner] - Tên tổ chức/cá nhân sở hữu bản quyền (mặc định: "SyncBIM")
 * @property {string} [author] - Tên tác giả hoặc nhóm tác giả (mặc định: "Nguyễn Xuân Vi")
 * @property {string} [signedDate] - Ngày ký giấy phép (định dạng: DD/MM/YYYY, mặc định: giống issuedDate)
 */
interface CopyrightInfoProps {
	softwareName?: string;
	licenseNumber?: string;
	issuedDate?: string;
	licenseImage?: string;
	owner?: string;
	author?: string;
}

/**
 * Component hiển thị thông tin bản quyền phần mềm và hình ảnh giấy phép
 * @param {CopyrightInfoProps} props - Các thuộc tính của component
 * @returns {JSX.Element} Component thông tin bản quyền hoàn chỉnh
 */
const SiteCopyright = ({
	softwareName = "Nền tảng SyncBIM",
	licenseNumber = "8017/2024/QTG",
	issuedDate = "18-09-2024",
	licenseImage = giayphep.src,
	owner = "VTCODE",
	author = "Nguyễn Xuân Vi",
}: CopyrightInfoProps): JSX.Element => {
	return (
		<div className="p-4 sm:p-6">
			<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
				{/* Thông tin chi tiết */}
				<dl className="space-y-12">
					<div className="grid grid-cols-[100px_1fr] gap-2 text-sm sm:grid-cols-[120px_1fr]">
						<dt className="text-muted-foreground font-medium">Phần mềm:</dt>
						<dd className="opacity-75">{softwareName}</dd>
					</div>
					<div className="grid grid-cols-[100px_1fr] gap-2 text-sm sm:grid-cols-[120px_1fr]">
						<dt className="text-muted-foreground font-medium">Số giấy phép:</dt>
						<dd className="opacity-75">{licenseNumber}</dd>
					</div>
					<div className="grid grid-cols-[100px_1fr] gap-2 text-sm sm:grid-cols-[120px_1fr]">
						<dt className="text-muted-foreground font-medium">Ngày cấp:</dt>
						<dd className="opacity-75">{issuedDate}</dd>
					</div>
					<div className="grid grid-cols-[100px_1fr] gap-2 text-sm sm:grid-cols-[120px_1fr]">
						<dt className="text-muted-foreground font-medium">Sở hữu:</dt>
						<dd className="opacity-75">{owner}</dd>
					</div>
					<div className="grid grid-cols-[100px_1fr] gap-2 text-sm sm:grid-cols-[120px_1fr]">
						<dt className="text-muted-foreground font-medium">Tác giả:</dt>
						<dd className="opacity-75">{author}</dd>
					</div>
				</dl>

				{/* Hình ảnh giấy phép */}
				<div className="flex items-center justify-center">
					<Link
						href={licenseImage}
						target="_blank"
						rel="noopener noreferrer"
						className="relative block h-48 w-full sm:h-[297px] sm:w-[210px]"
					>
						<Image
							src={licenseImage}
							alt={`Giấy phép bản quyền ${softwareName}`}
							fill
							sizes="(max-width: 640px) 100vw, 210px"
							priority={false}
							className="border-border rounded-md border object-cover shadow-sm transition-opacity duration-200 hover:opacity-90"
						/>
					</Link>
				</div>
			</div>

			{/* Chú thích */}
			<p className="text-muted-foreground mt-4 text-center text-xs">
				Đã đăng ký bản quyền theo quy định pháp luật.
			</p>
		</div>
	);
};

export default SiteCopyright;
