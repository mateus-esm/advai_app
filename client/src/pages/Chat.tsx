import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { APP_LOGO, BRAND_NAME, PRIMARY_COLOR, SECONDARY_COLOR } from "@/const";
import { MessageCircle, X, LogOut } from "lucide-react";
import { useAuth } from "@/_core/hooks/useAuth";
import { useLocation } from "wouter";

export default function Chat() {
  const [supportOpen, setSupportOpen] = useState(false);
  const { logout } = useAuth();
  const [, setLocation] = useLocation();

  const handleLogout = async () => {
    await logout();
    setLocation("/login");
  };

  return (
    <div className="h-screen flex flex-col bg-white">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src={APP_LOGO} alt={BRAND_NAME} className="h-8 w-auto" />
          <div>
            <h1 className="text-xl font-bold" style={{ color: SECONDARY_COLOR }}>
              AdvAI
            </h1>
            <p className="text-sm text-gray-600">Assistente Jurídico do Dr. Walter Inglez</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <a
            href="/crm"
            className="text-sm font-medium px-4 py-2 rounded-lg transition-all"
            style={{ color: PRIMARY_COLOR }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#FFF5E6";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "transparent";
            }}
          >
            CRM
          </a>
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

      {/* Chat Container */}
      <div className="flex-1 overflow-hidden">
        <iframe
          src="https://www.monitora.chat/shared/SKSA4Y"
          width="100%"
          height="100%"
          style={{ border: "none" }}
          allow="camera *; microphone *"
          title="AdvAI Chat"
        />
      </div>

      {/* Floating Support Button */}
      <button
        onClick={() => setSupportOpen(true)}
        className="fixed bottom-6 right-6 rounded-full shadow-lg hover:shadow-xl transition-all p-4 z-40"
        style={{
          backgroundColor: PRIMARY_COLOR,
          color: "white",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "scale(1.1)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "scale(1)";
        }}
        title="Suporte"
      >
        <MessageCircle size={24} />
      </button>

      {/* Support Modal */}
      <Dialog open={supportOpen} onOpenChange={setSupportOpen}>
        <DialogContent className="max-w-2xl h-96 p-0 overflow-hidden">
          <DialogHeader className="px-6 pt-6 pb-0">
            <div className="flex items-center justify-between">
              <DialogTitle>Formulário de Suporte</DialogTitle>
              <button
                onClick={() => setSupportOpen(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X size={20} />
              </button>
            </div>
          </DialogHeader>
          <div className="flex-1 overflow-hidden px-6 pb-6">
            <iframe
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; camera *; microphone *"
              src="https://share.jestor.fun/mateussmaia/b37d578b5487f00f0e3fcfaa17e11177"
              width="100%"
              height="100%"
              frameBorder="0"
              allowFullScreen
              title="Jestor Support Form"
            />
          </div>
        </DialogContent>
      </Dialog>

      {/* Powered by Footer */}
      <div className="border-t border-gray-200 bg-gray-50 px-6 py-3 text-center text-xs text-gray-500">
        Powered by {BRAND_NAME} ⚡
      </div>
    </div>
  );
}
