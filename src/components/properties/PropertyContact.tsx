// File: src/components/property/PropertyContact.tsx

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  CalendarDays,
  CheckCircle,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";
import { useState } from "react";
import CreateAppointment from "../appointment/form/create-appointment";
import MessageDialog from "../chat/MessageDialog";

interface PropertyContactProps {
  property: {
    id?: string;
    unitId?: string; // Add this for appointment creation
    landlord: {
      name: string;
      phone: string;
      email: string;
      verified: boolean;
      responseRate: string;
      responseTime: string;
    };
    title: string;
  };
}

export default function PropertyContact({ property }: PropertyContactProps) {
  const { landlord, title, unitId } = property;
  const [messageDialogOpen, setMessageDialogOpen] = useState(false);
  const [appointmentDialogOpen, setAppointmentDialogOpen] = useState(false);

  const handlePhoneClick = () => {
    // Track phone click for analytics if needed
    window.location.href = `tel:${landlord.phone}`;
  };

  const handleEmailClick = () => {
    // Open email client with pre-filled subject
    window.location.href = `mailto:${
      landlord.email
    }?subject=Liên hệ về ${encodeURIComponent(title)}`;
  };

  return (
    <>
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-lg">Liên Hệ Với Chủ Nhà</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Landlord info */}
          <div className="flex items-center gap-3 pb-4 border-b">
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-lg">
              {landlord.name.charAt(0)}
            </div>
            <div>
              <div className="font-semibold flex items-center gap-2">
                {landlord.name}
                {landlord.verified && (
                  <CheckCircle className="w-4 h-4 text-green-500" />
                )}
              </div>
              <div className="text-xs text-muted-foreground">
                Phản hồi: {landlord.responseRate} • {landlord.responseTime}
              </div>
            </div>
          </div>

          {/* Contact buttons */}
          <div className="space-y-3">
            <Button
              className="w-full gap-2"
              size="lg"
              onClick={handlePhoneClick}
            >
              <Phone className="w-4 h-4" />
              {landlord.phone}
            </Button>
            <Button
              variant="outline"
              className="w-full gap-2 bg-transparent"
              size="lg"
              onClick={handleEmailClick}
            >
              <Mail className="w-4 h-4" />
              Gửi Email
            </Button>
            <Button
              variant="outline"
              className="w-full gap-2 bg-transparent hover:bg-blue-50 hover:text-blue-600 hover:border-blue-300 transition-colors"
              size="lg"
              onClick={() => setAppointmentDialogOpen(true)}
            >
              <CalendarDays className="w-4 h-4" />
              Đặt lịch hẹn
            </Button>
            <Button
              variant="outline"
              className="w-full gap-2 bg-transparent"
              size="lg"
              onClick={() => setMessageDialogOpen(true)}
            >
              <MessageCircle className="w-4 h-4" />
              Nhắn Tin
            </Button>
          </div>

          {/* Important note */}
          <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-900">
            <strong>Lưu ý:</strong> Hãy xem trực tiếp để kiểm tra kỹ. Đừng
            chuyển tiền trước khi xem nhà.
          </div>
        </CardContent>
      </Card>

      {/* Message Dialog */}
      <MessageDialog
        open={messageDialogOpen}
        onOpenChange={setMessageDialogOpen}
        landlord={landlord}
        propertyTitle={title}
      />

      {/* Appointment Dialog - NEW */}
      <CreateAppointment
        open={appointmentDialogOpen}
        onOpenChange={setAppointmentDialogOpen}
        landlord={landlord}
        propertyTitle={title}
        unitId={unitId}
      />
    </>
  );
}
