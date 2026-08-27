# How to Get Your Secret Key and Use It

This page turns a **TOTP secret key** into the same 6-digit code your authenticator app
shows. This guide is about the part people actually get stuck on: **finding that key.**

> Paste the key into the app, click **Generate code**, copy the 6 digits.

---

## What a secret key is

When you switch on two-factor authentication, the service generates one short string and
shows it to you **once**:

```
JBSW Y3DP EHPK 3PXP
```

That's the secret key. Every 6-digit code is calculated from it plus the current time:

```
code = f(secret, current 30-second window)
```

Nothing is sent anywhere when a code is generated. Same key + correct clock = same code,
on any device. That's why this page can show the identical code your phone does — and why
the key itself must be guarded like a password.

**The key is shown once.** Once you finish setup, most services will never display it
again — they only keep a hashed copy. Save it when you see it.

---

## Table of contents

- [Method 1 — Grab it during setup (best)](#method-1--grab-it-during-setup-best)
- [Method 2 — Read it out of the QR code](#method-2--read-it-out-of-the-qr-code)
- [Method 3 — Export it from an app you already use](#method-3--export-it-from-an-app-you-already-use)
- [If you have nothing and are locked out](#if-you-have-nothing-and-are-locked-out)
- [Check you actually have a key](#check-you-actually-have-a-key)
- [Using the key](#using-the-key)
- [When the code doesn't work](#when-the-code-doesnt-work)
- [Keeping the key safe](#keeping-the-key-safe)

---

## Method 1 — Grab it during setup (best)

If you are enabling 2FA right now, this takes ten seconds.

1. In the service's security settings, start **Set up authenticator app** /
   **Enable two-factor authentication**.
2. A QR code appears. **Don't scan it yet.** Look underneath it for a link:
   - *"Can't scan the QR code?"*
   - *"Enter this code manually"*
   - *"Manual entry"* · *"Setup key"* · *"Secret key"* · *"Show secret key"*
3. Click it — the key is revealed in plain text. Copy it. Spaces and case don't matter.
4. Paste it into this app → **Generate code**.
5. Type the 6 digits into the service's *"Enter the code from your app"* box to finish
   enabling 2FA.
6. Save the key somewhere safe, along with the recovery codes the service gives you.

**Where that link hides:**

| Service | Path |
|---|---|
| Google | Security → 2-Step Verification → Authenticator → **Can't scan it?** |
| GitHub | Settings → Password and authentication → Authenticator app → **enter this text code** |
| Microsoft | Security → Advanced security options → Add sign-in method → **I can't scan the bar code** |
| AWS | IAM → Security credentials → Assign MFA → Authenticator app → **Show secret key** |
| Facebook / Instagram | Accounts Centre → Password and security → Two-factor authentication → **Set up another way** |
| Dropbox · Discord · Reddit · most others | **"Can't scan?"** / **"Manual entry"** / **"Setup key"** under the QR |

---

## Method 2 — Read it out of the QR code

A 2FA QR code isn't magic — it's just a text URL encoded as a picture:

```
otpauth://totp/GitHub:me@example.com?secret=JBSWY3DPEHPK3PXP&issuer=GitHub&algorithm=SHA1&digits=6&period=30
```

The part after `secret=` is your key. Decode the QR, and you have it.

Paste that **entire line** into this app if you like — it pulls the `secret=` value out
for you automatically.

### Using an online QR decoder

If you have the QR as an image or screenshot, an online QR reader will decode it in one
step. Upload the image and it prints the `otpauth://` text.

Sites that do this: **zxing.org/w/decode.jspx**, **webqr.com**, **qrcoderaptor.com**,
or any result for *"QR code decoder online"*.

> ⚠️ **Understand what this costs you.** Uploading that image hands your permanent 2FA
> secret to a stranger's server. Whoever runs it — or anyone who later breaches its
> logs — can generate your codes forever, silently, and you'd never see it in your account
> activity. Use an online decoder only for a **throwaway or low-value account**, or for a
> key you intend to **reset immediately afterwards**. For anything that matters, decode it
> offline instead.

### Decoding it offline (safer, still easy)

- **Phone** — open your camera app and point it at the QR **on the screen**. iOS and
  Android both show the raw `otpauth://` text in a banner instead of opening it. Nothing
  is uploaded.
- **macOS / Linux terminal** —

  ```bash
  brew install zbar          # macOS   (Linux: apt install zbar-tools)
  zbarimg --raw qr.png
  ```

- **Any browser, offline** — most QR decoders are pure JavaScript. Save the page,
  disconnect from the network, then decode. If it still works, the image never left your
  device.
- **Google Lens / Photos** on your own phone also reads a QR from a saved screenshot.

---

## Method 3 — Export it from an app you already use

Already have the account in an authenticator? You may be able to pull the key back out.

| App | How | Result |
|---|---|---|
| **Aegis** (Android) | Settings → Export → *plain JSON* or `.txt` | `otpauth://` URIs in plain text ✅ |
| **andOTP** (Android) | Settings → Backup → plain-text backup | `otpauth://` URIs ✅ |
| **1Password** | Open the item → reveal the one-time-password field → copy setup URI | `otpauth://` URI ✅ |
| **Bitwarden** | Edit the item → the *Authenticator key (TOTP)* field | Raw secret ✅ |
| **Google Authenticator** | ⋮ → Transfer accounts → Export accounts | An `otpauth-migration://` QR — a **packed binary blob of several accounts**, not a plain key. This app can't read it; you'd need a migration decoder first ⚠️ |
| **Authy** | — | No supported export. The key can't be retrieved; re-enroll instead ❌ |

---

## If you have nothing and are locked out

The secret **cannot** be recovered — not from the codes it produces, not from the
authenticator's screen, not by asking the service. It exists in exactly two places: their
database (hashed) and wherever you saved it.

Your route back in:

1. Sign in with a **backup / recovery code** (the block of one-time codes you were given at
   setup).
2. If those are gone, use the service's account-recovery flow.
3. Once inside: **disable 2FA, then re-enable it** — and this time follow
   [Method 1](#method-1--grab-it-during-setup-best) and save the key.

---

## Check you actually have a key

Secret keys are **base32**: letters `A`–`Z` and digits `2`–`7` only. No `0`, `1`, `8`, `9`.

| ✅ This is a key | ❌ This is not |
|---|---|
| `JBSWY3DPEHPK3PXP` | `284 917` — that's a generated code, it expires in seconds |
| `jbsw y3dp ehpk 3pxp` — spaces, dashes, lowercase all fine | Your account password |
| `JBSWY3DPEHPK3PXP====` — trailing `=` padding is stripped | `a1b2-c3d4-e5f6` — a recovery/backup code |
| `otpauth://totp/ACME:me@example.com?secret=JBSWY3DPEHPK3PXP&issuer=ACME` | Anything containing `0`, `1`, `8`, or `9` |

If the app says *"That is not a valid base32 secret"*, you almost certainly pasted one of
the things in the right-hand column.

---

## Using the key

1. Paste the key — or the whole `otpauth://` link — into **Secret key**.
2. Click **Generate code**.
3. The 6 digits appear. The ring counts down the seconds left in the current 30-second
   window.
4. Click **Copy**, or click the digits themselves, to copy the code.
5. Leave the tab open — when the window rolls over, the next code is fetched
   automatically. It won't sit there showing you an expired code.

---

## When the code doesn't work

**It's almost always the clock.** TOTP is derived from the current time, so a machine whose
clock is off by more than ~30 seconds produces codes for the wrong window.

- Compare your clock against <https://time.is>.
- macOS: System Settings → General → Date & Time → *Set time automatically*
- Windows: Settings → Time & language → *Set time automatically* → **Sync now**
- Linux: `timedatectl set-ntp true`
- Phone: iOS → Settings → General → Date & Time → *Set Automatically*;
  Android → Settings → System → Date & time → *Set time automatically*

**If the clock is fine**, check whether the account uses non-standard settings. The default
is **SHA-1 / 6 digits / 30 seconds** — what Google, GitHub, AWS, Microsoft and almost
everyone else use. A few services differ. If you paste the full `otpauth://` link rather
than the bare key, any `digits=8`, `period=60`, or `algorithm=SHA256` in it is read and
applied automatically — so when in doubt, paste the whole link.

**Still nothing?** Make sure you copied the *whole* key. A single missing character produces
perfectly valid-looking codes that are simply wrong.

---

## Keeping the key safe

A secret key is a **permanent credential** — it does not expire, and using it leaves no
trace. Anyone holding it can generate your codes indefinitely.

- **Store it in a password manager**, not a note, a screenshot, a chat to yourself, or a
  file called `2fa.txt` on your desktop.
- **This app never transmits your key.** The code is computed inside your browser with the
  Web Crypto API — there is no server call, no request carrying the key, nothing stored.
  The site is served with a `default-src 'none'` Content-Security-Policy and no
  `connect-src`, so your browser will physically block any attempt to send it anywhere.
  You can verify this yourself: open DevTools → Network, generate a code, and watch that
  no request is made.
- **Other online TOTP generators are not like this.** Most post your key to their server.
  Before pasting a key into any such site, check whether it works offline — if it does, the
  key stayed with you.
- **Screenshots of QR codes are secret keys.** Delete them from your camera roll and your
  cloud photo backup once setup is done.
- **Keep the recovery codes** the service hands you. They're the only way back if you lose
  both the key and the device.
- Using a browser tool as your second factor weakens 2FA — if the same device or browser
  also holds your passwords, two factors collapse back into one. This is best for verifying
  a fresh setup, debugging an app that shows the wrong code, or regaining access — not as a
  replacement for a phone authenticator.
- **The code depends on this device's clock.** If the digits don't work, check the clock
  before you suspect the key.

---

© Rudra Dungyel
