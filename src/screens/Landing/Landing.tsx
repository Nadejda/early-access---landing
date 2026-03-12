import { ContactAndLocationSection } from "./sections/ContactAndLocationSection";
import { EarlyAccessBenefitsSection } from "./sections/EarlyAccessBenefitsSection";
import { EarlyAccessCallToActionSection } from "./sections/EarlyAccessCallToActionSection";
import { HeaderSection } from "./sections/HeaderSection";

export const Landing = (): JSX.Element => {
  return (
    <div
      className="relative w-[360px] h-[1879px] bg-[#0b1f5b]"
      data-model-id="417:7379"
    >
      <img
        className="absolute top-0 left-[calc(50.00%_-_180px)] w-[360px] h-[924px] aspect-[1]"
        alt="Dashboard pattern"
        src="https://c.animaapp.com/MCq452fL/img/dashboardpattern.svg"
      />

      <img
        className="absolute top-[199px] left-0 w-[360px] h-[402px]"
        alt="Illustrations"
        src="https://c.animaapp.com/MCq452fL/img/illustrations@2x.png"
      />

      <EarlyAccessCallToActionSection />
      <EarlyAccessBenefitsSection />
      <header className="flex w-full h-16 items-center justify-between pl-5 pr-1 py-3 absolute top-24 left-0 bg-transparent">
        <div className="relative w-28 h-7">
          <img
            className="absolute w-[73.68%] h-[92.14%] top-[7.86%] left-[26.32%]"
            alt="Group"
            src="https://c.animaapp.com/MCq452fL/img/group@2x.png"
          />

          <img
            className="absolute w-[73.55%] h-[51.94%] top-[48.06%] left-[26.45%]"
            alt="Group"
            src="https://c.animaapp.com/MCq452fL/img/group-1@2x.png"
          />

          <img
            className="absolute w-full h-[92.86%] top-[7.14%] left-0"
            alt="Group"
            src="https://c.animaapp.com/MCq452fL/img/group-2@2x.png"
          />
        </div>

        <div className="inline-flex h-10 items-center justify-center gap-1 pt-[var(--collection-1-x)] pb-[var(--collection-1-x)] px-4 relative flex-[0_0_auto] rounded-xl backdrop-blur-sm backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(4px)_brightness(100%)]">
          <div className="items-center justify-center pt-0 pb-0.5 px-0 flex-[0_0_auto] inline-flex gap-2.5 relative">
            <div className="text-[#ffffff] relative w-fit mt-[-1.00px] [font-family:'PP_Neue_Montreal-Bold',Helvetica] font-bold text-base text-center tracking-[0] leading-[22px] whitespace-nowrap">
              Log in
            </div>
          </div>
        </div>
      </header>

      <div className="flex flex-col w-full items-center gap-0.5 pt-2 pb-0 px-5 absolute top-40 left-0">
        <div className="relative self-stretch mt-[-1.00px] font-header-1 font-[number:var(--header-1-font-weight)] text-[#ffffff] text-[length:var(--header-1-font-size)] text-center tracking-[var(--header-1-letter-spacing)] leading-[var(--header-1-line-height)] [font-style:var(--header-1-font-style)]">
          Business banking with a human touch
        </div>
      </div>

      <ContactAndLocationSection />
      <HeaderSection />
    </div>
  );
};
