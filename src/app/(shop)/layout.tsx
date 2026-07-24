import { ChatpatShell } from "@/website/components/chatpat/ChatpatShell";

export default function ShopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ChatpatShell>{children}</ChatpatShell>;
}
