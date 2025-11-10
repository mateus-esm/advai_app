import { BRAND_NAME } from "@/const";
import { MessageCircle } from "lucide-react";

export default function Footer() {
  const whatsappNumber = "+5585996487923";
  const whatsappMessage = encodeURIComponent("Gostaria de conversar sobre melhorias no AdvAI");
  const whatsappUrl = `https://wa.me/${whatsappNumber.replace(/\D/g, "")}?text=${whatsappMessage}`;

  return (
    <footer className="border-t border-gray-200 bg-gray-50 px-6 py-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Copyright */}
        <p className="text-sm text-gray-600">
          © 2025 {BRAND_NAME} — Powering Intelligent Operations ⚡
        </p>

        {/* WhatsApp Button */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-green-500 text-white hover:bg-green-600 transition-colors text-sm font-medium"
        >
          <MessageCircle size={18} />
          WhatsApp
        </a>
      </div>
    </footer>
  );
}
