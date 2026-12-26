{
 "slug": "turn-off-generative-ai-photoshop-lightroom",
 "section": "ai-tech",
 "kicker": "How-to",
 "title": "How to turn off generative AI in Photoshop and Lightroom, and what it doesn't switch off",
 "seoTitle": "Turn off AI in Photoshop and Lightroom",
 "description": "Turn off generative AI in Photoshop, Lightroom and Lightroom Classic: the steps for each app, every tool that stops, and what stays in your old files.",
 "standfirst": "One checkbox in each app. It stops more tools than most people expect, and it changes nothing in photos you already edited.",
 "time": "13:15",
 "takeaways": [
  "You need Photoshop 28.1, Lightroom 10.1 or Lightroom Classic 16.1. The switch is on until you turn it off.",
  "In Photoshop it also stops Neural Filters, AI Denoise, Harmonize and more, not only Generative Fill.",
  "It does not undo old AI edits, remove AI labels already in a file, or stop third-party plug-ins.",
  "Each app has its own switch. Check every one you use."
 ],
 "faq": [
  {
   "q": "Which versions have the generative AI switch?",
   "a": "Photoshop 28.1, Lightroom 10.1 and Lightroom Classic 16.1 or later, plus Photoshop and Lightroom on the web. Adobe says it is not in beta versions of Photoshop: only the normal desktop release and the web app."
  },
  {
   "q": "Does the Remove tool still work in Photoshop?",
   "a": "Yes, on the desktop, if you set it to its 'Generative AI off' mode. Adobe lists the Remove tool as affected but says that mode can still be used."
  },
  {
   "q": "Does turning it off remove AI edits from my old photos?",
   "a": "No. Adobe says photos already edited with generative AI keep those edits, and they appear when you export."
  },
  {
   "q": "Do Select Subject and Masking still work?",
   "a": "Yes. They use AI to find things in a photo, but they don't create new content, so Adobe keeps them on."
  },
  {
   "q": "Can a company turn it off for all staff?",
   "a": "Not yet. Adobe has said it plans controls for company admins, but has given no date."
  },
  {
   "q": "Is there a switch in Illustrator, InDesign or Premiere?",
   "a": "Not yet. Adobe says Illustrator and InDesign get it in January, and Premiere and After Effects in the spring."
  }
 ],
 "sources": [
  {
   "name": "Adobe Help: Photoshop on desktop (updated 24 December 2026)",
   "url": "https://helpx.adobe.com/photoshop/desktop/generative-ai/turn-generative-ai-features-off-or-on.html"
  },
  {
   "name": "Adobe Help: Photoshop on the web",
   "url": "https://helpx.adobe.com/photoshop/web/get-set-up/preferences-and-settings/turn-generative-ai-features-off-or-on.html"
  },
  {
   "name": "Adobe Help: Lightroom on desktop",
   "url": "https://helpx.adobe.com/lightroom/desktop/edit-photos/turn-generative-ai-features-off-or-on.html"
  },
  {
   "name": "Adobe Help: Lightroom Classic",
   "url": "https://helpx.adobe.com/lightroom-classic/desktop/process-and-develop-photos/turn-generative-ai-features-on-or-off.html"
  },
  {
   "name": "Adobe blog: choice, control and transparency (16 December 2026)",
   "url": "https://blog.adobe.com/en/publish/2026/12/16/expanding-choice-control-transparency-over-generative-ai-across-creative-cloud"
  },
  {
   "name": "Adobe Community: where the Photoshop setting is on Mac and Windows",
   "url": "https://community.adobe.com/feature-requests-713/adobe-should-make-opt-out-to-all-of-gen-ai-feature-for-users-655758/index7.html"
  }
 ],
 "date": "2026-12-18",
 "checked": "2026-12-26",
 "updated": "2026-12-26"
}
---
To turn off generative AI in Photoshop or Lightroom, update the app, open **Preferences** and clear the box called **Enable generative AI features**. You need Photoshop 28.1, Lightroom 10.1 or Lightroom Classic 16.1. Do it in each app you use. It stops new AI edits, but it doesn't change photos you have already edited.

## Where is the switch?

:::diagram adobe-switch
A simplified drawing, not a screenshot of Adobe's window.
:::

