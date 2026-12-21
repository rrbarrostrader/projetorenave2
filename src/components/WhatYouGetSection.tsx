import { Check, Zap } from "lucide-react";
import ImagePlaceholder from "./ImagePlaceholder";
import composition from "@/assets/06_Composicao_Final.webp.asset.json";

const items = [
  "Explicações em linguagem simples",
  "Conteúdo organizado por situação da revenda",
  "Índice para localizar os assuntos",
  "Conceitos sobre o que o RENAVE registra",
  "Comparação entre estoque e transferência de propriedade",
  "Participantes e responsabilidades conforme o cenário",
  "Funções dos principais documentos",
  "Preparação da loja e conferências iniciais",
  "Compra de veículo de particular",
  "Veículo já pertencente ao estabelecimento",
  "Operações entre lojas",
  "Consignação e pontos a confirmar",
  "Venda de veículos próprios e consignados",
  "Devolução e alterações aplicáveis",
  "Entrega e acompanhamento documental",
  "Financiamento: participantes e dependências",
  "Identificação e encaminhamento de pendências",
  "Casos fictícios comentados",
  "Fluxos visuais para acompanhar as situações",
  "Quadros de responsabilidades e checklists",
  "Organização e treinamento da equipe",
  "Exercícios com respostas comentadas",
  "Glossário, fontes e identificação da versão",
  "Acesso vitalício ao material para download",
];

const WhatYouGetSection = () => {
  return (
    <section
      className="py-[40px] md:py-[70px] px-5 md:px-[60px]"
      style={{ backgroundColor: "hsl(var(--lp-light))" }}
    >
      <div className="w-full max-w-[680px] mx-auto text-center">
        <h2
          className="text-[30px] md:text-[40px] leading-[1.05] mb-5 md:mb-6"
          style={{
            fontFamily: "Montserrat, Inter, Lato, system-ui, sans-serif",
            fontWeight: 800,
            color: "hsl(var(--lp-green-deep))",
          }}
        >
          TUDO O QUE VOCÊ VAI <span style={{ color: "hsl(var(--lp-title-accent))" }}>RECEBER</span>
        </h2>

        <div
          className="inline-flex items-center gap-2 rounded-full px-5 h-[38px] md:h-[42px] mb-6 md:mb-7"
          style={{ backgroundColor: "hsl(var(--lp-lime))" }}
        >
          <Zap
            className="w-[18px] h-[18px] md:w-[20px] md:h-[20px] flex-shrink-0"
            style={{ color: "hsl(var(--lp-black))" }}
            fill="currentColor"
            aria-hidden="true"
          />
          <span
            className="text-[15px] md:text-[18px] font-extrabold"
            style={{
              fontFamily: "Montserrat, Inter, Lato, system-ui, sans-serif",
              color: "hsl(var(--lp-black))",
            }}
          >
            MATERIAL DIGITAL
          </span>
        </div>

        <div
          className="rounded-[22px] p-5 md:p-7 mb-6 md:mb-8"
          style={{
            backgroundColor: "hsl(var(--lp-green-pale))",
            border: "1px solid hsl(var(--lp-white) / 0.15)",
            boxShadow: "0 12px 30px hsl(var(--lp-black) / 0.22)",
          }}
        >
          <h3
            className="text-[22px] md:text-[28px] leading-[1.1] mb-5 md:mb-6"
            style={{
              fontFamily: "Montserrat, Inter, Lato, system-ui, sans-serif",
              fontWeight: 800,
              color: "hsl(var(--lp-white))",
            }}
          >
            RENAVE na Prática: manual integral em PDF
          </h3>

          <div className="mb-6 md:mb-7 flex items-center justify-center">
            <ImagePlaceholder src={composition.url} label="Composição do manual RENAVE na Prática e dos quatro bônus" dark className="w-full max-w-[420px] aspect-square" loading="lazy" width={1254} height={1254} />
          </div>

          <div className="text-left space-y-3 md:space-y-4">
            {items.map((item, index) => (
              <div key={index} className="flex items-start gap-3">
                <Check
                  className="w-[20px] h-[20px] md:w-[22px] md:h-[22px] flex-shrink-0 mt-0.5"
                  style={{ color: "hsl(var(--lp-lime))" }}
                  strokeWidth={3}
                />
                <span
                  className="text-[16px] md:text-[20px] leading-[1.45]"
                  style={{
                    fontFamily: "Montserrat, Inter, Lato, system-ui, sans-serif",
                    fontWeight: 500,
                    color: "hsl(var(--lp-white) / 0.95)",
                  }}
                >
                  {item}
                </span>
              </div>
            ))}
          </div>

          <p
            className="text-[20px] md:text-[24px] font-extrabold mt-6 md:mt-7"
            style={{
              fontFamily: "Montserrat, Inter, Lato, system-ui, sans-serif",
              color: "hsl(var(--lp-lime))",
            }}
          >
            APRENDA E CONSULTE POR SITUAÇÃO
          </p>

          <button
            className="group w-full mt-6 md:mt-7 inline-flex items-center justify-center gap-3 transition-all duration-300 hover:scale-105 px-8 h-[55px] md:h-[62px]"
            style={{
              backgroundColor: "hsl(var(--lp-lime))",
              borderRadius: "50px",
              fontFamily: "Montserrat, Inter, Lato, system-ui, sans-serif",
              fontWeight: 700,
              color: "hsl(var(--lp-black))",
              letterSpacing: "0.5px",
              boxShadow: "0 4px 0 hsl(var(--lp-lime-shadow)), 0 8px 25px hsl(0 0% 0% / 0.3)",
            }}
            onClick={() =>
              document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" })
            }
          >
            <span className="text-[16px] md:text-[21px]">
              QUERO CONHECER OS PLANOS
            </span>
            <span className="text-[18px] md:text-[24px]">→</span>
          </button>

          <p
            className="text-[14px] md:text-[17px] mt-4"
            style={{
              fontFamily: "Montserrat, Inter, Lato, system-ui, sans-serif",
              fontWeight: 500,
              color: "hsl(var(--lp-white) / 0.8)",
            }}
          >
            Você recebe o acesso após a confirmação do pagamento, por WhatsApp e e-mail.
          </p>
        </div>
      </div>
    </section>
  );
};

export default WhatYouGetSection;
