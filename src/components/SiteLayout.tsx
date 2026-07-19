import { Header } from "./Header";
import { Footer } from "./Footer";
import { MobileBottomBar } from "./MobileBottomBar";
import { Chatbot } from "./Chatbot";
import type { ReactNode } from "react";

export function SiteLayout({ children, noChat = false }: { children: ReactNode; noChat?: boolean }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pb-20 lg:pb-0">{children}</main>
      <Footer />
      <MobileBottomBar />
      {!noChat && <Chatbot />}
    </div>
  );
}