| App | Where to click | After you turn it off |
|---|---|---|
| Photoshop on Mac | Photoshop → Settings → **Generative AI** | AI tools stay visible but grey |
| Photoshop on Windows | Edit → Preferences → **Generative AI** | AI tools stay visible but grey |
| Photoshop on the web | App settings → **Generative AI** | AI tools can't be used |
| Lightroom on desktop | Preferences → **General** → Generative AI settings. **Restart the app** | AI tools disappear. Prompt to Edit stays, in grey |
| Lightroom Classic | Preferences → **General** → Generative AI settings | AI tools disappear |

To turn the tools back on, tick the same box.

:::tip Can't see the box?
Check your version first, in the Creative Cloud app or under Help or About. Photoshop beta doesn't have the switch. Adobe Camera Raw got its own switch earlier in 2026, so check that too if you open raw files in it.
:::

## Which Photoshop tools stop working?

More than Generative Fill. This is Adobe's list for Photoshop on desktop, sorted by job. We checked it on 26 December 2026.

| Job | Tools that stop |
|---|---|
| Making or replacing content | Generative Fill, Generative Expand, Generate Image, Generate Background, Generate Similar, Generative Restyle, Generative Recompose |
| Blending and light | Harmonize, Relight, Enhance edge, Rotate Object |
| Size and quality | Generative Upscale, **AI Denoise**, **AI Sharpen** |
| Effects | **Neural Filters** |
| Typing or drawing what you want | Prompt to edit, AI Assisted Editor, Markup |
| Removing things | Remove tool (its "Generative AI off" mode still works) |
| Home screen | Ideate in Boards, Prompt to edit, Image to video, Generation history |

The tools in bold surprise people. If you use AI Denoise on every night photo, you lose it with this switch.

Photoshop on the web has a shorter list. It also stops the AI Assistant, Remove and Remove distractions.

## Which Lightroom tools stop working?

| Tool | Lightroom desktop | Lightroom Classic |
|---|---|---|
| Generative Remove | Stops | Stops |
| Distraction Removal: People | Stops | Stops |
| Generative Expand | Stops | Not on Adobe's list |
| Generative Upscale | Stops | Not on Adobe's list |
| Prompt to Edit | Stops | Not on Adobe's list |
| Open Eyes | Stops | Not on Adobe's list |
| Generate Video | Stops | Not on Adobe's list |

**Still working:** Masking in Lightroom and Select Subject in Photoshop. They use AI to find something in your photo, but they don't make anything new.

**Also still working:** other companies' plug-ins, **including their AI**. Adobe's switch covers Adobe's tools only. Turn those plug-ins off yourself.

## What happens to photos you already edited?

:::diagram adobe-files
Turning the switch off is about the future. It doesn't clean old files.
:::

Adobe adds information called Content Credentials to work made or changed with its generative tools. It records that generative AI was used. Turning the switch off doesn't remove it from files that already have it. Social networks and search engines decide for themselves whether to show an "AI" label.

So an old photo can still carry AI edits and an AI label, even if your switch has been off for months.

## Should you turn it off?

| Your work | What to do |
|---|---|
| News, documentary or a competition with a "no generative AI" rule | Turn it off everywhere. Start again from the raw file |
| Client work, and the contract says nothing | Ask in writing first. Then match the answer |
| Product photos, and the client accepts AI | Leave it on. Tell them which images used it |
| You only want fewer AI buttons | Turn it off in Lightroom, where the tools disappear. In Photoshop they only turn grey |
| You rely on AI Denoise or Neural Filters in Photoshop | Leave it on, and avoid the generative tools by hand |
| A shared studio computer | Turn it off and write it down. Anyone can tick it again |

## How do you deliver a job with no generative AI?

1. **Update the app** and check the version number.
2. **Turn the switch off** in every app you will use. Restart Lightroom.
3. **Turn off AI plug-ins.**
4. **Start from the raw file**, not from an old export.
5. **Don't paste settings** from a photo that used a generative tool.
6. **Check the export** for a Content Credentials label before you send it.
7. **Tell the client what you did.** Copy this, and send it only if every line is true:

```text
These images were edited from the original raw files in [app and version], with Adobe's generative AI features turned off.
I used [masking / subject selection / colour and tone tools]. These do not create new content.
No generative plug-ins were used.
```

## What is Adobe changing next?

Adobe says Illustrator and InDesign get the same switch in January, then Premiere and After Effects in the spring. It also promises clearer names, so you can see which tools use generative AI. It hasn't given a date for company-wide control. We'll update this page when that changes.

If you want AI's help with other work, our [AI toolkit for every job](/ai-toolkit-for-every-job) shows what to hand over and what to check. For AI video, see [what Meta's Muse Video 2 does](/meta-muse-video-2).
