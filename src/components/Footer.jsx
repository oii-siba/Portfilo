import React from 'react';
import { Mail, Github, Linkedin, Twitter, Instagram, Facebook, Heart } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import Signature from './Signature';
import BotanicalFooterGarden from './BotanicalFooterGarden';
import GooeyLinkPreview from './GooeyLinkPreview';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="bento-card personal-footer-card vintage-botanical-footer">
          <BotanicalFooterGarden />

          <div className="footer-center-content">
            <Signature
              text="Siba"
              inkMode="calligraphy"
              duration={1.25}
              strokeWidth={2.2}
              size="lg"
              inView
              once
            />
            <p className="footer-thankyou">Thanks for visiting.</p>

            <nav className="footer-social-pills" aria-label="Footer Social Links">
              <GooeyLinkPreview
                href={`mailto:${PERSONAL_INFO.email}`}
                platform="email"
                label="Email"
                handle={PERSONAL_INFO.email}
                description="Send a direct message for freelance or collaborations."
                accentColor="#064BFF"
                external={false}
                className="footer-social-pill"
                ariaLabel="Email"
              >
                <Mail size={18} strokeWidth={2} />
              </GooeyLinkPreview>

              <GooeyLinkPreview
                href={PERSONAL_INFO.socials.twitter}
                platform="twitter"
                label="X / Twitter"
                handle="@Siba0798"
                description="Short updates on UI, frontend engineering & builds."
                accentColor="#FF873D"
                className="footer-social-pill"
                ariaLabel="X / Twitter"
              >
                <Twitter size={18} strokeWidth={2} />
              </GooeyLinkPreview>

              <GooeyLinkPreview
                href={PERSONAL_INFO.socials.linkedin}
                platform="linkedin"
                label="LinkedIn"
                handle="Sibsankar Maity"
                description="Experience, education & professional network."
                accentColor="#064BFF"
                className="footer-social-pill"
                ariaLabel="LinkedIn"
              >
                <Linkedin size={18} strokeWidth={2} />
              </GooeyLinkPreview>

              <GooeyLinkPreview
                href={PERSONAL_INFO.socials.github}
                platform="github"
                label="GitHub"
                handle={`@${PERSONAL_INFO.githubUsername}`}
                description="Explore source code, commits & open-source tools."
                accentColor="#111111"
                className="footer-social-pill"
                ariaLabel="GitHub"
              >
                <Github size={18} strokeWidth={2} />
              </GooeyLinkPreview>

              <GooeyLinkPreview
                href={PERSONAL_INFO.socials.instagram}
                platform="instagram"
                label="Instagram"
                handle="@oii_siba_07"
                description="Creative snapshots, design notes & daily life."
                accentColor="#F43F46"
                className="footer-social-pill"
                ariaLabel="Instagram"
              >
                <Instagram size={18} strokeWidth={2} />
              </GooeyLinkPreview>

              <GooeyLinkPreview
                href={PERSONAL_INFO.socials.facebook}
                platform="facebook"
                label="Facebook"
                handle="Sibsankar Maity"
                description="Connect & follow updates on Facebook."
                accentColor="#064BFF"
                className="footer-social-pill"
                ariaLabel="Facebook"
              >
                <Facebook size={18} strokeWidth={2} />
              </GooeyLinkPreview>
            </nav>

            <div className="footer-bottom-meta">
              <p className="footer-copy">&copy; 2026 Sibsankar Maity. All rights reserved.</p>
              <p className="footer-made">
                Made with{' '}
                <Heart
                  size={14}
                  fill="#F43F46"
                  stroke="#F43F46"
                  className="footer-heart"
                  aria-label="love"
                />{' '}
                and Code.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
