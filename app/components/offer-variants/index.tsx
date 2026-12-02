import type { OfferPhoto } from "../ro-page/hero/offer-photos";
import { langPath, variants, type Lang } from "./data";
import styles from "./offer-variants.module.css";

/*
 * The working page of the dialog's phone titles: for each variant of
 * data.ts the dialog as a phone shows it, in the three languages side by
 * side. Each is a frame of a phone's width (390 × 664, what an iPhone leaves
 * between Safari's bars) holding the frame page of its language, so that the
 * phone's stylesheet applies on any screen. On a phone the frames stand one
 * under another, each as wide as the screen, and a link opens each alone.
 * Not part of the site: see app/(ro)/offer-variants.
 */

const langs: readonly { lang: Lang; label: string }[] = [
  { lang: "ro", label: "RO" },
  { lang: "ru", label: "RU" },
  { lang: "en", label: "EN" },
];

const photoName: Record<OfferPhoto, string> = { living: "ENSO LIVING", city: "ENSO CITY" };

export default function OfferVariants({ photo }: { photo: OfferPhoto }) {
  const other: OfferPhoto = photo === "living" ? "city" : "living";

  return (
    <main className={styles.page}>
      <div className={styles.top}>
        <p className={styles.topTitle}>Окно «PDF» на телефоне: заголовок</p>
        <p className={styles.topNote}>
          Первым — окно как сейчас на сайте, вторым — заголовок как в Figma:
          так он теперь стоит в окне локально (выбран 2 декабря). Ниже — пять
          вариантов, из которых выбирали: 1–4 и 5, правка от 1 декабря. Слова
          везде те же, меняются только размер, толщина, регистр и строки.
          Варианты 1–5 — моё решение, не Figma. Каждое окно показано так, как
          его видит айфон между панелями Safari (390 × 664). Сейчас за окном
          слайд {photoName[photo]}.
        </p>
        <nav className={styles.topLinks} aria-label="Варианты">
          {variants.map(({ id, title }) => (
            <a key={id} href={`#${id}`}>
              {title}
            </a>
          ))}
          <a href={`/offer-variants?photo=${other}`}>Показать со слайдом {photoName[other]}</a>
        </nav>
      </div>

      {variants.map(({ id, title, note }) => (
        <section key={id} id={id} className={styles.variant}>
          <div className={styles.tag}>
            <strong>{title}</strong>
            <span>{note}</span>
          </div>
          <div className={styles.frames}>
            {langs.map(({ lang, label }) => {
              const src = `${langPath[lang]}/offer-variants/frame?v=${id}&photo=${photo}`;
              return (
                <figure key={lang} className={styles.phone}>
                  <figcaption>
                    {label}
                    <a href={src} target="_blank" rel="noreferrer">
                      открыть отдельно
                    </a>
                  </figcaption>
                  <iframe
                    className={styles.screen}
                    src={src}
                    title={`${title} · ${label}`}
                    loading="lazy"
                  />
                </figure>
              );
            })}
          </div>
        </section>
      ))}
    </main>
  );
}
