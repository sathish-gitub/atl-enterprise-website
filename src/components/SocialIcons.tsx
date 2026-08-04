import Link from "next/link";

type SocialIconsProps = {
  links: ReadonlyArray<{
    name: string;
    href: string;
  }>;
  iconClassName?: string;
};

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill="currentColor"
    >
      <path d="M4.98 3.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5ZM3 9h4v12H3V9Zm7 0h3.83v1.64h.05c.53-.95 1.84-1.95 3.79-1.95 4.05 0 4.8 2.66 4.8 6.11V21h-4v-5.57c0-1.33-.02-3.05-1.86-3.05-1.86 0-2.14 1.45-2.14 2.95V21h-4V9Z" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill="currentColor"
    >
      <path d="M13.5 9H16V6h-2.5C10.46 6 9 7.79 9 10.33V13H7v3h2v5h3v-5h2.4l.6-3H12v-2.36c0-.9.25-1.64 1.5-1.64Z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill="currentColor"
    >
      <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.9A3.85 3.85 0 0 0 3.9 7.75v8.5a3.85 3.85 0 0 0 3.85 3.85h8.5a3.85 3.85 0 0 0 3.85-3.85v-8.5a3.85 3.85 0 0 0-3.85-3.85h-8.5Zm8.85 1.45a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.9a3.1 3.1 0 1 0 0 6.2 3.1 3.1 0 0 0 0-6.2Z" />
    </svg>
  );
}

function SocialIcon({ name, className }: { name: string; className?: string }) {
  if (name === "LinkedIn") {
    return <LinkedInIcon className={className} />;
  }

  if (name === "Facebook") {
    return <FacebookIcon className={className} />;
  }

  return <InstagramIcon className={className} />;
}

export function SocialIcons({ links, iconClassName }: SocialIconsProps) {
  return (
    <div className="flex items-center gap-2">
      {links.map((link) => (
        <Link
          key={link.name}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={link.name}
          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/25 text-white/90 transition duration-300 hover:-translate-y-0.5 hover:border-[var(--atl-orange)] hover:bg-[var(--atl-orange)] hover:text-white"
        >
          <SocialIcon name={link.name} className={iconClassName ?? "h-4 w-4"} />
        </Link>
      ))}
    </div>
  );
}
