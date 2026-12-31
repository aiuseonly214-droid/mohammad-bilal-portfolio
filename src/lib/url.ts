/**
 * Utilities for safely normalizing and validating external, email, and social URLs.
 */

const ZERO_WIDTH_REGEX = /[\u200B-\u200D\uFEFF]/g;
const DANGEROUS_SCHEME_REGEX = /^(javascript|data|vbscript):/i;

export function cleanRawUrl(raw: string): string {
  return raw.replace(ZERO_WIDTH_REGEX, '').trim();
}

export function normalizeSocialUrl(rawUrl: string, platform?: string): string {
  const cleaned = cleanRawUrl(rawUrl || '');
  if (!cleaned) return '';

  if (DANGEROUS_SCHEME_REGEX.test(cleaned)) {
    throw new Error('Invalid URL protocol. Use https://, http://, mailto:, or tel:.');
  }

  const lowerPlatform = (platform || '').trim().toLowerCase();

  // Already a valid scheme
  if (/^https?:\/\//i.test(cleaned)) {
    try {
      const parsed = new URL(cleaned);
      return parsed.toString();
    } catch {
      throw new Error('Please enter a valid web URL (for example: https://www.linkedin.com/in/your-profile).');
    }
  }

  if (/^(mailto|tel):/i.test(cleaned)) {
    return cleaned;
  }

  // Email platform or plain email address
  if (lowerPlatform.includes('email') || lowerPlatform.includes('mail') || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
    return `mailto:${cleaned}`;
  }

  // WhatsApp phone number entered without wa.me
  if (lowerPlatform.includes('whatsapp') && /^\+?[\d\s\-()]{7,}$/.test(cleaned)) {
    const digits = cleaned.replace(/\D/g, '');
    return `https://wa.me/${digits}`;
  }

  // LinkedIn username/handle entered directly (e.g. "in/mohammad-bilal" or "mohammad-bilal")
  if (lowerPlatform.includes('linkedin')) {
    if (/^linkedin\.com/i.test(cleaned) || /^www\.linkedin\.com/i.test(cleaned) || /^[a-z]{2}\.linkedin\.com/i.test(cleaned)) {
      return `https://${cleaned}`;
    }
    if (/^in\//i.test(cleaned)) {
      return `https://www.linkedin.com/${cleaned}`;
    }
    if (/^company\//i.test(cleaned)) {
      return `https://www.linkedin.com/${cleaned}`;
    }
    if (/^[a-zA-Z0-9\-_%]+\/?$/.test(cleaned)) {
      return `https://www.linkedin.com/in/${cleaned.replace(/\/$/, '')}`;
    }
  }

  // Relative internal path
  if (cleaned.startsWith('/')) {
    return cleaned;
  }

  // Domain without protocol (e.g. "github.com/user", "www.example.com", "wa.me/91...")
  const withProtocol = `https://${cleaned}`;
  try {
    const parsed = new URL(withProtocol);
    if (!parsed.hostname.includes('.')) {
      throw new Error('Invalid hostname');
    }
    return parsed.toString();
  } catch {
    throw new Error('Please enter a valid URL starting with https:// (for example: https://www.linkedin.com/in/your-name).');
  }
}

export function isExternalHttpUrl(url?: string): boolean {
  if (!url) return false;
  return /^https?:\/\//i.test(cleanRawUrl(url));
}

export function getSafeHref(url?: string, platform?: string): string {
  if (!url) return '#';
  try {
    return normalizeSocialUrl(url, platform) || '#';
  } catch {
    return '#';
  }
}

export function getIconForPlatform(platform?: string): string {
  const p = (platform || '').trim().toLowerCase();
  if (p.includes('linkedin')) return 'linkedin';
  if (p.includes('github')) return 'github';
  if (p.includes('whatsapp')) return 'message-square';
  if (p.includes('email') || p.includes('mail')) return 'mail';
  if (p.includes('instagram')) return 'instagram';
  if (p.includes('youtube')) return 'youtube';
  if (p === 'x' || p.includes('twitter')) return 'twitter';
  return 'link';
}
