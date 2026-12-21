import { useEffect, useRef, useState } from "react";
import { ArrowRight, Clock, X } from "lucide-react";
import { CHECKOUT_LINKS, OFFER_PRICES, isExternalCheckoutUrl } from "@/lib/offer";
import { trackInitiateCheckout, withUtmParams } from "@/lib/tracking";

type ExitOfferModalProps = {
  open: boolean;
  blocked: boolean;
  onOpen: () => void;
  onClose: () => void;
};

const SESSION_KEY = "renave_exit_offer_shown";
const INITIAL_COUNTDOWN_SECONDS = 300; // 05:00

function hasShownInSession(): boolean {
  try {
    return window.sessionStorage.getItem(SESSION_KEY) === "1";
  } catch {
    return false;
  }
}

function markShownInSession(): void {
  try {
    window.sessionStorage.setItem(SESSION_KEY, "1");
  } catch {
    // Ignore storage errors in restricted environments
  }
}

const ExitOfferModal = ({ open, blocked, onOpen, onClose }: ExitOfferModalProps) => {
  const [secondsLeft, setSecondsLeft] = useState(INITIAL_COUNTDOWN_SECONDS);
  const backGuardArmedRef = useRef(false);
  const openRef = useRef(open);
  const blockedRef = useRef(blocked);

  useEffect(() => {
    openRef.current = open;
  }, [open]);

  useEffect(() => {
    blockedRef.current = blocked;
  }, [blocked]);

  // Arm Mobile Back Redirect (1x per session) + Desktop Exit Intent (mouseleave clientY <= 0)
  useEffect(() => {
    const armBackGuard = () => {
      if (backGuardArmedRef.current || hasShownInSession()) return;
      try {
        if (window.history.state?.renaveBackGuard !== true) {
          window.history.pushState({ renaveBackGuard: true }, "", window.location.href);
        }
        backGuardArmedRef.current = true;
      } catch {
        // Ignore history push failures
      }
    };

    armBackGuard();

    const handleFirstInteraction = () => {
      armBackGuard();
    };

    const handlePopState = () => {
      if (hasShownInSession() || blockedRef.current || openRef.current) return;
      markShownInSession();
      onOpen();
    };

    const handleMouseLeave = (event: MouseEvent) => {
      if (event.clientY > 0) return;
      if (hasShownInSession() || blockedRef.current || openRef.current) return;
      markShownInSession();
      onOpen();
    };

    window.addEventListener("touchstart", handleFirstInteraction, { passive: true, once: true });
    window.addEventListener("pointerdown", handleFirstInteraction, { passive: true, once: true });
    window.addEventListener("popstate", handlePopState);
    document.documentElement.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("touchstart", handleFirstInteraction);
      window.removeEventListener("pointerdown", handleFirstInteraction);
      window.removeEventListener("popstate", handlePopState);
      document.documentElement.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [onOpen]);

  // Countdown timer + body lock + ESC handling when open
  useEffect(() => {
    if (!open) return;

    setSecondsLeft(INITIAL_COUNTDOWN_SECONDS);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const intervalId = window.setInterval(() => {
      setSecondsLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearInterval(intervalId);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const seconds = String(secondsLeft % 60).padStart(2, "0");
  const formattedTime = `${minutes}:${seconds}`;

  const exitUrl = withUtmParams(CHECKOUT_LINKS.exitComplete);
  const exitIsExternal = isExternalCheckoutUrl(exitUrl);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#091d2b]/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="exit-modal-title"
      data-testid="exit-offer-modal"
      onClick={onClose}
    >
      <div
        className="lp-modal-enter relative max-h-[92dvh] w-full max-w-[440px] overflow-y-auto rounded-2xl bg-white p-6 text-center text-[#102a3a] shadow-[0_24px_60px_rgba(9,29,43,0.45)] sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar super promoção"
          data-testid="exit-modal-close"
          className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full text-[#47606e] transition-colors hover:bg-[#f1f5f9] hover:text-[#102a3a]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <p className="px-9 text-[12px] font-black uppercase tracking-[0.1em] text-[hsl(var(--lp-danger))]">
          Espere! Super promoção exclusiva
        </p>

        <div className="mt-2.5 inline-flex items-center gap-2 rounded-full border border-[#f5c2c7] bg-[#fdecee] px-4 py-1.5 text-[12px] font-extrabold text-[#b4141d] sm:text-[13px]">
          <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>
            Oferta expira em{" "}
            <strong data-testid="exit-countdown" className="font-black tabular-nums">
              {formattedTime}
            </strong>
          </span>
        </div>

        <h2
          id="exit-modal-title"
          className="mt-3 text-[24px] font-black leading-[1.12] tracking-[-0.02em] text-[#102a3a] sm:text-[28px]"
        >
          Leve tudo do Plano Completo por apenas {OFFER_PRICES.exitComplete}
        </h2>

        <p className="mt-3 text-[14px] leading-[1.55] text-[#47606e] sm:text-[15px]">
          Antes de sair, garanta o manual completo e os quatro bônus práticos pelo menor valor
          disponível hoje.
        </p>

        <div className="mt-5 rounded-2xl border-2 border-[#a8e820] bg-[#edfbd6] p-5 text-center sm:p-6">
          <p className="text-[11px] font-black uppercase tracking-[0.08em] text-[#2e5210] sm:text-[12px]">
            Super promoção • Economize R$ 30,00
          </p>

          <p className="mt-1.5 text-[14px] font-bold text-[hsl(var(--lp-danger))] line-through">
            De {OFFER_PRICES.exitOriginal} por
          </p>

          <p className="mx-auto mt-2 w-fit animate-pulse rounded-full bg-[hsl(var(--lp-danger))] px-3 py-1 text-[13px] font-black uppercase tracking-wide text-white">
            {OFFER_PRICES.exitDiscount}
          </p>
          <div className="mt-2 text-[40px] font-black leading-none text-[#102a3a] sm:text-[46px]">
            {OFFER_PRICES.exitComplete}
          </div>

          <p className="mt-2 text-[12px] font-semibold text-[#2e5210] sm:text-[13px]">
            Plano Completo + 4 bônus • Garantia de 15 dias
          </p>

          <a
            href={exitUrl}
            target={exitIsExternal ? "_blank" : undefined}
            rel={exitIsExternal ? "noopener noreferrer" : undefined}
            onClick={(event) => {
              if (!exitIsExternal) {
                event.preventDefault();
                return;
              }
              trackInitiateCheckout(37.9);
            }}
            data-checkout-slot="exitComplete"
            data-testid="exit-accept-cta"
            className="lp-cta-btn mt-4 w-full text-[13px] sm:text-[15px]"
          >
            <span>QUERO APROVEITAR POR {OFFER_PRICES.exitComplete}</span>
            <ArrowRight className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-4 inline-block text-[13px] font-semibold text-[#47606e] underline underline-offset-4 hover:text-[#102a3a]"
        >
          Não, obrigado. Continuar na página
        </button>
      </div>
    </div>
  );
};

export default ExitOfferModal;
