import type { PaperPlaneData } from '@/components/ui/paper-plane';

/**
 * Send a Contact Us PaperPlane letter straight to the store support inbox
 * using FormSubmit's zero-backend AJAX endpoint.
 */
export async function sendSupportEmail(
  data: PaperPlaneData,
  recipientEmail: string,
  storeName = 'SK STYLES'
): Promise<{ success?: string | boolean; message?: string }> {
  const email = (recipientEmail || 'kumarsasi9081@gmail.com').trim();
  const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(email)}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      name: data.name || 'Website Visitor',
      email: data.email,
      message: data.message,
      _replyto: data.email,
      _subject: `New Message for ${storeName} from ${data.name || data.email}`,
      _template: 'table',
      _captcha: 'false',
      _honey: '',
    }),
  });

  const payload = (await res.json().catch(() => ({}))) as {
    success?: string | boolean;
    message?: string;
  };

  if (!res.ok || payload.success === false || payload.success === 'false') {
    throw new Error(payload.message || `FormSubmit failed with status ${res.status}`);
  }

  return payload;
}
