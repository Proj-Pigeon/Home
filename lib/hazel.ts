import { guEarthConfig } from '@/lib/shared';

export type DownloadPlatformId = 'windows' | 'linux';
export type DownloadArch = 'X64' | 'ARM64' | 'LoongArch64' | 'IA32';

export type DownloadArtifact = {
  key: string;
  platform: DownloadPlatformId;
  arch: DownloadArch;
  format: string;
  label: string;
  size: string | null;
  url: string;
  filename: string;
};

export type DownloadPlatformGroup = {
  id: DownloadPlatformId;
  name: string;
  subtitle: string;
  artifacts: DownloadArtifact[];
};

export type GuEarthDownloadData = {
  version: string | null;
  releaseNotesUrl: string;
  allReleasesUrl: string;
  platforms: DownloadPlatformGroup[];
  isFallback: boolean;
};

const archOrder: Record<DownloadArch, number> = {
  X64: 0,
  ARM64: 1,
  LoongArch64: 2,
  IA32: 3,
};

const formatOrder: Record<string, number> = {
  '.exe': 0,
  '.msi': 1,
  '.deb': 0,
  '.AppImage': 1,
  '.rpm': 2,
};

const platformNames: Record<DownloadPlatformId, string> = {
  windows: 'Windows',
  linux: 'Linux',
};

function normalizeHttpUrl(raw: string, base: string): string | null {
  try {
    const parsed = new URL(raw.trim(), base);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

function extractTextById(html: string, id: string): string | null {
  const regex = new RegExp(`<[^>]+\\bid=["']?${id}["']?[^>]*>([^<]+)<\\/`, 'i');
  const match = html.match(regex);
  const text = match?.[1]?.trim();
  return text ? text : null;
}

function extractHrefById(html: string, id: string, baseUrl: string): string | null {
  const tagRegex = new RegExp(`<a\\b[^>]*\\bid=["']?${id}["']?[^>]*>`, 'i');
  const tagMatch = html.match(tagRegex);
  if (!tagMatch) return null;

  const hrefMatch = tagMatch[0].match(/\bhref=(?:"([^"]+)"|'([^']+)'|([^\s>]+))/i);
  const rawHref = hrefMatch?.[1] ?? hrefMatch?.[2] ?? hrefMatch?.[3];
  return rawHref ? normalizeHttpUrl(rawHref, baseUrl) : null;
}

function detectPlatformAndFormat(
  key: string,
  filename: string,
): { platform: DownloadPlatformId; format: string } | null {
  const k = key.toLowerCase();
  const f = filename.toLowerCase();

  if (k.startsWith('exe') || k.includes('nsis') || f.endsWith('.exe')) {
    return { platform: 'windows', format: '.exe' };
  }
  if (k.startsWith('msi') || f.endsWith('.msi')) {
    return { platform: 'windows', format: '.msi' };
  }
  if (k.startsWith('deb') || f.endsWith('.deb')) {
    return { platform: 'linux', format: '.deb' };
  }
  if (k.startsWith('appimage') || f.endsWith('.appimage')) {
    return { platform: 'linux', format: '.AppImage' };
  }
  if (k.startsWith('rpm') || f.endsWith('.rpm')) {
    return { platform: 'linux', format: '.rpm' };
  }

  return null;
}

function detectArch(key: string, filename: string): DownloadArch {
  const combined = `${key} ${filename}`.toLowerCase();
  if (combined.includes('arm64') || combined.includes('aarch64')) {
    return 'ARM64';
  }
  if (combined.includes('loongarch64') || combined.includes('loong64')) {
    return 'LoongArch64';
  }
  if (combined.includes('x86_64') || combined.includes('amd64') || combined.includes('x64')) {
    return 'X64';
  }
  if (
    combined.includes('ia32') ||
    combined.includes('i386') ||
    combined.includes('win32') ||
    /\bx86\b/.test(combined)
  ) {
    return 'IA32';
  }
  return 'X64';
}

function buildPlatformSubtitle(id: DownloadPlatformId, artifacts: DownloadArtifact[]): string {
  const uniqueArchs = Array.from(new Set(artifacts.map((item) => item.arch)));
  if (id === 'windows') {
    return uniqueArchs.length <= 1 ? 'Windows 10+' : `Windows 10+ (${uniqueArchs.join('/')})`;
  }
  return uniqueArchs.join(' / ');
}

function groupArtifacts(artifacts: DownloadArtifact[]): DownloadPlatformGroup[] {
  const byPlatform: Record<DownloadPlatformId, DownloadArtifact[]> = {
    windows: [],
    linux: [],
  };

  for (const artifact of artifacts) {
    byPlatform[artifact.platform].push(artifact);
  }

  const order: DownloadPlatformId[] = ['windows', 'linux'];

  return order.flatMap((id) => {
    const items = byPlatform[id].sort((a, b) => {
      const archDiff = archOrder[a.arch] - archOrder[b.arch];
      if (archDiff !== 0) return archDiff;
      const formatDiff = (formatOrder[a.format] ?? 99) - (formatOrder[b.format] ?? 99);
      if (formatDiff !== 0) return formatDiff;
      return a.label.localeCompare(b.label);
    });

    if (items.length === 0) return [];

    return [
      {
        id,
        name: platformNames[id],
        subtitle: buildPlatformSubtitle(id, items),
        artifacts: items,
      },
    ];
  });
}

export function parseHazelOverviewHtml(
  html: string,
  baseUrl = guEarthConfig.updaterUrl,
): GuEarthDownloadData | null {
  const itemRegex =
    /<div[^>]*\bclass=["']?item["']?[^>]*>[\s\S]*?<div[^>]*\bclass=["']?fileType["']?[^>]*>\s*([^:<]+?)\s*:\s*<span[^>]*\bclass=["']?url["']?[^>]*>\s*<a\b[^>]*\bhref=(?:"([^"]+)"|'([^']+)'|([^\s>]+))[^>]*>[\s\S]*?<\/a>\s*<\/span>\s*<\/div>[\s\S]*?<div[^>]*\bclass=["']?size["']?[^>]*>([^<]+)<\/div>/gi;

  const artifacts: DownloadArtifact[] = [];
  const seenKeys = new Set<string>();

  for (const match of html.matchAll(itemRegex)) {
    const key = match[1]?.trim();
    const rawHref = match[2] ?? match[3] ?? match[4];
    const size = match[5]?.trim() || null;

    if (!key || !rawHref || seenKeys.has(key)) continue;

    const url = normalizeHttpUrl(rawHref, baseUrl);
    if (!url) continue;

    const pathname = new URL(url).pathname;
    const filename = decodeURIComponent(pathname.split('/').pop() || key);
    const detected = detectPlatformAndFormat(key, filename);
    if (!detected) continue;

    const arch = detectArch(key, filename);
    seenKeys.add(key);

    artifacts.push({
      key,
      platform: detected.platform,
      arch,
      format: detected.format,
      label: `${arch} (${detected.format})`,
      size,
      url,
      filename,
    });
  }

  const platforms = groupArtifacts(artifacts);
  if (platforms.length === 0) return null;

  return {
    version: extractTextById(html, 'version'),
    releaseNotesUrl: extractHrefById(html, 'release-notes', baseUrl) ?? guEarthConfig.releasesUrl,
    allReleasesUrl: extractHrefById(html, 'all-releases', baseUrl) ?? guEarthConfig.releasesUrl,
    platforms,
    isFallback: false,
  };
}

