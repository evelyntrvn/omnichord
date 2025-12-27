import svgPaths from "./svg-gf9jh3fsi2";

function Outline() {
  return (
    <div className="absolute inset-[0.24%_0.13%_0.28%_0.16%]" data-name="Outline">
      <div className="absolute inset-[-0.2%_-0.12%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1045.44 600.34">
          <g id="Outline">
            <path d={svgPaths.p30b8a000} fill="var(--fill-0, #F6EEE3)" id="Vector" stroke="var(--stroke-0, #A6A18B)" strokeWidth="2.44227" />
            <path d={svgPaths.p1bb8a200} fill="var(--stroke-0, #A6A18B)" id="Vector 3" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function ChoreVariationOutline() {
  return (
    <div className="absolute h-[153px] left-0 top-0 w-[90px]" data-name="chore variation outline">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 90 153">
        <g id="chore variation outline">
          <path d={svgPaths.p23774140} id="Vector 1" stroke="var(--stroke-0, black)" />
        </g>
      </svg>
    </div>
  );
}

function ChordVariationLabel() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Chord Variation Label">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[24px] not-italic relative shrink-0 text-[#101828] text-[12px] text-nowrap tracking-[-0.3125px]">Major</p>
    </div>
  );
}

function ChordVariationLabel1() {
  return (
    <div className="content-stretch flex items-center justify-end pl-[17px] pr-0 py-0 relative shrink-0" data-name="Chord Variation Label">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[24px] not-italic relative shrink-0 text-[#101828] text-[12px] text-nowrap tracking-[-0.3125px]">Minor</p>
    </div>
  );
}

function ChordVariationLabel2() {
  return (
    <div className="content-stretch flex items-center justify-end pl-[46px] pr-0 py-0 relative shrink-0" data-name="Chord Variation Label">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[24px] not-italic relative shrink-0 text-[#101828] text-[12px] text-nowrap tracking-[-0.3125px]">7th</p>
    </div>
  );
}

function Frame() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[16px] items-start left-[11px] top-[41px]">
      <ChordVariationLabel />
      <ChordVariationLabel1 />
      <ChordVariationLabel2 />
    </div>
  );
}

function ChordVariations() {
  return (
    <div className="h-[153px] mr-[-42px] relative shrink-0 w-[90px]" data-name="Chord Variations">
      <ChoreVariationOutline />
      <Frame />
    </div>
  );
}

function ChordGroupingOutline() {
  return (
    <div className="absolute h-[155px] left-0 top-0 w-[88px]" data-name="chord grouping outline">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 88 155">
        <g id="chord grouping outline">
          <path d={svgPaths.p274ee800} id="Vector 2" stroke="var(--stroke-0, black)" />
        </g>
      </svg>
    </div>
  );
}

