{
 "slug": "two-step-verification-guide",
 "section": "security",
 "kicker": "Steps by account",
 "quick": true,
 "title": "Two-step verification: which accounts to protect first, and how",
 "seoTitle": "Two-step verification: protect these first",
 "description": "Two-step verification steps for Google, Microsoft, Apple, Instagram, Facebook and WhatsApp, plus how to avoid getting locked out of each one.",
 "standfirst": "Where to click in six common accounts, which method to pick, and what happens on each one if you lose your phone.",
 "date": "2026-12-17",
 "time": "07:10",
 "takeaways": [
  "Protect your email first: whoever controls it can reset passwords for almost everything else.",
  "Set up a second way in on the same day. Microsoft says getting back in without one can take 30 days.",
  "WhatsApp makes you wait 7 days if you forget your PIN, and an email address lets you reset it.",
  "Passkeys, security keys and authenticator apps are stronger than text messages, but a text message is much better than nothing."
 ],
 "faq": [
  {
   "q": "What is the difference between 2SV, 2FA and MFA?",
   "a": "They mean the same thing for most people: signing in needs something extra besides your password, such as a code from your phone. Services use the terms interchangeably."
  },
  {
   "q": "Are text message codes safe enough?",
   "a": "They are much better than a password alone. The UK's National Cyber Security Centre says they are not the most secure type of 2SV, so use an authenticator app, security key or passkey where the service offers one."
  },
  {
   "q": "What happens if I lose my phone?",
   "a": "If you set up a second method or saved backup codes, you can still get in. Without them, you will need the service's account recovery process, which can be slow, so set up a backup now."
  },
  {
   "q": "Will I have to enter a code every time I log in?",
   "a": "Usually not. Google and Meta let you mark your own device as trusted, and Apple asks again only if you sign out, erase the device or change your password for security reasons. Never trust a shared computer."
  }
 ],
 "sources": [
  {
   "name": "NCSC (UK): Setting up 2-Step Verification",
   "url": "https://www.ncsc.gov.uk/guidance/setting-2-step-verification-2sv"
  },
  {
   "name": "Google: Turn on 2-Step Verification",
   "url": "https://support.google.com/accounts/answer/185839?hl=en"
  },
  {
   "name": "Google: Sign in with backup codes",
   "url": "https://support.google.com/accounts/answer/1187538?hl=en"
  },
  {
   "name": "Microsoft: Two-step verification with your Microsoft account",
   "url": "https://support.microsoft.com/en-us/accounts-billing/security/how-to-use-two-step-verification-with-your-microsoft-account"
  },
  {
   "name": "Apple: Two-factor authentication for Apple Account",
   "url": "https://support.apple.com/en-us/102660"
  },
  {
   "name": "Meta: Two-factor authentication for Instagram and Facebook",
   "url": "https://help.instagram.com/566810106808145"
  },
  {
   "name": "WhatsApp: Manage two-step verification settings",
   "url": "https://faq.whatsapp.com/1920866721452534"
  },
  {
   "name": "IETF RFC 6238: how time-based codes work",
   "url": "https://www.rfc-editor.org/rfc/rfc6238"
  }
 ],
 "updated": "2026-12-27",
 "checked": "2026-12-27"
}
---
Two-step verification (2SV) adds a second check when you sign in, so a stolen password on its own is not enough. Turn it on for your email first, because anyone who controls your email can reset the passwords on most of your other accounts. Then add a second way in the same day, so you don't lock yourself out.

It is also called two-factor authentication (2FA). The steps below come from each company's own help pages.

## Where do you turn it on?

| Account | Where to go | What the company calls it |
|---|---|---|
| Google and Gmail | Google Account → **Security & sign-in** → How you sign in to Google | 2-Step Verification |
| Microsoft and Outlook | account.microsoft.com/security → **Manage how I sign in** → Additional security | Two-step verification |
| Apple, on iPhone or iPad | Settings → your name → **Sign-In & Security** | Two-factor authentication |
| Apple, on a Mac | System Settings → your name → **Sign-In & Security** | Two-factor authentication |
| Instagram | Settings → Meta Account → **Login and security** | Two-factor authentication |
| Facebook | Settings and privacy → Settings → Meta Account → **Login and security** | Two-factor authentication |
| WhatsApp | Settings → **Account** → Two-step verification | Two-step verification (a six-digit PIN) |

