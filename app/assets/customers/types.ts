import type { ImageProps } from "next/image";

import type { ThemeImageProps } from "@/components/ThemeImage";

export type CustomerCompany = {
  logo: {
    adjusted: ThemeImageProps["src"];
    "140x48": ThemeImageProps["src"];
    emblem?: ThemeImageProps["src"];
    /**
     * One-color version (black, white details cut out as holes) for the logo
     * strip, which flattens logos to white in dark mode. Only needed when
     * flattening would erase white details (text in a box, a figure in a mark).
     */
    mono?: ImageProps["src"];
  };
  name: string;
  /** Omit to show the logo without a link. */
  url?: string;
  storyUrl?: string;
  about?: string;
  industry?: string;
  size?: string;
  founded?: string;
  argosPlan?: "Enterprise" | "Pro";
};

export type CustomerUser = {
  name: string;
  title: string;
  avatar: ThemeImageProps["src"];
};

export type CustomerQuote = {
  company: CustomerCompany;
  text: React.ReactNode;
  author: CustomerUser;
};
