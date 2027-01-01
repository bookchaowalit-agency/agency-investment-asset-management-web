import { Fragment } from 'react';

// Browsers can split these Thai compounds at a line end (ตัดสิน|ใจ, เงิน|ทุน). Wrap each one so it moves to the next
// line whole. The text stays the same: no added spaces or zero-width characters for a screen reader to meet.
const wholeWords = /(ตัดสินใจ|เงินทุน)/;

export function KeepWords({ text }: Readonly<{ text: string }>) {
  return <>{text.split(wholeWords).map((part, index) => (index % 2 === 1 ? <span className="whole-word" key={index}>{part}</span> : <Fragment key={index}>{part}</Fragment>))}</>;
}
