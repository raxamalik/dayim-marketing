import { Facebook, Linkedin, Youtube } from "lucide-react";
import { Link } from "react-router-dom";
import defaultLogo from "@/assets/DayimSlogan.png";

type SocialKind = "facebook" | "linkedin" | "youtube";

type SocialLink = {
  kind: SocialKind;
  href: string;
  label?: string;
};

export type FooterProps = {
  logoSrc?: string;
  companyName?: string;
  phone?: string;
  email?: string;
  addressLines?: string[];
  socialLinks?: SocialLink[];
  className?: string;
};

const socialIconByKind: Record<SocialKind, React.ComponentType<{ size?: string | number }>> = {
  facebook: Facebook,
  linkedin: Linkedin,
  youtube: Youtube,
};

const Footer = ({
  logoSrc = defaultLogo,
  companyName = "Dayim Marketing Apartments",
  phone = "0308 5111177",
  email = "dayimmarketingapartments@gmail.com",
  addressLines = [
    "Dayim Marketing Apartments",
    "Dayim Marketing, 9-A, 1st/F Main Commercial, Al Kabir Town Phase 2, Raiwind Road, Lahore, Pakistan",
  ],
  socialLinks = [
    { kind: "facebook", href: "#", label: "Facebook" },
    { kind: "linkedin", href: "#", label: "LinkedIn" },
    { kind: "youtube", href: "#", label: "YouTube" },
  ],
  className = "",
}: FooterProps) => {
  const year = new Date().getFullYear();

  return (
    <footer className={`bg-foreground pt-12 pb-8 px-4 sm:px-6 lg:px-8 ${className}`}>
      <div className="container-custom">
        {/* Top section */}
        <div className="flex flex-col lg:flex-row justify-between gap-8 mb-6">
          {/* Logo + Contact */}
          <div>
            <Link to="/" className="flex items-center mb-6">
              <img
                src={logoSrc}
                alt={companyName}
                className="h-12 w-auto object-contain"
                loading="lazy"
              />
            </Link>

            <div className="space-y-2">
              <a
                href={phone ? `tel:${phone.replace(/\s+/g, "")}` : undefined}
                className="text-background/50 text-sm hover:text-background/80 transition-colors block"
              >
                {phone}
              </a>

              {email ? <p className="text-background/50 text-sm">{email}</p> : null}
            </div>
          </div>

          {/* Social Icons */}
          <div className="flex items-start gap-3">
            {socialLinks.map((social, i) => {
              const Icon = socialIconByKind[social.kind];
              return (
              <a
                key={i}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center text-background/60 hover:bg-background/20 hover:text-background transition-all duration-300 hover:scale-110"
              >
                <Icon size={16} />
              </a>
            )})}
          </div>
        </div>

        {/* Address block */}
        <div className="text-background/50 text-sm font-light space-y-1 mb-8">
          {addressLines.map((line, idx) =>
            idx === 0 ? (
              <p key={idx} className="font-medium text-background/70">
                {line}
              </p>
            ) : (
              <p key={idx}>{line}</p>
            )
          )}
        </div>

        {/* Bottom */}
        <div className="flex items-center justify-center gap-4 pt-6 border-t border-background/10">
          <p className="text-background/40 text-xs text-center sm:text-right">
            © {year} {companyName}. All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