function createFallbackData(): GuEarthDownloadData {
  const base = guEarthConfig.updaterUrl.replace(/\/+$/, '');
  const fallbackArtifacts: DownloadArtifact[] = [
    {
      key: 'exe',
      platform: 'windows',
      arch: 'X64',
      format: '.exe',
      label: 'X64 (.exe)',
      size: null,
      url: `${base}/download/exe`,
      filename: 'guearth-setup.exe',
    },
    {
      key: 'deb',
      platform: 'linux',
      arch: 'X64',
      format: '.deb',
      label: 'X64 (.deb)',
      size: null,
      url: `${base}/download/deb`,
      filename: 'guearth-amd64.deb',
    },
    {
      key: 'AppImage',
      platform: 'linux',
      arch: 'X64',
      format: '.AppImage',
      label: 'X64 (.AppImage)',
      size: null,
      url: `${base}/download/AppImage`,
      filename: 'guearth-x86_64.AppImage',
    },
    {
      key: 'deb_arm64',
      platform: 'linux',
      arch: 'ARM64',
      format: '.deb',
      label: 'ARM64 (.deb)',
      size: null,
      url: `${base}/download/deb_arm64`,
      filename: 'guearth-arm64.deb',
    },
    {
      key: 'AppImage_arm64',
      platform: 'linux',
      arch: 'ARM64',
      format: '.AppImage',
      label: 'ARM64 (.AppImage)',
      size: null,
      url: `${base}/download/AppImage_arm64`,
      filename: 'guearth-arm64.AppImage',
    },
  ];

  return {
    version: null,
    releaseNotesUrl: guEarthConfig.releasesUrl,
    allReleasesUrl: guEarthConfig.releasesUrl,
    platforms: groupArtifacts(fallbackArtifacts),
    isFallback: true,
  };
}

export async function getGuEarthDownloadData(): Promise<GuEarthDownloadData> {
  try {
    const res = await fetch(guEarthConfig.updaterUrl, {
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(5000),
    });

    if (!res.ok) {
      return createFallbackData();
    }

    const html = await res.text();
    return parseHazelOverviewHtml(html, guEarthConfig.updaterUrl) ?? createFallbackData();
  } catch {
    return createFallbackData();
  }
}
