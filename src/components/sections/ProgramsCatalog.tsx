"use client";

import { useMemo, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { programCatalog, programFilters, programSubjectAreas } from "@/data/programs";
import { Button } from "@/components/ui/Button";
import { CustomSelect } from "@/components/ui/CustomSelect";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Icon } from "@/components/ui/Icon";
import { ProgramListCard } from "@/components/ui/ProgramListCard";
import { RevealLines } from "@/components/animation/RevealLines";
import { DisplayTitleLines } from "@/components/ui/DisplayTitleLines";
import { T, tr, useLocale } from "@/i18n/locale";
import { useDocumentDirection } from "@/hooks/useDocumentDirection";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { MQ_PHONE } from "@/lib/breakpoints";
import "swiper/css";

const PROGRAMS_TITLE = "Find Your Next Program";
const PROGRAMS_MOBILE_LINES = ["Find Your Next", "Program"] as const;
const PROGRAMS_PAGE_SIZE = 6;

const subjectOptions = programSubjectAreas.map((label) => ({
  value: label,
  label,
}));

export function ProgramsCatalog() {
  const { locale } = useLocale();
  const [filter, setFilter] = useState<(typeof programFilters)[number]>("All Programs");
  const [subject, setSubject] = useState<(typeof programSubjectAreas)[number]>("All Subject Areas");
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(PROGRAMS_PAGE_SIZE);
  const direction = useDocumentDirection();
  const isPhone = useMediaQuery(MQ_PHONE);

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return programCatalog.filter((program) => {
      const matchesFilter =
        filter === "All Programs" ||
        (filter === "Public Programs" && program.badge.toLowerCase().includes("public")) ||
        (filter === "Exclusive to ES Learning" &&
          program.badge.toLowerCase().includes("exclusive")) ||
        (filter === "Supported by Hadaf" && program.badge.toLowerCase().includes("hadaf")) ||
        program.badge === filter;
      const matchesSubject = subject === "All Subject Areas" || program.category === subject;
      const matchesQuery =
        needle === "" ||
        program.title.toLowerCase().includes(needle) ||
        program.description.toLowerCase().includes(needle) ||
        program.category.toLowerCase().includes(needle);
      return matchesFilter && matchesSubject && matchesQuery;
    });
  }, [filter, query, subject]);

  const shown = visible.slice(0, limit);
  const canLoadMore = limit < visible.length;

  const resetPaging = () => setLimit(PROGRAMS_PAGE_SIZE);

  const filterChips = programFilters.map((item) => (
    <button
      key={item}
      type="button"
      role="tab"
      aria-selected={filter === item}
      className={["programs-catalog__chip", filter === item ? "is-active" : ""].filter(Boolean).join(" ")}
      onClick={() => {
        setFilter(item);
        resetPaging();
      }}
    >
      <T>{item}</T>
    </button>
  ));

  return (
    <section className="programs-catalog" aria-labelledby="programs-catalog-title">
      <div className="programs-catalog__wash" aria-hidden="true" />
      <div className="section-container">
        <div className="programs-catalog__intro">
          <Eyebrow>Training Programs</Eyebrow>
          {isPhone ? (
            <DisplayTitleLines
              as="h1"
              id="programs-catalog-title"
              className="programs-catalog__title programs-catalog__title--lines"
              title={PROGRAMS_TITLE}
              lines={PROGRAMS_MOBILE_LINES}
            />
          ) : (
            <RevealLines id="programs-catalog-title" as="h1" className="programs-catalog__title" playOnMount>
              {PROGRAMS_TITLE}
            </RevealLines>
          )}
        </div>

        <div className="programs-catalog__search">
          <label className="programs-catalog__field">
            <Icon src="/assets/icons/search.svg" width={24} height={24} className="catalog-search-icon" />
            <span className="sr-only">
              <T>Find your perfect course.</T>
            </span>
            <input
              type="search"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                resetPaging();
              }}
              placeholder={tr(locale, "Find your perfect course.")}
            />
          </label>
          <CustomSelect
            value={subject}
            options={subjectOptions}
            placeholder="All Subject Areas"
            ariaLabel="All Subject Areas"
            className="programs-catalog__subject-select"
            onChange={(value) => {
              setSubject(value as (typeof programSubjectAreas)[number]);
              resetPaging();
            }}
          />
        </div>

        {isPhone ? (
          <div className="programs-catalog__filters-track" role="tablist" aria-label={tr(locale, "Program filters")}>
            <Swiper
              key={direction}
              className="programs-catalog-filters-swiper"
              slidesPerView="auto"
              spaceBetween={8}
              dir={direction}
              watchOverflow
            >
              {programFilters.map((item) => (
                <SwiperSlide key={item} className="programs-catalog-filters-swiper__slide">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={filter === item}
                    className={["programs-catalog__chip", filter === item ? "is-active" : ""].filter(Boolean).join(" ")}
                    onClick={() => {
                      setFilter(item);
                      resetPaging();
                    }}
                  >
                    <T>{item}</T>
                  </button>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        ) : (
          <div className="programs-catalog__filters" role="tablist" aria-label={tr(locale, "Program filters")}>
            {filterChips}
          </div>
        )}

        <div className="programs-catalog__grid">
          {shown.map((program) => (
            <ProgramListCard key={program.slug} program={program} />
          ))}
        </div>

        {visible.length === 0 ? (
          <p className="programs-catalog__empty">
            <T>No programs match your search. Try adjusting the filters.</T>
          </p>
        ) : null}

        {canLoadMore ? (
          <div className="programs-catalog__more">
            <Button type="button" onClick={() => setLimit((value) => value + PROGRAMS_PAGE_SIZE)}>
              Load More Programs
            </Button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
