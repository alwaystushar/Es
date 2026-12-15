"use client";

import { Button } from "@/components/ui/Button";
import { DisplayTitleLines } from "@/components/ui/DisplayTitleLines";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { RevealLines } from "@/components/animation/RevealLines";
import { T } from "@/i18n/locale";
import { partnerBodies, partnersPageHero } from "@/data/partners-page";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { MQ_PHONE } from "@/lib/breakpoints";

const PARTNERS_HERO_MOBILE_LINES = ["When expertise", "comes together,", "learning goes further"] as const;
const PARTNERS_BODIES_TITLE = "Trusted across Saudi Arabia’s institutional landscape";
const PARTNERS_BODIES_MOBILE_LINES = ["Trusted across Saudi", "Arabia’s institutional", "landscape"] as const;

const ASSET_BASE = "/assets/logos/partners-page";

function GovPublicLogos() {
  return (
    <div className="partners-row__grid" aria-label="Government & Public Sector partners">
      {/* Row 1 */}
      <div className="partners-row__tile">
        <img
          src={`${ASSET_BASE}/9e4cfb42e96c8c83.svg`}
          alt="Ministry of Human Resources and Social Development"
          className="partners-row__img partners-row__img--mhrsd"
        />
      </div>
      <div className="partners-row__tile">
        <img
          src={`${ASSET_BASE}/da634db242b8da0c.svg`}
          alt="Human Resources Development Fund"
          className="partners-row__img partners-row__img--hrdf"
        />
      </div>
      <div className="partners-row__tile partners-row__tile--narrow">
        <img
          src={`${ASSET_BASE}/695f801394cd1610.svg`}
          alt="Mawhiba"
          className="partners-row__img partners-row__img--mawhiba"
        />
      </div>
      <div className="partners-row__tile partners-row__tile--wide">
        <div className="partners-row__composite">
          <img
            src={`${ASSET_BASE}/eb0ef531eabe56a6.svg`}
            alt="Saudi Commission for Health Specialties"
            style={{ position: "absolute", left: "73.5%", top: "29%", width: "20.7%", height: "39.7%" }}
          />
          <img
            src={`${ASSET_BASE}/4ad558e2482a6fb6.svg`}
            alt=""
            style={{ position: "absolute", left: "5%", top: "59.4%", width: "66.9%", height: "8.5%" }}
          />
          <img
            src={`${ASSET_BASE}/5785e98c7ccf7842.svg`}
            alt=""
            style={{ position: "absolute", left: "16.8%", top: "49%", width: "55.1%", height: "8.5%" }}
          />
        </div>
      </div>
      <div className="partners-row__tile partners-row__tile--medium">
        <img
          src={`${ASSET_BASE}/1d53afa53dcc4460.png`}
          alt="Ministry of Health"
          className="partners-row__img partners-row__img--moh"
        />
      </div>
      <div className="partners-row__tile">
        <div className="partners-row__composite">
          <img
            src={`${ASSET_BASE}/90fd871a0740aa5d.svg`}
            alt="Sharqia Development Authority"
            style={{ position: "absolute", left: "67.44%", top: "24.11%", width: "26.34%", height: "49.78%" }}
          />
          <img
            src={`${ASSET_BASE}/724501e88d265c8c.svg`}
            alt=""
            style={{ position: "absolute", left: "76.38%", top: "41.83%", width: "8.23%", height: "14.43%" }}
          />
          <img
            src={`${ASSET_BASE}/4e3b567a4f7920a6.svg`}
            alt=""
            style={{ position: "absolute", left: "6.77%", top: "50.83%", width: "57.92%", height: "7.01%" }}
          />
          <img
            src={`${ASSET_BASE}/9dc818dbaa7e969c.svg`}
            alt=""
            style={{ position: "absolute", left: "6.79%", top: "41.86%", width: "57.93%", height: "7.64%" }}
          />
        </div>
      </div>

      {/* Row 2 */}
      <div className="partners-row__tile">
        <img
          src={`${ASSET_BASE}/9db1a0a404015e81.svg`}
          alt="Education and Training Evaluation Commission"
          className="partners-row__img partners-row__img--etec"
        />
      </div>
      <div className="partners-row__tile">
        <img
          src={`${ASSET_BASE}/e3ffb293c2f7de40.svg`}
          alt="Saudi Water Authority"
          className="partners-row__img partners-row__img--swa"
        />
      </div>
      <div className="partners-row__tile">
        <div className="partners-row__composite">
          <img
            src={`${ASSET_BASE}/78b07e3fae16ded3.svg`}
            alt="MODON"
            style={{ position: "absolute", left: "55.87%", top: "20.53%", width: "26.69%", height: "56.94%" }}
          />
          <img
            src={`${ASSET_BASE}/362db8fc9c23807b.svg`}
            alt=""
            style={{ position: "absolute", left: "18%", top: "50.47%", width: "35.11%", height: "12.81%" }}
          />
          <img
            src={`${ASSET_BASE}/3e3f6d8c2508f27e.svg`}
            alt=""
            style={{ position: "absolute", left: "17.99%", top: "34.92%", width: "35.11%", height: "13.01%" }}
          />
          <img
            src={`${ASSET_BASE}/bb4592ec6c552757.svg`}
            alt=""
            style={{ position: "absolute", left: "18.01%", top: "66.12%", width: "35.11%", height: "6.35%" }}
          />
        </div>
      </div>
      <div className="partners-row__tile">
        <div className="partners-row__composite">
          <img
            src={`${ASSET_BASE}/550539c731f0190c.svg`}
            alt="Ministry of Energy"
            style={{ position: "absolute", left: "11.28%", top: "35.77%", width: "44.96%", height: "15.52%" }}
          />
          <img
            src={`${ASSET_BASE}/abd0f13bf0c523c5.svg`}
            alt=""
            style={{ position: "absolute", left: "11.28%", top: "57.49%", width: "44.96%", height: "6.03%" }}
          />
          <img
            src={`${ASSET_BASE}/57513d74f209c439.png`}
            alt=""
            style={{ position: "absolute", left: "61.86%", top: "23.01%", width: "27.41%", height: "51.98%" }}
          />
          <img
            src={`${ASSET_BASE}/f584f8af7f030bd8.svg`}
            alt=""
            style={{ position: "absolute", left: "73.09%", top: "44.32%", width: "5.62%", height: "10.66%" }}
          />
        </div>
      </div>
      <div className="partners-row__tile">
        <img
          src={`${ASSET_BASE}/f86d722e1c804543.svg`}
          alt="Digital Government Authority"
          className="partners-row__img partners-row__img--dga"
        />
      </div>
      <div className="partners-row__tile">
        <div className="partners-row__composite">
          <img
            src={`${ASSET_BASE}/3282c27eba0bfd95.svg`}
            alt="KACST"
            style={{ position: "absolute", left: "42.4%", top: "29.99%", width: "38.94%", height: "15.99%" }}
          />
          <img
            src={`${ASSET_BASE}/1dbfe38b0703b6e8.svg`}
            alt=""
            style={{ position: "absolute", left: "42.39%", top: "51.5%", width: "38.87%", height: "16.5%" }}
          />
          <img
            src={`${ASSET_BASE}/d23f743f13794ad6.svg`}
            alt=""
            style={{ position: "absolute", left: "22.86%", top: "30.6%", width: "12.2%", height: "11.36%" }}
          />
          <img
            src={`${ASSET_BASE}/c839ce26fb96b6c4.svg`}
            alt=""
            style={{ position: "absolute", left: "22.85%", top: "56.02%", width: "12.21%", height: "11.36%" }}
          />
          <img
            src={`${ASSET_BASE}/4943700768bc94ed.svg`}
            alt=""
            style={{ position: "absolute", left: "32.67%", top: "37.46%", width: "6.02%", height: "23.08%" }}
          />
          <img
            src={`${ASSET_BASE}/9c8d17206a9db8de.svg`}
            alt=""
            style={{ position: "absolute", left: "19.22%", top: "37.45%", width: "6.02%", height: "23.07%" }}
          />
          <img
            src={`${ASSET_BASE}/bb5a058d186abe3c.svg`}
            alt=""
            style={{ position: "absolute", left: "26.7%", top: "43.58%", width: "4.51%", height: "10.84%" }}
          />
        </div>
      </div>
    </div>
  );
}

