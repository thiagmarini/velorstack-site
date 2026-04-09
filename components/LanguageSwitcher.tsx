"use client";

import { useLanguage } from "@/context/LanguageContext";

// Bandeira do Brasil — SVG oficial Wikimedia Commons (domínio público)
// Convertido para JSX: xlink:href→href, clip-path→clipPath, fill-rule→fillRule
// IDs prefixados com "br-" para evitar conflito com outros SVGs na página
function BrazilFlag() {
  return (
    <svg viewBox="-2100 -1470 4200 2940" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <g id="br-G">
          <clipPath id="br-g">
            <path d="m-31.5 0v-70h63v70zm31.5-47v12h31.5v-12z"/>
          </clipPath>
          <use clipPath="url(#br-g)" href="#br-O"/>
          <path d="M5-35H31.5V-25H5z"/>
          <path d="m21.5-35h10v35h-10z"/>
        </g>
        <g id="br-R">
          <use href="#br-P"/>
          <path d="m28 0c0-10 0-32-15-32h-19c22 0 22 22 22 32"/>
        </g>
        <g id="br-s" fill="#fff">
          <g id="br-c">
            <path id="br-t" transform="rotate(18,0,-1)" d="m0-1v1h0.5"/>
            <use transform="scale(-1,1)" href="#br-t"/>
          </g>
          <use transform="rotate(72)" href="#br-c"/>
          <use transform="rotate(-72)" href="#br-c"/>
          <use transform="rotate(144)" href="#br-c"/>
          <use transform="rotate(216)" href="#br-c"/>
        </g>
        <g id="br-a"><use transform="scale(31.5)" href="#br-s"/></g>
        <g id="br-b"><use transform="scale(26.25)" href="#br-s"/></g>
        <g id="br-f"><use transform="scale(21)" href="#br-s"/></g>
        <g id="br-h"><use transform="scale(15)" href="#br-s"/></g>
        <g id="br-i"><use transform="scale(10.5)" href="#br-s"/></g>
        <path id="br-D" d="m-31.5 0h33a30 30 0 0 0 30-30v-10a30 30 0 0 0-30-30h-33zm13-13h19a19 19 0 0 0 19-19v-6a19 19 0 0 0-19-19h-19z" fillRule="evenodd"/>
        <path id="br-E" transform="translate(-31.5)" d="m0 0h63v-13h-51v-18h40v-12h-40v-14h48v-13h-60z"/>
        <path id="br-e" d="m-26.25 0h52.5v-12h-40.5v-16h33v-12h-33v-11h39.25v-12h-51.25z"/>
        <path id="br-M" d="m-31.5 0h12v-48l14 48h11l14-48v48h12v-70h-17.5l-14 48-14-48h-17.5z"/>
        <path id="br-O" d="m0 0a31.5 35 0 0 0 0-70 31.5 35 0 0 0 0 70m0-13a18.5 22 0 0 0 0-44 18.5 22 0 0 0 0 44" fillRule="evenodd"/>
        <path id="br-P" d="m-31.5 0h13v-26h28a22 22 0 0 0 0-44h-40zm13-39h27a9 9 0 0 0 0-18h-27z" fillRule="evenodd"/>
        <path id="br-S" d="m-15.75-22c0 7 6.75 10.5 16.75 10.5s14.74-3.25 14.75-7.75c0-14.25-46.75-5.25-46.5-30.25 0.25-21.5 24.75-20.5 33.75-20.5s26 4 25.75 21.25h-15.25c0-7.5-7-10.25-15-10.25-7.75 0-13.25 1.25-13.25 8.5-0.25 11.75 46.25 4 46.25 28.75 0 18.25-18 21.75-31.5 21.75-11.5 0-31.55-4.5-31.5-22z"/>
      </defs>
      <clipPath id="br-B"><circle r="735"/></clipPath>
      <path d="m-2100-1470h4200v2940h-4200z" fill="#009440"/>
      <path d="M -1743,0 0,1113 1743,0 0,-1113 Z" fill="#ffcb00"/>
      <circle r="735" fill="#302681"/>
      <path d="m-2205 1470a1785 1785 0 0 1 3570 0h-105a1680 1680 0 1 0-3360 0z" clipPath="url(#br-B)" fill="#fff"/>
      <g transform="translate(-420,1470)" fill="#009440">
        <use transform="rotate(-7)" y="-1697.5" href="#br-O"/>
        <use transform="rotate(-4)" y="-1697.5" href="#br-R"/>
        <use transform="rotate(-1)" y="-1697.5" href="#br-D"/>
        <use transform="rotate(2)" y="-1697.5" href="#br-E"/>
        <use transform="rotate(5)" y="-1697.5" href="#br-M"/>
        <use transform="rotate(9.75)" y="-1697.5" href="#br-e"/>
        <use transform="rotate(14.5)" y="-1697.5" href="#br-P"/>
        <use transform="rotate(17.5)" y="-1697.5" href="#br-R"/>
        <use transform="rotate(20.5)" y="-1697.5" href="#br-O"/>
        <use transform="rotate(23.5)" y="-1697.5" href="#br-G"/>
        <use transform="rotate(26.5)" y="-1697.5" href="#br-R"/>
        <use transform="rotate(29.5)" y="-1697.5" href="#br-E"/>
        <use transform="rotate(32.5)" y="-1697.5" href="#br-S"/>
        <use transform="rotate(35.5)" y="-1697.5" href="#br-S"/>
        <use transform="rotate(38.5)" y="-1697.5" href="#br-O"/>
      </g>
      <use x="-600" y="-132" href="#br-a"/>
      <use x="-535" y="177" href="#br-a"/>
      <use x="-625" y="243" href="#br-b"/>
      <use x="-463" y="132" href="#br-h"/>
      <use x="-382" y="250" href="#br-b"/>
      <use x="-404" y="323" href="#br-f"/>
      <use x="228" y="-228" href="#br-a"/>
      <use x="515" y="258" href="#br-a"/>
      <use x="617" y="265" href="#br-f"/>
      <use x="545" y="323" href="#br-b"/>
      <use x="368" y="477" href="#br-b"/>
      <use x="367" y="551" href="#br-f"/>
      <use x="441" y="419" href="#br-f"/>
      <use x="500" y="382" href="#br-b"/>
      <use x="365" y="405" href="#br-f"/>
      <use x="-280" y="30" href="#br-b"/>
      <use x="200" y="-37" href="#br-f"/>
      <use y="330" href="#br-a"/>
      <use x="85" y="184" href="#br-b"/>
      <use y="118" href="#br-b"/>
      <use x="-74" y="184" href="#br-f"/>
      <use x="-37" y="235" href="#br-h"/>
      <use x="220" y="495" href="#br-b"/>
      <use x="283" y="430" href="#br-f"/>
      <use x="162" y="412" href="#br-f"/>
      <use x="-295" y="390" href="#br-a"/>
      <use y="575" href="#br-i"/>
    </svg>
  );
}

