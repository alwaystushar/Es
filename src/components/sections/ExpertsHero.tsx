/* eslint-disable @next/next/no-img-element */
import { Button } from "@/components/ui/Button";
import { RevealLines } from "@/components/animation/RevealLines";
import { T } from "@/i18n/locale";

export function ExpertsHero() {
  return (
    <section className="experts-hero" data-header-tone="light" aria-labelledby="experts-hero-title">
      <div className="experts-hero__bg" aria-hidden="true">
        <img className="experts-hero__wash" src="/assets/images/experts/hero-bg.svg" alt="" />
      </div>

      <div className="experts-hero__dots" aria-hidden="true">
        <img src="/assets/images/experts/hero-dots.svg" alt="" />
      </div>

      <div className="experts-hero__layout section-container">
        <RevealLines id="experts-hero-title" as="h1" className="experts-hero__title" playOnMount>
          Practitioner expertise at the heart of learning
        </RevealLines>

        <div className="experts-hero__aside">
          <p className="experts-hero__body">
            <T>Our experts combine specialist knowledge with professional practice to create learning experiences grounded in real workplace challenges.</T>
          </p>
          <div className="experts-hero__actions">
            <Button variant="white" href="/programs">
              Explore Programs
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
