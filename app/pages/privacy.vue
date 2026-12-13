<script setup lang="ts">
import { REPO_URL } from "~/composables/useGitHub";

const PAGE_URL = "https://www.jet-pilot.app/privacy/";
const title = "Privacy — JET Pilot";
const description =
  "What JET Pilot does with your data: no account, no telemetry, credentials in your system keychain, and exactly which services the app and this website talk to.";

useHead({ link: [{ rel: "canonical", href: PAGE_URL }] });
useSeoMeta({
  title,
  description,
  ogType: "website",
  ogSiteName: "JET Pilot",
  ogTitle: title,
  ogDescription: description,
  ogImage: "https://www.jet-pilot.app/images/og-image.png",
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogUrl: PAGE_URL,
  twitterCard: "summary_large_image",
  twitterTitle: title,
  twitterDescription: description,
  twitterImage: "https://www.jet-pilot.app/images/og-image.png",
});

const UPDATED = "2026-12-13";
const updated = new Intl.DateTimeFormat("en", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
  new Date(`${UPDATED}T00:00:00Z`),
);

/* Our own copy, never visitor input, so v-html is safe here. */
const sections: { id: string; title: string; paragraphs?: string[]; items?: string[] }[] = [
  {
    id: "summary",
    title: "In short",
    paragraphs: [
      "JET Pilot is a desktop app that runs on your computer. There is no account, no sign-up, no analytics and no telemetry in the app. JET Pilot has no servers that receive your cluster data, credentials or anything you do in the app.",
    ],
  },
  {
    id: "on-your-computer",
    title: "What stays on your computer",
    items: [
      "<strong>Your kubeconfig files.</strong> JET Pilot reads them and only writes to one when you export a cluster into it, after making a backup.",
      "<strong>Clusters you add in JET Pilot</strong> go into its own kubeconfig, <code>~/.kube/jet-pilot/config</code>. Their tokens and keys are stored in your system keychain (macOS Keychain, Windows Credential Manager or the Secret Service on Linux), not in plain files.",
      "<strong>The built-in terminal</strong> uses a temporary, owner-only kubeconfig that contains just the current context.",
      "<strong>Settings, themes and the change history</strong> that the Health page shows are stored in JET Pilot’s app data folder on your computer.",
    ],
  },
  {
    id: "network",
    title: "Who the app talks to",
    paragraphs: ["JET Pilot only connects to:"],
    items: [
      "<strong>Your clusters</strong>, and the <strong>cloud accounts you connect</strong> (such as AWS, Google Cloud or Azure), using your own credentials, to show and change your resources.",
      "<strong>updates.jet-pilot.app</strong>, to check for updates when it starts (you can turn this off in Settings) and when you ask it to. The update server counts how many update checks it gets each day. It does not store IP addresses or anything else about the request.",
      "<strong>www.jet-pilot.app</strong>, to read a small announcements file at launch.",
      "<strong>Open VSX</strong> (open-vsx.org), only while you browse the theme gallery.",
      "<strong>Artifact Hub</strong> and <strong>your Helm repositories</strong>, only when you look for or install charts.",
      "<strong>The official download locations</strong> of kubectl, Helm and kubelogin (dl.k8s.io, get.helm.sh and GitHub), only when you ask JET Pilot to install one of them.",
    ],
  },
  {
    id: "ask-ai",
    title: "Ask AI",
    paragraphs: [
      "Ask AI is off until you pick an agent in Settings › AI. It starts an AI agent you already have installed, such as Claude Code, Codex or Gemini CLI, in a terminal tab with <code>kubectl</code> pinned to one cluster. That agent reads what it needs with your credentials and sends it to its own provider, under your own account and that provider’s privacy policy. JET Pilot stores no AI keys and sends nothing to any AI provider itself.",
    ],
  },
  {
    id: "website",
    title: "This website",
    paragraphs: [
      "www.jet-pilot.app is hosted on GitHub Pages, which keeps standard server logs, such as IP addresses, under GitHub’s privacy statement. The site uses Google Analytics to count visits and see which pages people read; Google sets cookies for this and handles the data under its own privacy policy. You can block it with any content blocker without losing anything on the site. Downloads are served by GitHub Releases.",
    ],
  },
  {
    id: "changes",
    title: "Questions and changes",
    paragraphs: [
      `JET Pilot is open source, so you can check all of the above in its <a href="${REPO_URL}">source code</a>. Questions go to <a href="${REPO_URL}/issues">GitHub issues</a>. If what JET Pilot does with data changes, this page changes with it, and the date at the top shows when it last did.`,
    ],
  },
];
</script>

<template>
  <main id="main">
    <header class="container-x pb-14 pt-36 sm:pb-20 sm:pt-44">
      <h1 class="display text-[3.4rem] sm:text-[5.5rem] lg:text-[6.25rem]">Privacy</h1>
      <p class="mt-6 max-w-xl text-[1.06rem] leading-relaxed text-muted sm:text-[1.15rem]">
        What JET Pilot does with your data, and what this website does.
      </p>
      <p class="mt-4 text-[0.85rem] text-faint">
        Last updated <time :datetime="UPDATED">{{ updated }}</time>
      </p>
    </header>

    <div class="border-b border-line">
      <section
        v-for="section in sections"
        :id="section.id"
        :key="section.id"
        class="section border-t border-line py-12 sm:py-16"
        :aria-labelledby="`${section.id}-title`"
      >
        <div class="container-x grid gap-x-10 gap-y-5 lg:grid-cols-12">
          <div class="lg:col-span-3">
            <h2 :id="`${section.id}-title`" class="text-[1.3rem] font-semibold tracking-[-0.03em] sm:text-[1.5rem]">
              {{ section.title }}
            </h2>
          </div>
          <div class="min-w-0 lg:col-span-9">
            <p
              v-for="(text, p) in section.paragraphs"
              :key="text"
              class="prose-inline max-w-2xl text-pretty text-[1.06rem] leading-relaxed text-muted"
              :class="p > 0 ? 'mt-4' : ''"
              v-html="text"
            />
            <ul v-if="section.items" class="max-w-3xl space-y-3" :class="section.paragraphs ? 'mt-4' : ''">
              <li
                v-for="item in section.items"
                :key="item"
                class="item prose-inline relative pl-5 text-[0.98rem] leading-relaxed text-muted"
                v-html="item"
              />
            </ul>
          </div>
        </div>
      </section>
    </div>

    <LazySiteFooter hydrate-on-visible />
  </main>
</template>

<style scoped>
.section {
  scroll-margin-top: 4rem;
}

.item::before {
  content: "";
  position: absolute;
  left: 0.25rem;
  top: 0.72em;
  width: 0.3rem;
  height: 0.3rem;
  border-radius: 999px;
  background: var(--line-strong);
}

.prose-inline :deep(strong) {
  font-weight: 550;
  color: var(--fg);
}
.prose-inline :deep(code) {
  border-radius: 0.375rem;
  background: color-mix(in srgb, var(--fg) 6%, transparent);
  padding: 0.1rem 0.35rem;
  font-size: 0.84em;
  color: var(--fg);
  word-break: break-word;
}
.prose-inline :deep(a) {
  color: var(--fg);
  text-decoration: underline;
  text-decoration-color: var(--line-strong);
  text-underline-offset: 4px;
}
.prose-inline :deep(a:hover) {
  text-decoration-color: var(--fg);
}
</style>
