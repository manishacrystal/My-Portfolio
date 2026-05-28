"use client";

import { useEffect, useState } from "react";

export function useTyping(words: string[]) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex] ?? "";
    const doneTyping = !deleting && text === current;
    const doneDeleting = deleting && text === "";

    const timeout = window.setTimeout(
      () => {
        if (doneTyping) {
          setDeleting(true);
          return;
        }
        if (doneDeleting) {
          setDeleting(false);
          setWordIndex((index) => (index + 1) % words.length);
          return;
        }
        setText(current.slice(0, text.length + (deleting ? -1 : 1)));
      },
      doneTyping ? 1300 : deleting ? 32 : 62,
    );

    return () => window.clearTimeout(timeout);
  }, [deleting, text, wordIndex, words]);

  return text;
}
