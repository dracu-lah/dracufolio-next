import Image from "next/image";
import Link from "next/link";
import { GithubLogo } from "@/components/common/icons";
import { GITHUB_HANDLE, GITHUB_URL, githubRepo } from "@/data/contact";

import Badge from "@/components/common/Badge";
import Reveal from "@/components/common/Reveal";

type Item = {
  name: string;
  logo?: string;
  href: string;
  internal?: boolean;
  description: string;
  meta: string;
};

const items: Item[] = [
  {
    name: "TMPlayer",
    logo: "/logos/tmplayer.png",
    href: "/projects/tmplayer",
    internal: true,
    description:
      "Telegram video player for Android TV, phones, Windows and Linux. Signs in with a QR code and streams from your own chats while the file is still downloading.",
    meta: "Kotlin · Jetpack Compose · TDLib · Media3 · GPL-3.0",
  },
  {
    name: "Sukkiri Launcher",
    logo: "/logos/sukkiri-launcher.png",
    href: "/projects/sukkiri-launcher",
    internal: true,
    description:
      "Minimal Android launcher in plain Java, under 100 KB (a 71,000 byte APK), with no ads, no analytics and no internet permission.",
    meta: "Java · Android · GPL-3.0",
  },
  {
    name: "TapTL",
    logo: "/logos/taptl.png",
    href: "/projects/taptl",
    internal: true,
    description:
      "Live on-screen translator for Android games. Reads the text on screen and draws English over it, offline, with no root.",
    meta: "Kotlin · Jetpack Compose · ML Kit · MIT",
  },
  {
    name: "Animated Login Page",
    href: "/projects/animated-login-page",
    internal: true,
    description:
      "Animated sign-in page whose characters follow the cursor, lean in while you type and throw confetti on success. Plain HTML, CSS and JavaScript with inline SVG, no build step.",
    meta: "JavaScript · SVG · MIT",
  },
  {
    name: "Resume Builder",
    logo: "/logos/resume-builder.png",
    href: "/projects/resume-builder",
    internal: true,
    description:
      "Free developer resume builder with live editing and PDF import. Accepted into js.org as resumebuilder.js.org.",
    meta: "React · js.org",
  },
  {
    name: "LangSync",
    href: "/projects/langsync",
    internal: true,
    description:
      "Keeps every locale file in step with one source file, translating only the keys that changed and keeping ICU plurals valid.",
    meta: "CLI · Python · MIT",
  },
  {
    name: "Image Cropper",
    href: "/projects/image-cropper",
    internal: true,
    description:
      "shadcn/ui registry component for uploading and cropping images.",
    meta: "React · shadcn/ui",
  },
  {
    name: "Email Sender",
    href: "/projects/email-sender",
    internal: true,
    description:
      "Next.js app for personalised bulk email from your own Gmail account, one delivery per recipient, sent over SMTP with an app password.",
    meta: "Next.js · Nodemailer",
  },
  {
    name: "swaydots and hyprdots",
    href: githubRepo("swaydots"),
    description:
      "The Sway setup I work in every day, one branch per laptop: power management that keeps the battery between 50 and 80 percent, lid and idle scripts, clipboard history and screen recording. Hyprland lives in hyprdots.",
    meta: "Shell · Sway · Hyprland",
  },
  {
    name: "Kerala Calendar",
    href: githubRepo("kerala-calendar"),
    description:
      "A paper wall-calendar popup for Linux desktops with Kerala's gazette holidays and the Malayalam date for every day. A layer-shell overlay on Sway and Hyprland, a plain window on X11 and GNOME.",
    meta: "Python · GTK · Waybar",
  },
  {
    name: "Next.js on Cloudflare Workers",
    href: githubRepo("opennext-cloudflare-implementation"),
    description:
      "Step by step guide to moving a Next.js app from Vercel to Cloudflare Workers with OpenNext: the R2, D1 and Durable Object bindings, image caching rules and the deploy pipeline.",
    meta: "Next.js · OpenNext · Cloudflare",
  },
  {
    name: "Gmail Cleaner",
    href: githubRepo("email_cleaner"),
    description:
      "Interactive CLI that clears old mail, spam, drafts and trash from a Gmail account over IMAP. Shows the plan and waits for a typed yes, and has a dry run. Standard library only.",
    meta: "Python · IMAP",
  },
  {
    name: "Nuxt Learning Lab",
    href: githubRepo("nuxt-learning-lab"),
    description:
      "A Nuxt starter written for Next.js developers. Every file explains what it maps to in Next.js: routing, layouts, server routes, auth middleware, Pinia, i18n with RTL, and a Cloudflare deploy.",
    meta: "Nuxt · Vue · Cloudflare · live at nuxt.nevil.dev",
  },
  {
    name: "claude-on-a-diet",
    href: githubRepo("claude-on-a-diet"),
    description:
      "My Claude Code setup packed into one repo: global rules, a token budget hook with a model gate, settings and my own skills. Clone it, run claude, say \"start configuring\", and a fresh machine gets the lot.",
    meta: "Claude Code · Node.js · Python",
  },
  {
    name: "IKEv2 VPN on Linux",
    href: githubRepo("IKEv2-VPN-Setup-Guide"),
    description:
      "Connecting to a certificate based IKEv2 VPN from Linux with NetworkManager and strongSwan: pulling the certificates out of a .p12, the cipher proposals, split tunnelling and DNS, plus a script that does it all.",
    meta: "Shell · strongSwan · NetworkManager",
  },
  {
    name: "Refurbished laptop checklist",
    href: githubRepo("refurbished-laptops-buying-guide"),
    description:
      "What to check before paying for a used laptop: hinges, ports, battery wear from powercfg, dead pixels, every key, disk health, and a BIOS password or MDM lock left by the last owner.",
    meta: "Checklist",
  },
  {
    name: "Community contributions",
    href: "https://github.com/firstcontributions/first-contributions",
    description:
      "Merged pull requests to first-contributions and the FOSSMeet community projects.",
    meta: "first-contributions · FOSSMeet",
  },
];

