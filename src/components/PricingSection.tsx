import { ArrowRight, Check, Shield } from "lucide-react";
import paymentIcons from "@/assets/payment-icons.webp";
import ImagePlaceholder from "./ImagePlaceholder";
import principal from "@/assets/01_Principal.webp.asset.json";
import composition from "@/assets/06_Composicao_Final.webp.asset.json";
import iconWhatsapp from "@/assets/icon-whatsapp.png.asset.json";
import iconGmail from "@/assets/icon-gmail.png.asset.json";
import {
  CHECKOUT_LINKS,
  OFFER_PRICES,
  bonusesIncludedByPlan,
  isExternalCheckoutUrl,
} from "@/lib/offer";
import { trackInitiateCheckout, withUtmParams } from "@/lib/tracking";

type PricingSectionProps = {
  onSelectBasic: () => void;
};

const basicPlanFeatures = [
  "RENAVE na Prática: manual integral em PDF com explicações, casos, fluxos e checklists sobre veículos próprios e consignados",
  "Entrega por WhatsApp e e-mail após confirmação do pagamento",
  "Acesso vitalício ao material para download",
  "Garantia comercial de 15 dias",
];

const completePlanFeatures = [
  "Manual integral: conceitos, casos, fluxos, responsabilidades, checklists, exercícios, glossário e fontes",
  "Bônus 1: Checklist de Preparação da Revenda para o RENAVE",
  "Bônus 2: Quem Faz o Quê — Quadro de Responsabilidades",
  "Bônus 3: Roteiro de Treinamento da Equipe",
  "Bônus 4: Ficha de Conferência da Operação",
  "Entrega por WhatsApp e e-mail após confirmação do pagamento",
  "Acesso vitalício ao material para download",
  "Garantia comercial de 15 dias",
  "Aprenda em sequência e consulte por situação",
];

const isBonusFeature = (feature: string) => feature.startsWith("Bônus");

