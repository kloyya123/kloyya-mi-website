import { ArrowRight, CheckCircle2, Info, LoaderCircle, ShieldCheck } from "lucide-react";
import { useId, useRef, useState, type FormEvent } from "react";
import { submitEarlyAccess, type EarlyAccessResult } from "@/lib/early-access";
import { cn } from "@/lib/cn";

type FormValues = {
  fullName: string;
  workEmail: string;
  businessName: string;
  serviceType: string;
  employees: string;
  website: string;
};

type FieldName = "fullName" | "workEmail" | "businessName" | "serviceType" | "employees";
type FormErrors = Partial<Record<FieldName, string>>;

const initialValues: FormValues = {
  fullName: "",
  workEmail: "",
  businessName: "",
  serviceType: "",
  employees: "",
  website: "",
};

const serviceTypes = [
  "Cleaning company",
  "Maintenance business",
  "Plumbing or electrical",
  "Landscaping",
  "Home services",
  "Construction or trades",
  "Other service business",
];

const teamSizes = ["1–5", "6–20", "21–50", "51–200", "200+"];

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (values.fullName.trim().length < 2) errors.fullName = "Enter your full name.";
  if (!emailPattern.test(values.workEmail.trim())) errors.workEmail = "Enter a valid work email.";
  if (values.businessName.trim().length < 2) errors.businessName = "Enter your business name.";
  if (!values.serviceType) errors.serviceType = "Select your type of business.";
  if (!values.employees) errors.employees = "Select your team size.";

  return errors;
}

const fieldClass =
  "h-11 w-full rounded-xl border bg-white px-3.5 text-[14px] text-ink outline-none transition-[border-color,box-shadow] placeholder:text-faint/80 focus:border-accent focus:ring-4 focus:ring-accent/10";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-[12px] font-medium text-danger">
      {message}
    </p>
  );
}

type EarlyAccessFormProps = {
  source?: string;
  plan?: string;
  onDone?: () => void;
  className?: string;
};

