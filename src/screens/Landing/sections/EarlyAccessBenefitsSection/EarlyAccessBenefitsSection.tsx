import React from "react";

const benefits = [
  {
    icon: "https://c.animaapp.com/MCq452fL/img/money.svg",
    alt: "Money",
    title: "90–day interest–free period",
    description:
      "Zero interest on your first loan for three months. No one in Nigeria offers this",
  },
  {
    icon: "https://c.animaapp.com/MCq452fL/img/arrowsleftright.svg",
    alt: "Arrows left right",
    title: "0% transfer fee — 50 monthly",
    description:
      "Business transfers with no transaction fee. No expiry, no conditions",
  },
  {
    icon: "https://c.animaapp.com/MCq452fL/img/vault.svg",
    alt: "Vault",
    title: "Rate from 2% per month",
    description: "Your founding rate stays fixed even as market rates move",
  },
];

export const EarlyAccessBenefitsSection = (): JSX.Element => {
  return (
    <div className="flex flex-col w-full items-start gap-1 absolute top-[649px] left-0">
      <div className="flex flex-col items-center px-5 py-6 relative self-stretch w-full flex-[0_0_auto] bg-deepblue-140 rounded-3xl">
        <div className="flex w-80 items-start justify-around gap-[146px] px-0.5 py-0 relative flex-[0_0_auto]">
          <div className="relative flex-1 mt-[-1.00px] font-header-2 font-[number:var(--header-2-font-weight)] text-[#ffffff] text-[length:var(--header-2-font-size)] tracking-[var(--header-2-letter-spacing)] leading-[var(--header-2-line-height)] [font-style:var(--header-2-font-style)]">
            Early access benefits only
          </div>
        </div>

        <div className="h-4 relative self-stretch w-full" />

        {benefits.map((benefit, index) => (
          <React.Fragment key={index}>
            <div className="flex flex-col h-40 items-start justify-between p-4 relative self-stretch w-full bg-deepcloudyblue-100 rounded-[20px] overflow-hidden">
              <div className="flex w-12 h-12 items-center justify-center gap-2.5 p-2.5 relative bg-deepblue-140 rounded-xl aspect-[1]">
                <img
                  className="relative w-6 h-6 aspect-[1]"
                  alt={benefit.alt}
                  src={benefit.icon}
                />
              </div>

              <div className="flex flex-col items-start justify-center gap-0.5 relative self-stretch w-full flex-[0_0_auto]">
                <div className="flex items-center gap-2.5 relative self-stretch w-full flex-[0_0_auto]">
                  <p className="relative flex-1 mt-[-1.00px] [font-family:'PP_Neue_Montreal-Bold',Helvetica] font-bold text-[#ffffff] text-base tracking-[0] leading-[22px] overflow-hidden text-ellipsis [display:-webkit-box] [-webkit-line-clamp:1] [-webkit-box-orient:vertical]">
                    {benefit.title}
                  </p>
                </div>

                <div className="flex items-center gap-2.5 relative self-stretch w-full flex-[0_0_auto]">
                  <p className="relative flex-1 mt-[-1.00px] font-caption-m-medium font-[number:var(--caption-m-medium-font-weight)] text-gray-70 text-[length:var(--caption-m-medium-font-size)] tracking-[var(--caption-m-medium-letter-spacing)] leading-[var(--caption-m-medium-line-height)] [font-style:var(--caption-m-medium-font-style)]">
                    {benefit.description}
                  </p>
                </div>
              </div>
            </div>
            {index < benefits.length - 1 && (
              <div className="h-2 relative self-stretch w-full" />
            )}
          </React.Fragment>
        ))}

        <div className="h-4 relative self-stretch w-full" />

        <div className="w-80 items-center flex-[0_0_auto] flex flex-col justify-center gap-0.5 relative">
          <div className="flex items-center justify-center gap-2.5 relative self-stretch w-full flex-[0_0_auto]">
            <div className="relative flex-1 mt-[-1.00px] font-caption-m-medium font-[number:var(--caption-m-medium-font-weight)] text-gray-70 text-[length:var(--caption-m-medium-font-size)] text-center tracking-[var(--caption-m-medium-letter-spacing)] leading-[var(--caption-m-medium-line-height)] [font-style:var(--caption-m-medium-font-style)]">
              And more
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col items-start gap-4 px-5 py-6 relative self-stretch w-full flex-[0_0_auto] bg-deepblue-140 rounded-3xl overflow-hidden">
        <div className="w-80 items-start flex-[0_0_auto] flex flex-col justify-center gap-0.5 relative">
          <div className="flex items-center gap-2.5 relative self-stretch w-full flex-[0_0_auto]">
            <div className="relative flex-1 mt-[-1.00px] [font-family:'PP_Neue_Montreal-Bold',Helvetica] font-bold text-[#ffffff] text-base tracking-[0] leading-[22px] overflow-hidden text-ellipsis [display:-webkit-box] [-webkit-line-clamp:1] [-webkit-box-orient:vertical]">
              Reserve your place in 2 minutes
            </div>
          </div>

          <div className="flex items-center gap-2.5 relative self-stretch w-full flex-[0_0_auto]">
            <div className="relative flex-1 mt-[-1.00px] font-caption-m-medium font-[number:var(--caption-m-medium-font-weight)] text-gray-70 text-[length:var(--caption-m-medium-font-size)] tracking-[var(--caption-m-medium-letter-spacing)] leading-[var(--caption-m-medium-line-height)] [font-style:var(--caption-m-medium-font-style)]">
              No documents needed now
            </div>
          </div>
        </div>

        <button className="flex h-[52px] items-center justify-center gap-1 px-5 py-2 relative self-stretch w-full bg-[#ffffff] rounded-[14px] backdrop-blur-sm backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(4px)_brightness(100%)] cursor-pointer">
          <div className="items-center justify-center pt-0 pb-0.5 px-0 flex-[0_0_auto] inline-flex gap-2.5 relative">
            <p className="text-[#000000] relative w-fit mt-[-1.00px] [font-family:'PP_Neue_Montreal-Bold',Helvetica] font-bold text-base text-center tracking-[0] leading-[22px] whitespace-nowrap">
              Join early &amp; get bonuses
            </p>
          </div>
        </button>
      </div>
    </div>
  );
};
