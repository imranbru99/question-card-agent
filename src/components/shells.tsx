import { logout } from "@/server/auth-actions";
import type { SessionUser } from "@/lib/types";
import { ThemeToggle } from "@/components/theme-toggle";

const siteLinks = [
  ["/the-card", "The card"],
  ["/match", "Match"],
  ["/scoring", "Scoring"],
  ["/classroom", "Classroom"],
  ["/blog", "Journal"],
  ["/pricing", "Pricing"],
  ["/faq", "Questions"],
];

const deskLinks = [
  ["/dashboard", "Today"],
  ["/questions", "Board"],
  ["/attempts", "Attempts"],
  ["/filed", "Filed"],
  ["/export", "CSV"],
  ["/guide", "Guide"],
  ["/notifications", "Notices"],
  ["/profile", "Profile"],
  ["/settings", "Settings"],
];

const adminLinks = [
  ["/admin", "Overview"],
  ["/admin/questions", "Questions"],
  ["/admin/attempts", "Attempts"],
  ["/admin/scores", "Scores"],
  ["/admin/users", "Accounts"],
  ["/admin/jobs", "Jobs"],
  ["/admin/blog", "Journal"],
  ["/admin/settings", "Settings"],
];

function Mark() {
  return (
    <span className="mark" aria-hidden="true">
      <i />
    </span>
  );
}

function Nav({ links, path }: { links: string[][]; path: string }) {
  const ranked = [...links].sort((a, b) => b[0].length - a[0].length);
  const active = ranked.find(([href]) => path === href || path.startsWith(`${href}/`))?.[0] ?? "";
  return (
    <nav className="nav" aria-label="Sections">
      {links.map(([href, label]) => (
        <a key={href} href={href} aria-current={href === active ? "page" : undefined}>
          {label}
        </a>
      ))}
    </nav>
  );
}

export function SiteShell({
  children,
  path,
  user,
}: {
  children: React.ReactNode;
  path: string;
  user: SessionUser | null;
}) {
  return (
    <>
      <header className="deskbar">
        <div className="deskbar-row wrap">
          <a className="brand" href="/">
            <Mark />
            <strong>Question Card</strong>
          </a>
          <Nav links={siteLinks} path={path} />
          <div className="cluster">
            <ThemeToggle />
            {user ? (
              <a className="btn" href="/dashboard">
                Desk
              </a>
            ) : (
              <>
                <a className="btn btn-ghost" href="/login">
                  Sign in
                </a>
                <a className="btn" href="/register">
                  Join the class
                </a>
              </>
            )}
          </div>
        </div>
      </header>
      {children}
      <footer className="site-footer">
        <div className="wrap">
          <p>Question Card keeps one question and one correct answer on a navy card. Chalk white is the writing.</p>
          <nav aria-label="Footer">
            <a href="/about">About</a>
            <a href="/features">Features</a>
            <a href="/sample">Sample</a>
            <a href="/contact">Contact</a>
            <a href="/privacy">Privacy</a>
            <a href="/terms">Terms</a>
            <a href="/disclaimer">Disclaimer</a>
            <a href="/accessibility">Accessibility</a>
          </nav>
        </div>
      </footer>
    </>
  );
}

export function DeskShell({ user, path, children }: { user: SessionUser; path: string; children: React.ReactNode }) {
  return (
    <>
      <header className="deskbar">
        <div className="deskbar-row wrap-wide">
          <a className="brand" href="/dashboard">
            <Mark />
            <strong>Question Card</strong>
          </a>
          <Nav links={deskLinks} path={path} />
          <div className="cluster">
            {user.role === "ADMIN" || user.role === "STAFF" ? (
              <a className="btn btn-ghost" href="/admin">
                Admin
              </a>
            ) : null}
            <ThemeToggle />
            <form action={logout}>
              <button className="btn btn-ghost" type="submit">
                Sign out
              </button>
            </form>
          </div>
        </div>
      </header>
      <main id="main" className="wrap-wide page">
        {children}
      </main>
    </>
  );
}

export function AdminShell({ user, path, children }: { user: SessionUser; path: string; children: React.ReactNode }) {
  return (
    <>
      <header className="deskbar">
        <div className="deskbar-row wrap-wide">
          <a className="brand" href="/admin">
            <Mark />
            <strong>Question Card</strong>
          </a>
          <Nav links={adminLinks} path={path} />
          <div className="cluster">
            <a className="btn btn-ghost" href="/dashboard">
              Desk
            </a>
            <ThemeToggle />
            <span className="muted">{user.role === "ADMIN" ? "Admin" : "Staff"}</span>
            <form action={logout}>
              <button className="btn btn-ghost" type="submit">
                Sign out
              </button>
            </form>
          </div>
        </div>
      </header>
      <main id="main" className="wrap-wide page">
        {children}
      </main>
    </>
  );
}
