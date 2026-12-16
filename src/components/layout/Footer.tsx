import { Heart, Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { FacebookIcon, InstagramIcon } from "@/components/ui/SocialIcons";
import { siteConfig } from "@/data/site";

const iconMap = {
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  mail: Mail,
  phone: Phone,
};

/**
 * Site footer: brand blurb, quick links, contact info, and social icons
 * on a dark chocolate-brown background. Copyright year is computed so
 * it never needs manual updates.
 */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-brown text-cream">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/5"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-20 left-10 h-64 w-64 rounded-full bg-white/5"
      />

      <div className="relative mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 sm:py-16 lg:grid-cols-[1.3fr_1fr_1fr]">
        <div className="flex flex-col gap-4">
          <Link href="#home" className="flex items-center">
            <Image
              src="/logoCircle.png"
              alt={siteConfig.logoText}
              width={160}
              height={160}
              className="h-16 w-16 object-contain"
            />
          </Link>
          <p className="max-w-sm text-sm text-cream/70">
            {siteConfig.description}
          </p>
          <div className="flex gap-3">
            {siteConfig.social.map((link) => {
              const Icon = iconMap[link.icon];
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-pink hover:text-brown"
                >
                  <Icon className="h-5 w-5" />
                </a>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="font-heading text-base font-medium text-white">Quick Links</h3>
          <ul className="flex flex-col gap-2 text-sm text-cream/70">
            {siteConfig.nav.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition-colors hover:text-pink">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="font-heading text-base font-medium text-white">Contact</h3>
          <ul className="flex flex-col gap-3 text-sm text-cream/70">
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 shrink-0" />
              <a href={`mailto:${siteConfig.contact.email}`} className="transition-colors hover:text-pink">
                {siteConfig.contact.email}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0" />
              <a href={`tel:${siteConfig.contact.phone}`} className="transition-colors hover:text-pink">
                {siteConfig.contact.phone}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0" />
              {siteConfig.contact.location}
            </li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/10 px-5 py-6 text-center text-xs text-cream/60 sm:px-8">
        <p className="flex flex-wrap items-center justify-center gap-1">
          © {year} {siteConfig.name}. Made with love, butter, and a whole lot of chocolate chips.
          <Heart className="h-3.5 w-3.5 fill-pink text-pink" />
        </p>
      </div>
    </footer>
  );
}
