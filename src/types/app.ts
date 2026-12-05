export type TypeContactImage = string | { light: string; dark: string };

export type TypeContact = {
  name: string;
  link: string;
  image: TypeContactImage;
  tooltip: string;
};

export type TypeProject = {
  title: string;
  link: string;
  image?: string;
  video?: string;
  description: string;
};

export type TypeLanguage = {
  code: TypeLanguageCode;
  label: string;
  color: string;
  image: string;
  countryCode: string;
};

export type TypeLanguageCode = "pt" | "en";

export type TypeMode = "light" | "dark";

export type TypeSkill = {
  name: string;
  image: string;
};

export type TypeBanner = string;
