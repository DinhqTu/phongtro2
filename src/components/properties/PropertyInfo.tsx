import { Calendar, Home, Ruler, Square } from "lucide-react";

interface PropertyInfoProps {
  property: {
    area: string;
    type: string;
    location: string;
    address: string;
    postedDate: string;
  };
}

export default function PropertyInfo({ property }: PropertyInfoProps) {
  const typeLabel =
    {
      room: "Phòng trọ",
      house: "Nhà nguyên căn",
      apartment: "Căn hộ",
    }[property.type] || "Căn hộ";

  const infoItems = [
    { icon: Square, label: "Diện tích", value: `${property.area}m²` },
    { icon: Ruler, label: "Kiểu nhà", value: typeLabel },
    { icon: Home, label: "Địa chỉ", value: property.address },
    {
      icon: Calendar,
      label: "Đăng tin",
      value: new Date(property.postedDate).toLocaleDateString("vi-VN"),
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {infoItems.map((item, index) => (
        <div
          key={index}
          className="flex items-start gap-4 p-4 bg-muted rounded-lg"
        >
          <item.icon className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
          <div>
            <div className="text-sm text-muted-foreground font-semibold">
              {item.label}
            </div>
            <div className="text-foreground font-semibold mt-1">
              {item.value}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
