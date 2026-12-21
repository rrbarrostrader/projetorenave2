export const bonusesIncludedByPlan = {
  basic: false,
  complete: true,
} as const;

/**
 * ============================================================================
 * LINKS DE CHECKOUT — INSIRA SEUS LINKS REAIS AQUI ANTES DE PUBLICAR
 * ============================================================================
 * Substitua cada placeholder abaixo pela URL real do seu checkout.
 * Enquanto permanecer com "#", o botão permanece na página sem abrir aba quebrada.
 */
export const CHECKOUT_LINKS = {
  // Botão "SIM, QUERO SOMENTE O BÁSICO POR R$ 27,90" (dentro do Popup 1 de Upsell)
  basic: "https://pay.hotmart.com/S108526083Y?off=5x2viw2u",

  // Botão do Plano Completo R$ 67,90 na seção de oferta (#oferta)
  complete: "https://pay.hotmart.com/S108526083Y?off=s8bkfw2d",

  // Botão principal do Popup 1 (Upsell no clique do Básico -> Completo por R$ 47,90)
  upsellComplete: "https://pay.hotmart.com/S108526083Y?off=jtaaofwy",

  // Botão principal do Popup 2 (Back Redirect / Exit Intent -> Completo por R$ 37,90)
  exitComplete: "https://pay.hotmart.com/S108526083Y?off=mdnigxbl",
} as const;

export const OFFER_PRICES = {
  basicOriginal: "R$ 41,90",
  basicDiscount: "33% de desconto",
  basicCurrent: "R$ 27,90",
  basicInstallments: "À vista ou parcelado no cartão.",
  completeOriginal: "R$ 97,90",
  completeDiscount: "31% de desconto",
  completeCurrent: "R$ 67,90",
  completeInstallments: "À vista ou parcelado no cartão.",
  upsellComplete: "R$ 47,90",
  upsellOriginal: "R$ 71,90",
  upsellDiscount: "33% de desconto",
  exitComplete: "R$ 37,90",
  exitOriginal: "R$ 56,90",
  exitDiscount: "33% de desconto",
} as const;

export function isExternalCheckoutUrl(url: string): boolean {
  return /^https?:\/\//i.test(url.trim());
}