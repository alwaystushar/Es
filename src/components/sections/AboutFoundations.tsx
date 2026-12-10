"use client";

import { useState } from "react";
import { aboutFoundations } from "@/data/about";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { RevealLines } from "@/components/animation/RevealLines";
import { LocalizedImage, T } from "@/i18n/locale";

export function AboutFoundations() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="about-foundations" aria-labelledby="about-foundations-title">
      <div className="about-foundations__inner section-container">
        <div className="about-foundations__heading">
          <Eyebrow>What Sets ES Learning Apart?</Eyebrow>
          <RevealLines id="about-foundations-title" as="h2" className="about-foundations__title" playOnMount>
            Four foundations of our learning experience
          </RevealLines>
        </div>

        <div className="about-foundations__content">
          <div className="about-foundations__media">
            {aboutFoundations.map((item, index) => (
              <LocalizedImage
                key={item.title}
                src={item.image}
                alt={item.alt}
                fill
                quality={95}
                sizes="(max-width: 48rem) 100vw, 34rem"
                className={["about-foundations__img", index === activeIndex ? "is-active" : ""].filter(Boolean).join(" ")}
              />
            ))}
          </div>

          <div className="about-foundations__tabs" role="tablist" aria-orientation="vertical">
            {aboutFoundations.map((item, index) => {
              const isActive = index === activeIndex;

              return (
                <div
                  key={item.title}
                  className={["about-foundations__item", isActive ? "is-active" : ""].filter(Boolean).join(" ")}
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-expanded={isActive}
                    className="about-foundations__trigger"
                    onClick={() => setActiveIndex(index)}
                  >
                    <T>{item.title}</T>
                  </button>
                  <div className="about-foundations__panel" aria-hidden={!isActive}>
                    <div className="about-foundations__panel-inner">
                      <p>
                        <T>{item.description}</T>
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
