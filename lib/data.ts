export interface ProjectEvent {
  /** Display label, e.g. "Sonnenwende '26" */
  title: string;
  /** ISO date string — when the badge becomes visible (announce phase) */
  showFrom: string;
  /** ISO date string — when the event actually starts */
  starts: string;
  /** ISO date string — when the event ends */
  ends: string;
  /** ISO date string — when the badge stops rendering (grace period after end) */
  hideAfter: string;
  /** Click target — App Store Custom Product Page or deep link */
  href: string;
}

/**
 * Text overlay rendered on top of the project thumbnail. Lives as real HTML
 * (not baked into the image) so glyphs stay browser-sharp regardless of card
 * display width.
 */
export interface ProjectOverlay {
  eyebrow?: string;
  stat?: { value: string; unit?: string };
  wordmark?: string;
  tagline?: string;
  /** "light" = light background (default, dark text). "dark" = dark background (cream text). */
  tone?: "light" | "dark";
}

export interface Project {
  name: string;
  category: string;
  description: string;
  status?: string;
  github?: string;
  appStore?: string;
  url?: string;
  urlLabel?: string;
  icon?: string;
  thumbnail?: string;
  illustration?: "light" | "timing" | "code" | "game" | "seeds";
  overlay?: ProjectOverlay;
  event?: ProjectEvent;
}

export const hoho = {
  name: "Pokémon HOHO",
  illustration: "game",
  category: "ROM-Hack",
  description: "Ein Paket ist verschwunden. Folge seiner Spur durch das verschneite Hoenn. Auf der HOHO-Website kannst du direkt im Browser spielen und die Komplettlösung nachschlagen.",
  url: "https://hoho.peakforge.dev",
  urlLabel: "Zur HOHO-Website",
} satisfies Project;

export const projects: Project[] = [
  hoho,
  {
    name: "LuxMaster",
    illustration: "light",
    category: "iOS-App",
    description: "Lichtmessung mit der iPhone-Kamera – einfach erfassen, wie hell deine Umgebung ist.",
    status: "Aktiv",
    github: "https://github.com/peakforge-dev/luxmaster",
    appStore: "https://apps.apple.com/ch/app/luxmaster/id6760295083",
    icon: "/images/icon-luxmaster.png",
    thumbnail: "/images/luxmaster-thumbnail-readable.png",
    overlay: {
      eyebrow: "Tageslicht",
      stat: { value: "12'400", unit: "lx" },
      wordmark: "LuxMaster",
      tagline: "Lichtmessung mit dem iPhone",
    },
    event: {
      title: "Sonnenwende '26",
      showFrom: "2026-06-07T00:00:00+02:00",
      starts: "2026-06-20T00:00:00+02:00",
      ends: "2026-06-22T23:59:59+02:00",
      // Badge disappears as soon as the event ends — no grace period.
      hideAfter: "2026-06-22T23:59:59+02:00",
      href: "https://apps.apple.com/ch/app/luxmaster/id6760295083",
    },
  },
  {
    name: "Seedbase",
    illustration: "seeds",
    category: "Gartenwerkzeug",
    description:
      "Saatgut-Datenbank mit lokalen Kulturdaten für das Schweizer Mittelland und optionaler KI-Anreicherung.",
    status: "Pausiert",
    url: "https://seedbase.peakforge.dev",
  },
];

export const siteConfig = {
  name: "Peakforge",
  motto: "Nützliche Ideen. Einfach umgesetzt.",
  description: "Von der Lichtmessung mit dem iPhone bis zum Weihnachtsabenteuer in Hoenn.",
  github: "https://github.com/peakforge-dev",
  email: "hello@peakforge.dev",
  whatsapp: {
    label: "Nachricht auf WhatsApp",
    href: "/whatsapp",
  },
  domain: "peakforge.dev",
} as const;
