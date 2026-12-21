import { useEffect, useState } from "react";
import { ArrowRight, X } from "lucide-react";

type ScrollOfferNudgeProps = {
  hiddenByModal: boolean;
};

const ScrollOfferNudge = ({ hiddenByModal }: ScrollOfferNudgeProps) => {
  const [visible, setVisible] = useState(false);
  const [isEndZone, setIsEndZone] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (dismissed) return;

    let rafId = 0;

    const evaluatePosition = () => {
      const carousel = document.getElementById("demo-carousel");
      const offer = document.getElementById("oferta");
      if (!carousel || !offer) return;

      const viewportH = window.innerHeight || document.documentElement.clientHeight;
      const carouselRect = carousel.getBoundingClientRect();
      const offerRect = offer.getBoundingClientRect();

      // Formato 2: aparece após passar pelo carrossel (meio da página),
      // some enquanto #oferta está visível na tela, e reaparece após #oferta (final da página).
      const pastCarousel = carouselRect.bottom < viewportH * 0.65 && window.scrollY > 240;
      const offerInView = offerRect.top < viewportH * 0.9 && offerRect.bottom > viewportH * 0.1;
      const pastOffer = offerRect.bottom <= viewportH * 0.1;

      setIsEndZone(pastOffer);
      setVisible(pastCarousel && !offerInView);
    };

    const scheduleEvaluation = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        evaluatePosition();
      });
    };

    const offerEl = document.getElementById("oferta");
    const observer =
      offerEl && "IntersectionObserver" in window
        ? new IntersectionObserver(scheduleEvaluation, { threshold: [0, 0.1, 0.5] })
        : null;

    if (observer && offerEl) {
      observer.observe(offerEl);
    }

    evaluatePosition();
    window.addEventListener("scroll", scheduleEvaluation, { passive: true });
    window.addEventListener("resize", scheduleEvaluation, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer?.disconnect();
      window.removeEventListener("scroll", scheduleEvaluation);
      window.removeEventListener("resize", scheduleEvaluation);
    };
  }, [dismissed]);

  if (dismissed || hiddenByModal || !visible) return null;

  const scrollToOffer = () => {
    document.getElementById("oferta")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-0 z-40 px-3 pb-3 sm:px-5 sm:pb-4"
      role="region"
      aria-label="Atalho para os planos"
      data-testid="scroll-offer-nudge"
    >
      <div className="lp-nudge-enter pointer-events-auto relative mx-auto flex max-w-xl items-center justify-between gap-3 rounded-2xl border-2 border-[#a8e820]/85 bg-[#0f3149] px-3.5 py-3 pr-9 text-white shadow-[0_14px_38px_rgba(9,29,43,0.45)] sm:px-5 sm:py-3.5 sm:pr-11">
        <div className="min-w-0 flex-1 text-left">
          <p className="text-[11px] font-black uppercase tracking-[0.06em] text-[#dff56d] sm:text-[12px]">
            {isEndZone ? "Pronto para começar?" : "RENAVE na Prática"}
          </p>
          <p className="mt-0.5 text-[12px] font-semibold leading-snug text-white/90 sm:text-[13px]">
            {isEndZone
              ? "Garantia de 15 dias • Volte aos planos em 1 toque"
              : "Manual visual + 4 bônus • Acesso imediato"}
          </p>
        </div>

        <button
          type="button"
          onClick={scrollToOffer}
          data-testid="nudge-cta"
          className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#a8e820] px-3.5 py-2.5 text-[12px] font-black uppercase tracking-[0.02em] text-[#102a3a] shadow-[0_3px_0_#6c9b16] transition-transform hover:translate-y-[-1px] active:translate-y-[2px] sm:px-4 sm:py-3 sm:text-[13px]"
        >
          <span>QUERO APROVEITAR</span>
          <ArrowRight className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Fechar aviso de oferta"
          data-testid="nudge-close"
          className="absolute right-1.5 top-1.5 flex h-7 w-7 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};

export default ScrollOfferNudge;
