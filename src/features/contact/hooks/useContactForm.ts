"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { submitContact } from "../services/api";

export type FormStatus = "idle" | "sending" | "success" | "error";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export interface ContactFormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string;
}

export function useContactForm() {
  const { t } = useLanguage();
  const [form, setForm] = useState<ContactFormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "",
  });
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errors, setErrors] = useState<string[]>([]);

  const setField = (field: keyof ContactFormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const validate = (): string[] => {
    const errs: string[] = [];
    if (!form.name.trim()) errs.push(t("form.err.name"));
    if (!form.email.trim()) errs.push(t("form.err.email"));
    else if (!EMAIL_RE.test(form.email)) errs.push(t("form.err.emailFormat"));
    if (!form.subject.trim()) errs.push(t("form.err.subject"));
    if (!form.message.trim()) errs.push(t("form.err.message"));
    return errs;
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (errs.length > 0) {
      setStatus("error");
      return;
    }

    setStatus("sending");
    try {
      // Honey pot: silently succeed for bots
      if (form.website) {
        setStatus("success");
        return;
      }
      const res = await submitContact(form);
      if (res.ok) {
        setStatus("success");
        setForm({ name: "", email: "", subject: "", message: "", website: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return { form, setField, setForm, status, errors, submit };
}