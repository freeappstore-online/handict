/**
 * Renders pinyin text with each syllable coloured by its tone.
 * Detects tone from the diacritic on the vowel.
 */

const TONE_1 = /[āēīōūǖ]/;
const TONE_2 = /[áéíóúǘ]/;
const TONE_3 = /[ǎěǐǒǔǚ]/;
const TONE_4 = /[àèìòùǜ]/;

function toneClass(syllable: string): string {
  if (TONE_1.test(syllable)) return "tone-1";
  if (TONE_2.test(syllable)) return "tone-2";
  if (TONE_3.test(syllable)) return "tone-3";
  if (TONE_4.test(syllable)) return "tone-4";
  return "tone-neutral";
}

interface Props {
  pinyin: string;
}

export function ToneText({ pinyin }: Props) {
  // Split on spaces but keep them
  const parts = pinyin.split(/(\s+)/);
  return (
    <>
      {parts.map((part, i) =>
        /^\s+$/.test(part) ? (
          <span key={i}>{part}</span>
        ) : (
          <span key={i} className={toneClass(part)}>
            {part}
          </span>
        )
      )}
    </>
  );
}
