"use client";

import React, { useState, useEffect } from "react";

interface TypingAnimationProps {
  strings: string[];
  typeSpeed?: number;
  backSpeed?: number;
  delayBetween?: number;
}

export function TypingAnimation({
  strings,
  typeSpeed = 70,
  backSpeed = 35,
  delayBetween = 2000,
}: TypingAnimationProps) {
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopIndex, setLoopIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const activeString = strings[loopIndex % strings.length];

    if (!isDeleting) {
      if (charIndex < activeString.length) {
        const timeout = setTimeout(() => {
          setCurrentText((prev) => prev + activeString.charAt(charIndex));
          setCharIndex((prev) => prev + 1);
        }, typeSpeed);
        return () => clearTimeout(timeout);
      } else {
        const timeout = setTimeout(() => {
          setIsDeleting(true);
        }, delayBetween);
        return () => clearTimeout(timeout);
      }
    } else {
      if (charIndex > 0) {
        const timeout = setTimeout(() => {
          setCurrentText((prev) => prev.slice(0, -1));
          setCharIndex((prev) => prev - 1);
        }, backSpeed);
        return () => clearTimeout(timeout);
      } else {
        setIsDeleting(false);
        setLoopIndex((prev) => prev + 1);
      }
    }
  }, [charIndex, isDeleting, loopIndex, strings, typeSpeed, backSpeed, delayBetween]);

  return (
    <span className="inline-flex items-center min-h-[1.5em]">
      <span className="bg-gradient-to-r from-indigo-500 via-indigo-600 to-purple-600 bg-clip-text text-transparent dark:from-indigo-400 dark:via-indigo-400 dark:to-purple-400 font-bold">
        {currentText}
      </span>
      <span className="ml-1 w-[2.5px] h-[1.1em] bg-indigo-500 dark:bg-indigo-400 animate-pulse" />
    </span>
  );
}
