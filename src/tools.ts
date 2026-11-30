export const slugify = (str: string) =>
  str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');


// True for http(s) links that leave this site
export const isExternalLink = (href: string) => {
  try {
    const url = new URL(href, window.location.href);
    return url.protocol.startsWith('http') && url.origin !== window.location.origin;
  } catch {
    return false;
  }
}

// Spread onto an <a> so external links open in a new tab
export const externalLinkProps = (href: string) =>
  isExternalLink(href) ? {target: '_blank', rel: 'noopener noreferrer'} : {};
