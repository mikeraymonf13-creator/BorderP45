import express from 'express';
import { validateCaptchaToken } from '../captcha-validation';

const router = express.Router();

router.post('/ton-connect', async (req, res) => {
  const { pass_token: passToken } = req.body ?? {};

  // Validate CAPTCHA before any session work.
  const captchaResult = await validateCaptchaToken(passToken);
  if (!captchaResult.success) {
    return res.status(403).json({ error: 'CAPTCHA validation failed' });
  }

  // TODO: TON Connect session handling.
  res.json({ message: 'Proceeding to TON Connect' });
});

export default router;
