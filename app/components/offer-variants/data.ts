/*
 * The titles proposed for the "PDF and offer" dialog on a phone, for the
 * client to choose from (asked 2026-12-02: "four variants of the text for
 * the phone"; then "show what is on the site as now, and the local one as
 * the fifth"; then, of them all, "take it from Figma"). "site" is the dialog
 * as the live site has it (main 9d9ed5d, site-modal.module.css); "local"
 * is the dialog the dev server has now, with Figma's title; 1 to 4 are the
 * new ones and 5, "big", the large title of 2026-12-01, in the card as it
 * then was (v5-modal.module.css). The words are the dialog's own in every
 * variant: only their size, weight, case and lines change. The notes are
 * the client's, in Russian. Not part of the site: see
 * app/(ro)/offer-variants.
 */

import type { OfferPhoto } from "../ro-page/hero/offer-photos";

export type Lang = "ro" | "ru" | "en";

export const variantIds = ["site", "local", "b", "c", "d", "e", "big"] as const;
export type VariantId = (typeof variantIds)[number];
export type NewVariantId = Exclude<VariantId, "site" | "local" | "big">;

export const variants: readonly {
  id: VariantId;
  title: string;
  note: string;
}[] = [
  {
    id: "site",
    title: "Сейчас на сайте",
    note: "Как сейчас на живом сайте: три строки размера 20, первые две короче третьей, справа от них пустоты — то, что вы просили поправить.",
  },
  {
    id: "local",
    title: "Как в Figma (стоит в окне локально)",
    note: "Как в макете Figma: заглавные одного размера по левому краю, строки разбиты как там. Размер подогнан под наши поля: в Figma 26 при полях шириной 348, у нас 23,7 при 326. Русского текста в Figma нет — у него тот же размер и свои три строки.",
  },
  {
    id: "b",
    title: "1 · Тонкие крупные строки",
    note: "Строки как в варианте 5, но крупные — тонким начертанием, а мелкая — жирным. Легче и спокойнее, как в буклетах недвижимости. Высота окна как в варианте 5.",
  },
  {
    id: "c",
    title: "2 · Строчные внизу",
    note: "Крупные строки как в варианте 5, а «și o ofertă în câteva minute» — строчными буквами обычной толщины. Главное — PDF, а предложение читается как продолжение фразы. Высота окна как в варианте 5.",
  },
  {
    id: "d",
    title: "3 · По центру, размер 20",
    note: "Размер 20, как на сайте сейчас, но все строки по центру и разбиты по смыслу. По бокам остаются поля, но ровные с обеих сторон. Окно ниже, чем в варианте 5, примерно на 29 px.",
  },
  {
    id: "e",
    title: "4 · Крупно только PDF",
    note: "По центру: «PREZENTAREA PDF» крупно во всю ширину, над ним и под ним — строки размера 20. Акцент на том, что человек получит. Окно ниже, чем в варианте 5, примерно на 14 px.",
  },
  {
    id: "big",
    title: "5 · Крупный заголовок (правка от 1 декабря)",
    note: "Стоял в окне локально до выбора Figma, на сайт не заливался: две крупные строки капсом и третья помельче, каждая ровно во всю ширину полей.",
  },
];

/* the lines of variants 1 to 4, top to bottom */
export const titleLines: Record<NewVariantId, Record<Lang, readonly string[]>> = {
  b: {
    ro: ["PRIMEȘTE INSTANT", "PREZENTAREA PDF", "ȘI O OFERTĂ ÎN CÂTEVA MINUTE"],
    ru: ["PDF-ПРЕЗЕНТАЦИЯ —", "СРАЗУ, ПРЕДЛОЖЕНИЕ", "ЗА НЕСКОЛЬКО МИНУТ"],
    en: ["GET YOUR INSTANT", "PDF PRESENTATION", "AND AN OFFER IN MINUTES"],
  },
  c: {
    ro: ["PRIMEȘTE INSTANT", "PREZENTAREA PDF", "și o ofertă în câteva minute"],
    ru: ["PDF-ПРЕЗЕНТАЦИЯ —", "СРАЗУ, ПРЕДЛОЖЕНИЕ", "за несколько минут"],
    en: ["GET YOUR INSTANT", "PDF PRESENTATION", "and an offer in minutes"],
  },
  d: {
    ro: ["PRIMEȘTE INSTANT", "PREZENTAREA PDF ȘI O OFERTĂ", "ÎN CÂTEVA MINUTE"],
    ru: ["PDF-ПРЕЗЕНТАЦИЯ —", "СРАЗУ, ПРЕДЛОЖЕНИЕ", "ЗА НЕСКОЛЬКО МИНУТ"],
    en: ["GET YOUR INSTANT", "PDF PRESENTATION", "AND AN OFFER IN MINUTES"],
  },
  e: {
    ro: ["PRIMEȘTE INSTANT", "PREZENTAREA PDF", "ȘI O OFERTĂ ÎN CÂTEVA MINUTE"],
    ru: ["PDF-ПРЕЗЕНТАЦИЯ —", "СРАЗУ, ПРЕДЛОЖЕНИЕ", "ЗА НЕСКОЛЬКО МИНУТ"],
    en: ["GET YOUR INSTANT", "PDF PRESENTATION", "AND AN OFFER IN MINUTES"],
  },
};

/* the rest of the dialog's words, as in its three components */
export const dialogText: Record<
  Lang,
  { close: string; nameLabel: string; name: string; phoneLabel: string; button: string }
> = {
  ro: {
    close: "Închide formularul",
    nameLabel: "Nume și prenume",
    name: "Nume, Prenume",
    phoneLabel: "Număr de telefon",
    button: "Trimite-mi oferta și prezentarea",
  },
  ru: {
    close: "Закрыть форму",
    nameLabel: "Имя и фамилия",
    name: "Имя, фамилия",
    phoneLabel: "Номер телефона",
    button: "Получить предложение и PDF",
  },
  en: {
    close: "Close form",
    nameLabel: "Full Name",
    name: "Full Name",
    phoneLabel: "Phone number",
    button: "Send me the offer and presentation",
  },
};

/* the phone picture of the slide behind the dimmed page */
export const slideSrc: Record<OfferPhoto, string> = {
  city: "/hero-slide-2.webp",
  living: "/hero-build-first.webp",
};

export const langPath: Record<Lang, string> = { ro: "", ru: "/ru", en: "/en" };

/* ?v= and ?photo= of a frame's address, checked */
export function frameParams(query: Record<string, string | string[] | undefined>): {
  v: VariantId;
  photo: OfferPhoto;
} {
  const v = variantIds.find((id) => id === query.v) ?? "site";
  const photo: OfferPhoto = query.photo === "city" ? "city" : "living";
  return { v, photo };
}
