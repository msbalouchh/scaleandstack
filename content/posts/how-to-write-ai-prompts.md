{
 "slug": "how-to-write-ai-prompts",
 "section": "ai-tech",
 "kicker": "Explained",
 "title": "How to write AI prompts that work: a simple method with examples",
 "seoTitle": "How to write AI prompts that work",
 "description": "A simple five-part method for writing AI prompts that give useful answers, with before-and-after examples you can copy for emails, summaries and plans.",
 "standfirst": "Five parts, one habit and a handful of examples: everything you need to get better answers from any AI assistant.",
 "date": "2026-12-17",
 "time": "08:40",
 "image": "https://images.unsplash.com/photo-1718241905916-1f9786324de9",
 "imageAlt": "A glowing blue key labelled AI on a black computer keyboard",
 "imageCredit": "https://unsplash.com/photos/glowing-blue-ai-keyboard-key-dwOcAJxSuD8",
 "takeaways": [
  "A good prompt says who the AI is, what it should do, the facts to use, who it is for and the limits.",
  "Examples of what you want are the fastest way to improve the answer.",
  "Ask the AI to list what it does not know instead of guessing.",
  "Improve a weak answer by replying with specific changes, not by starting again."
 ],
 "faq": [
  {"q": "Do longer prompts give better answers?", "a": "Not by themselves. Clear and specific beats long. Add detail only where it changes the answer, such as the audience, the facts and the format you want."},
  {"q": "Should I be polite to an AI assistant?", "a": "Politeness does no harm, but clarity is what matters. A clear request with context gets a better answer than a polite but vague one."},
  {"q": "Why does the AI make things up?", "a": "AI models predict likely text, so when a prompt leaves gaps they may fill them with plausible but wrong details. Give the facts yourself, tell it not to invent anything, and check names, numbers and quotes."},
  {"q": "Do these tips work for every AI assistant?", "a": "Yes. The method is about giving clear instructions and context, which all the main assistants follow. The exact wording that works best can vary a little between tools."}
 ],
 "sources": [
  {"name": "Anthropic: prompt engineering overview", "url": "https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview"},
  {"name": "OpenAI: prompt engineering guide", "url": "https://developers.openai.com/api/docs/guides/prompt-engineering"},
  {"name": "Google: prompt design strategies", "url": "https://ai.google.dev/gemini-api/docs/prompting-strategies"}
 ]
}
---
To write an AI prompt that works, tell the assistant five things: who it should act as, the task, the facts it may use, who the result is for, and the limits on length and style. Then give an example of what good looks like. That short method fixes most vague, generic or made-up answers.

The guidance published by the companies behind the main AI assistants, including Anthropic, OpenAI and Google, agrees on the basics: be clear and specific, give context, show examples and say what format you want. Here is how to put that into practice.

## The five-part prompt

| Part | What to write | Example |
|---|---|---|
| Role | Who the AI should act as | "You are an experienced office manager." |
| Task | Exactly what to produce | "Write a reminder email about the new expenses process." |
| Facts | The details it must use | "Deadline is the 5th of each month. Receipts go in the shared folder." |
| Audience | Who will read it | "For 20 staff, most of whom find admin boring." |
| Limits | Length, tone, format | "Under 120 words, friendly, with one bullet list." |

You do not need all five every time. But when an answer disappoints, the missing part is almost always one of these.

## Before and after

A vague prompt gets a vague answer:

> Write an email about expenses.

The same request with the five parts:

```
You are an experienced office manager. Write a reminder email to 20 staff about the expenses process. Use only these facts: claims are due by the 5th of each month; receipts go in the shared Expenses folder; late claims move to the next month. Keep it under 120 words, friendly and clear, with the three rules as a bullet list. Do not add any rules I have not given you.
```

The second version tells the AI everything it needs, so it has no reason to guess.

## Show an example of what good looks like

Examples are the quickest way to get the style you want. Paste one or two pieces you already like, such as past emails or product descriptions, and say: "Match the tone and length of these examples." This works better than describing a tone in words like "professional but warm", which different people read differently.

:::tip Label your examples
Put examples after a clear label such as "Example 1:" so the assistant knows they are samples to learn from, not text to copy.
:::

## Stop the AI from making things up

AI assistants are built to produce likely text, so they sometimes fill gaps with details that sound right but are not. Three habits reduce this:

1. Give the facts yourself rather than asking the AI to supply them.
2. Add the line "Do not invent details. If something is missing, list it at the end."
3. Check every name, number, date and quote against your own source before you use it.

## Ask for the format you need

Say how the answer should be laid out: a table with named columns, a numbered list, a short email, or headings and bullet points. If you will paste the result into another tool, say so, for example: "Give me plain text with no formatting."

To see which assistant follows your instructions best, use the score sheet in [ChatGPT vs Claude vs Gemini](/chatgpt-vs-claude-vs-gemini).

## Improve the answer instead of starting again

The first answer is a draft. Reply with specific changes:

- "Make the second paragraph shorter."
- "Use simpler words, as many readers speak English as a second language."
- "Turn the three options into a table comparing cost, time and risk."

Specific feedback gets a better second draft than rewriting the whole prompt from the start.

You can also give this kind of feedback by voice: our step-by-step guide on [how to use Claude Quick Write](/claude-quick-write) shows how to select text in another app and ask Claude to shorten or rewrite it.

The same habits apply when an AI acts on your computer rather than just chatting; our news piece on [Gemini computer use going free](/gemini-computer-use-free) covers the safety settings to check.

## Prompts you can copy

### Summarise a long document

```
Summarise the text below for a busy manager. Give: a one-sentence summary, the three most important points, and any decisions or deadlines. Quote figures exactly as written. If something is unclear, say so.
Text: [PASTE TEXT]
```

### Turn notes into a plan

```
Turn these rough notes into a clear plan with steps, owners and dates. Where an owner or date is missing, write "to confirm" rather than guessing.
Notes: [PASTE NOTES]
```

### Rewrite for a different reader

```
Rewrite the text below for [AUDIENCE]. Keep every fact the same. Use short sentences and plain words. Keep it under [LENGTH] words.
Text: [PASTE TEXT]
```

For ways to use these methods in your own role, see our guide to [using AI at work, job by job](/ai-toolkit-for-every-job).
