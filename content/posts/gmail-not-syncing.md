{
 "slug": "gmail-not-syncing",
 "section": "fix-it",
 "kicker": "Email",
 "quick": true,
 "title": "Gmail not syncing? Fix it by app, in the safe order",
 "seoTitle": "Gmail not syncing? Fix it by app",
 "description": "Gmail not syncing on Android, iPhone, Apple Mail or Outlook? The fix for each app, in the order to try, and what each step deletes before you tap it.",
 "standfirst": "Most sync problems clear with a pull-down refresh, an app update or free storage. The steps that delete things come last, and we say exactly what each one removes.",
 "date": "2026-12-21",
 "time": "08:50",
 "image": "https://images.unsplash.com/photo-1683117927786-f146451082fb",
 "imageAlt": "A blue button with a white envelope icon on it",
 "imageCredit": "https://unsplash.com/photos/a-blue-button-with-a-white-envelope-on-it-HyyHIYz_l0A",
 "takeaways": [
  "Start with the safe steps: pull down to refresh, update the app, restart, test your internet.",
  "A full Google Account storage stops Gmail sending and receiving, and mail sent to you bounces.",
  "On iPhone Mail, 'Automatically' fetch may only check for mail while charging on Wi-Fi.",
  "Clearing the Gmail app's storage or removing an account deletes things on that device; check your mail is safe online first."
 ],
 "faq": [
  {"q": "Why is my Gmail not syncing?", "a": "The usual causes are an old app version, no internet, sync turned off in Gmail's settings, a full Google Account or full phone storage, or a sign-in that needs refreshing. Google says a sync can take up to 15 minutes, so refresh and wait first."},
  {"q": "What does 'Account not synced' mean in Gmail?", "a": "It's one of the sync errors Google lists for the Android app. Work through the steps in order: refresh, update, restart, check internet, check the Sync Gmail setting, then check storage."},
  {"q": "Will clearing Gmail's storage on Android delete my emails?", "a": "Your emails stay in your Google Account. Google warns that clearing storage can erase drafts, your signature, ringtone and other settings on that phone, so copy any drafts you need first."},
  {"q": "Gmail stopped syncing in Outlook after I changed my password. What do I do?", "a": "Microsoft says it usually takes about an hour for the old sign-in token to expire, and then Outlook should ask you to sign in again. If it doesn't, classic Outlook on Windows has a Credential Manager fix, described in this guide."}
 ],
 "sources": [
  {"name": "Gmail Help: Fix sync errors with the Gmail app (Android)", "url": "https://support.google.com/mail/answer/6383854?hl=en&co=GENIE.Platform%3DAndroid"},
  {"name": "Gmail Help: Fix sync errors with the Gmail app (iPhone and iPad)", "url": "https://support.google.com/mail/answer/6383854?hl=en&co=GENIE.Platform%3DiOS"},
  {"name": "Apple Support: If you can't receive email on your iPhone or iPad", "url": "https://support.apple.com/en-us/102578"},
  {"name": "Microsoft Support: errors 0x800CCC0E and 0x800CCC0F syncing Gmail and Yahoo in classic Outlook", "url": "https://support.microsoft.com/en-us/support/known-issues/users-get-errors-0x800ccc0e-0x800ccc0f-synchronizing-gmail-and-yahoo-accounts-in-classic-outlook"}
 ]
}
---
**Gmail not syncing** usually has a simple cause: an old app version, no internet, sync switched off, or full storage. Pull down on your inbox to refresh, then update the app and restart your phone. Google says a sync can take up to 15 minutes. Leave the steps that delete things, like clearing app storage, until last.

First, find your app in the table. Then go to its section and work down the steps in order.

| Where you read Gmail | Most likely cause | First thing to try |
|---|---|---|
| Gmail app on Android | Sync Gmail switched off, full storage, old app | Pull down to refresh, update from the Play Store |
| Gmail app on iPhone or iPad | Background App Refresh off, too few days set to sync | Turn on Background App Refresh for Gmail |
| Apple Mail on iPhone or iPad (Gmail added as an account) | Fetch set to 'Automatically', which checks mostly while charging on Wi-Fi | Change Fetch New Data to a schedule |
| Classic Outlook on Windows | Sign-in token needs refreshing, often after a password change | Wait about an hour for a sign-in prompt, then the Credential Manager fix |
| Every app at once | Google Account storage full, or a sign-in problem | Check storage; use Google's sign-in troubleshooter |

:::tip Check one thing first
Open Gmail in a web browser on a computer. If new mail is there, the problem is your app or phone. If it isn't there either, the problem is the account (storage, sign-in) or the sender.
:::

## Why is Gmail not syncing on Android?

Google's help page lists these signs: you can't send, you can't open mail, notifications stop, the inbox doesn't update, you see "Account not synced", or the app is slow. Try these steps in this order. The last column says what each step costs you.

