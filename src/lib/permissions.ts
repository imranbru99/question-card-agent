export const PERMISSIONS = [
  {
    key: "questions.read",
    name: "Read the board",
    description: "View active question cards. The correct answer stays hidden until a card is turned in.",
  },
  {
    key: "questions.write",
    name: "Write question cards",
    description: "Add a question and one correct answer. Staff may add questions. This does not change a role.",
  },
  {
    key: "attempts.read.own",
    name: "Read own attempts",
    description: "View answers the signed-in learner has turned in.",
  },
  {
    key: "attempts.write.own",
    name: "Turn in an answer",
    description: "Type one answer on an open card. The match is the whole string after trim, ignoring letter case.",
  },
  {
    key: "attempts.read.all",
    name: "Read every attempt",
    description: "View every learner attempt on this Question Card install.",
  },
  {
    key: "scores.read",
    name: "Read filed scores",
    description: "View SCORE lines for every learner.",
  },
  {
    key: "users.read",
    name: "Read accounts",
    description: "View the account directory.",
  },
  {
    key: "users.write",
    name: "Edit account details",
    description: "Create accounts and update names and contact details. Role changes stay with admins.",
  },
  {
    key: "users.delete",
    name: "Delete accounts",
    description: "Remove an account. Admin server actions only. Staff actions refuse this.",
  },
  {
    key: "roles.write",
    name: "Edit roles",
    description: "Change role descriptions and permissions. Admin server actions only. Staff actions refuse this.",
  },
  {
    key: "jobs.read",
    name: "Read jobs",
    description: "View the SCORE queue.",
  },
  {
    key: "jobs.process",
    name: "Process jobs",
    description: "Run due SCORE jobs and enqueue a filing pass.",
  },
  {
    key: "settings.write",
    name: "Edit settings",
    description: "Change desk settings, including the scoreEnabled flag.",
  },
  {
    key: "blog.write",
    name: "Edit the journal",
    description: "Publish and edit journal posts.",
  },
  {
    key: "content.write",
    name: "Edit site content",
    description: "Edit listed prices, quotes, and the mark register.",
  },
  {
    key: "notifications.read",
    name: "Read all notices",
    description: "View in-app notices across accounts.",
  },
  {
    key: "audit.read",
    name: "Read the audit log",
    description: "View the audit trail. Correct answers are not copied into the trail.",
  },
  {
    key: "export.all",
    name: "Export the room",
    description: "Download CSV files for every attempt, every filed score, and the answer key.",
  },
  {
    key: "messages.read",
    name: "Read contact messages",
    description: "View messages sent from the public contact form.",
  },
] as const;

export type PermissionKey = (typeof PERMISSIONS)[number]["key"];

export const STAFF_EXCLUDED: PermissionKey[] = ["users.delete", "roles.write"];

export const USER_PERMISSIONS: PermissionKey[] = ["questions.read", "attempts.read.own", "attempts.write.own"];

export function can(user: { role: string; permissions: string[] }, permission: string) {
  return user.role === "ADMIN" || user.permissions.includes(permission);
}

export function isStaffDesk(role: string) {
  return role === "ADMIN" || role === "STAFF";
}
