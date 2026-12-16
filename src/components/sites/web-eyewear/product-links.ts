export function getLocalProductHref(href: string) {
  const match = href.match(/\/product\/([^/]+)\/?$/);
  return match ? "/product/" + match[1] + "/" : href;
}
