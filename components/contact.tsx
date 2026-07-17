"use client";

import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Mail, MessageSquare, Send, Loader2, User, HelpCircle } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";

declare global {
  interface Window {
    grecaptcha: any;
  }
}

const contactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  subject: z.string().min(3, "Subject must be at least 3 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormData = z.infer<typeof contactFormSchema>;

export function Contact() {
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
  });

  // Inject reCAPTCHA v3 script dynamically
  useEffect(() => {
    const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;
    if (!siteKey || siteKey.includes("placeholder")) return;

    const script = document.createElement("script");
    script.src = `https://www.google.com/recaptcha/api.js?render=${siteKey}`;
    script.async = true;
    document.body.appendChild(script);

    return () => {
      // Find and remove script to avoid duplicates on component re-mount
      const existingScript = document.querySelector(`script[src*="recaptcha/api.js"]`);
      if (existingScript) {
        document.body.removeChild(existingScript);
      }
      // Remove any lingering recaptcha badge elements
      const badge = document.querySelector(".grecaptcha-badge");
      if (badge && badge.parentNode) {
        badge.parentNode.removeChild(badge);
      }
    };
  }, []);

  const onSubmit = async (data: ContactFormData) => {
    setSubmitting(true);
    let token = "";

    try {
      const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

      // Try executing recaptcha if grecaptcha is available
      if (window.grecaptcha && siteKey && !siteKey.includes("placeholder")) {
        token = await new Promise<string>((resolve) => {
          window.grecaptcha.ready(async () => {
            try {
              const res = await window.grecaptcha.execute(siteKey, {
                action: "contact_form",
              });
              resolve(res);
            } catch (err) {
              console.warn("reCAPTCHA execution failed, submitting without token", err);
              resolve("");
            }
          });
        });
      }

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...data,
          recaptchaToken: token,
        }),
      });

      const responseData = await response.json();

      if (!response.ok) {
        throw new Error(responseData.error || "Failed to send message. Please try again.");
      }

      toast.success("Message sent successfully! I will get back to you shortly.");
      reset();
    } catch (error: any) {
      console.error("Submission error:", error);
      toast.error(error.message || "An unexpected error occurred. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 border-t border-border/40 bg-muted/20 relative">
      <Toaster position="top-right" />
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Get In Touch</h2>
          <div className="h-1 w-12 bg-indigo-500 rounded-full mt-3" />
          <p className="mt-4 max-w-2xl text-muted-foreground">
            Have a project in mind, a job opportunity, or just want to say hello? Drop me a message below.
          </p>
        </div>

        {/* Contact Form Card */}
        <div className="rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-sm backdrop-blur-sm">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Name */}
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium text-foreground">
                  Name
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-3 h-4.5 w-4.5 text-muted-foreground" />
                  <input
                    id="name"
                    type="text"
                    placeholder="John Doe"
                    disabled={submitting}
                    className={`h-10 w-full rounded-lg border bg-background pl-10 pr-4 text-sm outline-none transition-all placeholder:text-muted-foreground/60 ${
                      errors.name
                        ? "border-destructive focus:border-destructive focus:ring-1 focus:ring-destructive"
                        : "border-border focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                    }`}
                    {...register("name")}
                  />
                </div>
                {errors.name && (
                  <p className="text-xs text-destructive font-medium">{errors.name.message}</p>
                )}
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-foreground">
                  Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4.5 w-4.5 text-muted-foreground" />
                  <input
                    id="email"
                    type="email"
                    placeholder="john@example.com"
                    disabled={submitting}
                    className={`h-10 w-full rounded-lg border bg-background pl-10 pr-4 text-sm outline-none transition-all placeholder:text-muted-foreground/60 ${
                      errors.email
                        ? "border-destructive focus:border-destructive focus:ring-1 focus:ring-destructive"
                        : "border-border focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                    }`}
                    {...register("email")}
                  />
                </div>
                {errors.email && (
                  <p className="text-xs text-destructive font-medium">{errors.email.message}</p>
                )}
              </div>
            </div>

            {/* Subject */}
            <div className="space-y-2">
              <label htmlFor="subject" className="text-sm font-medium text-foreground">
                Subject
              </label>
              <div className="relative">
                <HelpCircle className="absolute left-3 top-3 h-4.5 w-4.5 text-muted-foreground" />
                <input
                  id="subject"
                  type="text"
                  placeholder="Website Redesign / Job Opportunity"
                  disabled={submitting}
                  className={`h-10 w-full rounded-lg border bg-background pl-10 pr-4 text-sm outline-none transition-all placeholder:text-muted-foreground/60 ${
                    errors.subject
                      ? "border-destructive focus:border-destructive focus:ring-1 focus:ring-destructive"
                      : "border-border focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                  }`}
                  {...register("subject")}
                />
              </div>
              {errors.subject && (
                <p className="text-xs text-destructive font-medium">{errors.subject.message}</p>
              )}
            </div>

            {/* Message */}
            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-medium text-foreground">
                Message
              </label>
              <div className="relative">
                <MessageSquare className="absolute left-3 top-3 h-4.5 w-4.5 text-muted-foreground" />
                <textarea
                  id="message"
                  placeholder="Tell me more about your project goals..."
                  rows={5}
                  disabled={submitting}
                  className={`w-full rounded-lg border bg-background pl-10 pr-4 py-2.5 text-sm outline-none transition-all placeholder:text-muted-foreground/60 resize-none ${
                    errors.message
                      ? "border-destructive focus:border-destructive focus:ring-1 focus:ring-destructive"
                      : "border-border focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                  }`}
                  {...register("message")}
                />
              </div>
              {errors.message && (
                <p className="text-xs text-destructive font-medium">{errors.message.message}</p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={submitting}
              className="w-full flex h-10 items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 font-semibold text-white transition-colors hover:bg-indigo-700 disabled:bg-indigo-600/50 cursor-pointer disabled:cursor-not-allowed text-sm"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Sending Message...
                </>
              ) : (
                <>
                  <Send className="h-4.5 w-4.5" />
                  Send Message
                </>
              )}
            </button>
          </form>

          {/* Privacy Disclaimer */}
          <p className="text-[10px] text-muted-foreground/60 text-center mt-6">
            This site is protected by reCAPTCHA and the Google{" "}
            <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer" className="underline hover:text-indigo-500">
              Privacy Policy
            </a>{" "}
            and{" "}
            <a href="https://policies.google.com/terms" target="_blank" rel="noreferrer" className="underline hover:text-indigo-500">
              Terms of Service
            </a>{" "}
            apply.
          </p>
        </div>
      </div>
    </section>
  );
}
