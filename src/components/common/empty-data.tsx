import type { LucideIcon } from "lucide-react";

type Props = {
  Icon: LucideIcon;
  title: string;
  description?: string;
};

const EmptyData = ({ Icon, title, description }: Props) => {
  return (
    <div className="bg-muted/50 rounded-lg py-8 text-center">
      <Icon className="text-muted-foreground/30 mx-auto mb-4 size-12" />
      <p className="text-muted-foreground">{title}</p>
      <p className="text-muted-foreground mt-2 text-sm">{description}</p>
    </div>
  );
};

export default EmptyData;
