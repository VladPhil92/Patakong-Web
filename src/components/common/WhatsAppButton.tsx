"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { MessageCircle, X } from "lucide-react";

const WHATSAPP_NUMBER = "573151234567";

export default function WhatsAppButton() {
  const t = useTranslations("Common");
  const [showTooltip, setShowTooltip] = useState(false);

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hola Patakong! Me gustaría hacer un pedido."
  )}`;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-end gap-3">
      {showTooltip && (
        <div className="glass rounded-lg px-4 py-3 max-w-[200px] animate-fade-in">
          <button
            onClick={() => setShowTooltip(false)}
            className="absolute -top-2 -right-2 w-5 h-5 bg-pk-dark-card rounded-full flex items-center justify-center text-pk-gray hover:text-pk-white transition-colors"
          >
            <X className="w-3 h-3" />
          </button>
          <p className="text-sm text-pk-white">{t("whatsappHelp")}</p>
        </div>
      )}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setShowTooltip(true)}
        className="flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#128C7E] shadow-lg hover:shadow-[#25D366]/30 transition-all duration-300 hover:scale-110"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-7 h-7 text-white" fill="white" />
      </a>
    </div>
  );
}
