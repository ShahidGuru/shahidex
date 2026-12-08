import type { Metadata } from "next";
import { ChatApp } from "@/components/chat/chat-app";

export const metadata: Metadata = { title: "Messages", description: "Chat with Shahidex.", robots: { index: false, follow: false } };

export default function MessagesPage() {
  return <ChatApp />;
}
