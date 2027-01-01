import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { profile } from "../../data/profile";

interface PageMetaProps {
  title?: string; // leave out for the home page
  description: string;
  noIndex?: boolean;
}

const setAttribute = (selector: string, attribute: string, value: string) =>
  document.head.querySelector(selector)?.setAttribute(attribute, value);

// Updates the tags already in index.html, so each page has exactly one of each.
export default function PageMeta({
  title: pageTitle,
  description,
  noIndex = false,
}: PageMetaProps) {
  const { pathname } = useLocation();
  const title = pageTitle
    ? `${pageTitle} | ${profile.name}`
    : profile.siteTitle;

  useEffect(() => {
    const url = `${profile.siteUrl}${pathname}`;

    document.title = title;
    setAttribute('meta[name="description"]', "content", description);
    setAttribute('link[rel="canonical"]', "href", url);
    setAttribute('meta[property="og:title"]', "content", title);
    setAttribute('meta[property="og:description"]', "content", description);
    setAttribute('meta[property="og:url"]', "content", url);
  }, [title, description, pathname]);

  return noIndex ? <meta name="robots" content="noindex" /> : null;
}
