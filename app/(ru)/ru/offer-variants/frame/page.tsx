import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { frameParams } from "../../../../components/offer-variants/data";
import OfferVariantFrame from "../../../../components/offer-variants/frame";
import FrameScreen from "../../../../components/offer-variants/frame-screen";

export const metadata: Metadata = {
  title: "ENSO · PDF (ru)",
  robots: { index: false, follow: false },
};

// One frame of app/(ro)/offer-variants: the dialog with the title ?v= over
// the slide ?photo=, in the Russian page's own document. Dev server only.
export default async function RussianOfferVariantFrame({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  if (process.env.NODE_ENV === "production") notFound();

  const { v, photo } = frameParams(await searchParams);
  return (
    <>
      <FrameScreen />
      <OfferVariantFrame lang="ru" v={v} photo={photo} />
    </>
  );
}
