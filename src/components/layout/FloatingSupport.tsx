import { useState } from "react";
import { MessageCircle, Phone, X, Headphones } from "lucide-react";
import { Button } from "@/components/ui/button";

export function FloatingSupport() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {/* Support options */}
      {isOpen && (
        <div className="flex flex-col gap-2 animate-slide-up">
          <a
            href="tel:0906295793"
            className="flex items-center gap-3 bg-card shadow-lg rounded-full pl-4 pr-5 py-3 hover:shadow-xl transition-all duration-300 group"
          >
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors">
              <Phone className="w-5 h-5 text-primary group-hover:text-primary-foreground transition-colors" />
            </div>
            <div className="text-left">
              <p className="text-sm font-semibold text-foreground">Gọi ngay</p>
              <p className="text-xs text-muted-foreground">0906 295 793</p>
            </div>
          </a>
          
          <a
            href="https://zalo.me/0906295793"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-card shadow-lg rounded-full pl-4 pr-5 py-3 hover:shadow-xl transition-all duration-300 group"
          >
            <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center group-hover:bg-blue-500 transition-colors">
              <MessageCircle className="w-5 h-5 text-blue-500 group-hover:text-primary-foreground transition-colors" />
            </div>
            <div className="text-left">
              <p className="text-sm font-semibold text-foreground">Chat Zalo</p>
              <p className="text-xs text-muted-foreground">Phản hồi nhanh</p>
            </div>
          </a>

          <a
            href="https://m.me/techfix"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-card shadow-lg rounded-full pl-4 pr-5 py-3 hover:shadow-xl transition-all duration-300 group"
          >
            <div className="w-10 h-10 rounded-full bg-purple-500/10 flex items-center justify-center group-hover:bg-purple-500 transition-colors">
              <MessageCircle className="w-5 h-5 text-purple-500 group-hover:text-primary-foreground transition-colors" />
            </div>
            <div className="text-left">
              <p className="text-sm font-semibold text-foreground">Messenger</p>
              <p className="text-xs text-muted-foreground">Hỗ trợ 24/7</p>
            </div>
          </a>
        </div>
      )}

      {/* Toggle button */}
      <Button
        onClick={() => setIsOpen(!isOpen)}
        variant={isOpen ? "default" : "accent"}
        size="icon"
        className={`w-14 h-14 rounded-full shadow-xl ${!isOpen && 'animate-pulse-glow'}`}
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <Headphones className="w-6 h-6" />
        )}
      </Button>
    </div>
  );
}
