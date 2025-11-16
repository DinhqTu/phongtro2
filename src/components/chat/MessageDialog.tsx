"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle, Send } from "lucide-react";
import { useState, type ChangeEvent } from "react";

interface Message {
  id: string;
  sender: "user" | "landlord";
  content: string;
  timestamp: Date;
  read: boolean;
}

interface MessageDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  landlord: {
    name: string;
    verified: boolean;
    responseRate: string;
  };
  propertyTitle: string;
}

export default function MessageDialog({
  open,
  onOpenChange,
  landlord,
  propertyTitle,
}: MessageDialogProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      sender: "landlord",
      content: `Xin chào! Tôi là ${landlord.name}. Phòng này đang cho thuê, bạn quan tâm được không?`,
      timestamp: new Date(Date.now() - 3600000),
      read: true,
    },
  ]);

  const [messageInput, setMessageInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSendMessage = async () => {
    if (!messageInput.trim()) return;

    // Add user message
    const newUserMessage: Message = {
      id: Date.now().toString(),
      sender: "user",
      content: messageInput,
      timestamp: new Date(),
      read: true,
    };

    setMessages((prev) => [...prev, newUserMessage]);
    setMessageInput("");
    setIsLoading(true);

    // Simulate landlord response
    setTimeout(() => {
      const landlordResponses = [
        "Phòng có sẵn từ bây giờ. Bạn muốn xem trực tiếp không?",
        "Giá là 3,500,000đ/tháng, không tính điện nước. Có cần thêm thông tin không?",
        "Phòng chỉ cho thuê cho 1 người. Bạn có nhân viên có việc được không?",
        "Tôi có thể hẹn bạn xem phòng vào cuối tuần. Hôm nào thuận tiện cho bạn?",
      ];

      const randomResponse =
        landlordResponses[Math.floor(Math.random() * landlordResponses.length)];

      const landlordMessage: Message = {
        id: (Date.now() + 1).toString(),
        sender: "landlord",
        content: randomResponse,
        timestamp: new Date(),
        read: false,
      };

      setMessages((prev) => [...prev, landlordMessage]);
      setIsLoading(false);
    }, 1000);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl h-[600px] flex flex-col">
        {/* Header */}
        <DialogHeader>
          <div className="flex items-center justify-between w-full">
            <div>
              <DialogTitle className="flex items-center gap-2">
                {landlord.name}
                {landlord.verified && (
                  <CheckCircle className="w-4 h-4 text-green-500" />
                )}
              </DialogTitle>
              <div className="text-xs text-muted-foreground mt-1">
                Phản hồi: {landlord.responseRate} • Phòng: {propertyTitle}
              </div>
            </div>
            {/* <button
              onClick={() => onOpenChange(false)}
              className="text-muted-foreground hover:text-foreground"
            >
              <X className="w-5 h-5" />
            </button> */}
          </div>
        </DialogHeader>

        {/* Messages */}
        <ScrollArea className="flex-1 pr-4">
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${
                  message.sender === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <Card
                  className={`max-w-xs px-4 py-3 ${
                    message.sender === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted"
                  }`}
                >
                  <p className="text-sm break-words">{message.content}</p>
                  <p
                    className={`text-xs mt-2 ${
                      message.sender === "user"
                        ? "text-primary-foreground/70"
                        : "text-muted-foreground"
                    }`}
                  >
                    {message.timestamp.toLocaleTimeString("vi-VN", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </Card>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <Card className="bg-muted px-4 py-3">
                  <div className="flex gap-2">
                    <div className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" />
                    <div
                      className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce"
                      style={{ animationDelay: "0.1s" }}
                    />
                    <div
                      className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    />
                  </div>
                </Card>
              </div>
            )}
          </div>
        </ScrollArea>

        {/* Input area */}
        <div className="border-t pt-4 space-y-3">
          <div className="flex gap-2">
            <Textarea
              placeholder="Nhập tin nhắn của bạn..."
              value={messageInput}
              onChange={(e: ChangeEvent<HTMLTextAreaElement>) =>
                setMessageInput(e.target.value)
              }
              onKeyDown={(e: React.KeyboardEvent<HTMLTextAreaElement>) => {
                if (e.key === "Enter" && e.ctrlKey) {
                  handleSendMessage();
                }
              }}
              className="resize-none"
              rows={3}
            />
          </div>
          <Button
            onClick={handleSendMessage}
            disabled={!messageInput.trim() || isLoading}
            className="w-full gap-2"
          >
            <Send className="w-4 h-4" />
            Gửi Tin Nhắn
          </Button>
          <p className="text-xs text-muted-foreground text-center">
            Bấm Ctrl + Enter để gửi nhanh
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
