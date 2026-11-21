'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { ChevronDown, Download } from 'lucide-react';
import type { DownloadPlatformGroup, DownloadPlatformId } from '@/lib/hazel';

function WindowsIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M3 4.75 10.9 3.6v7.65H3V4.75Zm0 14.5 7.9 1.15v-7.55H3v6.4Zm8.9 1.3L21 22v-9.15h-9.1v7.7Zm0-17.1v7.8H21V2l-9.1 1.45Z" />
    </svg>
  );
}

function LinuxIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.2c-2.6 0-4.3 1.95-4.3 4.75 0 1.45.28 2.45-.48 3.65-.92 1.46-2.07 2.95-2.07 5.02 0 1.72.88 3.12 2.26 3.74-.22.45-.1.97.35 1.24.6.35 1.48.22 2.34-.08.62.17 1.25.28 1.9.28s1.28-.11 1.9-.28c.86.3 1.74.43 2.34.08.45-.27.57-.79.35-1.24 1.38-.62 2.26-2.02 2.26-3.74 0-2.07-1.15-3.56-2.07-5.02-.76-1.2-.48-2.2-.48-3.65C16.3 4.15 14.6 2.2 12 2.2Zm-1.45 4.3a.85.85 0 1 1 0 1.7.85.85 0 0 1 0-1.7Zm2.9 0a.85.85 0 1 1 0 1.7.85.85 0 0 1 0-1.7ZM12 8.75c1.05 0 1.85.46 1.85.98 0 .54-.8.94-1.85.94s-1.85-.4-1.85-.94c0-.52.8-.98 1.85-.98Zm0 3.05c1.82 0 3.25 1.72 3.25 3.95 0 1.75-1.08 3.05-3.25 3.05s-3.25-1.3-3.25-3.05c0-2.23 1.43-3.95 3.25-3.95Z" />
    </svg>
  );
}

function PlatformIcon({ id }: { id: DownloadPlatformId }) {
  return id === 'windows' ? <WindowsIcon /> : <LinuxIcon />;
}

function detectClientPlatform(): DownloadPlatformId {
  const nav = navigator as Navigator & { userAgentData?: { platform?: string } };
  const raw = (nav.userAgentData?.platform || navigator.platform || navigator.userAgent || '').toLowerCase();
  if (raw.includes('linux') && !raw.includes('android')) {
    return 'linux';
  }
  return 'windows';
}

export function DownloadPlatforms({ platforms }: { platforms: DownloadPlatformGroup[] }) {
  const [detectedPlatform, setDetectedPlatform] = useState<DownloadPlatformId>('windows');
  const [openPlatform, setOpenPlatform] = useState<DownloadPlatformId | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRefs = useRef<Partial<Record<DownloadPlatformId, HTMLButtonElement | null>>>({});
  const baseId = useId();

  useEffect(() => {
    const detected = detectClientPlatform();
    if (platforms.some((platform) => platform.id === detected)) {
      setDetectedPlatform(detected);
    }
  }, [platforms]);

  useEffect(() => {
    if (!openPlatform) return;

    const onPointerDown = (event: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpenPlatform(null);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        const current = openPlatform;
        setOpenPlatform(null);
        triggerRefs.current[current]?.focus();
      }
    };

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [openPlatform]);

  return (
    <div className="dl-platforms" ref={containerRef}>
      {platforms.map((platform) => {
        const isPrimary = platform.id === detectedPlatform;
        const isMulti = platform.artifacts.length > 1;
        const isOpen = openPlatform === platform.id;
        const menuId = `${baseId}-${platform.id}-menu`;
        const rowClass = [
          'dl-row',
          isPrimary ? 'dl-row--primary' : '',
          isOpen ? 'is-open' : '',
        ]
          .filter(Boolean)
          .join(' ');

        if (!isMulti) {
          const artifact = platform.artifacts[0];
          return (
            <div className="dl-item" key={platform.id}>
              <a
                className={rowClass}
                href={artifact.url}
                rel="noreferrer"
                aria-label={`下载 ${platform.name} 安装包（${artifact.label}）`}
              >
                <span className="dl-row__os">
                  <PlatformIcon id={platform.id} />
                  <span>{platform.name}</span>
                </span>
                <span className="dl-row__sub">{platform.subtitle}</span>
                <span className="dl-row__action" aria-hidden="true">
                  {artifact.size ? <span className="dl-row__size">{artifact.size}</span> : null}
                  <Download size={16} strokeWidth={1.9} />
                </span>
              </a>
            </div>
          );
        }

        return (
          <div className="dl-item" key={platform.id}>
            <button
              ref={(el) => {
                triggerRefs.current[platform.id] = el;
              }}
              type="button"
              className={rowClass}
              aria-expanded={isOpen}
              aria-haspopup="menu"
              aria-controls={menuId}
              onClick={() => setOpenPlatform((current) => (current === platform.id ? null : platform.id))}
            >
              <span className="dl-row__os">
                <PlatformIcon id={platform.id} />
                <span>{platform.name}</span>
              </span>
              <span className="dl-row__sub">{platform.subtitle}</span>
              <span className="dl-row__action" aria-hidden="true">
                <ChevronDown size={16} strokeWidth={2} className="dl-row__chevron" />
              </span>
            </button>

            {isOpen ? (
              <div id={menuId} className="dl-menu" role="menu" aria-label={`${platform.name} 安装包选择`}>
                {platform.artifacts.map((artifact) => (
                  <a
                    key={artifact.key}
                    href={artifact.url}
                    rel="noreferrer"
                    role="menuitem"
                    className="dl-menu__item"
                    onClick={() => setOpenPlatform(null)}
                  >
                    <span className="dl-menu__label">{artifact.label}</span>
                    <span className="dl-menu__meta">
                      {artifact.size ? <span className="dl-menu__size">{artifact.size}</span> : null}
                      <Download size={15} strokeWidth={1.9} aria-hidden="true" />
                    </span>
                  </a>
                ))}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