export function EarlyAccessForm({ source = "website", plan, onDone, className }: EarlyAccessFormProps) {
  const uid = useId().replace(/:/g, "");
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const [result, setResult] = useState<EarlyAccessResult | null>(null);
  const [submissionError, setSubmissionError] = useState<string | null>(null);

  const updateField = (field: keyof FormValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    if (field !== "website") {
      setErrors((current) => {
        if (!current[field]) return current;
        const next = { ...current };
        delete next[field];
        return next;
      });
    }
    setSubmissionError(null);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "submitting") return;

    const nextErrors = validate(values);
    setErrors(nextErrors);
    setSubmissionError(null);

    if (Object.keys(nextErrors).length > 0) {
      window.requestAnimationFrame(() => {
        formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
      });
      return;
    }

    setStatus("submitting");

    const response = await submitEarlyAccess({
      full_name: values.fullName.trim(),
      work_email: values.workEmail.trim().toLowerCase(),
      business_name: values.businessName.trim(),
      service_type: values.serviceType,
      employees: values.employees,
      plan: plan ?? null,
      source,
    });

    if (response.status === "error") {
      setStatus("idle");
      setSubmissionError(response.message);
      return;
    }

    setResult(response);
    setStatus("success");
  };

  const reset = () => {
    setValues(initialValues);
    setErrors({});
    setResult(null);
    setStatus("idle");
    setSubmissionError(null);
    window.requestAnimationFrame(() => formRef.current?.querySelector<HTMLInputElement>("input")?.focus());
  };

  if (status === "success" && result) {
    const isStored = result.status === "stored";
    const isDuplicate = result.status === "duplicate";
    const isUnconfigured = result.status === "unconfigured";

    return (
      <div className={cn("flex min-h-[360px] flex-col justify-center", className)}>
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-soft text-accent">
          {isUnconfigured ? (
            <Info className="h-5 w-5" aria-hidden="true" />
          ) : (
            <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
          )}
        </div>

        <h3 className="mt-6 text-[26px] font-semibold leading-tight tracking-[-0.035em] text-ink">
          {isStored && "You're on the early access list."}
          {isDuplicate && "You're already on the list."}
          {isUnconfigured && "Thanks — this form isn’t connected yet."}
        </h3>

        <p className="mt-3 max-w-md text-[14px] leading-6 text-muted">
          {isStored &&
            `Thanks, ${values.fullName.split(" ")[0]}. We'll be in touch as we open early access to service businesses.`}
          {isDuplicate && "That email has already been submitted. We'll be in touch when your invite is ready."}
          {isUnconfigured &&
            "Your details weren’t sent or saved. This deployment doesn’t have its database connected yet, so nothing left this browser."}
        </p>

        {isUnconfigured && (
          <div className="mt-5 rounded-xl border border-warning/20 bg-warning-soft px-4 py-3 text-[12px] leading-5 text-warning">
            <strong className="font-semibold">Integration note:</strong> add{" "}
            <code className="font-mono">VITE_SUPABASE_URL</code> and{" "}
            <code className="font-mono">VITE_SUPABASE_ANON_KEY</code> to{" "}
            <code className="font-mono">.env.local</code> to start collecting early-access requests.
          </div>
        )}

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onDone ?? reset}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-ink bg-ink px-5 text-sm font-medium text-white transition-colors hover:bg-ink-soft"
          >
            {onDone ? "Done" : "Submit another"}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
          {!onDone && (
            <span className="text-[12px] text-faint">Not connected · nothing was stored</span>
          )}
        </div>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className={cn("", className)}>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-1">
          <label htmlFor={`${uid}-name`} className="mb-1.5 block text-[12px] font-medium text-ink">
            Full name
          </label>
          <input
            id={`${uid}-name`}
            name="fullName"
            autoComplete="name"
            placeholder="Alex Morgan"
            value={values.fullName}
            onChange={(event) => updateField("fullName", event.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? `${uid}-name-error` : undefined}
            data-autofocus
            className={cn(fieldClass, errors.fullName ? "border-danger/60" : "border-line-strong")}
          />
          <FieldError id={`${uid}-name-error`} message={errors.fullName} />
        </div>

        <div className="sm:col-span-1">
          <label htmlFor={`${uid}-email`} className="mb-1.5 block text-[12px] font-medium text-ink">
            Work email
          </label>
          <input
            id={`${uid}-email`}
            name="workEmail"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="alex@business.com"
            value={values.workEmail}
            onChange={(event) => updateField("workEmail", event.target.value)}
            aria-invalid={Boolean(errors.workEmail)}
            aria-describedby={errors.workEmail ? `${uid}-email-error` : undefined}
            className={cn(fieldClass, errors.workEmail ? "border-danger/60" : "border-line-strong")}
          />
          <FieldError id={`${uid}-email-error`} message={errors.workEmail} />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={`${uid}-business`} className="mb-1.5 block text-[12px] font-medium text-ink">
            Business name
          </label>
          <input
            id={`${uid}-business`}
            name="businessName"
            autoComplete="organization"
            placeholder="Northshore Services"
            value={values.businessName}
            onChange={(event) => updateField("businessName", event.target.value)}
            aria-invalid={Boolean(errors.businessName)}
            aria-describedby={errors.businessName ? `${uid}-business-error` : undefined}
            className={cn(fieldClass, errors.businessName ? "border-danger/60" : "border-line-strong")}
          />
          <FieldError id={`${uid}-business-error`} message={errors.businessName} />
        </div>

        <div className="sm:col-span-1">
          <label htmlFor={`${uid}-service`} className="mb-1.5 block text-[12px] font-medium text-ink">
            Type of business
          </label>
          <select
            id={`${uid}-service`}
            name="serviceType"
            value={values.serviceType}
            onChange={(event) => updateField("serviceType", event.target.value)}
            aria-invalid={Boolean(errors.serviceType)}
            aria-describedby={errors.serviceType ? `${uid}-service-error` : undefined}
            className={cn(
              fieldClass,
              "appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%2216%22%20height%3D%2216%22%20fill%3D%22none%22%20viewBox%3D%220%200%2016%2016%22%3E%3Cpath%20stroke%3D%22%2365656f%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20stroke-width%3D%221.4%22%20d%3D%22m4%206%204%204%204-4%22/%3E%3C/svg%3E')] bg-[length:16px_16px] bg-[position:right_14px_center] bg-no-repeat pr-10",
              errors.serviceType ? "border-danger/60" : "border-line-strong",
              !values.serviceType && "text-faint",
            )}
          >
            <option value="" disabled>
              Select one
            </option>
            {serviceTypes.map((type) => (
              <option key={type} value={type} className="text-ink">
                {type}
              </option>
            ))}
          </select>
          <FieldError id={`${uid}-service-error`} message={errors.serviceType} />
        </div>

        <div className="sm:col-span-1">
          <label htmlFor={`${uid}-employees`} className="mb-1.5 block text-[12px] font-medium text-ink">
            Number of employees
          </label>
          <select
            id={`${uid}-employees`}
            name="employees"
            value={values.employees}
            onChange={(event) => updateField("employees", event.target.value)}
            aria-invalid={Boolean(errors.employees)}
            aria-describedby={errors.employees ? `${uid}-employees-error` : undefined}
            className={cn(
              fieldClass,
              "appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%2216%22%20height%3D%2216%22%20fill%3D%22none%22%20viewBox%3D%220%200%2016%2016%22%3E%3Cpath%20stroke%3D%22%2365656f%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20stroke-width%3D%221.4%22%20d%3D%22m4%206%204%204%204-4%22/%3E%3C/svg%3E')] bg-[length:16px_16px] bg-[position:right_14px_center] bg-no-repeat pr-10",
              errors.employees ? "border-danger/60" : "border-line-strong",
              !values.employees && "text-faint",
            )}
          >
            <option value="" disabled>
              Select one
            </option>
            {teamSizes.map((size) => (
              <option key={size} value={size} className="text-ink">
                {size} people
              </option>
            ))}
          </select>
          <FieldError id={`${uid}-employees-error`} message={errors.employees} />
        </div>
      </div>

      <div aria-hidden="true" className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden">
        <label htmlFor={`${uid}-website`}>Website</label>
        <input
          id={`${uid}-website`}
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(event) => updateField("website", event.target.value)}
        />
      </div>

      {plan && (
        <div className="mt-5 flex items-center justify-between rounded-xl border border-accent/15 bg-accent-soft px-3.5 py-2.5">
          <span className="text-[12px] text-accent-deep">Interested in</span>
          <span className="text-[12px] font-semibold text-accent-deep">{plan} plan</span>
        </div>
      )}

      {submissionError && (
        <div
          role="alert"
          className="mt-5 rounded-xl border border-danger/20 bg-[#fef3f2] px-4 py-3 text-[13px] leading-5 text-danger"
        >
          {submissionError}
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-ink bg-ink px-6 text-[15px] font-medium text-white transition-colors hover:bg-ink-soft disabled:cursor-wait disabled:opacity-70"
      >
        {status === "submitting" ? (
          <>
            <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
            Sending request…
          </>
        ) : (
          <>
            Request early access
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </>
        )}
      </button>

      <p className="mt-3.5 flex items-start gap-2 text-[11px] leading-4 text-faint">
        <ShieldCheck className="mt-px h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>
          We’ll only use these details to discuss early access. Read our{" "}
          <a
            href="/privacy"
            target="_blank"
            rel="noreferrer"
            className="underline decoration-line-strong underline-offset-2 transition-colors hover:text-ink"
          >
            privacy policy
          </a>
          .
        </span>
      </p>
    </form>
  );
}
