import type { AnchorHTMLAttributes } from "react";
import { Icon } from "./icon";

type ExternalLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
};

/** Opens in a new tab with safe rel and a screen-reader hint. */
export function ExternalLink({
  href,
  children,
  className,
  ...rest
}: ExternalLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      {...rest}
    >
      {children}
      <Icon name="external" className="h-4 w-4 shrink-0" />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}
