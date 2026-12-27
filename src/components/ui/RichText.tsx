import { Fragment } from "react";

interface RichTextProps {
  /** Plain string where **text** marks a bold segment. */
  text: string;
}

export function RichText({ text }: RichTextProps) {
  const parts = text.split("**");
  return (
    <>
      {parts.map((part, index) =>
        index % 2 === 1 ? (
          <strong key={index}>{part}</strong>
        ) : (
          <Fragment key={index}>{part}</Fragment>
        ),
      )}
    </>
  );
}
