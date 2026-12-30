import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, Mail } from 'lucide-react';

export type PreviewPlatform = 'github' | 'linkedin' | 'twitter' | 'instagram' | 'facebook' | 'email';

export interface GooeyLinkPreviewProps {
  href: string;
  label: string;
  handle: string;
  description: string;
  platform?: PreviewPlatform;
  accentColor?: string;
  external?: boolean;
  className?: string;
  ariaLabel?: string;
  title?: string;
  children: React.ReactNode;
}

function getDomain(href: string, platform?: PreviewPlatform): string {
  if (platform === 'email' || href.startsWith('mailto:')) return 'mailto:';
  try {
    return new URL(href).hostname.replace(/^www\./, '');
  } catch {
    return 'link';
  }
}

function getShortUrl(href: string, platform?: PreviewPlatform): string {
  if (platform === 'email' || href.startsWith('mailto:')) {
    return href.replace(/^mailto:/, '');
  }
  try {
    const u = new URL(href);
    const cleanPath = u.pathname === '/' ? '' : u.pathname.replace(/\/$/, '');
    return `${u.hostname.replace(/^www\./, '')}${cleanPath}`;
  } catch {
    return href.replace(/^https?:\/\//, '');
  }
}

function getPageTitle(label: string, handle: string, platform?: PreviewPlatform): string {
  switch (platform) {
    case 'github':
      return `${handle.replace('@', '')} (Sibsankar Maity)`;
    case 'linkedin':
      return 'Sibsankar Maity | LinkedIn';
    case 'twitter':
      return `Sibsankar (${handle}) / X`;
    case 'instagram':
      return `Sibsankar Maity (${handle}) • Instagram`;
    case 'facebook':
      return 'Sibsankar Maity | Facebook';
    case 'email':
      return `Email — ${handle}`;
    default:
      return label;
  }
}

/**
 * ComposeUI-inspired Two-Layer SVG Metaball Gooey Hover Preview
 * displaying a live rendered webpage screenshot of the target URL.
 * Supports mouse hover on desktop and first-tap preview / second-tap open on touch devices.
 */
export default function GooeyLinkPreview({
  href,
  label,
  handle,
  description,
  platform,
  external = true,
  className = '',
  ariaLabel,
  title,
  children,
}: GooeyLinkPreviewProps) {
  const filterId = `glp-goo-${useId().replace(/:/g, '')}`;
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const closeTimer = useRef<number | null>(null);
  const isTouchRef = useRef(false);

  const [open, setOpen] = useState(false);
  const [gooey, setGooey] = useState(false);
  const [hasHoveredOnce, setHasHoveredOnce] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [shiftX, setShiftX] = useState(0);
  const [placeBelow, setPlaceBelow] = useState(false);
  const [portalPos, setPortalPos] = useState<{
    left: number;
    top?: number;
    bottom?: number;
    width: number;
  }>({ left: 0, bottom: 0, width: 254 });

  const handleOpen = useCallback(() => {
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    if (wrapperRef.current && typeof window !== 'undefined') {
      const rect = wrapperRef.current.getBoundingClientRect();
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const cardW = vw <= 768 ? Math.min(240, vw - 28) : 254;
      const margin = 14;
      const idealLeft = rect.left + rect.width / 2 - cardW / 2;
      const clampedLeft = Math.min(Math.max(idealLeft, margin), vw - cardW - margin);
      const shouldPlaceBelow = rect.top < 290 && vh - rect.bottom >= 230;
      setShiftX(Math.round(clampedLeft - idealLeft));
      setPlaceBelow(shouldPlaceBelow);
      setPortalPos(
        shouldPlaceBelow
          ? { left: Math.round(clampedLeft), top: Math.round(rect.bottom + 10), width: cardW }
          : { left: Math.round(clampedLeft), bottom: Math.round(vh - rect.top + 10), width: cardW }
      );
    }
    setHasHoveredOnce(true);
    setOpen(true);
    setGooey(true);
  }, []);

  const handleClose = useCallback(() => {
    setOpen(false);
    if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setGooey(false), 450);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onOutside = (e: PointerEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        handleClose();
      }
    };
    document.addEventListener('pointerdown', onOutside);
    return () => document.removeEventListener('pointerdown', onOutside);
  }, [open, handleClose]);

  const isWebUrl = href.startsWith('http://') || href.startsWith('https://');
  const localPreviewMap: Partial<Record<PreviewPlatform, string>> = {
    instagram: '/images/preview-instagram.jpg',
    facebook: '/images/preview-facebook.jpg',
    linkedin: '/images/preview-linkedin.jpg',
    twitter: '/images/preview-twitter.jpg',
  };
  const localScreenshot = platform ? localPreviewMap[platform] : undefined;
  const allowsRemoteScreenshot = platform === 'github' || !platform;
  const screenshotUrl = localScreenshot
    ? localScreenshot
    : isWebUrl && allowsRemoteScreenshot
    ? `https://s0.wp.com/mshots/v1/${encodeURIComponent(href)}?w=640`
    : null;

  const domain = getDomain(href, platform);
  const shortUrl = getShortUrl(href, platform);
  const pageTitle = getPageTitle(label, handle, platform);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isTouchRef.current && !open) {
      e.preventDefault();
      handleOpen();
    }
  };

  return (
    <div
      ref={wrapperRef}
      className="glp-wrapper"
      data-platform={platform || 'default'}
      onPointerDown={(e) => {
        isTouchRef.current = e.pointerType !== 'mouse';
      }}
      onMouseEnter={() => {
        if (!isTouchRef.current) handleOpen();
      }}
      onMouseLeave={() => {
        if (!isTouchRef.current) handleClose();
      }}
      onFocus={() => {
        if (!isTouchRef.current) handleOpen();
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) handleClose();
      }}
    >
      <svg aria-hidden="true" className="sr-only-svg" focusable="false">
        <defs>
          <filter
            id={filterId}
            x="-60%"
            y="-60%"
            width="220%"
            height="220%"
            colorInterpolationFilters="sRGB"
          >
            <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -8"
              result="goo"
            />
          </filter>
        </defs>
      </svg>

      {/* Gooey Silhouette Layer */}
      {(open || gooey) && (
        <div
          className={`glp-goo-stage ${placeBelow ? 'is-below' : ''}`}
          style={{
            marginLeft: `${shiftX}px`,
            ...(gooey ? { filter: `url(#${filterId})` } : {}),
          }}
          aria-hidden="true"
        >
          <div className={`glp-goo-card-blob ${open ? 'is-open' : ''}`} />
        </div>
      )}

      {/* Browser-Tab Style Live Webpage Preview Card (Portaled to body to avoid overflow clipping) */}
      {typeof document !== 'undefined' &&
        (open || gooey) &&
        createPortal(
          <a
            href={href}
            target={external ? '_blank' : undefined}
            rel={external ? 'noopener noreferrer' : undefined}
            className={`glp-preview-card glp-preview-portal ${open ? 'is-open' : ''} ${placeBelow ? 'is-below' : ''}`}
            style={{
              left: `${portalPos.left}px`,
              width: `${portalPos.width}px`,
              ...(portalPos.top !== undefined
                ? { top: `${portalPos.top}px`, bottom: 'auto' }
                : { bottom: `${portalPos.bottom}px`, top: 'auto' }),
            }}
            role="tooltip"
            aria-hidden={!open}
            tabIndex={open ? 0 : -1}
            onMouseEnter={() => {
              if (!isTouchRef.current) handleOpen();
            }}
            onMouseLeave={() => {
              if (!isTouchRef.current) handleClose();
            }}
          >
            <div className="glp-tab-header">
              <div className="glp-tab-title-row">
                <span className="glp-platform-name">{pageTitle}</span>
                <ArrowUpRight size={13} strokeWidth={2.3} className="glp-card-arrow" />
              </div>
              <span className="glp-domain">{domain}</span>
            </div>

            <div className="glp-live-frame">
              {screenshotUrl && hasHoveredOnce && !imgError ? (
                <>
                  {!imgLoaded && (
                    <div className="glp-live-loading">
                      <span>Loading live preview...</span>
                    </div>
                  )}
                  <img
                    src={screenshotUrl}
                    alt={`Live preview of ${pageTitle}`}
                    className={`glp-live-screenshot ${imgLoaded ? 'is-loaded' : ''}`}
                    onLoad={() => setImgLoaded(true)}
                    onError={() => setImgError(true)}
                  />
                </>
              ) : platform === 'email' ? (
                <div className="glp-live-fallback">
                  <Mail size={18} strokeWidth={2} />
                  <span>{handle}</span>
                </div>
              ) : (
                <div className="glp-profile-card">
                  <div className={`glp-profile-banner is-${platform || 'default'}`} />
                  <div className="glp-profile-body">
                    <img
                      src="/images/hero-portrait.jpg"
                      alt="Sibsankar Maity"
                      className="glp-profile-avatar"
                    />
                    <div className="glp-profile-info">
                      <div className="glp-profile-name">Sibsankar Maity</div>
                      <div className="glp-profile-handle">{handle}</div>
                      {description && (
                        <p className="glp-profile-desc">{description}</p>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="glp-card-footer">
              <span className="glp-footer-url">{shortUrl}</span>
              <span className="glp-footer-open">
                <span>Open</span>
                <ArrowUpRight size={12} strokeWidth={2.4} />
              </span>
            </div>
          </a>,
          document.body
        )}

      {/* Actual Interactive Link */}
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className={className}
        aria-label={ariaLabel || label}
        title={title}
        onClick={handleLinkClick}
      >
        {children}
      </a>
    </div>
  );
}
