import type { Metadata } from "next";
import { notFound } from "next/navigation";

import OfferVariants from "../../components/offer-variants";
import { frameParams } from "../../components/offer-variants/data";

export const metadata: Metadata = {
  title: "ENSO · fereastra PDF, variante",
  robots: { index: false, follow: false },
};

// Titles for the "PDF and offer" dialog on a phone, for the client to
// choose from (?photo=city puts ENSO CITY's slide behind). A working page:
// it is there on the dev server only, a 404 in a build.
export default async function OfferVariantsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  if (process.env.NODE_ENV === "production") notFound();

  const { photo } = frameParams(await searchParams);
  return <OfferVariants photo={photo} />;
}