| Step | How | What it deletes |
|---|---|---|
| 1. Refresh | Swipe down in your inbox. Allow up to 15 minutes | Nothing |
| 2. Update the app | Install the latest Gmail from the Play Store | Nothing |
| 3. Restart the phone | Turn it off and on | Nothing |
| 4. Test the internet | Load any website in your browser | Nothing |
| 5. Check Gmail's sync setting | Gmail > Menu > Settings > your account > tick **Sync Gmail** under Data usage | Nothing |
| 6. Check the phone's account sync | Settings > Google Account > Account sync > More > **Sync now** (menus vary by phone) | Nothing |
| 7. Check Google Account storage | Delete large attachments, empty Trash and Spam | Only what you choose to delete |
| 8. Free up phone storage | Remove unused apps, old downloads | Only what you choose to delete |
| 9. Clear Gmail's storage (last resort) | Settings > Apps > Gmail > Storage & cache > **Clear storage**, then restart | Drafts, signature, ringtone and other settings on this phone |

Your emails are kept in your Google Account, so step 9 doesn't delete them. But copy any unsent drafts and your signature first.

## How do I fix the Gmail app on iPhone or iPad?

| Step | How | What it deletes |
|---|---|---|
| 1. Refresh | Swipe down from the top of your inbox | Nothing |
| 2. Update the app | Install the latest Gmail from the App Store | Nothing |
| 3. Restart | Restart your iPhone or iPad | Nothing |
| 4. Test the internet | Open a website in Safari | Nothing |
| 5. Background App Refresh | Settings > General > Background App Refresh: on, and on for Gmail | Nothing |
| 6. Days to sync | Gmail > Menu > Settings > Data usage > Sync settings: choose more days | Nothing |
| 7. Google Account storage | Delete large attachments, empty Trash and Spam | Only what you choose to delete |

If old emails are missing but new ones arrive, step 6 is the likely fix: the app only keeps the number of days you set.

## Gmail not syncing in Apple Mail on iPhone

This is Apple's own Mail app with your Gmail added to it. Apple says if Push isn't offered for an account, it uses Fetch. And when Fetch New Data is set to **Automatically** (the default), your device fetches new mail in the background **only when it's charging and connected to Wi-Fi**. That explains a common complaint: mail arrives on your laptop but not on your phone until you open Mail.

1. Go to **Settings > Apps > Mail > Mail Accounts > Fetch New Data**.
2. Choose a schedule instead of Automatically, or set it to Manually and refresh yourself.
3. Check **Settings > Notifications > Mail** if mail arrives but you get no alert.
4. Check your password by signing in to Gmail in a browser.

:::warning Before you remove the account
Apple's last step is to delete the account and add it again. Apple says this removes mail that was downloaded to the device. First sign in to Gmail on the web and make sure everything you need is there.
:::

## Gmail stopped syncing in Outlook after a password change

Microsoft confirmed that some Gmail and Yahoo accounts stopped syncing in **classic Outlook** from 26 February 2026, with errors 0x800CCC0E, 0x800CCC0F or 0x80070057, partly because Outlook didn't ask people to sign in again. Microsoft says it fixed the service on 20 March 2026. After a password change, it says it usually takes about **one hour** for the old sign-in token to expire, and you should then see a sign-in prompt.

If you've waited and it still won't sync, Microsoft's workaround for classic Outlook on Windows is:

1. Close Outlook.
2. Open **Credential Manager** > **Windows Credentials**.
3. Find the generic credentials that start with **MicrosoftOffice16_Data:OAUTH2** and select **Remove** for each one (there are two or four per Gmail or Yahoo account).
4. Restart Outlook and sign in to Gmail again. Restart Outlook once more if syncing doesn't start straight away.

This removes saved sign-ins for Outlook, not your emails. Microsoft also gives a registry fix; we've left it out because a wrong registry edit can break other things. Ask your IT support if the steps above don't work.

## When Gmail stops everywhere: storage and sign-in

If Gmail won't update on any device, check two things.

- **Storage.** Google says your storage is shared across Gmail, Google Photos and Google Drive. When it's full you can't send or receive, and **mail sent to you bounces back** to the sender. Deleting big attachments and emptying Trash and Spam frees space.
- **Sign-in.** If you can't sign in at all, use Google's account sign-in troubleshooter linked from the Gmail help page. If you use two-step verification, keep a backup method so you can't be locked out; see our [two-step verification guide](/two-step-verification-guide).

If only a non-Gmail account fails to sync, Google says to check that account on a computer and contact that email provider.

## Gmail not syncing: questions people ask

**Is Gmail down?** If several apps and the web all fail at the same moment, it may be a service problem rather than your phone. Wait and try again before you clear anything.

**Will reinstalling the app delete my email?** Your Gmail messages are stored in your Google Account, not only in the app. Unsent drafts and app settings on the phone are what you risk.

**Why do emails reach my laptop but not my phone?** On iPhone Mail, check the Fetch setting above. On the Gmail app, check Background App Refresh (iPhone) or Sync Gmail (Android).

Worried that a strange email that *did* arrive is a scam? Read our guide to [fake invoice scams](/fake-invoice-scam).