function PrivateSectorLogos() {
  return (
    <div className="partners-row__grid" aria-label="Private Sector partners">
      {/* Row 1 */}
      <div className="partners-row__tile partners-row__tile--narrow">
        <img
          src={`${ASSET_BASE}/f2d56f1e263027bc.svg`}
          alt="stc"
          className="partners-row__img partners-row__img--full"
        />
      </div>
      <div className="partners-row__tile">
        <img
          src={`${ASSET_BASE}/76883f63817f31cd.svg`}
          alt="Alrajhi Capital"
          className="partners-row__img partners-row__img--alrajhi"
        />
      </div>
      <div className="partners-row__tile">
        <div className="partners-row__composite">
          <img
            src={`${ASSET_BASE}/ab4828f64686f6d4.svg`}
            alt="Riyad Bank"
            style={{ position: "absolute", left: "14.15%", top: "32.1%", width: "17.13%", height: "32.37%" }}
          />
          <img
            src={`${ASSET_BASE}/b4e6f42d7a097c17.svg`}
            alt=""
            style={{ position: "absolute", left: "36.97%", top: "32.1%", width: "49.43%", height: "35.83%" }}
          />
        </div>
      </div>
      <div className="partners-row__tile partners-row__tile--narrow">
        <img
          src={`${ASSET_BASE}/64b0f3b8205391a7.svg`}
          alt="anb"
          className="partners-row__img partners-row__img--full"
        />
      </div>
      <div className="partners-row__tile">
        <img
          src={`${ASSET_BASE}/2b659f425d769626.svg`}
          alt="Tawuniya"
          className="partners-row__img partners-row__img--tawuniya"
        />
      </div>
      <div className="partners-row__tile">
        <img
          src={`${ASSET_BASE}/930c17388bfd8fd7.svg`}
          alt="Alinma Bank"
          className="partners-row__img partners-row__img--alinma"
        />
      </div>

      {/* Row 2 */}
      <div className="partners-row__tile partners-row__tile--narrow">
        <img
          src={`${ASSET_BASE}/7d0362c5aa662548.svg`}
          alt="Saudi Electricity Company"
          className="partners-row__img partners-row__img--se"
        />
      </div>
      <div className="partners-row__tile">
        <img
          src={`${ASSET_BASE}/d848ed64b73e4ecb.svg`}
          alt="Alfanar"
          className="partners-row__img partners-row__img--alfanar"
        />
      </div>
      <div className="partners-row__tile">
        <img
          src={`${ASSET_BASE}/34cea476e7e5247c.png`}
          alt="Lean"
          className="partners-row__img partners-row__img--lean"
        />
      </div>
      <div className="partners-row__tile">
        <img
          src={`${ASSET_BASE}/aec5d658ab2881aa.png`}
          alt="Basma"
          className="partners-row__img partners-row__img--basma"
        />
      </div>
      <div className="partners-row__tile">
        <img
          src={`${ASSET_BASE}/37bce7f3cb6637bb.svg`}
          alt="Bank Albilad"
          className="partners-row__img partners-row__img--albilad"
        />
      </div>
      <div className="partners-row__tile">
        <img
          src={`${ASSET_BASE}/e814743673942a0c.svg`}
          alt="Elm"
          className="partners-row__img partners-row__img--elm"
        />
      </div>
    </div>
  );
}

