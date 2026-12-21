import { ArrowRight, ShieldCheck, Smartphone, Sparkles } from "lucide-react";
import ImagePlaceholder from "./ImagePlaceholder";
import principal from "@/assets/01_Principal.webp.asset.json";
import iconWhatsapp from "@/assets/icon-whatsapp.png.asset.json";
import iconGmail from "@/assets/icon-gmail.png.asset.json";

const proofPoints = [
  { value: "01", label: "Manual visual" },
  { value: "04", label: "Bônus práticos" },
  { value: "15 dias", label: "De garantia" },
];

const HeroSection = () => {
  const scrollToOffer = () => {
    document.getElementById("oferta")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero-section"
      className="overflow-hidden bg-gradient-to-b from-[#163d5b] to-[#0f3149] px-5 pb-10 pt-8 text-white sm:pb-14 sm:pt-12"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
        <div>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.07em] text-[#dff56d] sm:text-xs">
            <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Para donos, gestores e equipes de revendas</span>
          </div>

          <h1 className="max-w-2xl text-[32px] font-black leading-[1.05] tracking-[-0.03em] text-white sm:text-[46px] lg:text-[50px]">
            Pare de improvisar nas operações do RENAVE.
          </h1>

          <p className="mt-4 max-w-xl text-[15px] leading-[1.6] text-white/85 sm:text-[18px]">
            Um manual visual com explicações simples, casos comentados, fluxos e checklists para
            consultar antes de receber, vender ou encaminhar veículos próprios e consignados.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button type="button" onClick={scrollToOffer} className="lp-cta-btn w-full sm:w-auto">
              <span>QUERO APROVEITAR</span>
              <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
            </button>

            <div className="inline-flex items-center justify-center gap-2 text-[12px] font-semibold text-white/80 sm:justify-start sm:text-[13px]">
              <Smartphone className="h-4 w-4 shrink-0 text-[#dff56d]" aria-hidden="true" />
              <span>100% digital • Acesso imediato</span>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[12px] font-semibold text-white/85 sm:justify-start sm:text-[13px]">
            <span>Acesso digital após confirmação pelo</span>
            <span className="inline-flex items-center gap-1 font-bold text-white">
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
            <span className="inline-flex items-center gap-1 font-bold text-white">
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

          <div className="mt-7 grid max-w-lg grid-cols-3 gap-3 border-t border-white/15 pt-5">
            {proofPoints.map((point) => (
              <div key={point.label}>
                <strong className="block text-[18px] font-black text-[#dff56d] sm:text-[23px]">
                  {point.value}
                </strong>
                <span className="text-[11px] font-semibold uppercase leading-tight text-white/70 sm:text-[12px]">
                  {point.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[460px]">
          <div
            className="pointer-events-none absolute inset-6 rounded-full bg-[#a8e820]/15 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative">
            <ImagePlaceholder
              src={principal.url}
              mobileSrc="/assets/optimized/01_Principal-mobile.webp"
              label="Manual visual RENAVE na Prática"
              dark
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              width={1254}
              height={1254}
              className="mx-auto aspect-square w-full max-w-[460px] drop-shadow-[0_24px_30px_rgba(0,0,0,0.28)]"
            />
          </div>
          <div className="mt-3 flex items-center justify-center gap-2 text-[12px] font-semibold text-white/75">
            <ShieldCheck className="h-4 w-4 text-[#dff56d]" aria-hidden="true" />
            <span>Conteúdo organizado por situação da revenda</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
