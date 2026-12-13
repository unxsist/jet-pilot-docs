/* FAQ content, shared by the FAQ section and the FAQPage structured data. */
export const faqs = [
  {
    q: "Is JET Pilot really free?",
    a: `Yes. JET Pilot is open source under the MIT licence. There is no paid tier, no trial and no account — download it and go.`,
  },
  {
    q: "macOS says JET Pilot is “damaged” or can’t be opened. What now?",
    a: `Nothing is wrong with the app: JET Pilot isn’t notarized by Apple, so macOS quarantines it after download. Open Terminal and run <code>xattr -dr com.apple.quarantine "/Applications/JET Pilot.app"</code> once. Auto-updates keep working afterwards. Installing with Homebrew (<code>brew install --cask unxsist/tap/jet-pilot</code>) takes care of this for you.`,
  },
  {
    q: "Windows SmartScreen warns me about the installer.",
    a: `The Windows installers aren’t code-signed, so SmartScreen may show a warning the first time. Click <strong>More info</strong> and then <strong>Run anyway</strong>.`,
  },
  {
    q: "How do I run the AppImage on Linux?",
    a: `Make it executable first with <code>chmod +x JET.Pilot_*.AppImage</code>, then run it. Prefer packages? Use the .deb (Debian, Ubuntu) or .rpm (Fedora, RHEL) instead.`,
  },
  {
    q: "What do I need to connect to my clusters?",
    a: `A kubeconfig, or a cloud account. JET Pilot finds the kubeconfig files you already have, and from 2.0 it connects AWS, Google Cloud, Azure, DigitalOcean, Akamai, Civo, Scaleway, Vultr and Exoscale and finds the clusters in them. You can also paste a kubeconfig, import a file or enter a cluster by hand, and reach a cluster through a SOCKS5 or HTTP proxy or an SSH jump host. It uses <code>kubectl</code> for some tasks and <code>helm</code> to install, upgrade and roll back charts; if you don’t have them, Settings › Advanced downloads checksum-verified copies. It works with any conformant cluster you can reach, including exec-plugin and SSO sign-ins such as kubelogin, AWS IAM Identity Center, gcloud and az.`,
  },
  {
    q: "How does signing in work?",
    a: `When a session runs out, JET Pilot shows a quiet notice and lets you sign in without leaving the app: device codes and sign-in links show up in a dialog, and your views, log streams and port forwards reconnect on their own. Background checks never start a sign-in, so no browser window opens out of nowhere.`,
  },
  {
    q: "Can I use several clusters and kubeconfig files at once?",
    a: `Yes. JET Pilot finds <code>~/.kube/config</code>, <code>$KUBECONFIG</code>, <code>~/.kube/*.yaml</code> and <code>~/.kube/config.d</code>, and the Clusters hub lists every context in them. Select several contexts and namespaces together: tables aggregate everything and show Context and Namespace columns so you always know where a resource lives.`,
  },
  {
    q: "How does JET Pilot stay up to date with my cluster?",
    a: `From v1.37, lists stream changes from the Kubernetes API through watches instead of polling <code>kubectl</code>. Changes show up in a fraction of a second — about 200 ms from scaling a Deployment to the update on screen in our tests against a real kube-apiserver — and coming back to a view is instant.`,
  },
  {
    q: "Can I use the theme from my editor?",
    a: `Yes. From v1.38, JET Pilot imports the colour theme formats editors commonly use: JSON colour themes (JSONC and <code>include</code> chains too) and <code>.tmTheme</code>-style colour schemes. Drop the file on Settings › Appearance, or install a theme from an open theme gallery inside the app. The theme’s interface colours become JET Pilot’s palette, its syntax colours the YAML editor and its terminal colours the terminal. Want to see it first? <a href="/themes/#try">Preview your theme on the website</a>: it’s converted in your browser.`,
  },
  {
    q: "Why does the gallery only install MIT-licensed themes?",
    a: `JET Pilot is MIT licensed, and we want everything it downloads and installs for you to fit that licence without reviewing extensions one by one. So the gallery only installs themes whose licence is MIT, or allows MIT (such as <code>MIT OR Apache-2.0</code>). That still covers most popular themes. A theme under another licence isn’t blocked: you can import a file you already have yourself.`,
  },
  {
    q: "Does JET Pilot modify my kubeconfig?",
    a: `No. It reads your kubeconfig files and only writes to one when you export a cluster into it (after making a backup). Clusters you add in JET Pilot go into its own kubeconfig, <code>~/.kube/jet-pilot/config</code>, with their tokens and keys in your system keychain. The built-in terminal uses a temporary, owner-only kubeconfig that contains just the current context.`,
  },
  {
    q: "Do clusters I add in JET Pilot work in kubectl and k9s?",
    a: `Yes. JET Pilot’s kubeconfig gets credentials through a small helper, <code>jetpilot-auth</code>, so <code>KUBECONFIG=~/.kube/config:~/.kube/jet-pilot/config kubectl get pods</code> works, and so does k9s. Settings › Advanced shows the line to copy.`,
  },
  {
    q: "Does JET Pilot collect any data?",
    a: `No. There is no account, no analytics and no telemetry in the app. It talks to your clusters, and to the cloud accounts you connect, with your own credentials. Besides that it only checks for updates, reads a small announcements file from this site, contacts Open VSX while you browse the theme gallery, talks to Artifact Hub and your Helm repositories when you look for or install charts, and downloads kubectl, Helm or kubelogin from their official sources when you ask it to. The update server counts how many update checks it gets each day and keeps nothing else. The data behind the Health page’s upgrade checks ships with each release, and the changes JET Pilot records stay on your computer. <a href="/privacy/">The privacy page</a> has the details.`,
  },
  {
    q: "Does Ask AI send my cluster data anywhere?",
    a: `Not unless you turn it on, and never through JET Pilot. Ask AI starts an AI agent you already have installed, such as Claude Code, Codex or Gemini CLI, in a terminal tab with <code>kubectl</code> pinned to one cluster. The agent reads what it needs with your credentials and sends that to its own provider, under your own account; JET Pilot stores no keys and sends nothing itself. On read-only clusters the agent starts in its read-only or plan mode. Pick an agent, or none, in Settings › AI.`,
  },
  {
    q: "How do updates work?",
    a: `JET Pilot has a built-in updater that checks for new versions and installs them for you. Homebrew users can also run <code>brew upgrade --cask unxsist/tap/jet-pilot</code>.`,
  },
  {
    q: "What is it built with?",
    a: `Rust and Tauri 2 for the native app, Vue 3 and TypeScript for the interface. Because Tauri uses the operating system’s own webview, the downloads are small: 17 MB for the Windows installer, about 29 MB for macOS and 30 MB for the Linux packages (the AppImage, which bundles its own libraries, is about 100 MB).`,
  },
];

export const faqJsonLd = () =>
  JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a.replace(/<[^>]+>/g, "") },
    })),
  });
