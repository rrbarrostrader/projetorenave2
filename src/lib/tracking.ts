// UTM + Pixel: repassa para o checkout os parâmetros que chegaram na URL
// da página (preenchidos pelo Meta a partir de {{campaign.name}} etc.)
// e dispara os eventos do Pixel nos cliques de checkout.
// Mesmo comportamento da página antiga (renave-na-pratica.vercel.app).

const UTM_KEYS = [
  "utm_source",
  "utm_campaign",
  "utm_medium",
  "utm_content",
  "utm_term",
  "xcod",
] as const;

// Anexa os UTMs/xcod da URL atual ao link de checkout.
// Sem UTMs na URL, o link sai exatamente como estava.
export function withUtmParams(url: string): string {
  if (typeof window === "undefined") return url;
  const pageParams = new URLSearchParams(window.location.search);
  const tracking = new URLSearchParams();
  for (const key of UTM_KEYS) {
    const value = pageParams.get(key);
    if (value) tracking.set(key, value);
  }
  if ([...tracking.keys()].length === 0) return url;
  const separator = url.includes("?") ? "&" : "?";
  return `${url}${separator}${tracking.toString()}`;
}

type FbqWindow = typeof window & {
  fbq?: (...args: unknown[]) => void;
};

function trackFbq(event: string, params?: Record<string, unknown>) {
  const fbq = (window as FbqWindow).fbq;
  if (typeof fbq !== "function") return;
  if (params) fbq("track", event, params);
  else fbq("track", event);
}

export function trackViewContent(value?: number) {
  trackFbq("ViewContent", {
    content_name: "RENAVE na Prática",
    content_type: "product",
    ...(value !== undefined ? { value, currency: "BRL" } : {}),
  });
}

export function trackInitiateCheckout(value: number) {
  trackFbq("InitiateCheckout", {
    content_name: "RENAVE na Prática",
    content_type: "product",
    value,
    currency: "BRL",
  });
}
