"use client";

import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { ArrowUpRight, Loader2, Mail, Send } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import FadeContent from "@/components/FadeContent";
import ShinyText from "@/components/ShinyText";
import { emailjs as emailjsConfig, identity } from "@/data/content";

type Status = "idle" | "sending" | "success" | "error";

export function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;
    setStatus("sending");
    try {
      const result = await emailjs.sendForm(
        emailjsConfig.serviceId,
        emailjsConfig.templateId,
        formRef.current,
        emailjsConfig.publicKey
      );
      if (result.text === "OK") {
        setStatus("success");
        formRef.current.reset();
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error("Email error:", error);
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="pb-16 md:pb-24">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <div className="border-t border-rule pt-8 pb-12 md:pb-16">
          <div className="flex items-center gap-4 editorial-kicker mb-6">
            <span className="font-mono text-brass tracking-normal">05</span>
            <span className="h-px w-8 bg-brass/70" />
            <span>Contact</span>
          </div>
          <h2 className="editorial-display text-[clamp(3.5rem,8vw,7.5rem)] text-ink">
            Let&apos;s build{" "}
            <ShinyText
              text="something good."
              color="#7a2330"
              shineColor="#b08d57"
              trigger="hover"
              speed={3}
              className="italic inline-block"
            />
          </h2>
          <p className="editorial-measure mt-5 text-base md:text-lg leading-relaxed text-ink-soft">
            Open to full-time roles, thoughtful collaborations, and conversations about building
            products that matter. The simplest way to reach me is a direct email.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="editorial-kicker mb-5">Direct</p>
            <a
              href={`mailto:${identity.email}`}
              className="group inline-flex items-baseline gap-2 font-serif text-[clamp(1.5rem,2.6vw,2.25rem)] text-ink hover:text-oxblood transition-colors break-all"
            >
              {identity.email}
              <ArrowUpRight className="size-5 shrink-0 translate-y-[-2px] group-hover:translate-x-1 group-hover:translate-y-[-5px] transition-transform" />
            </a>

            <div className="mt-10 border-t border-rule">
              {[
                { label: "GitHub", value: "github.com/Khushi1310-nayak", href: identity.github, Icon: GithubIcon },
                { label: "LinkedIn", value: "in/manisa-nayak-185bb5378", href: identity.linkedin, Icon: LinkedinIcon },
                { label: "Résumé", value: "View on Drive", href: identity.resumeUrl, Icon: Mail },
              ].map(({ label, value, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noreferrer" : undefined}
                  className="editorial-link group flex items-center justify-between gap-4 border-b border-rule py-4 hover:text-oxblood transition-colors"
                >
                  <span className="flex items-center gap-3 text-sm text-ink group-hover:text-oxblood">
                    <Icon className="size-4 text-brass" />
                    <span className="uppercase tracking-[0.16em] text-[11px] text-muted-foreground w-20">
                      {label}
                    </span>
                    <span>{value}</span>
                  </span>
                  <ArrowUpRight className="size-4 text-muted-foreground group-hover:text-oxblood transition-colors" />
                </a>
              ))}
            </div>

            <p className="font-serif italic text-xl text-oxblood mt-10">
              {identity.roleLine}
            </p>
          </div>

          <div className="lg:col-span-7">
            <FadeContent trigger="scroll" duration={0.8}>
              <div className="editorial-glass editorial-glow rounded-none p-6 md:p-9">
                <h3 className="font-serif text-3xl text-ink mb-6">Send Me a Message</h3>

                {status === "success" ? (
                  <div className="py-10 text-center border border-brass/40 bg-paper">
                    <p className="font-serif text-3xl text-oxblood">Thank you — message received.</p>
                    <p className="mt-3 text-sm text-ink-soft">
                      I&apos;ll get back to you soon. For anything urgent, email{" "}
                      <a href={`mailto:${identity.email}`} className="underline underline-offset-4">
                        {identity.email}
                      </a>
                      .
                    </p>
                    <Button
                      variant="editorial"
                      className="mt-6"
                      onClick={() => setStatus("idle")}
                    >
                      Send another note
                    </Button>
                  </div>
                ) : (
                  <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <Label htmlFor="user_name" className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                          Your Name
                        </Label>
                        <Input
                          id="user_name"
                          name="user_name"
                          type="text"
                          required
                          placeholder="Your Name"
                          className="rounded-none bg-paper border-border focus-visible:ring-oxblood h-11"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="user_email" className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                          Your Email
                        </Label>
                        <Input
                          id="user_email"
                          name="user_email"
                          type="email"
                          required
                          placeholder="Your Email"
                          className="rounded-none bg-paper border-border focus-visible:ring-oxblood h-11"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="subject" className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                        Subject
                      </Label>
                      <Input
                        id="subject"
                        name="subject"
                        type="text"
                        required
                        placeholder="Subject"
                        className="rounded-none bg-paper border-border focus-visible:ring-oxblood h-11"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message" className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                        Your Message
                      </Label>
                      <Textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        placeholder="Your Message"
                        className="rounded-none bg-paper border-border focus-visible:ring-oxblood resize-none"
                      />
                    </div>

                    {status === "error" ? (
                      <p className="text-sm text-oxblood">
                        Something went wrong. Please email me directly at{" "}
                        <a href={`mailto:${identity.email}`} className="underline underline-offset-4">
                          {identity.email}
                        </a>
                        .
                      </p>
                    ) : null}

                    <Button
                      type="submit"
                      disabled={status === "sending"}
                      variant="editorial-solid"
                      className="h-12 px-8 text-xs disabled:opacity-60"
                    >
                      {status === "sending" ? (
                        <>Sending <Loader2 className="ml-2 size-4 animate-spin" /></>
                      ) : (
                        <>Send Message <Send className="ml-2 size-3.5 transition-transform duration-300 group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5" /></>
                      )}
                    </Button>
                  </form>
                )}
              </div>
            </FadeContent>
          </div>
        </div>
      </div>
    </section>
  );
}
