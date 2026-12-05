"use client";

import { StateForm } from "@/components/forms";
import type { FormState } from "@/lib/types";

type RoleOption = { id: string; name: string };

export function UserForm({
  action,
  submit,
  user,
  roles,
  canEditRole,
}: {
  action: (prev: FormState, formData: FormData) => Promise<FormState>;
  submit: string;
  user?: {
    id: string;
    name: string;
    email: string;
    phone: string;
    address: string;
    roleId: string;
    active: boolean;
    notifyOnScore: boolean;
  };
  roles: RoleOption[];
  canEditRole: boolean;
}) {
  return (
    <StateForm action={action} submit={submit}>
      {user ? <input type="hidden" name="id" value={user.id} /> : null}
      <label className="field">
        <span>Name</span>
        <input name="name" defaultValue={user?.name || ""} required maxLength={80} />
      </label>
      <label className="field">
        <span>Email</span>
        <input name="email" type="email" defaultValue={user?.email || ""} required maxLength={160} />
      </label>
      <label className="field">
        <span>Phone</span>
        <input name="phone" defaultValue={user?.phone || ""} maxLength={40} />
      </label>
      <label className="field">
        <span>Address</span>
        <input name="address" defaultValue={user?.address || ""} maxLength={160} />
      </label>
      {canEditRole ? (
        <label className="field">
          <span>Role</span>
          <select name="roleId" defaultValue={user?.roleId || roles.find((role) => role.name === "USER")?.id || ""}>
            {roles.map((role) => (
              <option key={role.id} value={role.id}>
                {role.name}
              </option>
            ))}
          </select>
        </label>
      ) : (
        <p className="muted small">Staff can update contact details. Role changes stay with an admin.</p>
      )}
      <label className="field">
        <span>{user ? "New password, optional" : "Password"}</span>
        <input name="password" type="password" autoComplete="new-password" minLength={user ? undefined : 8} />
      </label>
      <label className="check">
        <input type="checkbox" name="active" defaultChecked={user ? user.active : true} />
        <span>Active</span>
      </label>
      <label className="check">
        <input type="checkbox" name="notifyOnScore" defaultChecked={user ? user.notifyOnScore : true} />
        <span>Notice when SCORE files a line</span>
      </label>
    </StateForm>
  );
}
