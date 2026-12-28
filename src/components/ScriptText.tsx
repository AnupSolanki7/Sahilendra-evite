// A serif ampersand stays legible between two calligraphic names.
export default function ScriptText({ text }: { text: string }) {
  return text.split(/(&)/).map((piece, i) =>
    piece === "&" ? <span key={i} className="join">&amp;</span> : piece
  );
}
