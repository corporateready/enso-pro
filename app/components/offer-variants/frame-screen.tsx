/*
 * What makes a frame of the variants page a phone's screen, set ahead of the
 * dialog: no scrollbar on <html> and no gutter kept for one, so the page is
 * drawn on its whole width, and the dev server's badge off it. Then, as
 * components/page-scale.ts does for the site, the browser lays the page out
 * once and <html>'s style is touched. Where scrollbars are always visible,
 * Chrome kept a scrollbar's 15 off 100vw from the time it first worked out
 * <html>'s style, when the site's scrollbar-gutter: stable still held: most
 * frames came out at 375 / 390 of their size and a few at 390 / 390, so the
 * languages of one variant differed (the client, 2026-12-02: "why is the
 * form a different size in different languages?"). Scrollbars take no room,
 * as on a phone: in such a Chrome the dialog's overlay, which scrolls when
 * the card is taller than the screen, put its own 15 inside the frame, and
 * the narrower card broke the title into a line more. A server component:
 * the script runs as the page is read, right after the style it depends on.
 */
const settleFrameScale = `(function(){var h=document.documentElement;h.offsetWidth;h.style.setProperty("--frame-settled","1")})()`;

export default function FrameScreen() {
  return (
    <>
      <style>
        {"html{overflow:hidden;scrollbar-gutter:auto}*{scrollbar-width:none}nextjs-portal{display:none}"}
      </style>
      <script dangerouslySetInnerHTML={{ __html: settleFrameScale }} />
    </>
  );
}