/**
 * The public repo count, read from GitHub once a day. It was typed in by hand
 * and was fifteen repos behind when anyone looked. If the API is down or rate
 * limited, the sentence drops the number rather than guess one.
 */
const publicRepoCount = async (): Promise<number | null> => {
  try {
    const res = await fetch(`https://api.github.com/users/${GITHUB_HANDLE}`, {
      next: { revalidate: 86400 },
      headers: { Accept: "application/vnd.github+json" },
    });
    if (!res.ok) return null;
    const { public_repos } = (await res.json()) as { public_repos?: number };
    return typeof public_repos === "number" ? public_repos : null;
  } catch {
    return null;
  }
};

const OpenSourceSection = async ({ asPage = false }: { asPage?: boolean }) => {
  const Heading = asPage ? "h1" : "h2";
  // Cards sit one level under the heading, so the page has no skipped level.
  const CardHeading = asPage ? "h2" : "h3";
  const repoCount = await publicRepoCount();
  return (
    <section
      id="open-source"
      className="mx-auto max-w-7xl px-6 py-8 md:px-10 md:py-12 lg:px-14"
    >
      <div className="grid items-start gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
        <div className="flex flex-col gap-5 lg:sticky lg:top-28">
          <Reveal delay={0.08}>
            <Heading className="font-display text-3xl font-bold tracking-tight md:text-4xl">
              Open Source
            </Heading>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="text-lg leading-relaxed text-muted-foreground md:text-xl">
              {repoCount ? `${repoCount} public repos` : "Public repos"} on{" "}
              <a
                className="underline underline-offset-4 transition-colors duration-300 hover:text-accent"
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>{" "}
              since 2022. Selected work below.
            </p>
          </Reveal>
        </div>

        <ul className="divide-y divide-border border-t border-b border-border">
          {items.map((item) => {
            const body = (
              <>
                <CardHeading className="font-display flex items-center gap-3 text-xl font-bold tracking-tight transition-colors duration-300 group-hover:text-accent md:text-2xl">
                  {item.logo ? (
                    <Image
                      src={item.logo}
                      alt=""
                      aria-hidden
                      width={64}
                      height={64}
                      className="size-6 shrink-0 rounded-md object-contain md:size-7"
                    />
                  ) : (
                    <GithubLogo className="size-6 shrink-0 md:size-7" />
                  )}
                  {item.name}
                </CardHeading>
                <p className="pt-2 text-base leading-relaxed text-muted-foreground md:text-lg">
                  {item.description}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-3">
                  {item.meta.split(" · ").map((tag) => (
                    <Badge key={tag}>{tag}</Badge>
                  ))}
                </div>
              </>
            );

            return (
              <li key={item.name}>
                <Reveal>
                  {item.internal ? (
                    <Link href={item.href} className="group block py-6">
                      {body}
                    </Link>
                  ) : (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block py-6"
                    >
                      {body}
                    </a>
                  )}
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default OpenSourceSection;
