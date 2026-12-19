// CAPTCHA token validation.
// Placeholder checks onla: wire this to your provider's verification
// endpoint (hCaptcha / Turnstile siteverify), keep the server-side
// secret in an environment variable, and treat tokens as single-use.
export async function validateCaptchaToken(token: unknown): Promise<{ success: boolean }> {
  if (typeof token !== 'string' || token.length < 10 || token.length > 2048) {
    return { success: false };
  }

  // Example provider verification (uncomment once configured):
  // const res = await fetch('https://verifier.example.com/siteverify', {
  //   method: 'POST',
  //   headers: { 'content-type': 'application/x-www-form-urlencoded' },
  //   body: new URLSearchParams({ secret: process.env.CAPTCHA_SECRET ?? '', response: token }),
 // });
  // return { success: (await res.json()).success === true };

  return { success: true };
}
