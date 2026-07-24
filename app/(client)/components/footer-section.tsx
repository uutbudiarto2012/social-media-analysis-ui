
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Icon } from "@/components/icon";
import { QrCode } from "lucide-react";

export default function FooterSection() {
  const links = [
    { name: "About", href: "#about", icon: 'mdi:about-variant' },
    { name: "Privacy Policy", href: "#privacy", icon: 'material-symbols:privacy-tip' },
    { name: "Terms of Service", href: "#terms", icon: 'wordpress:post-terms' },
  ];

  const socials = [
    { name: "X", href: "#", icon: 'mynaui:x-twitter-solid' },
    { name: "Telegram", href: "#", icon: 'hugeicons:telegram' },
    { name: "Website", href: "#", icon: 'mdi:globe' },
  ];

  return (
    <footer className="relative overflow-hidden bg-white py-20 dark:bg-transparent">
      <div className="container mx-auto px-3">
        {/* Background Glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_center,rgba(99,102,241,0.08),transparent_45%)] dark:bg-[radial-gradient(circle_at_bottom_center,rgba(99,102,241,0.16),transparent_45%)]" />
        <div className="relative z-10 mx-auto container md:px-6">
          {/* Top Card */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            viewport={{ once: false, amount: 0.25 }}
          // className="rounded-[34px] border border-sky-200/50 bg-white p-8 shadow-[0_15px_40px_rgba(99,102,241,0.08)] dark:border-sky-500/20 dark:bg-[linear-gradient(180deg,rgba(34,36,90,0.92),rgba(10,10,28,0.96))] dark:shadow-[0_0_30px_rgba(79,70,229,0.16)]"
          >
            <div className="grid gap-10 lg:grid-cols-12">
              {/* Brand */}
              <div className="lg:col-span-5">
                <Link href={'/'} className="flex items-center gap-2">
                  <QrCode />
                  <h3 className="text-lg md:text-2xl font-semibold">
                    <span>Socmed</span> <span>Analytics</span>
                  </h3>
                </Link>

                <p className="mt-6 max-w-md leading-8 text-zinc-600 dark:text-zinc-300">
                  Discover your score, unlock exclusive rewards, and join a trusted
                  community built for active users.
                </p>
              </div>

              {/* Links */}
              <div className="lg:col-span-3">
                <h4 className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-sky-600 dark:text-sky-400">
                  Links
                </h4>

                <div className="space-y-4">
                  {links.map((item, index) => {

                    return (
                      <Link
                        key={index}
                        href={item.href}
                        className="group flex items-center gap-3 text-zinc-600 transition hover:text-sky-600 dark:text-zinc-300 dark:hover:text-sky-300"
                      >
                        <Icon icon={item.icon} className="h-4 w-4" />
                        <span>{item.name}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Social */}
              <div className="lg:col-span-4">
                <h4 className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-sky-600 dark:text-sky-400">
                  Social Links
                </h4>

                <div className="flex flex-wrap gap-3">
                  {socials.map((item, index) => {

                    return (
                      <Link
                        key={index}
                        href={item.href}
                        className="flex h-12 w-12 items-center justify-center rounded-2xl border border-sky-200/300 bg-sky-400/10 text-sky-600 transition hover:-translate-y-1 hover:border-sky-300 hover:bg-white dark:border-sky-500/20 dark:bg-white/5 dark:text-sky-300 dark:hover:bg-white/10"
                      >
                        <Icon icon={item.icon} className="h-5 w-5" />
                      </Link>
                    );
                  })}
                </div>

                <p className="mt-5 text-sm leading-7 text-zinc-500 dark:text-zinc-400">
                  Follow our official channels for updates, reward snapshots, and
                  new campaigns.
                </p>
              </div>
            </div>
            {/* Bottom */}
            <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-sky-100 pt-6 text-sm text-zinc-500 dark:border-sky-500/10 dark:text-zinc-400 md:flex-row">
              <p>© 2026 Terravest. All rights reserved.</p>

              <p>Built with trust, transparency, and rewards.</p>
            </div>
          </motion.div>

        </div>
      </div>
    </footer>
  );
}