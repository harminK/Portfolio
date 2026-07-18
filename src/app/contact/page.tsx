"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Loader2,
  CheckCircle,
  AlertCircle,
  Copy,
  Check,
  ExternalLink,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FadeInWhenVisible } from "@/components/motion/FadeInWhenVisible";
import { motion } from "framer-motion";

const contactFormSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  subject: z.string().min(3, { message: "Subject must be at least 3 characters." }),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const copyEmail = () => {
    navigator.clipboard.writeText("harminkalathiya@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const onSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (response.ok) {
        setSubmitStatus({
          type: "success",
          message: result.message || "Thank you! Your message has been sent successfully.",
        });
        reset();
      } else {
        setSubmitStatus({
          type: "error",
          message: result.error || "Something went wrong. Please check fields and try again.",
        });
      }
    } catch (err) {
      setSubmitStatus({
        type: "error",
        message: "Failed to dispatch request. Please verify internet connection.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background pt-32 pb-24 relative overflow-hidden">
      {/* Background glowing blobs */}
      <div className="absolute top-[10%] left-[-5%] w-[450px] h-[450px] bg-[#22C55E]/[0.02] dark:bg-[#22C55E]/5 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-5%] w-[500px] h-[500px] bg-[#2DD4BF]/[0.02] dark:bg-[#2DD4BF]/5 blur-[140px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 max-w-5xl relative z-10">
        
        {/* Hero Section */}
        <div className="text-center flex flex-col items-center gap-4 mb-16">
          <FadeInWhenVisible className="flex flex-col items-center gap-3">
            <span className="text-xs font-bold font-mono text-gradient-green uppercase tracking-widest">// CONTACT</span>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground font-heading">
              Let's Start a Conversation
            </h1>
            <p className="text-muted-foreground text-sm sm:text-base max-w-xl leading-relaxed">
              Have an interesting project proposal, looking to hire, or simply want to say hello? Drop a line in the secure form below.
            </p>
          </FadeInWhenVisible>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column - Contact Form */}
          <div className="lg:col-span-7">
            <FadeInWhenVisible delay={0.1}>
              <div className="p-8 rounded-2xl bg-card border border-border border-green-glow shadow-sm transition-all duration-300">
                <h3 className="text-xl font-bold text-foreground font-heading mb-6 font-mono text-gradient-green">// Send Message</h3>

                {/* Success/Error Banner */}
                {submitStatus.type && (
                  <div
                    className={`flex items-start gap-3 p-4 rounded-xl mb-6 text-sm ${
                      submitStatus.type === "success"
                        ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400"
                        : "bg-rose-500/10 border border-rose-500/20 text-rose-500"
                    }`}
                  >
                    {submitStatus.type === "success" ? (
                      <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5 text-emerald-500" />
                    ) : (
                      <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5 text-rose-500" />
                    )}
                    <span>{submitStatus.message}</span>
                  </div>
                )}

                <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
                  
                  {/* Name field */}
                  <div className="flex flex-col gap-1.5 text-left">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Your Name</label>
                    <Input
                      type="text"
                      placeholder="John Doe"
                      {...register("name")}
                      className={`bg-background border-border text-foreground rounded-xl placeholder:text-muted-foreground transition-all focus-visible:ring-1 focus-visible:ring-primary focus-visible:border-primary ${
                        errors.name ? "border-rose-500/50 focus-visible:ring-rose-500/50" : ""
                      }`}
                    />
                    {errors.name && (
                      <span className="text-xs text-rose-500 font-semibold">{errors.name.message}</span>
                    )}
                  </div>

                  {/* Email field */}
                  <div className="flex flex-col gap-1.5 text-left">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Email Address</label>
                    <Input
                      type="email"
                      placeholder="john@example.com"
                      {...register("email")}
                      className={`bg-background border-border text-foreground rounded-xl placeholder:text-muted-foreground transition-all focus-visible:ring-1 focus-visible:ring-primary focus-visible:border-primary ${
                        errors.email ? "border-rose-500/50 focus-visible:ring-rose-500/50" : ""
                      }`}
                    />
                    {errors.email && (
                      <span className="text-xs text-rose-500 font-semibold">{errors.email.message}</span>
                    )}
                  </div>

                  {/* Subject field */}
                  <div className="flex flex-col gap-1.5 text-left">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Subject</label>
                    <Input
                      type="text"
                      placeholder="Freelance Project / Job Opportunity"
                      {...register("subject")}
                      className={`bg-background border-border text-foreground rounded-xl placeholder:text-muted-foreground transition-all focus-visible:ring-1 focus-visible:ring-primary focus-visible:border-primary ${
                        errors.subject ? "border-rose-500/50 focus-visible:ring-rose-500/50" : ""
                      }`}
                    />
                    {errors.subject && (
                      <span className="text-xs text-rose-500 font-semibold">{errors.subject.message}</span>
                    )}
                  </div>

                  {/* Message field */}
                  <div className="flex flex-col gap-1.5 text-left">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Your Message</label>
                    <Textarea
                      rows={6}
                      placeholder="Hi Harmin, I would like to build a project with you..."
                      {...register("message")}
                      className={`bg-background border-border text-foreground rounded-xl placeholder:text-muted-foreground transition-all focus-visible:ring-1 focus-visible:ring-primary focus-visible:border-primary resize-none ${
                        errors.message ? "border-rose-500/50 focus-visible:ring-rose-500/50" : ""
                      }`}
                    />
                    {errors.message && (
                      <span className="text-xs text-rose-500 font-semibold">{errors.message.message}</span>
                    )}
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-green text-white font-bold py-6 rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-green-glow hover:opacity-90 transition-all duration-300"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>Sending message...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </Button>

                </form>
              </div>
            </FadeInWhenVisible>
          </div>

          {/* Right Column - Info & Map */}
          <div className="lg:col-span-5 flex flex-col gap-6 text-left">
            <FadeInWhenVisible delay={0.2} className="flex flex-col gap-6">
              
              {/* Direct Info Card */}
              <div className="p-8 rounded-2xl bg-card border border-border border-green-glow shadow-sm transition-colors duration-300">
                <h3 className="text-xl font-bold text-foreground font-heading mb-6 font-mono text-gradient-green">// Direct Contacts</h3>

                <div className="flex flex-col gap-6 text-sm text-muted-foreground">
                  {/* Email with copy to clipboard */}
                  <div className="flex items-start gap-4 group">
                    <div className="p-3 bg-accent rounded-xl text-primary flex-shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div className="flex-grow min-w-0">
                      <span className="text-[10px] font-bold text-muted-foreground uppercase block tracking-wider mb-1">Email Address</span>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-semibold text-foreground break-all">harminkalathiya@gmail.com</span>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={copyEmail}
                          className="p-1.5 bg-accent border border-border rounded-lg text-muted-foreground hover:text-primary hover:border-primary/20 transition-all cursor-pointer flex-shrink-0"
                          title="Copy Email to Clipboard"
                        >
                          {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                        </motion.button>
                      </div>
                    </div>
                  </div>

                  {/* Phone */}
                  <a href="tel:+919723922145" className="flex items-start gap-4 hover:text-foreground transition-colors group">
                    <div className="p-3 bg-accent rounded-xl text-primary group-hover:bg-primary/10 transition-colors flex-shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-muted-foreground uppercase block tracking-wider mb-1">Phone Number</span>
                      <span className="font-semibold text-foreground group-hover:text-primary transition-colors">+91 97239 22145</span>
                    </div>
                  </a>

                  {/* Location */}
                  <div className="flex items-start gap-4 group">
                    <div className="p-3 bg-accent rounded-xl text-primary flex-shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-muted-foreground uppercase block tracking-wider mb-1">Location</span>
                      <span className="font-semibold text-foreground">Surat, Gujarat, India</span>
                    </div>
                  </div>

                  {/* LinkedIn */}
                  <a
                    href="https://www.linkedin.com/in/harmin-kalathiya-03058a297"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-4 hover:text-foreground transition-colors group"
                  >
                    <div className="p-3 bg-accent rounded-xl text-primary group-hover:bg-primary/10 transition-colors flex-shrink-0">
                      <FaLinkedin className="w-5 h-5" />
                    </div>
                    <div className="flex items-center gap-1">
                      <div>
                        <span className="text-[10px] font-bold text-muted-foreground uppercase block tracking-wider mb-1">LinkedIn</span>
                        <span className="font-semibold text-foreground group-hover:text-primary transition-colors">harmin-kalathiya</span>
                      </div>
                      <ExternalLink className="w-3 h-3 text-muted-foreground self-center mt-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </a>

                  {/* GitHub */}
                  <a
                    href="https://github.com/harminK"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-4 hover:text-foreground transition-colors group"
                  >
                    <div className="p-3 bg-accent rounded-xl text-primary group-hover:bg-primary/10 transition-colors flex-shrink-0">
                      <FaGithub className="w-5 h-5" />
                    </div>
                    <div className="flex items-center gap-1">
                      <div>
                        <span className="text-[10px] font-bold text-muted-foreground uppercase block tracking-wider mb-1">GitHub</span>
                        <span className="font-semibold text-foreground group-hover:text-primary transition-colors">harminK</span>
                      </div>
                      <ExternalLink className="w-3 h-3 text-muted-foreground self-center mt-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </a>

                </div>

                {/* Availability Pulse status line */}
                <div className="mt-8 pt-6 border-t border-border/60">
                  <div className="flex items-center gap-2 text-xs font-bold tracking-widest font-mono text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3.5 py-1.5 rounded-full uppercase w-fit">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    <span>Available for opportunities</span>
                  </div>
                </div>

              </div>

              {/* Styled dark google map iframe wrapper */}
              <div className="w-full h-64 rounded-2xl border border-border border-green-glow overflow-hidden relative group bg-card shadow-sm p-1.5">
                <div className="w-full h-full rounded-xl overflow-hidden relative">
                  <iframe
                    title="Harmin Location Map"
                    src="https://maps.google.com/maps?q=Surat,Gujarat,India&t=&z=13&ie=UTF8&iwloc=&output=embed"
                    width="100%"
                    height="100%"
                    // style={{
                    //   border: 0,
                    //   filter: "grayscale(1) invert(0.9) contrast(1.2) opacity(0.8)",
                    // }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                  <div className="absolute inset-0 border border-border group-hover:border-primary/20 transition-colors pointer-events-none rounded-xl" />
                </div>
              </div>

            </FadeInWhenVisible>
          </div>

        </div>

      </div>
    </div>
  );
}
