export const metadata = {
  title: "Accessibility",
  description: "How Question Card keeps the match and the score available without relying on color alone.",
};

export default function AccessibilityPage() {
  return (
    <article className="prose">
      <p className="kicker">Accessibility</p>
      <h1>The words carry the result</h1>
      <p>
        A match is written as Exact match or Not a match. The filed line is a sentence, not only a colored bar.
        Tables repeat the same facts as the navy card, so a reader who does not see the chalk styling still gets
        the question, the typed answer, and the result.
      </p>
      <p>
        The dark and light toggle is a button with aria-pressed. Focus outlines stay visible on navy and on chalk.
        A skip link jumps to the main content. Forms use labels, not placeholder-only fields.
      </p>
      <p>
        The chalk handwriting face is a visual extra on the card. The same answer is in ordinary text in the
        attempt table. Motion is limited to the sticky bar. There is no auto-playing media.
      </p>
    </article>
  );
}
