"use client";

import { useState, useEffect, useRef } from "react";
import { MessageCircle, X, Send, Sparkles, TrendingUp } from "lucide-react";
import { useChatStore } from "@/store/chatStore";
import { useCartStore } from "@/store/cartStore";
import { usePathname, useRouter } from "next/navigation";

export default function AIChatWidget() {
  const router = useRouter();
  const pathname = usePathname();
  const { 
    messages, 
    isOpen, 
    toggleChat, 
    closeChat, 
    addMessage, 
    getAIResponse,
    trackPageVisit,
    updateCartMetrics,
    sendProactiveMessage 
  } = useChatStore();
  
  const { getTotal, getItemCount } = useCartStore();
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [hasNotification, setHasNotification] = useState(false);

  // Track page visits
  useEffect(() => {
    trackPageVisit(pathname);
  }, [pathname, trackPageVisit]);

  // Update cart metrics
  useEffect(() => {
    const total = getTotal();
    const count = getItemCount();
    updateCartMetrics(total, count);
  }, [getTotal, getItemCount, updateCartMetrics]);

  // Proactive message after 10 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      if (messages.length === 0) {
        sendProactiveMessage();
        setHasNotification(true);
      }
    }, 10000);

    return () => clearTimeout(timer);
  }, [messages, sendProactiveMessage]);

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Clear notification when opening chat
  useEffect(() => {
    if (isOpen) {
      setHasNotification(false);
    }
  }, [isOpen]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = input.trim();
    setInput("");
    addMessage("user", userMessage);
    setIsTyping(true);

    try {
      await getAIResponse(userMessage);
    } finally {
      setIsTyping(false);
    }
  };

  const handleQuickReply = async (reply: string) => {
    addMessage("user", reply);
    setIsTyping(true);

    // Handle quick actions
    if (reply.includes("Ver menú") || reply.includes("menú completo")) {
      router.push("/menu");
    } else if (reply.includes("ubicaciones") || reply.includes("sedes")) {
      router.push("/sedes");
    } else if (reply.includes("Finalizar") || reply.includes("ordenar ahora")) {
      router.push("/checkout");
    }

    try {
      await getAIResponse(reply);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <>
      {/* Chat Bubble */}
      {!isOpen && (
        <button
          onClick={toggleChat}
          className="fixed bottom-20 right-6 z-50 flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-pk-green to-pk-green-dark shadow-2xl hover:scale-110 transition-all duration-300 glow-green group"
          aria-label="Open chat"
        >
          <MessageCircle className="w-8 h-8 text-white" fill="white" />
          {hasNotification && (
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-pk-gold rounded-full animate-pulse border-2 border-pk-black" />
          )}
          <span className="absolute -top-12 right-0 bg-white text-pk-black px-4 py-2 rounded-lg shadow-lg text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
            💬 ¿Necesitas ayuda?
          </span>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-full max-w-md h-[600px] flex flex-col bg-pk-dark-card border-2 border-pk-gold/30 rounded-2xl shadow-2xl overflow-hidden animate-fade-in">
          {/* Header */}
          <div className="flex items-center justify-between p-4 bg-gradient-to-r from-pk-green to-pk-green-dark border-b border-pk-gold/20">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-pk-gold/20 flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-pk-gold" />
                </div>
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-pk-green-light rounded-full border-2 border-pk-green-dark" />
              </div>
              <div>
                <h3 className="font-bold text-white">Pat - Asistente IA</h3>
                <p className="text-xs text-green-200">En línea · Responde al instante</p>
              </div>
            </div>
            <button
              onClick={closeChat}
              className="p-2 hover:bg-white/10 rounded-full transition-colors"
              aria-label="Close chat"
            >
              <X className="w-5 h-5 text-white" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-pk-black/20">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                    msg.role === "user"
                      ? "bg-pk-gold text-pk-black"
                      : "bg-pk-dark border border-pk-gray-dark/50 text-pk-white"
                  }`}
                >
                  <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                  
                  {/* Quick Replies */}
                  {msg.metadata?.quickReplies && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {msg.metadata.quickReplies.map((reply, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleQuickReply(reply)}
                          className="px-3 py-1.5 text-xs bg-pk-green/20 text-pk-green hover:bg-pk-green hover:text-pk-black rounded-full border border-pk-green/30 transition-all"
                        >
                          {reply}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Discount Badge */}
                  {msg.metadata?.discount && (
                    <div className="mt-2 inline-flex items-center gap-1 px-2 py-1 bg-pk-gold/20 text-pk-gold rounded-full text-xs font-bold">
                      <TrendingUp className="w-3 h-3" />
                      {msg.metadata.discount}% OFF
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-pk-dark border border-pk-gray-dark/50 rounded-2xl px-4 py-3">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-pk-green rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-2 h-2 bg-pk-green rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-2 h-2 bg-pk-green rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 bg-pk-dark border-t border-pk-gray-dark/50">
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSend()}
                placeholder="Escribe tu mensaje..."
                className="flex-1 px-4 py-3 bg-pk-black border border-pk-gray-dark/50 rounded-xl text-pk-white placeholder-pk-gray focus:outline-none focus:border-pk-gold/40 transition-colors"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim()}
                className="p-3 bg-pk-green text-pk-black rounded-xl hover:bg-pk-green-light transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                aria-label="Send message"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-pk-gray text-center mt-2">
              Powered by IA · Patakong Assistant
            </p>
          </div>
        </div>
      )}
    </>
  );
}
