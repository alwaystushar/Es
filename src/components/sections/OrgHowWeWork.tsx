"use client";

import { orgProcessIntro, orgProcessSteps } from "@/data/organization";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { RevealLines } from "@/components/animation/RevealLines";
import { DisplayTitleLines } from "@/components/ui/DisplayTitleLines";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { MQ_PHONE } from "@/lib/breakpoints";
import { T } from "@/i18n/locale";

export function OrgHowWeWork() {
  const isPhone = useMediaQuery(MQ_PHONE);

  return (
    <section className="org-process" aria-labelledby="org-process-title">
      <div className="section-container">
        <div className="org-process__intro">
          <Eyebrow>How We Work with You</Eyebrow>
          {isPhone ? (
            <DisplayTitleLines
              as="h2"
              id="org-process-title"
              className="section-title org-process__title org-process__title--lines"
              title={orgProcessIntro.title}
              lines={orgProcessIntro.titleLines}
            />
          ) : (
            <RevealLines id="org-process-title" as="h2" className="section-title org-process__title">
              {orgProcessIntro.title}
            </RevealLines>
          )}
        </div>

        <div className="org-process__list">
          {orgProcessSteps.map((item) => (
            <article key={item.step} className="org-process__card">
              <span className="org-process__step" aria-hidden="true">
                {item.step}
              </span>
              <div className="org-process__copy">
                <h3>
                  <T>{item.title}</T>
                </h3>
                <p>
                  <T>{item.description}</T>
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="org-process__action">
          <Button href="/programs" variant="outline">
            View all programs
          </Button>
        </div>
      </div>
    </section>
  );
}