const PricingSection = ({ onSelectBasic }: PricingSectionProps) => {
  const visibleBasicFeatures = basicPlanFeatures.filter(
    (feature) => bonusesIncludedByPlan.basic || !isBonusFeature(feature)
  );
  const visibleCompleteFeatures = completePlanFeatures.filter(
    (feature) => bonusesIncludedByPlan.complete || !isBonusFeature(feature)
  );

  const completeUrl = withUtmParams(CHECKOUT_LINKS.complete);
  const completeIsExternal = isExternalCheckoutUrl(completeUrl);

  return (
    <section id="oferta" className="bg-[#163d5b] px-5 py-12 text-white sm:py-16">
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-black uppercase tracking-[0.12em] text-[#dff56d]">
            Escolha seu plano
          </p>
          <h2 className="mt-2 text-[28px] font-black leading-[1.08] tracking-[-0.03em] text-white sm:text-[40px]">
            Evite improvisar na próxima operação. Escolha o nível ideal para a sua revenda.
          </h2>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[14px] font-bold text-white/90 sm:text-[16px]">
            <span>Entrega imediata por</span>
            <span className="inline-flex items-center gap-1.5 text-white">
              <img
                src={iconWhatsapp.url}
                alt="WhatsApp"
                width={18}
                height={18}
                className="h-[18px] w-[18px] object-contain"
              />
              WhatsApp
            </span>
            <span>e</span>
            <span className="inline-flex items-center gap-1.5 text-white">
              <img
                src={iconGmail.url}
                alt="E-mail"
                width={18}
                height={18}
                className="h-[18px] w-[18px] object-contain"
              />
              e-mail
            </span>
          </div>
        </div>

        <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 items-stretch gap-6 lg:grid-cols-2 lg:gap-8">
          {/* ============ Plano Básico (Somente o Manual) ============ */}
          <article className="flex flex-col rounded-2xl border border-white/15 bg-white p-6 text-[#102a3a] shadow-[0_14px_35px_rgba(9,29,43,0.18)] sm:p-8">
            <div className="text-center">
              <h3 className="text-[22px] font-black uppercase tracking-wide text-[#102a3a] sm:text-[25px]">
                Plano Básico
              </h3>
              <p className="mt-1 text-[13px] font-semibold text-[#47606e]">
                Somente o manual visual para consulta
              </p>
            </div>

            <div className="my-5 flex items-center justify-center">
              <ImagePlaceholder
                src={principal.url}
                label="Manual RENAVE na Prática — Plano Básico"
                loading="lazy"
                width={1254}
                height={1254}
                className="mx-auto aspect-square w-full max-w-[260px]"
              />
            </div>

            <ul className="mb-6 space-y-2.5 text-left">
              {visibleBasicFeatures.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[hsl(var(--lp-check))]"
                    strokeWidth={3}
                    aria-hidden="true"
                  />
                  <span className="text-[14px] font-medium leading-[1.45] text-[#35515f] sm:text-[15px]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-auto border-t border-[#d8e2df] pt-5 text-center">
              <p className="text-[16px] font-bold text-[hsl(var(--lp-danger))] line-through sm:text-[18px]">
                De {OFFER_PRICES.basicOriginal}
              </p>
              <p className="mx-auto mt-2 w-fit animate-pulse rounded-full bg-[hsl(var(--lp-danger))] px-3 py-1 text-[13px] font-black uppercase tracking-wide text-white">
                {OFFER_PRICES.basicDiscount}
              </p>
              <div className="mt-1 text-[42px] font-black leading-none text-[#102a3a] sm:text-[48px]">
                {OFFER_PRICES.basicCurrent}
              </div>
              <p className="mt-2 text-[13px] font-semibold text-[#47606e] sm:text-[14px]">
                {OFFER_PRICES.basicInstallments}
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 text-[12px] font-bold text-[#35515f]">
                <span>Receba por</span>
                <span className="inline-flex items-center gap-1">
                  <img src={iconWhatsapp.url} alt="" className="h-4 w-4 object-contain" />
                  WhatsApp
                </span>
                <span>e</span>
                <span className="inline-flex items-center gap-1">
                  <img src={iconGmail.url} alt="" className="h-4 w-4 object-contain" />
                  e-mail
                </span>
              </div>

              <button
                type="button"
                onClick={onSelectBasic}
                data-testid="cta-plano-basico"
                className="lp-cta-btn mt-5 w-full"
              >
                <span>QUERO APROVEITAR</span>
                <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </article>

          {/* ============ Plano Completo (Manual + 4 Bônus) ============ */}
          <article className="relative flex flex-col rounded-2xl border-2 border-[#a8e820] bg-[#0f3149] p-6 text-white shadow-[0_20px_50px_rgba(9,29,43,0.4)] sm:p-8">
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
              <span className="inline-block whitespace-nowrap rounded-full bg-[#a8e820] px-4 py-1 text-[11px] font-black uppercase tracking-[0.08em] text-[#102a3a] shadow-md sm:text-[12px]">
                Mais escolhido
              </span>
            </div>

            <div className="pt-2 text-center">
              <p className="text-[12px] font-black uppercase tracking-[0.08em] text-[#dff56d]">
                ✓ Todos os 4 bônus inclusos
              </p>
              <h3 className="mt-1 text-[22px] font-black uppercase tracking-wide text-white sm:text-[25px]">
                Plano Completo
              </h3>
              <p className="mt-1 text-[13px] font-semibold text-white/75">
                RENAVE na Prática + Kit Completo
              </p>
            </div>

            <div className="my-5 flex items-center justify-center">
              <ImagePlaceholder
                src={composition.url}
                label="Manual RENAVE na Prática e quatro bônus — Plano Completo"
                dark
                loading="lazy"
                width={1254}
                height={1254}
                className="mx-auto aspect-square w-full max-w-[280px]"
              />
            </div>

            <ul className="mb-6 space-y-2.5 text-left">
              {visibleCompleteFeatures.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#a8e820]"
                    strokeWidth={3}
                    aria-hidden="true"
                  />
                  <span className="text-[14px] font-medium leading-[1.45] text-white/90 sm:text-[15px]">
                    {feature}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-auto border-t border-white/15 pt-5 text-center">
              <p className="text-[16px] font-bold text-[#ff7b7b] line-through sm:text-[18px]">
                De {OFFER_PRICES.completeOriginal}
              </p>
              <p className="mx-auto mt-2 w-fit animate-pulse rounded-full bg-[#ff7b7b] px-3 py-1 text-[13px] font-black uppercase tracking-wide text-[#102a3a]">
                {OFFER_PRICES.completeDiscount}
              </p>
              <div className="mt-1 text-[44px] font-black leading-none text-[#dff56d] sm:text-[52px]">
                {OFFER_PRICES.completeCurrent}
              </div>
              <p className="mt-2 text-[13px] font-semibold text-white/80 sm:text-[14px]">
                {OFFER_PRICES.completeInstallments}
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 text-[12px] font-bold text-white/90">
                <span>Receba por</span>
                <span className="inline-flex items-center gap-1">
                  <img src={iconWhatsapp.url} alt="" className="h-4 w-4 object-contain" />
                  WhatsApp
                </span>
                <span>e</span>
                <span className="inline-flex items-center gap-1">
                  <img src={iconGmail.url} alt="" className="h-4 w-4 object-contain" />
                  e-mail
                </span>
              </div>

              <a
                href={completeUrl}
                target={completeIsExternal ? "_blank" : undefined}
                rel={completeIsExternal ? "noopener noreferrer" : undefined}
                onClick={(event) => {
                  if (!completeIsExternal) {
                    event.preventDefault();
                    return;
                  }
                  trackInitiateCheckout(67.9);
                }}
                data-checkout-slot="complete"
                data-testid="cta-plano-completo"
                className="lp-cta-btn mt-5 w-full"
              >
                <span>QUERO APROVEITAR</span>
                <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
              </a>

              <div className="mt-4 flex items-center justify-center gap-2 text-[13px] font-semibold text-white/80">
                <Shield className="h-4 w-4 shrink-0 text-[#dff56d]" aria-hidden="true" />
                <span>15 dias de garantia comercial</span>
              </div>

              <div className="mt-3 flex justify-center">
                <div className="inline-flex items-center justify-center rounded-lg bg-white/95 px-4 py-1.5 shadow-sm">
                  <img
                    src={paymentIcons}
                    alt="Formas de pagamento: Hotmart, Pix, Visa e Mastercard"
                    className="h-[22px] w-auto object-contain sm:h-[26px]"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
