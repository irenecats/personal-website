"use client";

import { useRouter } from "next/navigation";
import { localeOptions } from "../const/LocaleOptions";
import { useLocale } from "next-intl";

export default function LocaleSwitcher() {
  const router = useRouter();
  const locale = useLocale();

  function onLocaleChange(lang: string): void {
    router.push(lang, { scroll: false });
  }

  const other = localeOptions.filter((elem) => elem != locale);

  return (
    <button
      className="fixed bottom-4 right-4 z-10 h-9 w-9 rounded-full border-2 border-blue-950 bg-gray-200 text-[0.85rem] font-bold uppercase text-blue-950 min-[820px]:h-12 min-[820px]:w-12 min-[820px]:text-base"
      onClick={() => {
        onLocaleChange(other[0]);
      }}
    >
      {locale}
    </button>
  );
}
