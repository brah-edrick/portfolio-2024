import React from "react";
import {
  faGithub,
  faLinkedin,
  faSpotify,
  faStrava,
} from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { McpIcon } from "@/components/atoms/McpIcon";
import { SITE_CONFIG } from "@/data/portfolio";

interface SocialsNavProps {
  className?: string;
}

const socialItems = [
  {
    name: "GitHub",
    href: SITE_CONFIG.socials.github,
    render: () => <FontAwesomeIcon icon={faGithub} className="w-4 h-4" />,
  },
  {
    name: "brah-mcp (Model Context Protocol)",
    href: SITE_CONFIG.socials.mcp,
    render: () => <McpIcon size="1x" className="w-4 h-4" />,
  },
  {
    name: "LinkedIn",
    href: SITE_CONFIG.socials.linkedin,
    render: () => <FontAwesomeIcon icon={faLinkedin} className="w-4 h-4" />,
  },
  {
    name: "Spotify",
    href: SITE_CONFIG.socials.spotify,
    render: () => <FontAwesomeIcon icon={faSpotify} className="w-4 h-4" />,
  },
  {
    name: "Strava",
    href: SITE_CONFIG.socials.strava,
    render: () => <FontAwesomeIcon icon={faStrava} className="w-4 h-4" />,
  },
];

export const SocialsNav: React.FC<SocialsNavProps> = ({ className = "" }) => {
  return (
    <nav aria-label="Social links" className={className}>
      <ul className="flex items-center gap-2">
        {socialItems.map((item) => (
          <li key={item.name}>
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.name}
              title={item.name}
              className="w-9 h-9 rounded-[4px] border border-hairline bg-btn-secondary flex items-center justify-center text-ink-secondary hover:bg-btn-secondary-hover hover:text-accent hover:border-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              {item.render()}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};
