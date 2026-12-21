import { ArrowRight, Check } from "lucide-react";

const idealItems = [
  "Entender a situação antes de orientar a equipe ou acompanhar uma operação com veículo próprio ou consignado.",
  "Diferenciar documentos, registro de estoque e transferência de propriedade para organizar melhor as dúvidas.",
  "Reconhecer o que cabe à loja e quais pontos precisam de confirmação com a integradora, contador ou despachante.",
  "Acompanhar pendências com responsável e próximo encaminhamento definidos, usando uma referência de consulta.",
];

const IdealForYouSection = () => {
  const scrollToOffer = () => {
    document.getElementById("oferta")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="bg-[#163d5b] px-5 py-12 text-white sm:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <div className="text-center lg:text-left">
            <p className="text-xs font-black uppercase tracking-[0.12em] text-[#dff56d]">
              Uma referência para a rotina da revenda
            </p>
            <h2 className="mt-2 text-[28px] font-black leading-[1.08] tracking-[-0.03em] text-white sm:text-[40px]">
              Este material foi desenvolvido para quem deseja
            </h2>
            <p className="mt-4 text-[15px] leading-[1.6] text-white/85 sm:text-[17px]">
              Reúna em um único manual explicações sobre compra, venda, consignação, documentos e
              responsabilidades — sem depender de mensagens e anotações espalhadas para entender o
              que está acontecendo.
            </p>
            <div className="mt-6 flex justify-center lg:justify-start">
              <button
                type="button"
                onClick={scrollToOffer}
                className="lp-cta-btn w-full sm:w-auto"
              >
                <span>QUERO APROVEITAR</span>
                <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {idealItems.map((description, index) => (
              <div
                key={index}
                className="rounded-2xl border border-white/10 bg-white p-5 text-left text-[hsl(var(--lp-ink))] shadow-[0_12px_30px_rgba(9,29,43,0.22)] sm:p-6"
              >
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#eaf3ef] text-[#0b766d]">
                    <Check className="h-4 w-4" strokeWidth={3} aria-hidden="true" />
                  </div>
                  <p className="text-[14px] font-semibold leading-[1.55] text-[hsl(var(--lp-ink))] sm:text-[15px]">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default IdealForYouSection;
