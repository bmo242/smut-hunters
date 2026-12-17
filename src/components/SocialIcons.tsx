import settings from "@/content/settings.json";

const icons = {
  instagram: (
    <path d="M7 3h10a4 4 0 014 4v10a4 4 0 01-4 4H7a4 4 0 01-4-4V7a4 4 0 014-4zm5 5a4 4 0 100 8 4 4 0 000-8zm5.5-1.5h.01" />
  ),
  tiktok: <path d="M14 3v11.5a3.5 3.5 0 11-3.5-3.5M14 3c.5 2.5 2.3 4.2 5 4.5" />,
  goodreads: <path d="M4 5.5C6.5 4 9.5 4 12 5.5 14.5 4 17.5 4 20 5.5v13c-2.5-1.5-5.5-1.5-8 0-2.5-1.5-5.5-1.5-8 0v-13zM12 5.5v13" />,
} as const;

const labels = { instagram: "Instagram", tiktok: "TikTok", goodreads: "Goodreads" } as const;

export function SocialIcons() {
  const socials = settings.socials as Partial<Record<keyof typeof icons, string>>;
  return (
    <div className="flex items-center gap-4">
      {(Object.keys(icons) as (keyof typeof icons)[]).map((key) =>
        socials[key] ? (
          <a
            key={key}
            href={socials[key]}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={labels[key]}
            className="text-champagne/80 transition-colors hover:text-rose"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              {icons[key]}
            </svg>
          </a>
        ) : null,
      )}
    </div>
  );
}
