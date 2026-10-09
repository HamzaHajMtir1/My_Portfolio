import {
  useRef,
  type InputHTMLAttributes,
  type ReactNode,
  type TextareaHTMLAttributes,
} from "react";

import { useField } from "formik";

import CustomInput from "@/components/utility/custom-input";
import CustomTextarea from "@/components/utility/custom-textarea";
import { useAutosizeTextArea } from "@/hooks/useAutoSizeTextarea";
import { classNames } from "@/utility/classNames";

interface FieldShellProps {
  id: string;
  label: string;
  error?: string;
  errorId: string;
  className?: string;
  children: ReactNode;
}

/** Visible label above, error message below (announced when it appears). */
function FieldShell({
  id,
  label,
  error,
  errorId,
  className,
  children,
}: FieldShellProps) {
  return (
    <div className={classNames("flex flex-col gap-1.5", className)}>
      <label
        htmlFor={id}
        className="text-xs font-medium uppercase tracking-wide text-muted-foreground"
      >
        {label}
      </label>
      {children}
      {error && (
        <p id={errorId} role="alert" className="text-xs text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

function useContactField(name: string) {
  const [field, meta] = useField<string>(name);
  const id = `contact-${name}`;
  const errorId = `${id}-error`;
  const error = meta.touched && meta.error ? meta.error : undefined;
  return { field, id, errorId, error };
}

interface BaseFieldProps {
  name: string;
  label: string;
  className?: string;
}

export type ContactInputFieldProps = BaseFieldProps &
  Omit<InputHTMLAttributes<HTMLInputElement>, "name" | "id" | "className">;

export function ContactInputField({
  name,
  label,
  className,
  ...inputProps
}: ContactInputFieldProps) {
  const { field, id, errorId, error } = useContactField(name);
  return (
    <FieldShell
      id={id}
      label={label}
      error={error}
      errorId={errorId}
      className={className}
    >
      <CustomInput
        id={id}
        {...field}
        {...inputProps}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
      />
    </FieldShell>
  );
}

export type ContactTextareaFieldProps = BaseFieldProps &
  Omit<
    TextareaHTMLAttributes<HTMLTextAreaElement>,
    "name" | "id" | "className"
  >;

export function ContactTextareaField({
  name,
  label,
  className,
  ...textareaProps
}: ContactTextareaFieldProps) {
  const { field, id, errorId, error } = useContactField(name);
  const ref = useRef<HTMLTextAreaElement>(null);
  useAutosizeTextArea(ref, field.value ?? "");
  return (
    <FieldShell
      id={id}
      label={label}
      error={error}
      errorId={errorId}
      className={className}
    >
      <CustomTextarea
        ref={ref}
        id={id}
        {...field}
        {...textareaProps}
        className="max-h-[420px] min-h-[140px] overflow-y-auto"
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
      />
    </FieldShell>
  );
}
