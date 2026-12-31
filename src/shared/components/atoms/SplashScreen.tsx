import { PortfolioHero } from "@/assets/images/images";
import Image from "next/image";

const css = `
@keyframes splash-out {
  to { opacity: 0; visibility: hidden; }
}
@keyframes splash-in {
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes splash-bar {
  from { transform: scaleX(0); }
  to   { transform: scaleX(1); }
}
.splash      { animation: splash-out .6s ease 2.6s forwards; }
.splash-item { animation: splash-in .8s ease both; }
.splash-bar  { transform-origin: left; animation: splash-bar 2.4s ease-in-out both; }
@media (prefers-reduced-motion: reduce) {
  .splash      { animation-delay: 1s; }
  .splash-item,
  .splash-bar  { animation: none; }
}
`;

export default function SplashScreen() {
  return (
    <div className="splash fixed inset-0 z-100 flex flex-col items-center justify-center gap-8 bg-white dark:bg-black">
      <style>{css}</style>

      <div className="splash-item flex items-center gap-4">
        <Image
          src={PortfolioHero}
          alt="Zeyad Hatem"
          width={80}
          height={80}
          priority
          className="h-20 w-20 rounded-full object-cover"
        />

        <div className="h-20 w-20 shrink-0 rounded-full border-2 border-dashed border-blue-500/60" />

        <p className="px-5 text-2xl capitalize font-extrabold tracking-wide ds-text-alt">
          zeyad hatem
        </p>
      </div>

      <div className="h-1 w-48 overflow-hidden rounded-full bg-blue-500/20">
        <div className="splash-bar h-full bg-blue-500" />
      </div>
    </div>
  );
}
