"use client";

import Link from "next/link";
import { useActionState } from "react";
import type { AuthActionState } from "./schemas";
import { initialAuthState } from "./schemas";

type Field = {
  name: string;
  label: string;
  type?: string;
  autoComplete?: string;
  placeholder?: string;
};

type Props = {
  action: (state: AuthActionState, formData: FormData) => Promise<AuthActionState>;
  fields: Field[];
  submitLabel: string;
  pendingLabel: string;
  next?: string;
  footer?: React.ReactNode;
};

export function AuthForm({ action, fields, submitLabel, pendingLabel, next, footer }: Props) {
  const [state, formAction, pending] = useActionState(action, initialAuthState);

  return <>
    <form action={formAction} noValidate>
      {next && <input type="hidden" name="next" value={next}/>} 
      {fields.map((field) => {
        const error = state.fieldErrors?.[field.name]?.[0];
        const errorId = `${field.name}-error`;
        return <div className="field" key={field.name}>
          <label htmlFor={field.name}>{field.label}</label>
          <input
            id={field.name}
            name={field.name}
            type={field.type ?? "text"}
            autoComplete={field.autoComplete}
            placeholder={field.placeholder}
            minLength={field.type === "password" ? 8 : undefined}
            required
            aria-invalid={Boolean(error)}
            aria-describedby={error ? errorId : undefined}
          />
          {error && <span className="field-error" id={errorId}>{error}</span>}
        </div>;
      })}
      {state.message && <p className={`form-status ${state.status}`} role={state.status === "error" ? "alert" : "status"}>{state.message}</p>}
      <button className="btn btn-primary" type="submit" disabled={pending}>{pending ? pendingLabel : submitLabel}</button>
    </form>
    {footer}
  </>;
}

export function LoginFooter() {
  return <p className="auth-meta">Chưa có tài khoản? <Link href="/dang-ky">Đăng ký miễn phí</Link></p>;
}
