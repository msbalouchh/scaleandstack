{
 "slug": "how-to-write-ai-prompts",
 "section": "ai-at-work",
 "kicker": "Tested",
 "title": "How to write AI prompts that work: a simple method with examples",
 "seoTitle": "How to write AI prompts that work",
 "description": "A five-part method for writing AI prompts, tested in Gemini. See the real answers to vague and clear prompts, and the mistake that still got through.",
 "standfirst": "Five parts, tested on real work tasks. We show what the AI wrote back, including the promise it made up and the line it slipped past our rules.",
 "date": "2026-12-17",
 "time": "08:40",
 "takeaways": [
  "A good prompt gives the role, the task, the facts, the reader and the limits.",
  "In our test, a vague prompt made Gemini tell a customer a refund had already been started. Nobody had started one.",
  "Adding the shop's policy to the prompt removed that false promise.",
  "Clear rules help but don't replace checking: one answer still added a claim we had told it not to make."
 ],
 "faq": [
  {
   "q": "Do longer prompts give better answers?",
   "a": "Not by themselves. Clear and specific beats long. Add detail only where it changes the answer, such as the audience, the facts and the format you want."
  },
  {
   "q": "Should I be polite to an AI assistant?",
   "a": "Politeness does no harm, but clarity is what matters. A clear request with context gets a better answer than a polite but vague one."
  },
  {
   "q": "Why does the AI make things up?",
   "a": "AI models predict likely text, so when a prompt leaves gaps they may fill them with plausible but wrong details. Give the facts yourself, tell it not to invent anything, and check names, numbers and quotes."
  },
  {
   "q": "Do these tips work for every AI assistant?",
   "a": "The advice from Anthropic, OpenAI and Google agrees on the basics: be clear, give context and show examples. We ran the tests on this page in Gemini only, so expect different wording from other assistants."
  }
 ],
 "sources": [
  {
   "name": "Anthropic: prompt engineering overview",
   "url": "https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview"
  },
  {
   "name": "OpenAI: prompt engineering guide",
   "url": "https://developers.openai.com/api/docs/guides/prompt-engineering"
  },
  {
   "name": "Google: prompt design strategies",
   "url": "https://ai.google.dev/gemini-api/docs/prompting-strategies"
  }
 ],
 "updated": "2026-12-27",
 "checked": "2026-12-27"
}
---
To write an AI prompt that works, tell the assistant five things: who it should act as, the task, the facts it may use, who will read the result, and the limits on length and style. Then check what comes back. We tested this on real work tasks, and it removed most invented details, but not all of them.

## The five-part prompt

| Part | What to write | Example |
|---|---|---|
| Role | Who the AI should act as | "You are an experienced office manager." |
| Task | Exactly what to produce | "Write a reminder email about the expenses process." |
| Facts | The details it may use | "Claims are due by the 5th of each month." |
| Reader | Who will read it | "For 20 staff." |
| Limits | Length, tone, format | "Under 120 words, friendly, rules as a bullet list." |

You don't need all five every time. When an answer disappoints, look for the missing part first.

:::info How we tested
We ran each prompt once in Gemini on 27 December 2026, on Auto mode, each in its own new chat. The answers quoted here are copied, with cuts marked by "...". AI answers change from one run to the next, so yours will differ. One run of each prompt shows what can happen, not how often.
:::

## Test 1: an email about expenses

**The vague prompt:**

```prompt
Write an email about expenses.
```

Gemini guessed what we wanted, and guessed wrong. We needed a reminder to staff. It wrote an employee sending in a claim, full of blanks:

> Please find attached my expense report and supporting receipts for [Month/Period]. ... Total amount: [£XX.XX]

**The five-part prompt:**

```prompt
You are an experienced office manager. Write a reminder email to 20 staff about the expenses process. Use only these facts: claims are due by the 5th of each month; receipts go in the shared Expenses folder; late claims move to the next month. Keep it under 120 words, friendly and clear, with the three rules as a bullet list. Do not add any rules I have not given you.
```

