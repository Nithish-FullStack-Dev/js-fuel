export function WordReveal({ text }: { text: string }) {
  return <p className="word-reveal" aria-label={text}>{text.split(" ").map((word, i) => <span className="word-reveal__word" aria-hidden="true" key={i}>{word}{" "}</span>)}</p>;
}
