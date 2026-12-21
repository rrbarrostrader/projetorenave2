import { Zap } from "lucide-react";

const TopBanner = () => {
  return (
    <div className="w-full bg-[hsl(var(--lp-teal))] px-4 py-2.5 text-center text-white">
      <div className="mx-auto flex max-w-5xl items-center justify-center gap-2">
        <Zap className="h-4 w-4 shrink-0 text-[#dff56d]" strokeWidth={2.5} aria-hidden="true" />
        <p className="text-[11px] font-extrabold uppercase tracking-[0.08em] leading-snug sm:text-[13px]">
          MANUAL DIGITAL + CHECKLISTS PARA ORGANIZAR A ROTINA RENAVE
        </p>
      </div>
    </div>
  );
};

export default TopBanner;
