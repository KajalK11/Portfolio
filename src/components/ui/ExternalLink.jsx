import { getExternalLinkProps } from "../../utils/linkProps";

/**
 * Accessible anchor for external profiles and mailto/tel links.
 */
export default function ExternalLink({
  href,
  children,
  className = "",
  ariaLabel,
  "aria-label": ariaLabelProp,
  openExternalInNewTab = true,
  ...props
}) {
  const isHttp = href?.startsWith("http://") || href?.startsWith("https://");
  const linkProps =
    isHttp && openExternalInNewTab ? getExternalLinkProps(href) : {};
  const label = ariaLabelProp ?? ariaLabel;

  return (
    <a
      href={href}
      className={className}
      aria-label={label}
      {...linkProps}
      {...props}
    >
      {children}
    </a>
  );
}
