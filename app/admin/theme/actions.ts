"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath, updateTag } from "next/cache";
import { auth } from "@/lib/auth";
import { invalidateCache, cacheKeys, nextCacheTag } from "@/lib/redis";
import { sanitizeTheme, serializeTheme, type SiteTheme } from "@/lib/theme";

export async function updateTheme(input: SiteTheme) {
  const session = await auth();
  if (!session || (session.user as any).role !== "admin") throw new Error("Unauthorized");

  // The values end up inside a <style> tag on every page, so never store
  // anything sanitizeTheme has not checked.
  const theme = serializeTheme(sanitizeTheme(input));

  await prisma.siteSetting.upsert({
    where: { id: "site-settings" },
    update: { theme },
    create: { id: "site-settings", theme },
  });

  // Only the theme key changed; the rest of the layout caches stay warm.
  await invalidateCache(cacheKeys.siteTheme);
  updateTag(nextCacheTag(cacheKeys.siteTheme));
  revalidatePath("/", "layout");
}
