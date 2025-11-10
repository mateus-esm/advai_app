import { Button } from "@/components/ui/button";
import { APP_LOGO, APP_TITLE, BRAND_NAME, PRIMARY_COLOR, SECONDARY_COLOR, getLoginUrl } from "@/const";
import { Zap } from "lucide-react";

export default function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="w-full max-w-md px-6 py-12 text-center">
        {/* Logo */}
        <div className="mb-8 flex justify-center">
          <img
            src={APP_LOGO}
            alt={BRAND_NAME}
            className="h-16 w-auto"
          />
        </div>

        {/* Título */}
        <h1 className="text-3xl font-bold mb-2" style={{ color: SECONDARY_COLOR }}>
          AdvAI
        </h1>
        <p className="text-lg mb-8" style={{ color: SECONDARY_COLOR }}>
          Assistente Jurídico do Dr. Walter Inglez
        </p>

        {/* Subtexto */}
        <div className="flex items-center justify-center gap-2 mb-12" style={{ color: PRIMARY_COLOR }}>
          <span>Powered by {BRAND_NAME}</span>
          <Zap size={18} />
        </div>

        {/* Descrição */}
        <p className="text-gray-600 mb-8">
          Acesse o portal para gerenciar seus atendimentos jurídicos com IA avançada.
        </p>

        {/* Botão de Login */}
        <Button
          onClick={() => {
            window.location.href = getLoginUrl();
          }}
          className="w-full py-6 text-lg font-semibold rounded-lg transition-all"
          style={{
            backgroundColor: PRIMARY_COLOR,
            color: "white",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.opacity = "0.9";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.opacity = "1";
          }}
        >
          Acessar Portal
        </Button>

        {/* Footer */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <p className="text-sm text-gray-500">
            © 2025 {BRAND_NAME} — Powering Intelligent Operations ⚡
          </p>
        </div>
      </div>
    </div>
  );
}
