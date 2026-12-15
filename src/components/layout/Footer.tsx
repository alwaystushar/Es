"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { footerNavPrimary, footerNavSecondary, legalLinks } from "@/data/home";
import { siteConfig } from "@/config/site";
import { Icon } from "@/components/ui/Icon";
import { LocalizedImage, T, tr, useLocale } from "@/i18n/locale";

const socials = [
  { label: "ES Learning on X", href: "https://x.com", icon: "/assets/icons/social-x.svg" },
  { label: "ES Learning on LinkedIn", href: "https://www.linkedin.com", icon: "/assets/icons/social-linkedin.svg" },
  { label: "ES Learning on YouTube", href: "https://www.youtube.com", icon: "/assets/icons/social-youtube.svg" },
  { label: "ES Learning on TikTok", href: "https://www.tiktok.com", icon: "/assets/icons/social-tiktok.svg" },
  { label: "ES Learning on Snapchat", href: "https://www.snapchat.com", icon: "/assets/icons/social-snapchat.svg" },
];

const AUTH_PATHS = new Set(["/signin", "/join"]);

export function Footer() {
  const { locale } = useLocale();
  const pathname = usePathname();

  if (AUTH_PATHS.has(pathname)) return null;

  return (
    <footer className="site-footer" id="footer">
      <div className="section-container">
        <div className="site-footer__main">
          <div className="site-footer__brand">
            <div className="site-footer__brand-lead">
              <Link href="/" aria-label={tr(locale, "ES Learning home")} className="site-footer__logo">
                <Icon src="/assets/logos/logo.svg" width={72} height={72} />
              </Link>
              <p className="site-footer__tagline" aria-label={tr(locale, "From learning to impact you can see")}>
                <span className="loc-en">
                  <span className="site-footer__tagline-line">From learning to</span>
                  <span className="site-footer__tagline-line">impact you can see</span>
                </span>
                <span className="loc-ar">
                  <T>From learning to impact you can see</T>
                </span>
              </p>
            </div>
            <div className="site-footer__certifications">
              <Icon src="/assets/images/footer/badge-iso.svg" alt="ISO 9001" width={55} height={68} />
              <Icon src="/assets/images/footer/badge-iqnet.svg" alt="IQNET" width={58} height={58} />
            </div>
          </div>

          <div className="site-footer__columns">
            <nav className="site-footer__nav" aria-label={tr(locale, "Company")}>
              {footerNavPrimary.map((item) => (
                <Link key={item.label} href={item.href}>
                  <T>{item.label}</T>
                </Link>
              ))}
            </nav>

            <nav className="site-footer__nav" aria-label={tr(locale, "For Organization")}>
              {footerNavSecondary.map((item) => (
                <Link key={item.label} href={item.href}>
                  <T>{item.label}</T>
                </Link>
              ))}
            </nav>

            <div className="site-footer__contact">
              <a href={siteConfig.phoneHref}>{siteConfig.phone}</a>
              <a href={siteConfig.emailHref}>{siteConfig.email}</a>
              <div className="socials">
                {socials.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={tr(locale, item.label)}
                  >
                    <Icon src={item.icon} width={20} height={20} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="site-footer__badges">
          <div className="site-footer__partners">
            <LocalizedImage
              className="license"
              src="/assets/images/footer/tvtc.png"
              alt="Technical and Vocational Training Corporation"
              width={162}
              height={91}
            />
            <LocalizedImage
              className="site-footer__bptrends"
              src="/assets/images/footer/bptrends.png"
              alt="BPTrends"
              width={131}
              height={52}
            />
          </div>
          <div className="payment-badges" aria-label={tr(locale, "Payment methods")}>
            <Icon
              className="payment-badges__item"
              src="/assets/images/footer/badge-visa.svg"
              alt="Visa"
              width={65}
              height={23}
            />
            <Icon
              className="payment-badges__item"
              src="/assets/images/footer/badge-apple-pay.svg"
              alt="Apple Pay"
              width={67}
              height={28}
            />
            <Icon
              className="payment-badges__item"
              src="/assets/images/footer/badge-mada.svg"
              alt="mada"
              width={77}
              height={25}
            />
            <Icon
              className="payment-badges__item payment-badges__item--tamara"
              src="/assets/images/footer/badge-tamara.svg"
              alt="tamara"
              width={97}
              height={19}
            />
            <Icon
              className="payment-badges__item payment-badges__item--tabby"
              src="/assets/images/footer/badge-tabby.svg"
              alt="tabby"
              width={80}
              height={22}
            />
          </div>
        </div>

      </div>

      <div className="site-footer__legal">
        <div className="section-container site-footer__legal-inner">
          <p>
            <T>© ES Learning 2026 All rights reserved.</T>
          </p>
          <nav aria-label={tr(locale, "Legal")}>
            {legalLinks.map((item) => (
              <Link key={item.label} href={item.href}>
                <T>{item.label}</T>
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
