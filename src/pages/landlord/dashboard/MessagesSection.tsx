"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search, Send } from "lucide-react";
import { useState } from "react";

export default function MessagesSection() {
  const [selectedConversation, setSelectedConversation] = useState<
    number | null
  >(0);
  const [messageInput, setMessageInput] = useState("");

  const conversations = [
    {
      id: 0,
      name: "Nguyễn Văn A",
      lastMessage: "Phòng còn cho thuê không ạ?",
      unread: 2,
      avatar: "🧑",
    },
    {
      id: 1,
      name: "Trần Thị B",
      lastMessage: "Em muốn xem phòng vào cuối tuần",
      unread: 1,
      avatar: "👩",
    },
    {
      id: 2,
      name: "Lê Công C",
      lastMessage: "Giá có thể thương lượng được không?",
      unread: 0,
      avatar: "👨",
    },
  ];

  const messages = [
    {
      id: 1,
      sender: "Nguyễn Văn A",
      text: "Chào anh/chị",
      time: "10:30",
      isUser: false,
    },
    {
      id: 2,
      sender: "Bạn",
      text: "Chào em, phòng của anh/chị có gì tôi giúp được không?",
      time: "10:31",
      isUser: true,
    },
    {
      id: 3,
      sender: "Nguyễn Văn A",
      text: "Phòng 201 còn cho thuê không ạ?",
      time: "10:32",
      isUser: false,
    },
    {
      id: 4,
      sender: "Bạn",
      text: "Còn em, em chốn xem phòng không?",
      time: "10:33",
      isUser: true,
    },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-foreground">Tin Nhắn</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-96">
        {/* Conversations List */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-lg">Cuộc Trò Chuyện</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="relative mb-4">
              <Search
                size={16}
                className="absolute left-3 top-3 text-muted-foreground"
              />
              <Input placeholder="Tìm kiếm..." className="pl-10" />
            </div>
            <div className="space-y-2 overflow-y-auto max-h-80">
              {conversations.map((conv) => (
                <button
                  key={conv.id}
                  onClick={() => setSelectedConversation(conv.id)}
                  className={`w-full p-3 rounded-lg text-left transition-colors ${
                    selectedConversation === conv.id
                      ? "bg-primary text-primary-foreground"
                      : "hover:bg-secondary"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{conv.avatar}</span>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold truncate">{conv.name}</p>
                      <p className="text-xs opacity-75 truncate">
                        {conv.lastMessage}
                      </p>
                    </div>
                    {conv.unread > 0 && (
                      <span className="bg-destructive text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                        {conv.unread}
                      </span>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Messages */}
        <Card className="lg:col-span-2 flex flex-col">
          <CardHeader>
            <CardTitle className="text-lg">
              {selectedConversation !== null &&
                conversations[selectedConversation].name}
            </CardTitle>
          </CardHeader>
          <CardContent className="flex-1 overflow-y-auto space-y-3 mb-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${
                  msg.isUser ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-xs px-4 py-2 rounded-lg ${
                    msg.isUser
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary"
                  }`}
                >
                  <p className="text-sm">{msg.text}</p>
                  <p className="text-xs opacity-60 mt-1">{msg.time}</p>
                </div>
              </div>
            ))}
          </CardContent>
          <div className="flex gap-2 border-t border-border pt-4">
            <Input
              placeholder="Nhập tin nhắn..."
              value={messageInput}
              onChange={(e) => setMessageInput(e.target.value)}
            />
            <Button size="icon" onClick={() => setMessageInput("")}>
              <Send size={20} />
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
