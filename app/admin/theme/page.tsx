import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Eye } from "lucide-react";
import { parseTheme } from "@/lib/theme";
import { googleFontFamilies } from "@/lib/theme-fonts";
import { ThemeForm } from "./theme-form";

export default async function ThemePage() {
  const settings = await prisma.siteSetting.findUnique({
    where: { id: "site-settings" },
    select: { theme: true },
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Layout &amp; Theme</h1>
          <p className="mt-1 text-sm text-slate-500">
            Set the colors and fonts used across the whole site. Changes go live as soon as you save.
          </p>
        </div>
        <Link
          href="/"
          target="_blank"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 shadow-sm transition-all hover:bg-slate-50 hover:text-teal-600"
        >
          <Eye className="h-4 w-4" /> View Site
        </Link>
      </div>

      <ThemeForm initialTheme={parseTheme(settings?.theme)} fontFamilies={googleFontFamilies} />
    </div>
  );
}
