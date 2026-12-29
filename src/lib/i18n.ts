import { cookies } from "next/headers";

export type Lang = "hi" | "en";

export const LANG_COOKIE_NAME = "site_lang";

export async function getLang(): Promise<Lang> {
  const store = await cookies();
  const value = store.get(LANG_COOKIE_NAME)?.value;
  return value === "en" ? "en" : "hi";
}
