import { useEffect } from "react";

interface Props {
  title: string;
  docTitle?: string; // optional override for document title
}

/** The page title, also the document title. Hidden on phones and tablets, where the dock shows the page; screen readers still get it. */
export function PageHeader({ title, docTitle }: Props) {
  useEffect(() => {
    document.title = `${docTitle ?? title} – HanDict`;
  }, [title, docTitle]);

  return (
    <h1
      className="sr-only focus:outline-none lg:not-sr-only lg:mb-6 lg:block lg:text-2xl lg:font-bold"
      style={{ color: "var(--ink)", fontFamily: '"Fraunces", serif' }}
      tabIndex={-1}
      data-fas-page-heading=""
    >
      {title}
    </h1>
  );
}
