{
 "slug": "claude-quick-write",
 "section": "ai-at-work",
 "kicker": "News",
 "title": "Claude Quick Write: dictate into almost any app, with a privacy checklist first",
 "seoTitle": "Claude Quick Write: setup and privacy",
 "description": "Claude Quick Write lets you dictate and rewrite text in most desktop apps. It's in beta, free plan included. Setup, keys, limits and what gets sent or stored.",
 "standfirst": "Hold a key, speak, and the words land where your cursor is. Before you switch it on for client work, know what leaves your computer.",
 "time": "20:46",
 "image": "https://images.unsplash.com/photo-1534430071631-854ff55eec78",
 "imageAlt": "A cup of coffee, laptop and red earphones on a wooden table",
 "imageCredit": "https://unsplash.com/photos/cup-of-coffee-laptop-computer-and-red-earphones-plugged-in-laptop-on-brown-wooden-table-W6q15ddqqJo",
 "takeaways": [
  "Quick Write is in beta on Claude's Free, Pro, Max and Ultra plans, in the desktop app for Mac, Windows and Linux (X11).",
  "Hold Right Command on a Mac, or Right Ctrl on Windows and Linux, and speak. Dictation stops after two minutes.",
  "Audio isn't stored, but text can be, if Claude cleans it up or works on it.",
  "It isn't listed for Team or Enterprise plans, so check with your employer before you use a personal account for work."
 ],
 "faq": [
  {
   "q": "Is Claude Quick Write free?",
   "a": "Yes, it's in beta on the Free plan as well as Pro, Max and Ultra. You need Claude Desktop version 19.28495.0 or later."
  },
  {
   "q": "Does Claude Quick Write work on a phone?",
   "a": "The help page covers the desktop app only: macOS 14 or later, Windows, and Linux with X11."
  },
  {
   "q": "Does Anthropic train its models on my dictation?",
   "a": "Anthropic says quick write requests and dictation aren't used for training unless they're flagged for a safety review, whatever your model-improvement setting is."
  },
  {
   "q": "Why does nothing happen when I hold the key?",
   "a": "Hold it a little longer without pressing other keys. Then check that 'Dictate anywhere' is on, the microphone is allowed and you're online."
  }
 ],
 "sources": [
  {
   "name": "Anthropic Help Center: use quick write in Claude Desktop",
   "url": "https://support.claude.com/en/articles/18981055-use-quick-write-in-claude-desktop"
  },
  {
   "name": "MacRumors: Claude gains Quick Write dictation (17 December 2026)",
   "url": "https://www.macrumors.com/2026/12/17/anthropic-claude-quick-write/"
  }
 ],
 "date": "2026-12-18",
 "updated": "2026-12-22",
 "checked": "2026-12-22"
}
---
**Claude Quick Write** lets you hold a key, speak, and have the text appear in almost any desktop app. It can also rewrite text you select or draft something from a short request. Anthropic [released it in beta on 17 December 2026](https://www.macrumors.com/2026/12/17/anthropic-claude-quick-write/) for the Free, Pro, Max and Ultra plans.

You need the Claude desktop app, and it works on Mac, Windows and some Linux systems.

It's handy for long emails and notes. It also means speech and sometimes text go to an outside company, so this guide puts the privacy check before the setup.

*Disclosure: Claude, the product in this article, also helped to write it. We haven't tested Quick Write ourselves. The setup steps, keys and limits come from [Anthropic's help page](https://support.claude.com/en/articles/18981055-use-quick-write-in-claude-desktop), checked on 22 December 2026, and we don't rank it against rivals here.*

## Who can use Claude Quick Write?

Anyone on a Free, Pro, Max or Ultra plan who has an up-to-date Claude desktop app on Mac, Windows or Linux with X11.

| What | Requirement |
|---|---|
| Plan | Free, Pro, Max or Ultra (beta). Team and Enterprise aren't listed |
| App version | Claude Desktop 19.28495.0 or later |
| Mac | macOS 14 or later |
| Windows | Supported |
| Linux | X11 only. Wayland isn't supported |

## What gets sent, and what gets stored?

Your voice is sent to Anthropic but isn't stored. Dictated text is stored if you turn on clean-up or ask Claude to work on it, according to [Anthropic's help page](https://support.claude.com/en/articles/18981055-use-quick-write-in-claude-desktop). Read this table before you dictate anything about a client.

| Data | Sent to Anthropic? | Stored? |
|---|---|---|
| Your voice, and voices near you | Yes, after you hold the key for 0.7 seconds | No |
| Dictated text, clean-up **off** | It comes from your audio | Not unless you ask Claude to work on it |
| Dictated text, clean-up **on** | Yes | Yes, until you delete it |
| Text you select, then ask about | Yes | Yes, in your quick write list |
| Other text in the window | Only if you allow it | Not kept in the quick write list |
| What you type on the keyboard | It checks which key you press | No |

Anthropic says full records may be kept for a limited time even after you delete them, and safety-flagged requests for longer. It says dictation isn't used to train models unless it is flagged for a safety review.

It doesn't type into password managers, secure fields or terminals.

## Should you use it for this job?

Use it for your own notes and routine emails. Don't use a personal plan for confidential, health, legal, HR or customer information.

| What you're writing | Our advice |
|---|---|
| Your own notes, blog drafts, routine emails | Fine to try |
| Client work with a confidentiality clause | Ask the client first, or don't use it |
| Health, legal, HR or customer records | Don't use a personal plan for this. Ask your employer what is approved |
| Anything said in a shared office or on a call | Avoid. Nearby voices are sent too |
| Contracts and prices | Dictate if you like, then check every number by eye |

## How do you set it up?

1. Update the Claude desktop app and open **Settings**, then **Desktop app**. In the older layout, look under **System**.
2. Under **Quick write**, turn on **Dictate anywhere**.
3. Read the notice about what gets sent, then select **Got it**.
4. On a Mac, allow **Accessibility** and **Microphone** when asked.
5. Add your bank, password and client apps to the list of apps Claude should **never type into**.
6. Add names and product terms to **Words to recognize**. Up to 30 are sent each time.
7. Decide on **Clean up dictation**. Leave it off if you don't want dictated text stored.

## Which keys do you press?

| Action | Mac | Windows and Linux |
|---|---|---|
| Dictate | Hold Right Command | Hold Right Ctrl |
| Speak a request | Hold Right Command + Right Option | Hold Right Ctrl + Right Shift |
| Type a request | Hold Right Option | Hold Right Alt |
| Cancel | Esc | Esc |

On many keyboards outside the US, Right Alt is **AltGr**, the key for symbols such as @ or €. If that clashes, change or switch off the key in the Quick write settings.

## What are the limits?

- **Two minutes at a time.** Dictation then stops. At a normal speaking pace of about 130 words a minute, that's roughly 260 words, or one long email.
- **Plain text only.** If you rewrite selected text, bold and links are lost. Don't use it on a finished, formatted document.
- **Google Docs needs an extra step.** Paste the text you want changed into Claude's typing field.
- **You must be online.**

## Three requests worth saving

Select some text, hold the key for a typed request and use one of these:

```prompt
Make this email half as long. Keep every date, price and name exactly as written. Plain English, friendly, no exclamation marks.
```

```prompt
Turn these notes into a numbered list of actions. Put the person's name first. If no one is named, write "No owner".
```

```prompt
Rewrite this so a customer who has never used our product can follow it. Don't add any facts.
```

Saying what must **not** change, such as prices and dates, saves you the most checking. Our [guide to writing AI prompts](/how-to-write-ai-prompts) has more.

## Do you need it?

Windows, Mac and most phones already have dictation built in. Try that first if you only want speech turned into text. Quick Write makes more sense if you want to speak a rough idea and get a tidy draft, or if you already use the Claude app. To compare paid plans before you spend anything, see [ChatGPT vs Claude vs Gemini](/chatgpt-vs-claude-vs-gemini). For other jobs to hand over, start with our [AI toolkit](/ai-toolkit-for-every-job).
