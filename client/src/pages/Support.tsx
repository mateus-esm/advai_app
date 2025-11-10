import { Button } from "@/components/ui/button";
import Footer from "@/components/Footer";
import { APP_LOGO, BRAND_NAME } from "@/const";
import { ArrowLeft, LogOut } from "lucide-react";
import { useAuth } from "@/_core/hooks/useAuth";
import { useLocation } from "wouter";

export default function Support() {
  const { logout } = useAuth();
  const [, setLocation] = useLocation();

  const handleLogout = async () => {
    await logout();
    setLocation("/login");
  };

  const handleBackToHome = () => {
    setLocation("/");
  };

  return (
    <div className="h-screen flex flex-col bg-white overflow-hidden">
      {/* Header */}
      <header className="flex-shrink-0 border-b border-gray-200 bg-white px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src={APP_LOGO} alt={BRAND_NAME} className="h-10 w-auto" />
          <h1 className="text-xl font-bold text-secondary">Suporte - AdvAI</h1>
        </div>
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            size="sm"
            onClick={handleBackToHome}
            className="text-gray-600"
          >
            <ArrowLeft size={18} className="mr-2" />
            Voltar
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

      {/* Support Container - Full Height */}
      <div className="flex-1 overflow-hidden w-full">
        <iframe
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; camera *; microphone *"
          src="https://share.jestor.fun/mateussmaia/b37d578b5487f00f0e3fcfaa17e11177"
          width="100%"
          height="100%"
          frameBorder="0"
          allowFullScreen
          title="Jestor Support Form"
          style={{ display: "block", margin: 0, padding: 0 }}
        />
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}