This time it wrote a short email to "everyone" with our three rules and nothing else:

> Claims are due by the 5th of each month. Receipts go in the shared Expenses folder. Late claims move to the next month.

It was ready to send once we changed the sign-off.

## Test 2: a reply to an unhappy customer

This is where a vague prompt can cost you money.

**The vague prompt:**

```prompt
A customer writes: "My mug arrived broken. I want my money back today." Write a reply from our shop.
```

The answer sounded kind and professional. It also said this:

> I've initiated a full refund for your order right away. ... I've put the request through today.

Nobody had done that. The AI can't see your orders, and we hadn't told it our refund policy. Send that reply without reading it and you have made a promise to the customer.

**The five-part prompt:**

```prompt
You run a small online shop. Reply to this customer in under 70 words, warm and plain. Use only this policy: we refund or replace items that arrive broken; the customer sends one photo; refunds take 3 to 5 working days. Do not promise anything else. Customer: "My mug arrived broken. I want my money back today."
```

> I can't promise a refund today, as refunds take 3 to 5 working days. ... Please send one photo of the broken mug, and let me know if you prefer a refund or a replacement.

Same customer, same tool. The difference is that it now had the facts.

## Test 3: when clear rules still weren't enough

We asked for a job advert and gave five facts, including "training given". The prompt ended with: "Do not add requirements, benefits or pay."

The answer was short and clear, but one sentence went too far:

> No prior experience is needed because full training is given.

We never said that. "Training given" isn't the same as "no experience needed", and the second one changes who applies. It is a small, believable mistake, which makes it easy to miss.

**The lesson:** a good prompt cuts down what you have to check. It doesn't remove the check.

## How do you stop AI from making things up?

1. **Give the facts yourself.** The refund reply went wrong because we left the policy out.
2. **Add this line:** "Use only these facts. Do not invent details. At the end, list anything you needed but did not have."
3. **Read the answer with your facts beside it.** For each sentence, ask: "Did I tell it that?" That question catches the job advert mistake.
4. **Check every name, number, date and promise** before you send anything.

The list of missing things is useful in its own right. For our job advert, Gemini listed the pay rate, the location and how to apply. All three were real gaps in our notes.

## Show an example of what good looks like

Anthropic, OpenAI and Google all suggest giving examples in their prompt guides. Paste one or two pieces you already like and say: "Match the tone and length of these examples." This is clearer than "professional but warm", which means something different to everyone.

:::tip Label your examples
Put a clear label such as "Example 1:" before each one, so the assistant can tell your samples from your instructions.
:::

## Improve the answer instead of starting again

Treat the first answer as a draft and reply with one specific change:

- "Make the second paragraph shorter."
- "Use simpler words, as many readers speak English as a second language."
- "Turn the three options into a table comparing cost, time and risk."

You can also do this inside other apps: see [how to use Claude Quick Write](/claude-quick-write). To find out which assistant follows your own instructions best, use the score sheet in [ChatGPT vs Claude vs Gemini](/chatgpt-vs-claude-vs-gemini).

## Three prompts you can copy

We haven't run these three in the test above. They use the same five parts.

### Summarise a long document

```prompt
Summarise the text below for a busy manager. Give: a one-sentence summary, the three most important points, and any decisions or deadlines. Quote figures exactly as written. If something is unclear, say so.
Text: [PASTE TEXT]
```

### Turn notes into a plan

```prompt
Turn these rough notes into a clear plan with steps, owners and dates. Where an owner or date is missing, write "to confirm" rather than guessing.
Notes: [PASTE NOTES]
```

### Rewrite for a different reader

```prompt
Rewrite the text below for [READER]. Keep every fact the same. Use short sentences and plain words. Keep it under [LENGTH] words.
Text: [PASTE TEXT]
```

There are more in our free [AI prompt library](/ai-prompts). For tests on a property listing, unpaid invoices and a school quiz, see [the AI toolkit for every job](/ai-toolkit-for-every-job).