// Bandeira dos EUA — SVG oficial Wikimedia Commons (domínio público)
function USFlag() {
  return (
    <svg viewBox="0 0 7410 3900" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <path d="M0,0h7410v3900H0" fill="#b31942"/>
      <path d="M0,450H7410m0,600H0m0,600H7410m0,600H0m0,600H7410m0,600H0" stroke="#FFF" strokeWidth="300"/>
      <path d="M0,0h2964v2100H0" fill="#0a3161"/>
      <g fill="#FFF">
        <g id="us-s18">
          <g id="us-s9">
            <g id="us-s5">
              <g id="us-s4">
                <path id="us-s" d="M247,90 317.534230,307.082039 132.873218,172.917961H361.126782L176.465770,307.082039z"/>
                <use href="#us-s" y="420"/>
                <use href="#us-s" y="840"/>
                <use href="#us-s" y="1260"/>
              </g>
              <use href="#us-s4" y="1680"/>
            </g>
            <use href="#us-s5" x="247" y="210"/>
          </g>
          <use href="#us-s9" x="494"/>
        </g>
        <use href="#us-s18" x="988"/>
        <use href="#us-s9" x="1976"/>
        <use href="#us-s5" x="2470"/>
      </g>
    </svg>
  );
}

export function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();

  return (
    <div
      className="fixed bottom-24 left-0 right-0 z-[60] flex justify-end pr-4 pointer-events-none md:bottom-8 md:pr-6"
      aria-label="Seletor de idioma"
    >
    <div className="flex flex-col gap-2 pointer-events-auto">
      <button
        onClick={() => setLang("pt")}
        className={`w-10 h-7 overflow-hidden transition-all duration-200 p-0 block ${
          lang === "pt"
            ? "opacity-100 scale-110 drop-shadow-[0_0_6px_rgba(138,226,142,0.5)]"
            : "opacity-45 hover:opacity-80"
        }`}
        aria-label="Português (Brasil)"
        title="Português"
        aria-pressed={lang === "pt"}
      >
        <BrazilFlag />
      </button>

      <button
        onClick={() => setLang("en")}
        className={`w-10 h-7 overflow-hidden transition-all duration-200 p-0 block ${
          lang === "en"
            ? "opacity-100 scale-110 drop-shadow-[0_0_6px_rgba(138,226,142,0.5)]"
            : "opacity-45 hover:opacity-80"
        }`}
        aria-label="English (United States)"
        title="English"
        aria-pressed={lang === "en"}
      >
        <USFlag />
      </button>
    </div>
    </div>
  );
}
