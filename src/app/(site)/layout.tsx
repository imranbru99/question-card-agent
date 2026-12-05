import { headers } from "next/headers";
import { SiteShell } from "@/components/shells";
import { getSessionUser } from "@/server/session";

export const dynamic = "force-dynamic";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const path = (await headers()).get("x-pathname") || "";
  const user = await getSessionUser();
  return (
    <SiteShell path={path} user={user}>
      <main id="main" className="wrap page">
        {children}
      </main>
    </SiteShell>
  );
}
