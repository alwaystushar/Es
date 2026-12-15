"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { DisplayTitleLines } from "@/components/ui/DisplayTitleLines";
import { T, tr, useLocale } from "@/i18n/locale";
import { seminarHeroSlides } from "@/data/seminars";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { MQ_PHONE } from "@/lib/breakpoints";

const SEMINAR_HERO_MOBILE_LINES: Record<string, readonly string[]> = {
  "Expert conversations that broaden your perspective": [
    "Expert conversations",
    "that broaden your",
    "perspective",
  ],
  "From strategy to measurable performance": ["From strategy to", "measurable performance"],
  "Leadership in practice: building high-performance teams": [
    "Leadership in practice:",
    "building high-performance",
    "teams",
  ],
};

export function SeminarsHero() {
  const { locale } = useLocale();
  const isPhone = useMediaQuery(MQ_PHONE);
  const [activeIndex, setActiveIndex] = useState(0);
  const totalSlides = seminarHeroSlides.length;
  const activeSlide = seminarHeroSlides[activeIndex];
  const isFirst = activeIndex === 0;
  const isLast = activeIndex === totalSlides - 1;

  const handlePrev = () => {
    setActiveIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => Math.min(totalSlides - 1, prev + 1));
  };

  return (
    <section
      className="seminars-hero"
      data-header-tone="light"
      aria-labelledby="seminars-hero-title"
      aria-roledescription="carousel"
    >
      <div className="seminars-hero__slides" aria-hidden="true">
        {seminarHeroSlides.map((slide, index) => (
          <div
            key={slide.title}
            className={["seminars-hero__slide-bg", index === activeIndex ? "is-active" : ""]
              .filter(Boolean)
              .join(" ")}
          >
            <Image
              src={slide.image}
              alt=""
              fill
              priority={index === 0}
              quality={90}
              sizes="100vw"
              className="seminars-hero__photo-img"
            />
            <div className="seminars-hero__photo-shade" />
          </div>
        ))}
        <div className="seminars-hero__scrim seminars-hero__scrim--horizontal" />
        <div className="seminars-hero__scrim seminars-hero__scrim--vertical" />
      </div>

      <div className="seminars-hero__layout section-container">
        <div className="seminars-hero__copy">
          <div className="seminars-hero__text">
            {isPhone && SEMINAR_HERO_MOBILE_LINES[activeSlide.title] ? (
              <DisplayTitleLines
                as="h1"
                id="seminars-hero-title"
                className="seminars-hero__title seminars-hero__title--lines"
                title={activeSlide.title}
                lines={SEMINAR_HERO_MOBILE_LINES[activeSlide.title]}
              />
            ) : (
              <h1 id="seminars-hero-title" className="seminars-hero__title">
                <T>{activeSlide.title}</T>
              </h1>
            )}
            <p className="seminars-hero__body">
              <T>{activeSlide.body}</T>
            </p>
          </div>
          <div className="seminars-hero__actions">
            <Button href={activeSlide.ctaHref}>
              {activeSlide.cta}
            </Button>
          </div>
        </div>

        <div className="seminars-hero__controls">
          <div className="seminars-hero__pagination" role="tablist" aria-label={tr(locale, "Hero slides")}>
            {seminarHeroSlides.map((slide, index) => (
              <button
                key={slide.title}
                type="button"
                role="tab"
                aria-selected={index === activeIndex}
                aria-label={`${tr(locale, "Slide")} ${index + 1}`}
                className={["seminars-hero__dot", index === activeIndex ? "is-active" : ""]
                  .filter(Boolean)
                  .join(" ")}
                onClick={() => setActiveIndex(index)}
              />
            ))}
          </div>

          <div className="seminars-hero__arrows">
            <button
              type="button"
              className="seminars-hero__arrow seminars-hero__arrow--prev"
              onClick={handlePrev}
              disabled={isFirst}
              aria-label={tr(locale, "Previous slide")}
            >
              <Image src="/assets/icons/seminars/arrow-left.svg" alt="" width={20} height={20} />
            </button>
            <button
              type="button"
              className="seminars-hero__arrow seminars-hero__arrow--next"
              onClick={handleNext}
              disabled={isLast}
              aria-label={tr(locale, "Next slide")}
            >
              <Image src="/assets/icons/seminars/arrow-right.svg" alt="" width={20} height={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
