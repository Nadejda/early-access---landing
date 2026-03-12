const contactItems = [
  {
    icon: "https://c.animaapp.com/MCq452fL/img/phone.svg",
    alt: "Phone",
    text: "0700 5000 500",
  },
  {
    icon: "https://c.animaapp.com/MCq452fL/img/at.svg",
    alt: "At",
    text: "hello@renmoney.com",
  },
];

const branchItems = [
  {
    icon: "https://c.animaapp.com/MCq452fL/img/mappin-2.svg",
    alt: "Map pin",
    text: "23, Awolowo Road Ikoyi",
    multiLine: false,
  },
  {
    icon: "https://c.animaapp.com/MCq452fL/img/mappin-2.svg",
    alt: "Map pin",
    text: "Kings Plaza, 80, Adeniran Ogunsanya Street, Surulere",
    multiLine: true,
  },
  {
    icon: "https://c.animaapp.com/MCq452fL/img/mappin-2.svg",
    alt: "Map pin",
    text: "Pentagon Plaza, 23 Opebi Road, Ikeja",
    multiLine: true,
  },
];

export const ContactAndLocationSection = (): JSX.Element => {
  return (
    <footer className="flex flex-col w-full items-start pt-7 pb-8 px-5 absolute top-[1433px] left-0 bg-transparent">
      <div className="flex flex-col items-start justify-center gap-0.5 relative self-stretch w-full flex-[0_0_auto]">
        <div className="flex items-center gap-2.5 relative self-stretch w-full flex-[0_0_auto]">
          <div className="relative flex-1 mt-[-1.00px] [font-family:'PP_Neue_Montreal-Bold',Helvetica] font-bold text-[#ffffff] text-base tracking-[0] leading-[22px] overflow-hidden text-ellipsis [display:-webkit-box] [-webkit-line-clamp:1] [-webkit-box-orient:vertical]">
            Contact us
          </div>
        </div>
      </div>

      <div className="h-2 relative self-stretch w-full" />

      {contactItems.map((item, index) => (
        <div
          key={index}
          className="flex items-start gap-2 px-0 py-2 relative self-stretch w-full flex-[0_0_auto]"
        >
          <img
            className="relative w-6 h-6 aspect-[1]"
            alt={item.alt}
            src={item.icon}
          />
          <div className="items-start flex-1 grow flex flex-col justify-center gap-0.5 relative">
            <div className="flex items-center gap-2.5 pt-0.5 pb-0 px-0 relative self-stretch w-full flex-[0_0_auto]">
              <div className="relative flex-1 mt-[-1.00px] font-body-medium-link font-[number:var(--body-medium-link-font-weight)] text-[#ffffff] text-[length:var(--body-medium-link-font-size)] tracking-[var(--body-medium-link-letter-spacing)] leading-[var(--body-medium-link-line-height)] underline overflow-hidden text-ellipsis [display:-webkit-box] [-webkit-line-clamp:1] [-webkit-box-orient:vertical] [font-style:var(--body-medium-link-font-style)]">
                {item.text}
              </div>
            </div>
          </div>
        </div>
      ))}

      <div className="h-5 relative self-stretch w-full" />

      <div className="w-80 items-start flex-[0_0_auto] flex flex-col justify-center gap-0.5 relative">
        <div className="flex items-center gap-2.5 relative self-stretch w-full flex-[0_0_auto]">
          <div className="relative flex-1 mt-[-1.00px] [font-family:'PP_Neue_Montreal-Bold',Helvetica] font-bold text-[#ffffff] text-base tracking-[0] leading-[22px] overflow-hidden text-ellipsis [display:-webkit-box] [-webkit-line-clamp:1] [-webkit-box-orient:vertical]">
            Visit a branch
          </div>
        </div>
      </div>

      <div className="h-2 relative self-stretch w-full" />

      {branchItems.map((item, index) => (
        <div
          key={index}
          className="flex items-start gap-2 px-0 py-2 relative self-stretch w-full flex-[0_0_auto]"
        >
          <img
            className="relative w-6 h-6 aspect-[1]"
            alt={item.alt}
            src={item.icon}
          />
          <div className="items-start flex-1 grow flex flex-col justify-center gap-0.5 relative">
            <div className="flex items-center gap-2.5 pt-0.5 pb-0 px-0 relative self-stretch w-full flex-[0_0_auto]">
              {item.multiLine ? (
                <p className="relative flex-1 mt-[-1.00px] font-body-medium-link font-[number:var(--body-medium-link-font-weight)] text-[#ffffff] text-[length:var(--body-medium-link-font-size)] tracking-[var(--body-medium-link-letter-spacing)] leading-[var(--body-medium-link-line-height)] underline [font-style:var(--body-medium-link-font-style)]">
                  {item.text}
                </p>
              ) : (
                <div className="relative flex-1 mt-[-1.00px] font-body-medium-link font-[number:var(--body-medium-link-font-weight)] text-[#ffffff] text-[length:var(--body-medium-link-font-size)] tracking-[var(--body-medium-link-letter-spacing)] leading-[var(--body-medium-link-line-height)] underline overflow-hidden text-ellipsis [display:-webkit-box] [-webkit-line-clamp:1] [-webkit-box-orient:vertical] [font-style:var(--body-medium-link-font-style)]">
                  {item.text}
                </div>
              )}
            </div>
          </div>
        </div>
      ))}

      <div className="h-8 relative self-stretch w-full" />

      <img
        className="relative w-[188.96px] h-[52px] aspect-[3.63]"
        alt="Logos"
        src="https://c.animaapp.com/MCq452fL/img/logos.svg"
      />
    </footer>
  );
};
