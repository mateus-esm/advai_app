import { Button } from "@/components/ui/button";
import { APP_LOGO, BRAND_NAME, PRIMARY_COLOR, SECONDARY_COLOR } from "@/const";
import { ArrowLeft, LogOut } from "lucide-react";
import { useAuth } from "@/_core/hooks/useAuth";
import { useLocation } from "wouter";

export default function CRM() {
  const { logout } = useAuth();
  const [, setLocation] = useLocation();

  const handleLogout = async () => {
    await logout();
    setLocation("/login");
  };

  const handleBackToChat = () => {
    setLocation("/chat");
  };

  return (
    <div className="h-screen flex flex-col bg-white">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src={APP_LOGO} alt={BRAND_NAME} className="h-8 w-auto" />
          <h1 className="text-xl font-bold" style={{ color: SECONDARY_COLOR }}>
            CRM Solo Ventures
          </h1>
        </div>
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            size="sm"
            onClick={handleBackToChat}
            className="text-gray-600"
          >
            <ArrowLeft size={18} className="mr-2" />
            Voltar para Chat
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleLogout}
            className="text-gray-600 hover:text-red-600"
          >
            <LogOut size={18} />
          </Button>
        </div>
      </header>

      {/* CRM Container */}
      <div className="flex-1 overflow-hidden">
        <iframe
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; camera *; microphone *"
          src="https://share.jestor.fun/mateussmaia/a07ec35c07d0ad4260f281d28b5de0be"
          width="100%"
          height="100%"
          frameBorder="0"
          allowFullScreen
          title="Jestor CRM"
        />
      </div>

      {/* Powered by Footer */}
      <div className="border-t border-gray-200 bg-gray-50 px-6 py-3 text-center text-xs text-gray-500">
        © 2025 {BRAND_NAME} — Powering Intelligent Operations ⚡
      </div>
    </div>
  );
}
