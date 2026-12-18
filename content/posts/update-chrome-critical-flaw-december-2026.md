{
 "slug": "update-chrome-critical-flaw-december-2026",
 "section": "fix-it",
 "quick": true,
 "kicker": "Security update",
 "title": "Update Chrome now: version 159.0.8154.112 fixes a critical flaw",
 "seoTitle": "Update Chrome now: critical flaw fixed (159.0.8154.112)",
 "description": "Google released a Chrome update on 17 December 2026 that fixes 16 flaws, one critical. Check your version number, update in a minute and see who is affected.",
 "standfirst": "Having 'Chrome 159' isn't enough, because an earlier 159 came out two days before. Check the last digits.",
 "time": "20:44",
 "image": "https://images.unsplash.com/photo-1499750310107-5fef28a66643",
 "imageAlt": "A laptop, white mug and phone on a table",
 "imageCredit": "https://unsplash.com/photos/macbook-pro-white-ceramic-mugand-black-smartphone-on-table-cckf4TsHAuw",
 "takeaways": [
  "You want version 159.0.8154.112 or higher on Windows, Mac, Linux and Android.",
  "The update fixes 16 security flaws: 1 critical, 13 high, 1 medium and 1 low.",
  "Google's notice doesn't say the flaws are being used in attacks.",
  "Chrome may have downloaded the fix already, but it only works after you relaunch."
 ],
 "faq": [
  {
   "q": "Which Chrome version is safe?",
   "a": "159.0.8154.112 or higher on Windows, Mac, Linux and Android. Managed computers on the Extended Stable channel need 156.0.8078.159."
  },
  {
   "q": "Is this Chrome flaw being exploited?",
   "a": "Google's 17 December notice doesn't say so. It holds back details until most people have updated, so it's still best to update now."
  },
  {
   "q": "Will I lose my tabs if I relaunch Chrome?",
   "a": "Chrome reopens your normal tabs and windows. Incognito windows don't come back, so save anything in them first."
  },
  {
   "q": "Do I need to update Edge, Brave or Opera too?",
   "a": "They are built on the same Chromium code, so check for updates there as well. Each company releases its own version with its own number."
  }
 ],
 "sources": [
  {
   "name": "Google Chrome Releases: Stable update for desktop (17 December 2026)",
   "url": "https://chromereleases.googleblog.com/2026/12/stable-channel-update-for-desktop_01147941507.html"
  },
  {
   "name": "Google Chrome Releases: Extended Stable update for desktop",
   "url": "https://chromereleases.googleblog.com/2026/12/extended-stable-update-for-desktop_01884818848.html"
  },
  {
   "name": "Google Chrome Releases: Chrome for Android update",
   "url": "https://chromereleases.googleblog.com/2026/12/chrome-for-android-update_01616861603.html"
  },
  {
   "name": "Google Help: update Google Chrome",
   "url": "https://support.google.com/chrome/answer/95414"
  },
  {
   "name": "eSecurity Planet: which December build fixes it (17 December 2026)",
   "url": "https://www.esecurityplanet.com/threats/news-chrome-security-update-december-17-2026/"
  }
 ],
 "date": "2026-12-18",
 "checked": "2026-12-18"
}
---
To **update Chrome** on a computer, open the three-dot menu, choose **Help**, then **About Google Chrome**, and press **Relaunch**. You want version **159.0.8154.112** or higher. Google released it on 17 December 2026 to fix 16 security flaws, including one rated critical. It takes about a minute.

Don't stop at "159". Another Chrome 159 update came out on 15 December, so you need to compare the whole number.

## Which Chrome version do you need?

| Device | Version with the fix |
|---|---|
| Windows | 159.0.8154.112 or .113 |
| Mac | 159.0.8154.112 or .113 |
| Linux | 159.0.8154.112 |
| Android | 159.0.8154.112 |
| Managed Windows or Mac on Extended Stable | 156.0.8078.159 |

**How to compare:** read the number from left to right and stop at the first part that differs. 159.0.8154.113 is newer than .112, so it's fine. If the third part is lower than 8154 and the first part is 159, you still need the update.

Google says the update will reach everyone over the coming days and weeks. Opening the About page makes Chrome check straight away.

## How do you update Chrome on a computer?

1. Open Chrome and select the **three-dot menu** at the top right.
2. Choose **Help**, then **About Google Chrome**.
3. Wait while Chrome checks. The version number is under the Chrome name.
4. Select **Relaunch**. If there is no Relaunch button, you already have the latest version Chrome can find.
5. Go back to the About page and check the number against the table.

:::warning Save Incognito work first
Chrome reopens your normal tabs after a relaunch. It does not reopen Incognito windows.
:::

On Android, open the Play Store, search for Chrome and tap **Update** if you see it.

## What if the update doesn't appear?

| What you see | What to do |
|---|---|
| "Your browser is managed by your organization" | Ask your IT team. Give them the version number you need |
| An older number and no Relaunch button | Close Chrome fully, open it and visit the About page again. Then try later, since the release is gradual |
| An update error | Restart the computer, check the internet connection and try again |
| The computer is too old for new Chrome versions | Stop using Chrome there for banking, email and work until you can move to a supported system |
| You only use Edge, Brave or Opera | Open that browser's own About page and update it |

## What does the update fix?

The critical flaw is CVE-2026-155242, a "use after free" bug in FileAPI, the part of Chrome that handles files. In this type of bug, a program goes on using memory it has already given up, and an attacker may be able to take advantage of that.

| Severity | Number of flaws |
|---|---|
| Critical | 1 |
| High | 13 |
| Medium | 1 |
| Low | 1 |

Google's notice **doesn't say** anyone is using these flaws in attacks. It also says details may stay private until most people have updated. That's a good reason to update before the details come out.

## For a small team: a five-minute check

Send this to everyone who uses a work computer:

```
Please update Chrome today.
1. Three-dot menu > Help > About Google Chrome
2. Press Relaunch (save any Incognito work first)
3. Reply with the version number you see
You need 159.0.8154.112 or higher.
```

Ask for the number, not "done". It shows you who is still behind. Keep a list with the person, device, version and date, and chase anyone who hasn't answered by the next working day.

Never update from a pop-up on a website, an email link or a phone call. Real Chrome updates come through the menu above or your phone's app store. Fake "your browser is out of date" pages are a common trick, and our guide to [business email compromise](/business-email-compromise) has a checklist for other messages that push you to act fast. While you're at it, turn on [two-step verification](/two-step-verification-guide) for your main accounts.
