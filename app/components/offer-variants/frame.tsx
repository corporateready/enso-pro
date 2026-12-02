"use client";

import { Fragment } from "react";
import Image from "next/image";

import m from "../ro-page/hero/offer-modal.module.css";
import { offerPhotoSrc, type OfferPhoto } from "../ro-page/hero/offer-photos";
import { dialogText, slideSrc, titleLines, type Lang, type VariantId } from "./data";
import f from "./frame.module.css";
import site from "./site-modal.module.css";
import t from "./titles.module.css";
import v5 from "./v5-modal.module.css";

/*
 * The "PDF and offer" dialog as a phone shows it, open over its slide, with
 * one of the titles of data.ts. The card is the dialog's own: its photo,
 * fields and button (ro-page/hero/offer-modal.tsx); only the title differs,
 * and nothing is sent. "site" draws the dialog as the live site has it,
 * with the live stylesheet (site-modal.module.css); "local" with the
 * dialog's own stylesheet, as the dev server has it; 1 to 5 with the
 * stylesheet the dialog had when they were drawn (v5-modal.module.css).
 * Each frame of the variants page (index.tsx) is one of these, on a page of
 * its own so that the phone's stylesheet and the language's Inter apply.
 */

/* "site": the title as the live site sets it (main 9d9ed5d) */
function siteTitle(lang: Lang) {
  const [a, b, c, d] =
    lang === "ru"
      ? ["PDF-ПРЕЗЕНТАЦИЯ —", "СРАЗУ,", "ПРЕДЛОЖЕНИЕ", "ЗА НЕСКОЛЬКО МИНУТ"]
      : lang === "en"
        ? ["GET YOUR INSTANT", "PDF PRESENTATION", "AND AN OFFER", "IN MINUTES"]
        : ["PRIMEȘTE INSTANT", "PREZENTAREA PDF", "ȘI O OFERTĂ", "ÎN CÂTEVA MINUTE"];

  return (
    <>
      <span>{a}</span> <span>{b}</span> <span>{c}</span> <span>{d}</span>
    </>
  );
}

/* the Russian title with its phone breaks, in "local" and in 5 alike */
function russianTitle(phoneBreak: string) {
  return (
    <>
      <span>PDF-ПРЕЗЕНТАЦИЯ —</span>
      <br className={phoneBreak} /> <span>СРАЗУ,</span> <span>ПРЕДЛОЖЕНИЕ</span>
      <br className={phoneBreak} /> <span>ЗА НЕСКОЛЬКО МИНУТ</span>
    </>
  );
}

/* "local": the dialog's own title on the dev server, Figma's lines, as its
   three components set it */
function figmaTitle(lang: Lang) {
  if (lang === "ru") return russianTitle(m.phoneBreak);

  const [a, b, c, d, e] =
    lang === "en"
      ? ["GET YOUR INSTANT", "PDF PRESENTATION", "AND", "AN OFFER", "IN MINUTES"]
      : ["PRIMEȘTE INSTANT", "PREZENTAREA PDF", "ȘI O", "OFERTĂ", "ÎN CÂTEVA MINUTE"];

  return (
    <>
      <span>{a}</span>
      <br className={m.phoneBreak} /> <span>{b}</span>{" "}
      <span>
        {c}
        <br className={m.phoneBreak} /> {d}
      </span>{" "}
      <span>{e}</span>
    </>
  );
}

/* 5, "big": the large title of 2026-12-01, as the components then set it */
function bigTitle(lang: Lang) {
  if (lang === "ru") return russianTitle(v5.phoneBreak);

  const [lead, rest] =
    lang === "en"
      ? [
          ["GET YOUR INSTANT", "PDF PRESENTATION"],
          ["AND AN OFFER", "IN MINUTES"],
        ]
      : [
          ["PRIMEȘTE INSTANT", "PREZENTAREA PDF"],
          ["ȘI O OFERTĂ", "ÎN CÂTEVA MINUTE"],
        ];

  return (
    <>
      <span className={v5.titleLead}>
        <span>{lead[0]}</span> <span>{lead[1]}</span>
      </span>{" "}
      <span className={v5.titleRest}>
        <span>{rest[0]}</span> <span>{rest[1]}</span>
      </span>
    </>
  );
}

export default function OfferVariantFrame({
  lang,
  v,
  photo,
}: {
  lang: Lang;
  v: VariantId;
  photo: OfferPhoto;
}) {
  const text = dialogText[lang];
  const titleId = `offer-modal-title-${lang}`;
  // the live stylesheet for the site's dialog, the dialog's own for the
  // dev server's, the one they were drawn in for 1 to 5
  const k = v === "site" ? site : v === "local" ? m : v5;

  return (
    <div className={f.frame}>
      {/* the page itself is set as a phone's screen by frame-screen.tsx,
          which the routes put ahead of this */}
      <Image
        className={f.slide}
        src={slideSrc[photo]}
        alt=""
        fill
        sizes="100vw"
        loading="eager"
        unoptimized
      />

      <div className={k.overlay} data-ready="">
        <section
          className={k.dialog}
          data-photo={photo}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
        >
          <button className={k.closeButton} type="button" aria-label={text.close}>
            <span />
            <span />
          </button>

          <div className={k.media} aria-hidden="true">
            <Image
              className={k.photo}
              src={offerPhotoSrc[photo]}
              width={1200}
              height={1200}
              alt=""
              loading="eager"
              unoptimized
            />
          </div>

          <div className={k.body}>
            {v === "site" ? (
              <h2 id={titleId} className={site.title}>
                {siteTitle(lang)}
              </h2>
            ) : v === "local" ? (
              <h2 id={titleId} className={m.title}>
                {figmaTitle(lang)}
              </h2>
            ) : v === "big" ? (
              <h2 id={titleId} className={v5.title}>
                {bigTitle(lang)}
              </h2>
            ) : (
              <h2 id={titleId} className={`${t.title} ${t[`${v}_${lang}`]}`}>
                {titleLines[v][lang].map((line, i) => (
                  <Fragment key={line}>
                    {i > 0 && " "}
                    <span>{line}</span>
                  </Fragment>
                ))}
              </h2>
            )}

            <form className={k.form} onSubmit={(event) => event.preventDefault()}>
              <label className={k.visuallyHidden} htmlFor={`v-name-${lang}`}>
                {text.nameLabel}
              </label>
              <input
                id={`v-name-${lang}`}
                className={k.input}
                type="text"
                placeholder={text.name}
              />

              <label className={k.visuallyHidden} htmlFor={`v-email-${lang}`}>
                E-mail
              </label>
              <input
                id={`v-email-${lang}`}
                className={k.input}
                type="email"
                placeholder="E-mail"
              />

              <label className={k.visuallyHidden} htmlFor={`v-phone-${lang}`}>
                {text.phoneLabel}
              </label>
              <div className={k.phoneField}>
                <span className={k.countryFlag} aria-hidden="true">
                  <Image src="/flag-ro.png" width={72} height={72} alt="" unoptimized />
                </span>
                <input
                  id={`v-phone-${lang}`}
                  className={k.phoneInput}
                  type="tel"
                  placeholder="+40"
                />
              </div>

              <button className={k.submitButton} type="submit">
                {text.button}
              </button>
            </form>
          </div>
        </section>
      </div>
    </div>
  );
}
