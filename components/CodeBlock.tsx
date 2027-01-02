import clsx from "clsx";

import { type BundledLanguage, highlight } from "@/lib/shiki";

export async function CodeBlock(props: {
  code: string;
  lang: BundledLanguage;
  className?: string;
}) {
  const { code, lang, className } = props;
  const html = await highlight(code, lang);
  return (
    <div
      className={clsx(
        "[--code-background:transparent] [&_.highlighted]:inline-block [&_.highlighted]:w-full [&_.highlighted]:bg-linear-to-r [&_.highlighted]:from-(--primary-4) [&_.highlighted]:to-transparent",
        className,
      )}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
