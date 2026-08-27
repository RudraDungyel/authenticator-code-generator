import express from 'express';
import { OTP, createGuardrails } from 'otplib';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const PORT = process.env.PORT || 3000;
const PERIOD = 30;

const otp = new OTP({
  strategy: 'totp',
  guardrails: createGuardrails({ MIN_SECRET_BYTES: 10 }),
});

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

function normalizeSecret(input) {
  const raw = String(input || '').trim();
  if (!raw) return '';

  if (raw.toLowerCase().startsWith('otpauth://')) {
    const secret = new URL(raw).searchParams.get('secret') || '';
    return normalizeSecret(secret);
  }

  return raw.replace(/[\s-]+/g, '').replace(/=+$/, '').toUpperCase();
}

app.post('/api/code', async (req, res) => {
  const secret = normalizeSecret(req.body?.secret);

  if (!secret) {
    return res.status(400).json({ error: 'Please enter your secret key.' });
  }
  if (!/^[A-Z2-7]+$/.test(secret)) {
    return res.status(400).json({
      error: 'That is not a valid base32 secret (only letters A-Z and digits 2-7).',
    });
  }

  try {
    const epoch = Math.floor(Date.now() / 1000);

    const [previous, code, next] = await Promise.all([
      otp.generate({ secret, digits: 6, period: PERIOD, epoch: epoch - PERIOD }),
      otp.generate({ secret, digits: 6, period: PERIOD, epoch }),
      otp.generate({ secret, digits: 6, period: PERIOD, epoch: epoch + PERIOD }),
    ]);

    res.json({
      code,
      period: PERIOD,
      epoch,
      expiresIn: PERIOD - (epoch % PERIOD),
      neighbors: { previous, next },
    });
  } catch (err) {
    console.error('Failed to generate code:', err);
    res.status(400).json({ error: err.message || 'Could not generate a code from that secret.' });
  }
});

app.listen(PORT, () => {
  console.log(`OTP generator running at http://localhost:${PORT}`);
});
