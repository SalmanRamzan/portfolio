"use client";

import * as React from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { contactSchema } from "../../lib/contact-schema";
import { cn } from "../../lib/utils";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Label } from "../ui/label";
import { Card } from "../ui/card";

const initial = { name: "", email: "", message: "" };

export default function ContactForm() {
  const [values, setValues] = React.useState(initial);
  const [errors, setErrors] = React.useState({});
  const [status, setStatus] = React.useState("idle"); // idle | loading | success | error
  const [serverMessage, setServerMessage] = React.useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const result = contactSchema.safeParse(values);
    if (!result.success) {
      setErrors(result.error.flatten().fieldErrors);
      return;
    }
    setErrors({});
    setStatus("loading");
    setServerMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(result.data),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setStatus("success");
        setServerMessage(data.message);
        setValues(initial);
      } else {
        setStatus("error");
        setServerMessage(data.message || "Something went wrong.");
        if (data.errors) setErrors(data.errors);
      }
    } catch {
      setStatus("error");
      setServerMessage("Network error. Please try again.");
    }
  }

  if (status === "success") {
    return (
      <Card className="flex flex-col items-center gap-4 p-10 text-center shadow-card">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/15">
          <CheckCircle2 className="h-7 w-7 text-emerald-500" />
        </span>
        <h3 className="text-h3">Message sent</h3>
        <p className="text-body text-muted-foreground">{serverMessage}</p>
        <Button
          variant="outline"
          size="sm"
          className="mt-2"
          onClick={() => {
            setStatus("idle");
            setServerMessage("");
          }}
        >
          Send another
        </Button>
      </Card>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
      <div className="flex flex-col gap-2">
        <Label htmlFor="name">Name</Label>
        <Input
          id="name"
          name="name"
          value={values.name}
          onChange={handleChange}
          placeholder="Your name"
          aria-invalid={!!errors.name}
        />
        {errors.name && (
          <span className="text-xs font-medium text-destructive">{errors.name[0]}</span>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          name="email"
          type="email"
          value={values.email}
          onChange={handleChange}
          placeholder="you@example.com"
          aria-invalid={!!errors.email}
        />
        {errors.email && (
          <span className="text-xs font-medium text-destructive">{errors.email[0]}</span>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="message">Message</Label>
        <Textarea
          id="message"
          name="message"
          value={values.message}
          onChange={handleChange}
          placeholder="Tell me about your project or idea..."
          aria-invalid={!!errors.message}
        />
        {errors.message && (
          <span className="text-xs font-medium text-destructive">{errors.message[0]}</span>
        )}
      </div>

      {status === "error" && serverMessage && (
        <p className="rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive">
          {serverMessage}
        </p>
      )}

      <Button
        type="submit"
        variant="accent"
        size="lg"
        disabled={status === "loading"}
        className={cn("w-full sm:w-auto")}
      >
        {status === "loading" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            Send message
          </>
        )}
      </Button>
    </form>
  );
}
