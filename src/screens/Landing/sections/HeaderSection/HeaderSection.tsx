export const HeaderSection = (): JSX.Element => {
  return (
    <div className="fixed top-0 left-0 w-[360px] h-24 bg-white shadow-[0px_1px_4px_#00000033]">
      <div className="absolute w-full h-full top-0 left-0 bg-white" />

      <img
        className="absolute top-[59px] left-3 w-[21px] h-[22px]"
        alt="Home"
        src="https://c.animaapp.com/MCq452fL/img/home.svg"
      />

      <div className="absolute top-[52px] left-[45px] w-[228px] h-9 flex items-center bg-androidchromeaddress-field-background-light rounded-[18px] overflow-hidden">
        <div className="h-[13px] ml-[13px] w-[186px] items-start inline-flex gap-2.5 relative">
          <img
            className="relative w-2.5 h-[13px]"
            alt="Vector"
            src="https://c.animaapp.com/MCq452fL/img/vector.svg"
          />

          <div className="relative flex items-center w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-black text-[15px] tracking-[0] leading-[13px] whitespace-nowrap">
            renmoney/business.com
          </div>
        </div>
      </div>

      <img
        className="absolute w-[20.28%] top-[calc(50.00%_+_11px)] left-[79.72%] h-[22px]"
        alt="Chrome tabs"
        src="https://c.animaapp.com/MCq452fL/img/chrome-tabs.svg"
      />

      <img
        className="absolute top-[58px] left-[323px] w-6 h-6"
        alt="More"
        src="https://c.animaapp.com/MCq452fL/img/more.svg"
      />

      <div className="absolute top-4 left-0 w-[360px] h-6 flex">
        <div className="mt-1 w-[42px] ml-3.5 flex opacity-90">
          <div className="flex items-end w-10 h-4 [font-family:'Product_Sans-Regular',Helvetica] font-normal text-androidtext-secondary text-[13px] tracking-[0] leading-[normal]">
            10:00
          </div>
        </div>

        <img
          className="ml-[242px] mt-[5px] w-3.5 h-3.5"
          alt="Signal cellular"
          src="https://c.animaapp.com/MCq452fL/img/signal-cellular.svg"
        />

        <img
          className="ml-1 mt-[5px] w-3.5 h-3.5"
          alt="Signal wifi"
          src="https://c.animaapp.com/MCq452fL/img/signal-wifi.svg"
        />

        <img
          className="mt-[5px] w-3.5 h-3.5 ml-0.5"
          alt="Battery full"
          src="https://c.animaapp.com/MCq452fL/img/battery-full.svg"
        />
      </div>
    </div>
  );
};