/**
 * Figma 3186:28899 — one continuous Section (1440×2257), not a 100vh hero.
 * Shared wash + field + white overlay sit behind hero copy and partner rows.
 */
export function PartnersSection() {
  const isPhone = useMediaQuery(MQ_PHONE);

  return (
    <section className="partners-page" data-header-tone="default" aria-labelledby="partners-hero-title">
      {/* Soft lime/green blobs — Figma 3186:28903 */}
      <div className="partners-page__wash" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="partners-page__glow partners-page__glow--a" src="/assets/images/partners-page/glow-a.svg" alt="" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="partners-page__glow partners-page__glow--b" src="/assets/images/partners-page/glow-b.svg" alt="" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="partners-page__glow partners-page__glow--c" src="/assets/images/partners-page/glow-c.svg" alt="" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="partners-page__glow partners-page__glow--d" src="/assets/images/partners-page/glow-d.svg" alt="" />
      </div>

      {/* Stipple field — Figma 3186:28901 @ y≈1489 of 2257 */}
      <div className="partners-page__field" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/images/partners-page/hero-field.svg"
          alt=""
          width={2055}
          height={2020}
        />
      </div>

      {/* White fade over field into partner list — Figma 3186:28902 */}
      <div className="partners-page__overlay" aria-hidden="true" />

      {/* Hero copy — Figma Container 3186:28920 */}
      <div className="partners-page__hero">
        <div className="section-container partners-page__hero-layout">
          <div className="partners-page__hero-copy">
            <div className="partners-page__hero-heading">
              <Eyebrow>{partnersPageHero.eyebrow}</Eyebrow>
              {isPhone ? (
                <DisplayTitleLines
                  as="h1"
                  id="partners-hero-title"
                  className="partners-page__title partners-page__title--lines"
                  title={partnersPageHero.title}
                  lines={PARTNERS_HERO_MOBILE_LINES}
                />
              ) : (
                <RevealLines id="partners-hero-title" as="h1" className="partners-page__title" playOnMount>
                  {partnersPageHero.title}
                </RevealLines>
              )}
            </div>
            <p className="partners-page__body">
              <T>{partnersPageHero.body}</T>
            </p>
          </div>
          <div className="partners-page__action">
            <Button variant="solid" href={partnersPageHero.ctaHref} dot="start">
              {partnersPageHero.ctaLabel}
            </Button>
          </div>
        </div>
      </div>

      {/* Bodies */}
      <div className="partners-page__bodies" aria-labelledby="partners-accrediting-title">
        <div className="partners-page__inset">
          {isPhone ? (
            <DisplayTitleLines
              as="h2"
              id="partners-accrediting-title"
              className="partners-page__bodies-title partners-page__bodies-title--lines"
              title={PARTNERS_BODIES_TITLE}
              lines={PARTNERS_BODIES_MOBILE_LINES}
            />
          ) : (
            <RevealLines id="partners-accrediting-title" as="h2" className="partners-page__bodies-title" playOnMount>
              {PARTNERS_BODIES_TITLE}
            </RevealLines>
          )}
        </div>

        <div className="partners-page__list">
          {partnerBodies.map((body, idx) => (
            <article key={body.name} className="partners-row">
              <div className="partners-page__inset">
                <div className="partners-row__header">
                  <h3 className="partners-row__name">
                    <T>{body.name}</T>
                  </h3>
                  <p className="partners-row__role">
                    <T>{body.description}</T>
                  </p>
                </div>
                <div className="partners-row__logos">
                  {idx === 0 ? <GovPublicLogos /> : <PrivateSectorLogos />}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
