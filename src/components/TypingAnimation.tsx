import React from "react";
import { motion } from "framer-motion";

export const TypingAnimation = ({ text, className, delay = 0, speed = 0.04 }: { text: string, className?: string, delay?: number, speed?: number }) => {
  const words = text.split(" ");
  let charCount = 0;
  
  return (
    <span className={`inline-block ${className}`}>
      {words.map((word, wordIndex) => {
        const wordChars = word.split("");
        const element = (
          <span key={wordIndex} className="inline-block">
            {wordChars.map((char, charIndex) => {
              const totalIndex = charCount + charIndex;
              return (
                <motion.span
                  key={totalIndex}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: false }}
                  transition={{
                    duration: 0.01,
                    delay: delay + totalIndex * speed,
                    ease: "linear"
                  }}
                  className="inline-block whitespace-pre"
                >
                  {char}
                </motion.span>
              );
            })}
            {wordIndex < words.length - 1 && (
              <motion.span
                key={`space-${wordIndex}`}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: false }}
                transition={{
                  duration: 0.01,
                  delay: delay + (charCount + wordChars.length) * speed,
                  ease: "linear"
                }}
                className="inline-block whitespace-pre"
              >
                {" "}
              </motion.span>
            )}
          </span>
        );
        charCount += wordChars.length + 1;
        return element;
      })}
    </span>
  );
};
