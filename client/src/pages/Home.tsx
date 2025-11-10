import { Button } from "@/components/ui/button";
import Footer from "@/components/Footer";
import { APP_LOGO, BRAND_NAME } from "@/const";
import { MessageSquare, BarChart3, Headphones, LogOut } from "lucide-react";
import { useAuth } from "@/_core/hooks/useAuth";
import { useLocation } from "wouter";

export default function Home() {
  const { logout, user } = useAuth();
  const [, setLocation] = useLocation();

  const handleLogout = async () => {
    await logout();
    setLocation("/login");
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src={APP_LOGO} alt={BRAND_NAME} className="h-10 w-auto" />
          <div>
            <h1 className="text-xl font-bold text-secondary">AdvAI</h1>
            <p className="text-xs text-gray-600">Assistente Jurídico do Dr. Walter Inglez</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          {user && <span className="text-sm text-gray-600">{user.name || "Usuário"}</span>}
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

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-4xl">
          {/* Title Section */}
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-secondary mb-4">Bem-vindo ao AdvAI</h2>
            <p className="text-lg text-gray-600">
              Escolha uma das opções abaixo para começar
            </p>
          </div>

          {/* Buttons Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Chat Button */}
            <a
              href="https://www.monitora.chat/shared/SKSA4Y"
              target="_blank"
              rel="noopener noreferrer"
              className="group"
            >
              <div className="h-full p-8 rounded-lg border-2 border-gray-200 hover:border-primary hover:shadow-lg transition-all bg-white cursor-pointer flex flex-col items-center justify-center gap-4">
                <div className="p-4 rounded-full bg-blue-100 group-hover:bg-blue-200 transition-colors">
                  <MessageSquare size={32} className="text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-secondary text-center">Chat</h3>
                <p className="text-sm text-gray-600 text-center">
                  Converse com o assistente jurídico AdvAI
                </p>
              </div>
            </a>

            {/* CRM Button */}
            <a
              href="/crm"
              className="group"
            >
              <div className="h-full p-8 rounded-lg border-2 border-gray-200 hover:border-primary hover:shadow-lg transition-all bg-white cursor-pointer flex flex-col items-center justify-center gap-4">
                <div className="p-4 rounded-full bg-purple-100 group-hover:bg-purple-200 transition-colors">
                  <BarChart3 size={32} className="text-purple-600" />
                </div>
                <h3 className="text-xl font-bold text-secondary text-center">CRM</h3>
                <p className="text-sm text-gray-600 text-center">
                  Gerencie seus atendimentos e clientes
                </p>
              </div>
            </a>

            {/* Support Button */}
            <a
              href="/support"
              className="group"
            >
              <div className="h-full p-8 rounded-lg border-2 border-gray-200 hover:border-primary hover:shadow-lg transition-all bg-white cursor-pointer flex flex-col items-center justify-center gap-4">
                <div className="p-4 rounded-full bg-green-100 group-hover:bg-green-200 transition-colors">
                  <Headphones size={32} className="text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-secondary text-center">Suporte</h3>
                <p className="text-sm text-gray-600 text-center">
                  Envie suas dúvidas e sugestões
                </p>
              </div>
            </a>
          </div>

          {/* Info Section */}
          <div className="mt-12 p-6 rounded-lg bg-gray-50 border border-gray-200">
            <p className="text-sm text-gray-600 text-center">
              O AdvAI é um assistente jurídico inteligente desenvolvido para apoiar o escritório de advocacia Dr. Walter Inglez. 
              Utilize as ferramentas acima para gerenciar seus atendimentos, acessar o chat com IA e enviar feedback.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
