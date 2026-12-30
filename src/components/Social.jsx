import { Github, Instagram, Linkedin, Twitter, Youtube } from "lucide-react";

const ICONS = { LinkedIn: Linkedin, GitHub: Github, Instagram, X: Twitter, YouTube: Youtube };

export function SocialIcon({ name }) {
  const Icon = ICONS[name];
  return Icon ? <Icon size={18} aria-hidden="true" /> : null;
}

export function SocialLink({ item }) {
  const label = item.href ? item.name : `${item.name} link coming soon`;
  if (!item.href) {
    return (
      <span className="social is-soon" role="img" aria-label={label} title={label}>
        <SocialIcon name={item.name} />
      </span>
    );
  }
  return (
    <a className="social" href={item.href} target="_blank" rel="noreferrer" aria-label={item.name}>
      <SocialIcon name={item.name} />
    </a>
  );
}
