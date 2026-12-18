import { siteConfig } from '@/data/siteConfig';

export interface LeadPayload {
  fullName: string;
  phone: string;
  email?: string;
  selectedPackage: string;
  source: 'hero-inline-form' | 'popup-modal';
}

export interface LeadSubmitResult {
  ok: boolean;
  mode: 'live' | 'demo';
  message: string;
  referenceId: string;
}

const INDIAN_MOBILE_REGEX = /^[6-9]\d{9}$/;

export function normalizeIndianPhone(input: string): string {
  const digits = input.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

export function validateIndianPhone(input: string): string | null {
  const normalized = normalizeIndianPhone(input);
  if (!INDIAN_MOBILE_REGEX.test(normalized)) {
    return 'Please enter a valid 10-digit Indian mobile number starting with 6–9.';
  }
  return null;
}

export function validateEmail(input?: string): string | null {
  if (!input || !input.trim()) return null;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(input.trim())) {
    return 'Please enter a valid email address.';
  }
  return null;
}

function generateReferenceId(): string {
  const randomPart = Math.floor(100000 + Math.random() * 900000);
  return `ABR-${randomPart}`;
}

/**
 * Reusable lead submission helper.
 * Uses NEXT_PUBLIC_WEB3FORMS_KEY when configured; gracefully falls back to a
 * realistic simulated demo confirmation when running without an API key.
 */
export async function submitLead(payload: LeadPayload): Promise<LeadSubmitResult> {
  const normalizedPhone = normalizeIndianPhone(payload.phone);
  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY?.trim();
  const referenceId = generateReferenceId();

  if (!accessKey) {
    // Realistic brief delay for demo mode confirmation feedback
    await new Promise((resolve) => setTimeout(resolve, 650));
    return {
      ok: true,
      mode: 'demo',
      referenceId,
      message: `Thank you, ${payload.fullName.trim()}! Your enquiry for ${payload.selectedPackage} has been recorded in Demo Mode (Ref: ${referenceId}). In production, our research desk calls back within 15 minutes during MCX market hours.`,
    };
  }

  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: accessKey,
        subject: `New MCX Research Enquiry — ${payload.selectedPackage} (${siteConfig.brand.name})`,
        from_name: siteConfig.brand.name,
        name: payload.fullName.trim(),
        phone: `+91 ${normalizedPhone}`,
        email: payload.email?.trim() || 'Not provided',
        package: payload.selectedPackage,
        source: payload.source,
        reference_id: referenceId,
      }),
    });

    const data = (await response.json()) as { success?: boolean; message?: string };

    if (!response.ok || !data.success) {
      return {
        ok: false,
        mode: 'live',
        referenceId,
        message:
          data.message ||
          'We could not submit your enquiry right now. Please try again or reach us directly on WhatsApp.',
      };
    }

    return {
      ok: true,
      mode: 'live',
      referenceId,
      message: `Thank you, ${payload.fullName.trim()}! Your enquiry for ${payload.selectedPackage} has been received (Ref: ${referenceId}). Our desk will connect with you shortly.`,
    };
  } catch {
    return {
      ok: false,
      mode: 'live',
      referenceId,
      message:
        'Network error while submitting your enquiry. Please check your connection or message us on WhatsApp.',
    };
  }
}
