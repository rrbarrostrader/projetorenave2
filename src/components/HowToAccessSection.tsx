import { ArrowRight, Check } from "lucide-react";
import cartAsset from "@/assets/step-cart.png.asset.json";
import cardAsset from "@/assets/step-card.png.asset.json";
import folderAsset from "@/assets/step-folder.png.asset.json";

type Step = {
  number: string;
  icon: string;
  description: string;
  extra?: string;
  bullets?: string[];
};

const steps: Step[] = [
  {
    number: "Passo 1",
    icon: cartAsset.url,
    description: "Escolha o plano e finalize sua compra.",
  },
  {
    number: "Passo 2",
    icon: cardAsset.url,
    description: "Receba o acesso pelo WhatsApp e e-mail.",
    extra: "O material é liberado após a confirmação do pagamento.",
    bullets: ["Celular", "Tablet", "Computador"],
  },
  {
    number: "Passo 3",
    icon: folderAsset.url,
    description: "Baixe e consulte o material.",
    extra: "Você poderá:",
    bullets: [
      "Baixar o manual e os quatro bônus em PDF",
      "Estudar em sequência e consultar por situação",
      "Imprimir as páginas que desejar",
    ],
  },
];

const HowToAccessSection = () => {
  const scrollToOffer = () => {
    document.getElementById("oferta")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="w-full bg-white px-5 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 text-center sm:mb-12">
          <p className="text-xs font-black uppercase tracking-[0.12em] text-[hsl(var(--lp-teal))]">
            Passo a passo
          </p>
          <h2 className="mt-2 text-[26px] font-black leading-[1.1] tracking-[-0.03em] text-[hsl(var(--lp-ink))] sm:text-[38px]">
            Como funciona o acesso
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.number}
              className="flex flex-col items-center rounded-2xl border border-[#d8e2df] bg-[#f7f4ed] p-6 text-center shadow-[0_6px_20px_rgba(16,42,58,0.05)] sm:p-7"
            >
              <img
                src={step.icon}
                alt={step.number}
                width={80}
                height={80}
                loading="lazy"
                className="mb-4 h-[72px] w-[72px] object-contain sm:h-[80px] sm:w-[80px]"
              />
              <h3 className="mb-2 text-[17px] font-black text-[hsl(var(--lp-ink))] sm:text-[19px]">
                {step.number}
              </h3>
              <p className="text-[15px] font-medium leading-relaxed text-[hsl(var(--lp-ink))] sm:text-[16px]">
                {step.description}
              </p>
              {step.extra && (
                <p className="mt-2 text-[14px] font-medium leading-relaxed text-[hsl(var(--lp-ink-muted))] sm:text-[15px]">
                  {step.extra}
                </p>
              )}
              {step.bullets && (
                <ul className="mx-auto mt-4 w-full max-w-[260px] space-y-2 text-left">
                  {step.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2 text-[14px] font-semibold text-[hsl(var(--lp-ink))] sm:text-[15px]"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[hsl(var(--lp-check))]"
                        strokeWidth={3}
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        <div className="mt-9 flex justify-center">
          <button type="button" onClick={scrollToOffer} className="lp-cta-btn w-full sm:w-auto">
            <span>QUERO APROVEITAR</span>
            <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default HowToAccessSection;
