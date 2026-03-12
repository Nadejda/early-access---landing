import { useEffect, useState } from "react";

export const EarlyAccessCallToActionSection = (): JSX.Element => {
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 16,
    seconds: 18,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { hours, minutes, seconds } = prev;
        if (seconds > 0) {
          seconds -= 1;
        } else if (minutes > 0) {
          seconds = 59;
          minutes -= 1;
        } else if (hours > 0) {
          seconds = 59;
          minutes = 59;
          hours -= 1;
        }
        return { hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div className="flex flex-col w-[360px] items-start gap-2 pt-[9px] pb-5 px-5 absolute top-[549px] left-0 bg-[linear-gradient(180deg,rgba(11,31,91,0)_0%,rgba(11,31,91,0.8)_54%,rgba(11,31,91,1)_100%)]">
      <button className="flex h-[52px] items-center justify-center gap-1 px-5 py-2 relative self-stretch w-full bg-[#ffffff] rounded-[14px] backdrop-blur-sm backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(4px)_brightness(100%)] cursor-pointer border-0 outline-none">
        <div className="items-center justify-center pt-0 pb-0.5 px-0 flex-[0_0_auto] inline-flex gap-2.5 relative">
          <p className="text-[#000000] relative w-fit mt-[-1.00px] [font-family:'PP_Neue_Montreal-Bold',Helvetica] font-bold text-base text-center tracking-[0] leading-[22px] whitespace-nowrap">
            Join early &amp; get bonuses
          </p>
        </div>
      </button>

      <div className="flex items-center justify-center gap-2 relative self-stretch w-full flex-[0_0_auto]">
        <div className="relative w-fit [font-family:'PP_Neue_Montreal-Medium',Helvetica] font-medium text-[#ffffff] text-sm tracking-[0] leading-[18px] whitespace-nowrap">
          Early access closes in
        </div>

        <div className="relative w-fit mt-[-1.00px] font-body-bold font-[number:var(--body-bold-font-weight)] text-[#ffffff] text-[length:var(--body-bold-font-size)] tracking-[var(--body-bold-letter-spacing)] leading-[var(--body-bold-line-height)] whitespace-nowrap [font-style:var(--body-bold-font-style)]">
          {pad(timeLeft.hours)}:{pad(timeLeft.minutes)}:{pad(timeLeft.seconds)}
        </div>
      </div>
    </div>
  );
};
