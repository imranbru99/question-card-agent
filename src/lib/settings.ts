import { prisma } from "@/lib/db";

export type Brand = {
  companyName: string;
  supportEmail: string;
  deskName: string;
  scoreEnabled: boolean;
};

export const FALLBACK_BRAND: Brand = {
  companyName: "Question Card",
  supportEmail: "hello@questioncard.test",
  deskName: "North Hall desk",
  scoreEnabled: false,
};

export async function getSettings(): Promise<Brand> {
  const rows = await prisma.setting.findMany();
  const map = Object.fromEntries(rows.map((row) => [row.key, row.value]));
  return {
    companyName: map.companyName || FALLBACK_BRAND.companyName,
    supportEmail: map.supportEmail || FALLBACK_BRAND.supportEmail,
    deskName: map.deskName || FALLBACK_BRAND.deskName,
    scoreEnabled: map.scoreEnabled === "true",
  };
}

export async function scoreEnabled() {
  const rows = await prisma.setting.findUnique({ where: { key: "scoreEnabled" } });
  return rows?.value === "true";
}

export async function publicBrand() {
  try {
    return await getSettings();
  } catch {
    return FALLBACK_BRAND;
  }
}