Two things to know before you start:

- **Instagram and Facebook menus are changing.** Meta is moving people to "Meta Accounts" gradually, so you may see **Accounts Centre** in place of Meta Account. To use an authenticator app with Instagram, Meta says you must set it up in the phone app.
- **Work and school accounts** may not let you change this. Ask your IT team.

## Which accounts should you protect first?

| Order | Account | Why |
|---|---|---|
| 1 | Main email | It can reset the password for everything else |
| 2 | Password manager | It holds the keys to every other account |
| 3 | Banking and payment apps | Direct access to your money |
| 4 | Domain, website and accounting | Losing these can stop your business |
| 5 | WhatsApp and social media | Used to scam your contacts in your name |
| 6 | Shops with saved cards | Orders you didn't make |

This order is our suggestion. The UK's National Cyber Security Centre (NCSC) recommends starting with email and the accounts where a break-in would harm you most.

## Which method should you choose?

| Method | Pick it when | Watch out for |
|---|---|---|
| Passkey or security key | The service offers one | Set it up on two devices if you can |
| Prompt on your phone | You use Google and have your phone with you | Tap Yes only if you are signing in right now |
| Authenticator app | You want codes that work without a signal | Move the app before you change phones |
| Text message | Nothing else is offered | Google says codes by text or call are open to phone number hacks |

Google recommends its prompts if you don't use a passkey, partly because they help against **SIM swaps**, where a thief moves your number to their own phone. Meta recommends an authenticator app for Instagram and Facebook.

## Why does an authenticator code keep changing?

The app and the website share a secret from the QR code you scan. Each works out the same six digits from that secret and the current time. Nothing is sent to your phone, which is why it works without a signal.

We ran the public method (RFC 6238) with a made-up secret to show it:

:::diagram code-clock
Real output from our test, using a made-up secret. The code stays the same for 30 seconds, then changes completely.
:::

This also explains a common problem. **If your codes are always rejected, check your phone's clock.** Set the date and time to automatic and try again.

## What happens if you lose your phone?

This is the part most people skip, and the companies treat it very differently.

| Account | Your way back in | If you have no backup |
|---|---|---|
| Google | 10 backup codes of 8 digits. Each one works once | You go through account recovery |
| Microsoft | Another email, phone or app on the account. Microsoft strongly recommends three | It can take **30 days**, and you may lose the account |
| Apple | A trusted device or a trusted phone number | You go through account recovery |
| Instagram and Facebook | A backup code | You go through account recovery |
| WhatsApp | The email address you added when you set the PIN | You wait **7 days** to reset the PIN |

WhatsApp doesn't check that the email address you type is correct, so read it twice.

### Do this on the day you turn it on

1. Add a **second method**, such as an authenticator app as well as your phone number.
2. Get your **backup codes**. For Google: Security & sign-in → 2-Step Verification → Backup codes.
3. **Print them** and keep them at home. Don't keep the only copy in the email account they unlock.
4. **Test it.** Open a private browser window and sign in, while your normal window is still signed in. If something is wrong, you can still fix it.

:::warning Turning it off later isn't always possible
Apple says you can't remove two-factor authentication from an account that was created with it. If you turned it on yourself, you can go back only within two weeks.
:::

## What doesn't count as two-step verification?

Security questions and "memorable information". The NCSC says they don't give the same protection. If that is all a service offers, use a long, unique password from a password manager.

**Never read a sign-in code out to anyone**, even if they say they are from the company. If you get a code you didn't ask for, someone may already have your password, so change it.

## What should a small business do?

- **Make it a rule** for email, domain, website, payments and accounting.
- **Give two people access** to each important account, each with their own sign-in.
- **When someone leaves**, check whose phone receives the codes before their last day.
- **Keep checking payments by phone.** A hacked mailbox is a common start for a [fake invoice scam](/fake-invoice-scam) and for [business email compromise](/business-email-compromise).

If Gmail stops updating after you change how you sign in, see [Gmail not syncing](/gmail-not-syncing).
