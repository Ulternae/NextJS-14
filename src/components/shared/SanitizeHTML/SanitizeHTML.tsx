import { createElement, HTMLAttributes } from "react"
import sanitize from "sanitize-html"

type SanitizeHTMLProps = {
  tag: string;
  children: string
} & HTMLAttributes<HTMLElement>

const SanitizeHTML = ({ tag, children, ...rest }: SanitizeHTMLProps) => {
  const sanitizedHTML = sanitize(children, {
    allowedTags: ["b", "i", "em", "strong", "a", "ul", "ol", "li", "br", "span", "div"],
  });

  return createElement(
    tag,
    {...rest},
    sanitizedHTML,
  )

}

export { SanitizeHTML };