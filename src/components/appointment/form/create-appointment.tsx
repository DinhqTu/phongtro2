// File: src/components/appointment/CreateAppointment.tsx

import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { AlertCircle, Calendar, Check, Clock, FileText, X } from "lucide-react";
import React, { useState } from "react";

interface AppointmentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  landlord: {
    name: string;
    phone: string;
  };
  propertyTitle: string;
  unitId?: string;
}

export default function CreateAppointment({
  open,
  onOpenChange,
  landlord,
  propertyTitle,
}: // unitId,
AppointmentDialogProps) {
  const [formData, setFormData] = useState({
    date: "",
    time: "",
    note: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = async () => {
    if (!formData.date || !formData.time) {
      alert("Vui lòng chọn ngày và giờ!");
      return;
    }

    setIsSubmitting(true);

    try {
      // TODO: Replace with actual API call
      // const response = await fetch('/api/appointments', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({
      //     unit_id: unitId,
      //     start_time: `${formData.date}T${formData.time}:00`,
      //     note: formData.note,
      //     status: 'pending'
      //   })
      // });
      //
      // if (!response.ok) throw new Error('Failed to create appointment');

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      setShowSuccess(true);

      // Reset and close after success
      setTimeout(() => {
        setShowSuccess(false);
        setFormData({ date: "", time: "", note: "" });
        onOpenChange(false);
      }, 2500);
    } catch (error) {
      console.error("Error creating appointment:", error);
      alert("Có lỗi xảy ra. Vui lòng thử lại!");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleClose = () => {
    if (!isSubmitting) {
      setFormData({ date: "", time: "", note: "" });
      setShowSuccess(false);
      onOpenChange(false);
    }
  };

  // Get tomorrow's date as minimum
  const minDate = new Date();
  minDate.setDate(minDate.getDate() + 1);
  const minDateStr = minDate.toISOString().split("T")[0];

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl">
            <Calendar className="w-6 h-6 text-blue-600" />
            Đặt Lịch Xem Phòng
          </DialogTitle>
          <DialogDescription>
            Chọn thời gian phù hợp để xem {propertyTitle}
          </DialogDescription>
        </DialogHeader>

        {/* Success State */}
        {showSuccess ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
              <Check className="w-8 h-8 text-green-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-green-900 mb-2">
                Đặt lịch thành công!
              </h3>
              <p className="text-sm text-gray-600">
                Chủ nhà {landlord.name} sẽ liên hệ với bạn sớm để xác nhận.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-5 py-4">
            {/* Landlord Info Card */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                  {landlord.name.charAt(0)}
                </div>
                <div>
                  <p className="font-medium text-gray-900">{landlord.name}</p>
                  <p className="text-sm text-gray-600">{landlord.phone}</p>
                </div>
              </div>
            </div>

            {/* Date Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Calendar className="w-4 h-4 inline mr-2" />
                Ngày xem <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                min={minDateStr}
                required
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              />
              <p className="text-xs text-gray-500 mt-1">
                Chọn ngày từ ngày mai trở đi
              </p>
            </div>

            {/* Time Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Clock className="w-4 h-4 inline mr-2" />
                Giờ xem <span className="text-red-500">*</span>
              </label>
              <input
                type="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                required
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              />
              <p className="text-xs text-gray-500 mt-1">
                Khung giờ: 8:00 - 20:00
              </p>
            </div>

            {/* Quick Time Buttons */}
            <div>
              <p className="text-sm font-medium text-gray-700 mb-2">
                Hoặc chọn nhanh:
              </p>
              <div className="grid grid-cols-3 gap-2">
                {["09:00", "14:00", "17:00"].map((time) => (
                  <button
                    key={time}
                    type="button"
                    onClick={() => setFormData((prev) => ({ ...prev, time }))}
                    className={`px-3 py-2 text-sm rounded-lg border transition ${
                      formData.time === time
                        ? "bg-blue-600 text-white border-blue-600"
                        : "bg-white text-gray-700 border-gray-300 hover:border-blue-500"
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>

            {/* Note */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <FileText className="w-4 h-4 inline mr-2" />
                Ghi chú (tùy chọn)
              </label>
              <textarea
                name="note"
                value={formData.note}
                onChange={handleChange}
                rows={3}
                placeholder="Ví dụ: Tôi muốn xem cả ban công và khu vực bếp..."
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition resize-none text-sm"
              />
            </div>

            {/* Important Notice */}
            <Alert className="bg-amber-50 border-amber-200">
              <AlertCircle className="w-4 h-4 text-amber-600" />
              <AlertDescription className="text-amber-900 text-sm">
                <strong>Lưu ý quan trọng:</strong>
                <ul className="mt-2 space-y-1 text-xs">
                  <li>• Đến đúng giờ đã hẹn</li>
                  <li>• Mang theo CMND/CCCD</li>
                  <li>• Chủ nhà sẽ xác nhận trong 24h</li>
                </ul>
              </AlertDescription>
            </Alert>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={handleClose}
                disabled={isSubmitting}
                className="flex-1"
              >
                <X className="w-4 h-4 mr-2" />
                Hủy
              </Button>
              <Button
                onClick={handleSubmit}
                disabled={isSubmitting || !formData.date || !formData.time}
                className="flex-1 bg-blue-600 hover:bg-blue-700"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                    Đang gửi...
                  </>
                ) : (
                  <>
                    <Check className="w-4 h-4 mr-2" />
                    Đặt lịch
                  </>
                )}
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