function ChordLabel() {
  return (
    <div className="absolute h-[24px] left-[11px] top-[5px] w-[18px]" data-name="Chord Label">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[0_5.56%] leading-[24px] not-italic text-[#101828] text-[12px] text-center text-nowrap tracking-[-0.3125px]">Db</p>
    </div>
  );
}

function ChordButton() {
  return (
    <div className="absolute bg-white h-[32px] left-[23px] rounded-[2px] shadow-[4px_4px_5px_0px_rgba(0,0,0,0.05)] top-[37px] w-[26px]" data-name="ChordButton">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16px] left-1/2 not-italic text-[#6a7282] text-[12px] text-center text-nowrap top-[calc(50%-8px)] translate-x-[-50%]">Q</p>
    </div>
  );
}

function ChordButton1() {
  return (
    <div className="absolute bg-white h-[32px] left-[37px] rounded-[2px] shadow-[4px_4px_5px_0px_rgba(0,0,0,0.05)] top-[78px] w-[26px]" data-name="ChordButton">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16px] left-[calc(50%+0.5px)] not-italic text-[#6a7282] text-[12px] text-center text-nowrap top-[calc(50%-8px)] translate-x-[-50%]">A</p>
    </div>
  );
}

function ChordButton2() {
  return (
    <div className="absolute bg-white h-[32px] left-[51px] rounded-[2px] shadow-[4px_4px_5px_0px_rgba(0,0,0,0.05)] top-[119px] w-[26px]" data-name="ChordButton">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16px] left-1/2 not-italic text-[#6a7282] text-[12px] text-center text-nowrap top-[calc(50%-8px)] translate-x-[-50%]">Z</p>
    </div>
  );
}

function ChordGroup() {
  return (
    <div className="h-[155px] mr-[-42px] relative shrink-0 w-[88px]" data-name="Chord group">
      <ChordGroupingOutline />
      <ChordLabel />
      <ChordButton />
      <ChordButton1 />
      <ChordButton2 />
    </div>
  );
}

function ChordGroupingOutline1() {
  return (
    <div className="absolute h-[155px] left-0 top-0 w-[88px]" data-name="chord grouping outline">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 88 155">
        <g id="chord grouping outline">
          <path d={svgPaths.p274ee800} id="Vector 2" stroke="var(--stroke-0, black)" />
        </g>
      </svg>
    </div>
  );
}

function ChordLabel1() {
  return (
    <div className="absolute h-[24px] left-[11px] top-[5px] w-[18px]" data-name="Chord Label">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[0_5.56%] leading-[24px] not-italic text-[#101828] text-[12px] text-center text-nowrap tracking-[-0.3125px]">Ab</p>
    </div>
  );
}

function ChordButton3() {
  return (
    <div className="absolute bg-white h-[32px] left-[23px] rounded-[2px] shadow-[4px_4px_5px_0px_rgba(0,0,0,0.05)] top-[37px] w-[26px]" data-name="ChordButton">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16px] left-1/2 not-italic text-[#6a7282] text-[12px] text-center text-nowrap top-[calc(50%-8px)] translate-x-[-50%]">W</p>
    </div>
  );
}

function ChordButton4() {
  return (
    <div className="absolute bg-white h-[32px] left-[37px] rounded-[2px] shadow-[4px_4px_5px_0px_rgba(0,0,0,0.05)] top-[78px] w-[26px]" data-name="ChordButton">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16px] left-1/2 not-italic text-[#6a7282] text-[12px] text-center text-nowrap top-[calc(50%-8px)] translate-x-[-50%]">S</p>
    </div>
  );
}

function ChordButton5() {
  return (
    <div className="absolute bg-white h-[32px] left-[51px] rounded-[2px] shadow-[4px_4px_5px_0px_rgba(0,0,0,0.05)] top-[119px] w-[26px]" data-name="ChordButton">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16px] left-1/2 not-italic text-[#6a7282] text-[12px] text-center text-nowrap top-[calc(50%-8px)] translate-x-[-50%]">X</p>
    </div>
  );
}

function ChordGroup1() {
  return (
    <div className="h-[155px] mr-[-42px] relative shrink-0 w-[88px]" data-name="Chord group">
      <ChordGroupingOutline1 />
      <ChordLabel1 />
      <ChordButton3 />
      <ChordButton4 />
      <ChordButton5 />
    </div>
  );
}

function ChordGroupingOutline2() {
  return (
    <div className="absolute h-[155px] left-0 top-0 w-[88px]" data-name="chord grouping outline">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 88 155">
        <g id="chord grouping outline">
          <path d={svgPaths.p274ee800} id="Vector 2" stroke="var(--stroke-0, black)" />
        </g>
      </svg>
    </div>
  );
}

function ChordLabel2() {
  return (
    <div className="absolute h-[24px] left-[11px] top-[5px] w-[18px]" data-name="Chord Label">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[0_5.56%_0_11.11%] leading-[24px] not-italic text-[#101828] text-[12px] text-center text-nowrap tracking-[-0.3125px]">Eb</p>
    </div>
  );
}

function ChordButton6() {
  return (
    <div className="absolute bg-white h-[32px] left-[23px] rounded-[2px] shadow-[4px_4px_5px_0px_rgba(0,0,0,0.05)] top-[37px] w-[26px]" data-name="ChordButton">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16px] left-1/2 not-italic text-[#6a7282] text-[12px] text-center text-nowrap top-[calc(50%-8px)] translate-x-[-50%]">E</p>
    </div>
  );
}

function ChordButton7() {
  return (
    <div className="absolute bg-white h-[32px] left-[37px] rounded-[2px] shadow-[4px_4px_5px_0px_rgba(0,0,0,0.05)] top-[78px] w-[26px]" data-name="ChordButton">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16px] left-[calc(50%+0.5px)] not-italic text-[#6a7282] text-[12px] text-center text-nowrap top-[calc(50%-8px)] translate-x-[-50%]">D</p>
    </div>
  );
}

function ChordButton8() {
  return (
    <div className="absolute bg-white h-[32px] left-[51px] rounded-[2px] shadow-[4px_4px_5px_0px_rgba(0,0,0,0.05)] top-[119px] w-[26px]" data-name="ChordButton">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16px] left-[calc(50%+0.5px)] not-italic text-[#6a7282] text-[12px] text-center text-nowrap top-[calc(50%-8px)] translate-x-[-50%]">C</p>
    </div>
  );
}

function ChordGroup2() {
  return (
    <div className="h-[155px] mr-[-42px] relative shrink-0 w-[88px]" data-name="Chord group">
      <ChordGroupingOutline2 />
      <ChordLabel2 />
      <ChordButton6 />
      <ChordButton7 />
      <ChordButton8 />
    </div>
  );
}

function ChordGroupingOutline3() {
  return (
    <div className="absolute h-[155px] left-0 top-0 w-[88px]" data-name="chord grouping outline">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 88 155">
        <g id="chord grouping outline">
          <path d={svgPaths.p274ee800} id="Vector 2" stroke="var(--stroke-0, black)" />
        </g>
      </svg>
    </div>
  );
}

function ChordLabel3() {
  return (
    <div className="absolute h-[24px] left-[11px] top-[5px] w-[18px]" data-name="Chord Label">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[0_27.78%] leading-[24px] not-italic text-[#101828] text-[12px] text-center text-nowrap tracking-[-0.3125px]">F</p>
    </div>
  );
}

function ChordButton9() {
  return (
    <div className="absolute bg-white h-[32px] left-[23px] rounded-[2px] shadow-[4px_4px_5px_0px_rgba(0,0,0,0.05)] top-[37px] w-[26px]" data-name="ChordButton">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16px] left-1/2 not-italic text-[#6a7282] text-[12px] text-center text-nowrap top-[calc(50%-8px)] translate-x-[-50%]">R</p>
    </div>
  );
}

function ChordButton10() {
  return (
    <div className="absolute bg-white h-[32px] left-[37px] rounded-[2px] shadow-[4px_4px_5px_0px_rgba(0,0,0,0.05)] top-[78px] w-[26px]" data-name="ChordButton">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16px] left-1/2 not-italic text-[#6a7282] text-[12px] text-center text-nowrap top-[calc(50%-8px)] translate-x-[-50%]">F</p>
    </div>
  );
}

function ChordButton11() {
  return (
    <div className="absolute bg-white h-[32px] left-[51px] rounded-[2px] shadow-[4px_4px_5px_0px_rgba(0,0,0,0.05)] top-[119px] w-[26px]" data-name="ChordButton">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16px] left-[calc(50%+0.5px)] not-italic text-[#6a7282] text-[12px] text-center text-nowrap top-[calc(50%-8px)] translate-x-[-50%]">V</p>
    </div>
  );
}

function ChordGroup3() {
  return (
    <div className="h-[155px] mr-[-42px] relative shrink-0 w-[88px]" data-name="Chord group">
      <ChordGroupingOutline3 />
      <ChordLabel3 />
      <ChordButton9 />
      <ChordButton10 />
      <ChordButton11 />
    </div>
  );
}

function ChordGroupingOutline4() {
  return (
    <div className="absolute h-[155px] left-0 top-0 w-[88px]" data-name="chord grouping outline">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 88 155">
        <g id="chord grouping outline">
          <path d={svgPaths.p274ee800} id="Vector 2" stroke="var(--stroke-0, black)" />
        </g>
      </svg>
    </div>
  );
}

function ChordLabel4() {
  return (
    <div className="absolute h-[24px] left-[11px] top-[5px] w-[18px]" data-name="Chord Label">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[0_22.22%_0_27.78%] leading-[24px] not-italic text-[#101828] text-[12px] text-center text-nowrap tracking-[-0.3125px]">C</p>
    </div>
  );
}

function ChordButton12() {
  return (
    <div className="absolute bg-white h-[32px] left-[23px] rounded-[2px] shadow-[4px_4px_5px_0px_rgba(0,0,0,0.05)] top-[37px] w-[26px]" data-name="ChordButton">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16px] left-1/2 not-italic text-[#6a7282] text-[12px] text-center text-nowrap top-[calc(50%-8px)] translate-x-[-50%]">T</p>
    </div>
  );
}

function ChordButton13() {
  return (
    <div className="absolute bg-white h-[32px] left-[37px] rounded-[2px] shadow-[4px_4px_5px_0px_rgba(0,0,0,0.05)] top-[78px] w-[26px]" data-name="ChordButton">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16px] left-[calc(50%+0.5px)] not-italic text-[#6a7282] text-[12px] text-center text-nowrap top-[calc(50%-8px)] translate-x-[-50%]">G</p>
    </div>
  );
}

function ChordButton14() {
  return (
    <div className="absolute bg-white h-[32px] left-[51px] rounded-[2px] shadow-[4px_4px_5px_0px_rgba(0,0,0,0.05)] top-[119px] w-[26px]" data-name="ChordButton">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16px] left-1/2 not-italic text-[#6a7282] text-[12px] text-center text-nowrap top-[calc(50%-8px)] translate-x-[-50%]">B</p>
    </div>
  );
}

function ChordGroup4() {
  return (
    <div className="h-[155px] mr-[-42px] relative shrink-0 w-[88px]" data-name="Chord group">
      <ChordGroupingOutline4 />
      <ChordLabel4 />
      <ChordButton12 />
      <ChordButton13 />
      <ChordButton14 />
    </div>
  );
}

function ChordGroupingOutline5() {
  return (
    <div className="absolute h-[155px] left-0 top-0 w-[88px]" data-name="chord grouping outline">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 88 155">
        <g id="chord grouping outline">
          <path d={svgPaths.p274ee800} id="Vector 2" stroke="var(--stroke-0, black)" />
        </g>
      </svg>
    </div>
  );
}

function ChordLabel5() {
  return (
    <div className="absolute h-[24px] left-[11px] top-[5px] w-[18px]" data-name="Chord Label">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[0_22.22%_0_27.78%] leading-[24px] not-italic text-[#101828] text-[12px] text-center text-nowrap tracking-[-0.3125px]">G</p>
    </div>
  );
}

function ChordButton15() {
  return (
    <div className="absolute bg-white h-[32px] left-[23px] rounded-[2px] shadow-[4px_4px_5px_0px_rgba(0,0,0,0.05)] top-[37px] w-[26px]" data-name="ChordButton">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16px] left-1/2 not-italic text-[#6a7282] text-[12px] text-center text-nowrap top-[calc(50%-8px)] translate-x-[-50%]">Y</p>
    </div>
  );
}

function ChordButton16() {
  return (
    <div className="absolute bg-white h-[32px] left-[37px] rounded-[2px] shadow-[4px_4px_5px_0px_rgba(0,0,0,0.05)] top-[78px] w-[26px]" data-name="ChordButton">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16px] left-[calc(50%+0.5px)] not-italic text-[#6a7282] text-[12px] text-center text-nowrap top-[calc(50%-8px)] translate-x-[-50%]">H</p>
    </div>
  );
}

function ChordButton17() {
  return (
    <div className="absolute bg-white h-[32px] left-[51px] rounded-[2px] shadow-[4px_4px_5px_0px_rgba(0,0,0,0.05)] top-[119px] w-[26px]" data-name="ChordButton">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16px] left-1/2 not-italic text-[#6a7282] text-[12px] text-center text-nowrap top-[calc(50%-8px)] translate-x-[-50%]">N</p>
    </div>
  );
}

function ChordGroup5() {
  return (
    <div className="h-[155px] mr-[-42px] relative shrink-0 w-[88px]" data-name="Chord group">
      <ChordGroupingOutline5 />
      <ChordLabel5 />
      <ChordButton15 />
      <ChordButton16 />
      <ChordButton17 />
    </div>
  );
}

function ChordGroupingOutline6() {
  return (
    <div className="absolute h-[155px] left-0 top-0 w-[88px]" data-name="chord grouping outline">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 88 155">
        <g id="chord grouping outline">
          <path d={svgPaths.p274ee800} id="Vector 2" stroke="var(--stroke-0, black)" />
        </g>
      </svg>
    </div>
  );
}

function ChordLabel6() {
  return (
    <div className="absolute h-[24px] left-[11px] top-[5px] w-[18px]" data-name="Chord Label">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[0_22.22%_0_27.78%] leading-[24px] not-italic text-[#101828] text-[12px] text-center text-nowrap tracking-[-0.3125px]">D</p>
    </div>
  );
}

function ChordButton18() {
  return (
    <div className="absolute bg-white h-[32px] left-[23px] rounded-[2px] shadow-[4px_4px_5px_0px_rgba(0,0,0,0.05)] top-[37px] w-[26px]" data-name="ChordButton">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16px] left-[calc(50%+0.5px)] not-italic text-[#6a7282] text-[12px] text-center text-nowrap top-[calc(50%-8px)] translate-x-[-50%]">U</p>
    </div>
  );
}

function ChordButton19() {
  return (
    <div className="absolute bg-white h-[32px] left-[37px] rounded-[2px] shadow-[4px_4px_5px_0px_rgba(0,0,0,0.05)] top-[78px] w-[26px]" data-name="ChordButton">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16px] left-[calc(50%+0.5px)] not-italic text-[#6a7282] text-[12px] text-center text-nowrap top-[calc(50%-8px)] translate-x-[-50%]">J</p>
    </div>
  );
}

function ChordButton20() {
  return (
    <div className="absolute bg-white h-[32px] left-[51px] rounded-[2px] shadow-[4px_4px_5px_0px_rgba(0,0,0,0.05)] top-[119px] w-[26px]" data-name="ChordButton">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16px] left-[calc(50%+0.5px)] not-italic text-[#6a7282] text-[12px] text-center text-nowrap top-[calc(50%-8px)] translate-x-[-50%]">M</p>
    </div>
  );
}

function ChordGroup6() {
  return (
    <div className="h-[155px] mr-[-42px] relative shrink-0 w-[88px]" data-name="Chord group">
      <ChordGroupingOutline6 />
      <ChordLabel6 />
      <ChordButton18 />
      <ChordButton19 />
      <ChordButton20 />
    </div>
  );
}

function ChordGroupingOutline7() {
  return (
    <div className="absolute h-[155px] left-0 top-0 w-[88px]" data-name="chord grouping outline">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 88 155">
        <g id="chord grouping outline">
          <path d={svgPaths.p274ee800} id="Vector 2" stroke="var(--stroke-0, black)" />
        </g>
      </svg>
    </div>
  );
}

function ChordLabel7() {
  return (
    <div className="absolute h-[24px] left-[11px] top-[5px] w-[18px]" data-name="Chord Label">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[0_22.22%_0_27.78%] leading-[24px] not-italic text-[#101828] text-[12px] text-center text-nowrap tracking-[-0.3125px]">A</p>
    </div>
  );
}

function ChordButton21() {
  return (
    <div className="absolute bg-white h-[32px] left-[23px] rounded-[2px] shadow-[4px_4px_5px_0px_rgba(0,0,0,0.05)] top-[37px] w-[26px]" data-name="ChordButton">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16px] left-1/2 not-italic text-[#6a7282] text-[12px] text-center text-nowrap top-[calc(50%-8px)] translate-x-[-50%]">I</p>
    </div>
  );
}

function ChordButton22() {
  return (
    <div className="absolute bg-white h-[32px] left-[37px] rounded-[2px] shadow-[4px_4px_5px_0px_rgba(0,0,0,0.05)] top-[78px] w-[26px]" data-name="ChordButton">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16px] left-1/2 not-italic text-[#6a7282] text-[12px] text-center text-nowrap top-[calc(50%-8px)] translate-x-[-50%]">K</p>
    </div>
  );
}

function ChordButton23() {
  return (
    <div className="absolute bg-white h-[32px] left-[51px] rounded-[2px] shadow-[4px_4px_5px_0px_rgba(0,0,0,0.05)] top-[119px] w-[26px]" data-name="ChordButton">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16px] left-1/2 not-italic text-[#6a7282] text-[12px] text-center text-nowrap top-[calc(50%-8px)] translate-x-[-50%]">,</p>
    </div>
  );
}

function ChordGroup7() {
  return (
    <div className="h-[155px] mr-[-42px] relative shrink-0 w-[88px]" data-name="Chord group">
      <ChordGroupingOutline7 />
      <ChordLabel7 />
      <ChordButton21 />
      <ChordButton22 />
      <ChordButton23 />
    </div>
  );
}

function ChordGroupingOutline8() {
  return (
    <div className="absolute h-[155px] left-0 top-0 w-[88px]" data-name="chord grouping outline">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 88 155">
        <g id="chord grouping outline">
          <path d={svgPaths.p274ee800} id="Vector 2" stroke="var(--stroke-0, black)" />
        </g>
      </svg>
    </div>
  );
}

function ChordLabel8() {
  return (
    <div className="absolute h-[24px] left-[11px] top-[5px] w-[18px]" data-name="Chord Label">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[0_27.78%] leading-[24px] not-italic text-[#101828] text-[12px] text-center text-nowrap tracking-[-0.3125px]">E</p>
    </div>
  );
}

function ChordButton24() {
  return (
    <div className="absolute bg-white h-[32px] left-[23px] rounded-[2px] shadow-[4px_4px_5px_0px_rgba(0,0,0,0.05)] top-[37px] w-[26px]" data-name="ChordButton">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16px] left-1/2 not-italic text-[#6a7282] text-[12px] text-center text-nowrap top-[calc(50%-8px)] translate-x-[-50%]">O</p>
    </div>
  );
}

function ChordButton25() {
  return (
    <div className="absolute bg-white h-[32px] left-[37px] rounded-[2px] shadow-[4px_4px_5px_0px_rgba(0,0,0,0.05)] top-[78px] w-[26px]" data-name="ChordButton">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16px] left-[calc(50%+0.5px)] not-italic text-[#6a7282] text-[12px] text-center text-nowrap top-[calc(50%-8px)] translate-x-[-50%]">L</p>
    </div>
  );
}

function ChordButton26() {
  return (
    <div className="absolute bg-white h-[32px] left-[51px] rounded-[2px] shadow-[4px_4px_5px_0px_rgba(0,0,0,0.05)] top-[119px] w-[26px]" data-name="ChordButton">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16px] left-1/2 not-italic text-[#6a7282] text-[12px] text-center text-nowrap top-[calc(50%-8px)] translate-x-[-50%]">.</p>
    </div>
  );
}

function ChordGroup8() {
  return (
    <div className="h-[155px] mr-[-42px] relative shrink-0 w-[88px]" data-name="Chord group">
      <ChordGroupingOutline8 />
      <ChordLabel8 />
      <ChordButton24 />
      <ChordButton25 />
      <ChordButton26 />
    </div>
  );
}

function ChordGroupingOutline9() {
  return (
    <div className="absolute h-[155px] left-0 top-0 w-[88px]" data-name="chord grouping outline">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 88 155">
        <g id="chord grouping outline">
          <path d={svgPaths.p274ee800} id="Vector 2" stroke="var(--stroke-0, black)" />
        </g>
      </svg>
    </div>
  );
}

function ChordLabel9() {
  return (
    <div className="absolute h-[24px] left-[11px] top-[5px] w-[18px]" data-name="Chord Label">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[0_27.78%] leading-[24px] not-italic text-[#101828] text-[12px] text-center text-nowrap tracking-[-0.3125px]">B</p>
    </div>
  );
}

function ChordButton27() {
  return (
    <div className="absolute bg-white h-[32px] left-[23px] rounded-[2px] shadow-[4px_4px_5px_0px_rgba(0,0,0,0.05)] top-[37px] w-[26px]" data-name="ChordButton">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16px] left-1/2 not-italic text-[#6a7282] text-[12px] text-center text-nowrap top-[calc(50%-8px)] translate-x-[-50%]">P</p>
    </div>
  );
}

function ChordButton28() {
  return (
    <div className="absolute bg-white h-[32px] left-[37px] rounded-[2px] shadow-[4px_4px_5px_0px_rgba(0,0,0,0.05)] top-[78px] w-[26px]" data-name="ChordButton">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16px] left-1/2 not-italic text-[#6a7282] text-[12px] text-center text-nowrap top-[calc(50%-8px)] translate-x-[-50%]">;</p>
    </div>
  );
}

function ChordButton29() {
  return (
    <div className="absolute bg-white h-[32px] left-[51px] rounded-[2px] shadow-[4px_4px_5px_0px_rgba(0,0,0,0.05)] top-[119px] w-[26px]" data-name="ChordButton">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16px] left-[calc(50%+0.5px)] not-italic text-[#6a7282] text-[12px] text-center text-nowrap top-[calc(50%-8px)] translate-x-[-50%]">/</p>
    </div>
  );
}

function ChordGroup9() {
  return (
    <div className="h-[155px] mr-[-42px] relative shrink-0 w-[88px]" data-name="Chord group">
      <ChordGroupingOutline9 />
      <ChordLabel9 />
      <ChordButton27 />
      <ChordButton28 />
      <ChordButton29 />
    </div>
  );
}

function ChordGroups() {
  return (
    <div className="absolute content-stretch flex items-center left-[161.96px] pl-0 pr-[42px] py-0 top-[calc(50%-50.65px)] translate-y-[-50%]" data-name="Chord groups">
      <ChordVariations />
      <ChordGroup />
      <ChordGroup1 />
      <ChordGroup2 />
      <ChordGroup3 />
      <ChordGroup4 />
      <ChordGroup5 />
      <ChordGroup6 />
      <ChordGroup7 />
      <ChordGroup8 />
      <ChordGroup9 />
    </div>
  );
}

function KeyButton() {
  return (
    <div className="bg-[#99a1af] relative rounded-[4px] shrink-0 w-full" data-name="Key Button">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center px-[12px] py-[4px] relative w-full">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[16px] not-italic relative shrink-0 text-[14px] text-black text-center text-nowrap tracking-[-0.1504px]">1</p>
        </div>
      </div>
    </div>
  );
}

function KeyButton1() {
  return (
    <div className="bg-[#99a1af] relative rounded-[4px] shrink-0 w-full" data-name="Key Button">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center px-[12px] py-[4px] relative w-full">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[16px] not-italic relative shrink-0 text-[14px] text-black text-center text-nowrap tracking-[-0.1504px]">2</p>
        </div>
      </div>
    </div>
  );
}

function KeyButton2() {
  return (
    <div className="bg-[#99a1af] relative rounded-[4px] shrink-0 w-full" data-name="Key Button">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center px-[12px] py-[4px] relative w-full">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[16px] not-italic relative shrink-0 text-[14px] text-black text-center text-nowrap tracking-[-0.1504px]">3</p>
        </div>
      </div>
    </div>
  );
}

function KeyButton3() {
  return (
    <div className="bg-[#99a1af] relative rounded-[4px] shrink-0 w-full" data-name="Key Button">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center px-[12px] py-[4px] relative w-full">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[16px] not-italic relative shrink-0 text-[14px] text-black text-center text-nowrap tracking-[-0.1504px]">4</p>
        </div>
      </div>
    </div>
  );
}

function KeyButton4() {
  return (
    <div className="bg-[#99a1af] relative rounded-[4px] shrink-0 w-full" data-name="Key Button">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center px-[12px] py-[4px] relative w-full">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[16px] not-italic relative shrink-0 text-[14px] text-black text-center text-nowrap tracking-[-0.1504px]">5</p>
        </div>
      </div>
    </div>
  );
}

function KeyButton5() {
  return (
    <div className="bg-[#99a1af] relative rounded-[4px] shrink-0 w-full" data-name="Key Button">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center px-[12px] py-[4px] relative w-full">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[16px] not-italic relative shrink-0 text-[14px] text-black text-center text-nowrap tracking-[-0.1504px]">6</p>
        </div>
      </div>
    </div>
  );
}

function KeyButton6() {
  return (
    <div className="bg-[#99a1af] relative rounded-[4px] shrink-0 w-full" data-name="Key Button">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center px-[12px] py-[4px] relative w-full">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[16px] not-italic relative shrink-0 text-[14px] text-black text-center text-nowrap tracking-[-0.1504px]">7</p>
        </div>
      </div>
    </div>
  );
}

function KeyButton7() {
  return (
    <div className="bg-[#99a1af] relative rounded-[4px] shrink-0 w-full" data-name="Key Button">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center px-[12px] py-[4px] relative w-full">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[16px] not-italic relative shrink-0 text-[14px] text-black text-center text-nowrap tracking-[-0.1504px]">8</p>
        </div>
      </div>
    </div>
  );
}

function KeyButton8() {
  return (
    <div className="bg-[#99a1af] relative rounded-[4px] shrink-0 w-full" data-name="Key Button">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center px-[12px] py-[4px] relative w-full">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[16px] not-italic relative shrink-0 text-[14px] text-black text-center text-nowrap tracking-[-0.1504px]">9</p>
        </div>
      </div>
    </div>
  );
}

function KeyButton9() {
  return (
    <div className="bg-[#99a1af] relative rounded-[4px] shrink-0 w-full" data-name="Key Button">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center px-[12px] py-[4px] relative w-full">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[16px] not-italic relative shrink-0 text-[14px] text-black text-center text-nowrap tracking-[-0.1504px]">0</p>
        </div>
      </div>
    </div>
  );
}

function SideKeys() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[2px] items-center justify-center left-[725.96px] px-0 py-[4px] rounded-[10px] top-[87.35px] w-[85px]" data-name="Side Keys">
      <KeyButton />
      <KeyButton1 />
      <KeyButton2 />
      <KeyButton3 />
      <KeyButton4 />
      <KeyButton5 />
      <KeyButton6 />
      <KeyButton7 />
      <KeyButton8 />
      <KeyButton9 />
    </div>
  );
}

function Omnichord() {
  return (
    <div className="h-[601px] relative shrink-0 w-[1046px]" data-name="Omnichord">
      <Outline />
      <ChordGroups />
      <SideKeys />
    </div>
  );
}

function Instructions() {
  return (
    <div className="h-[20px] relative shrink-0 w-[445.766px]" data-name="Instructions">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[20px] left-[223px] not-italic text-[#364153] text-[14px] text-center text-nowrap top-[0.5px] tracking-[-0.1504px] translate-x-[-50%]">Press keyboard keys to play chords • Click chord buttons with mouse</p>
    </div>
  );
}

function Container() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[23px] items-center left-[calc(50%-0.46px)] px-[103px] py-[34px] top-[calc(50%-0.35px)] translate-x-[-50%] translate-y-[-50%]" data-name="Container">
      <Omnichord />
      <Instructions />
    </div>
  );
}

export default function OnlineOmnichordInterface() {
  return (
    <div className="relative size-full" data-name="Online Omnichord Interface" style={{ backgroundImage: "linear-gradient(146.162deg, rgb(255, 222, 218) 0%, rgb(238, 216, 134) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }}>
      <Container />
    </div>
  );
}