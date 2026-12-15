/* eslint-disable @next/next/no-img-element */
"use client";

import Marquee from "react-fast-marquee";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { RevealLines } from "@/components/animation/RevealLines";
import { DisplayTitleLines } from "@/components/ui/DisplayTitleLines";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { MQ_PHONE } from "@/lib/breakpoints";

const BASE = "/assets/logos/home-partners";

function RowOneLogos() {
  return (
    <>
      <div className="partners__logo-box" style={{ width: "11.8125rem" }}>
        <img
          src={`${BASE}/9d0e7.svg`}
          alt="Ministry of Human Resources and Social Development"
          style={{ width: "88.9%", height: "52%" }}
        />
      </div>
      <div className="partners__logo-box" style={{ width: "11.8125rem" }}>
        <img
          src={`${BASE}/3a151.svg`}
          alt="Human Resources Development Fund"
          style={{ width: "68.4%", height: "59.5%" }}
        />
      </div>
      <div className="partners__logo-box" style={{ width: "7.5rem" }}>
        <img
          src={`${BASE}/6739e.svg`}
          alt="Mawhiba"
          style={{ width: "37.5%", height: "81%" }}
        />
      </div>
      <div className="partners__logo-box" style={{ width: "14rem" }}>
        <div className="partners__composite">
          <img
            src={`${BASE}/e908a.svg`}
            alt="Saudi Commission for Health Specialties"
            style={{ left: "73.5%", top: "29%", width: "20.7%", height: "39.7%" }}
          />
          <img
            src={`${BASE}/ca150.svg`}
            alt=""
            style={{ left: "5.4%", top: "60.4%", width: "66.9%", height: "8.5%" }}
          />
          <img
            src={`${BASE}/dec6f.svg`}
            alt=""
            style={{ left: "17.1%", top: "49.9%", width: "55.1%", height: "8.5%" }}
          />
        </div>
      </div>
      <div className="partners__logo-box" style={{ width: "8.75rem" }}>
        <img
          src={`${BASE}/19f02.png`}
          alt="Ministry of Health"
          style={{ width: "53.5%", height: "68.4%" }}
        />
      </div>
      <div className="partners__logo-box" style={{ width: "11.8125rem" }}>
        <div className="partners__composite">
          <img
            src={`${BASE}/5d341.svg`}
            alt="Sharqia Development Authority"
            style={{ left: "67.44%", top: "24.11%", width: "26.34%", height: "49.78%" }}
          />
          <img
            src={`${BASE}/3160b.svg`}
            alt=""
            style={{ left: "76.38%", top: "41.83%", width: "8.23%", height: "14.43%" }}
          />
          <img
            src={`${BASE}/41342.svg`}
            alt=""
            style={{ left: "6.77%", top: "50.83%", width: "57.92%", height: "7.01%" }}
          />
          <img
            src={`${BASE}/d73d7.svg`}
            alt=""
            style={{ left: "6.79%", top: "41.86%", width: "57.93%", height: "7.64%" }}
          />
        </div>
      </div>
      <div className="partners__logo-box" style={{ width: "11.8125rem" }}>
        <img
          src={`${BASE}/7bf38.svg`}
          alt="Education and Training Evaluation Commission"
          style={{ width: "83.1%", height: "59.9%" }}
        />
      </div>
    </>
  );
}

function RowTwoLogos() {
  return (
    <>
      <div className="partners__logo-box" style={{ width: "11.8125rem" }}>
        <img
          src={`${BASE}/88fad.svg`}
          alt="Alrajhi Capital"
          style={{ width: "69.5%", height: "45.8%" }}
        />
      </div>
      <div className="partners__logo-box" style={{ width: "11.8125rem" }}>
        <div className="partners__composite">
          <img
            src={`${BASE}/2eaae.svg`}
            alt="Riyad Bank"
            style={{ left: "14.15%", top: "32.1%", width: "17.13%", height: "32.37%" }}
          />
          <img
            src={`${BASE}/28b54.svg`}
            alt=""
            style={{ left: "36.97%", top: "32.1%", width: "49.43%", height: "35.83%" }}
          />
        </div>
      </div>
      <div className="partners__logo-box" style={{ width: "7.5rem" }}>
        <img
          src={`${BASE}/f71dd.svg`}
          alt="ANB"
          style={{ width: "100%", height: "100%" }}
        />
      </div>
      <div className="partners__logo-box" style={{ width: "13.375rem" }}>
        <img
          src={`${BASE}/a7a4f.svg`}
          alt="Tawuniya"
          style={{ width: "56.3%", height: "35.9%" }}
        />
      </div>
      <div className="partners__logo-box" style={{ width: "7.5rem" }}>
        <img
          src={`${BASE}/81c70.svg`}
          alt="stc"
          style={{ width: "100%", height: "100%" }}
        />
      </div>
      <div className="partners__logo-box" style={{ width: "13.375rem" }}>
        <img
          src={`${BASE}/7553c.svg`}
          alt="Alinma"
          style={{ width: "54.4%", height: "44.2%" }}
        />
      </div>
      <div className="partners__logo-box" style={{ width: "10.625rem" }}>
        <img
          src={`${BASE}/23949.svg`}
          alt="Saudi Energy"
          style={{ width: "50.8%", height: "71.8%" }}
        />
      </div>
    </>
  );
}

const PARTNERS_TITLE = "Our partners & accrediting bodies";

export function Partners() {
  const reduced = useReducedMotion();
  const isPhone = useMediaQuery(MQ_PHONE);

  return (
    <section className="partners" id="partners" aria-labelledby="partners-title">
      <div className="section-container">
        <div className="partners__top">
          <div>
            <Eyebrow>Partners</Eyebrow>
            {isPhone ? (
              <DisplayTitleLines
                as="h2"
                id="partners-title"
                className="section-title partners__title"
                title={PARTNERS_TITLE}
                lines={["Our partners &", "accrediting bodies"]}
              />
            ) : (
              <RevealLines id="partners-title" as="h2" className="section-title partners__title">
                {PARTNERS_TITLE}
              </RevealLines>
            )}
          </div>
          <RevealLines as="p" className="section-copy" duration={0.7} stagger={0.08}>
            We collaborate with specialist organizations to deliver programs grounded in global methodologies and standards.
          </RevealLines>
        </div>
      </div>

      <div className="partners__marquee-stack" aria-label="Partner organizations">
        <Marquee
          className="partners__marquee"
          autoFill
          direction="right"
          pauseOnHover
          play={!reduced}
          speed={40}
          gradient
          gradientColor="var(--color-background)"
          gradientWidth="8rem"
        >
          <RowOneLogos />
        </Marquee>

        <Marquee
          className="partners__marquee"
          autoFill
          direction="left"
          pauseOnHover
          play={!reduced}
          speed={40}
          gradient
          gradientColor="var(--color-background)"
          gradientWidth="8rem"
        >
          <RowTwoLogos />
        </Marquee>
      </div>

      <div className="section-container partners__action">
        <Button variant="outline">
          Meet Our Partners
        </Button>
      </div>
    </section>
  );
}
