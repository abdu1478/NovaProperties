import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/contexts/AuthContext";
import { submitUserMessage, wakeApi } from "@/utils/api";

interface ContactFormProps {
  /** Used when the visitor cannot pick a subject, for example on a listing. */
  subject?: string;
  propertyId?: string;
  defaultMessage?: string;
  submitLabel?: string;
  onSent?: () => void;
}

const SUBJECTS = ["General question", "Book a viewing", "List my property", "Something else"];

const ContactForm = ({ subject, propertyId, defaultMessage = "", submitLabel = "Send message", onSent }: ContactFormProps) => {
  const { user } = useAuth();
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string>();

  useEffect(wakeApi, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const values = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setSending(true);
    setError(undefined);
    try {
      await submitUserMessage({
        fullName: values.fullName,
        email: values.email,
        phone: values.phone,
        message: values.message,
        subject: subject ?? values.subject,
        propertyId,
        sourcePage: window.location.pathname,
      });
      toast.success("Message sent");
      form.reset();
      onSent?.();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSending(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-5" key={user?.id}>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="fullName" label="Full name">
          <Input name="fullName" autoComplete="name" defaultValue={user?.name} required />
        </Field>
        <Field id="phone" label="Phone">
          <Input name="phone" type="tel" autoComplete="tel" required />
        </Field>
      </div>
      <Field id="email" label="Email">
        <Input name="email" type="email" autoComplete="email" defaultValue={user?.email} required />
      </Field>
      {!subject && (
        <Field id="subject" label="What is it about?">
          <select name="subject" className="h-12 rounded-md border border-input bg-background px-3">
            {SUBJECTS.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </Field>
      )}
      <Field id="message" label="Message">
        <Textarea name="message" rows={4} defaultValue={defaultMessage} required minLength={10} />
      </Field>
      {error && (
        <p role="alert" className="text-destructive">
          {error}
        </p>
      )}
      <Button type="submit" size="lg" disabled={sending}>
        {sending ? "Sending…" : submitLabel}
      </Button>
    </form>
  );
};

export default ContactForm;
