import { useEffect } from "react";

interface Props {
  title: string;
  docTitle?: string; // optional override for document title
}

/** Simple page header — h1 that also sets the document title. */
export function PageHeader({ title, docTitle }: Props) {
  useEffect(() => {
    document.title = `${docTitle ?? title} – HanDict`;
  }, [title, docTitle]);

  return (
    <h1
      className="text-2xl font-bold mb-6"
      style={{ color: "var(--ink)", fontFamily: '"Fraunces", serif' }}
      tabIndex={-1}
    >
      {title}
    </h1>
  );
}
