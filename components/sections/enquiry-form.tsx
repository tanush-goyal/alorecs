"use client";

import { useEffect, useRef, useState, type SubmitEvent } from "react";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { contact } from "@/lib/content";
import { sendEnquiry, validateEnquiry, type Enquiry, type EnquiryErrors, type SendResult } from "@/lib/enquiry";

const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

type Key = keyof Enquiry;
const empty: Enquiry = { name: "", email: "", business: "", phone: "", message: "" };
const order: Key[] = ["name", "email", "business", "phone", "message"];
const inputs: { key: Exclude<Key, "message">; type: string; autoComplete: string }[] = [
  { key: "name", type: "text", autoComplete: "name" },
  { key: "email", type: "email", autoComplete: "email" },
  { key: "business", type: "text", autoComplete: "organization" },
  { key: "phone", type: "tel", autoComplete: "tel" },
];

export function EnquiryForm() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [state, setState] = useState<"ready" | "sending" | SendResult>("ready");
  const busy = useRef(false);
  const form = useRef<HTMLFormElement>(null);
  const thanks = useRef<HTMLHeadingElement>(null);

  // Our own messages take over from the browser's once scripts are running.
  useEffect(() => {
    if (form.current) form.current.noValidate = true;
  }, []);

  useEffect(() => {
    if (state === "sent") thanks.current?.focus();
  }, [state]);

  async function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;
    const found = validateEnquiry(values);
    setErrors(found);
    const first = order.find((key) => found[key]);
    if (first) {
      setState("ready");
      form.current?.querySelector<HTMLElement>(`[name=${first}]`)?.focus();
      return;
    }
    busy.current = true;
    setState("sending");
    const trap = String(new FormData(event.currentTarget).get("_gotcha") ?? "");
    setState(await sendEnquiry(values, trap, ENDPOINT));
    busy.current = false;
  }

  const bind = (key: Key) => ({
    id: `enquiry-${key}`,
    name: key,
    value: values[key],
    onChange: (event: { target: { value: string } }) => {
      const { value } = event.target;
      setValues((v) => ({ ...v, [key]: value }));
      setErrors((e) => ({ ...e, [key]: undefined }));
    },
    required: key !== "phone",
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `enquiry-${key}-error` : undefined,
  });
  const error = (key: Key) => <FieldError id={`enquiry-${key}-error`}>{errors[key]}</FieldError>;

  if (state === "sent") {
    return (
      <div className="rounded-[20px] bg-white p-6 sm:p-8">
        <h3 ref={thanks} tabIndex={-1} className="text-item outline-none">
          {contact.sentTitle}
        </h3>
        <p className="mt-2">{contact.sentText}</p>
      </div>
    );
  }

  return (
    <form
      ref={form}
      method="post"
      action={ENDPOINT}
      onSubmit={submit}
      className="grid gap-5 rounded-[20px] bg-white p-6 sm:grid-cols-2 sm:p-8"
    >
      {inputs.map(({ key, type, autoComplete }) => (
        <Field key={key}>
          <FieldLabel htmlFor={`enquiry-${key}`}>{contact.labels[key]}</FieldLabel>
          <Input type={type} autoComplete={autoComplete} {...bind(key)} />
          {error(key)}
        </Field>
      ))}
      <Field className="sm:col-span-2">
        <FieldLabel htmlFor="enquiry-message">{contact.labels.message}</FieldLabel>
        <Textarea {...bind("message")} />
        {error("message")}
      </Field>
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label>
          Leave this empty
          <input name="_gotcha" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <p className="text-label text-soft-plum sm:col-span-2">{contact.note}</p>
      <div className="flex flex-col items-start gap-4 sm:col-span-2">
        {/* With no address, only our script may handle the press: the browser has nowhere to send it.
            aria-disabled keeps keyboard focus on the button while sending. */}
        <Button
          type={ENDPOINT ? "submit" : "button"}
          onClick={ENDPOINT ? undefined : () => form.current?.requestSubmit()}
          aria-disabled={state === "sending"}
        >
          {state === "sending" ? contact.sending : contact.send}
        </Button>
        {!ENDPOINT && (
          <noscript>
            <p className="text-dark-red">{contact.notConnected}</p>
          </noscript>
        )}
        <div role="alert" className="text-dark-red empty:hidden">
          {state === "failed" && contact.failed}
          {state === "not-connected" && contact.notConnected}
        </div>
      </div>
    </form>
  );
}
