{
 "slug": "ai-toolkit-for-every-job",
 "section": "ai-at-work",
 "kicker": "Tested by job",
 "lead": true,
 "title": "The AI toolkit for every job: what to hand over and what to keep",
 "seoTitle": "AI tools for work, job by job",
 "description": "AI tools for work, tested on six tasks: a quiz, a listing, invoices, a customer reply, a job advert and a client brief. See what to hand over.",
 "standfirst": "Six jobs, six real tasks, and what the AI wrote back. Use the results to decide what to hand over and what to keep.",
 "date": "2026-12-17",
 "time": "09:00",
 "takeaways": [
  "We ran six everyday work tasks in Gemini on 27 December 2026 and checked every answer.",
  "The sums were right: a four-line invoice total and five fraction answers.",
  "The trouble was invented details, such as \"integrated appliances\" in a flat we had only said had a new kitchen.",
  "Telling it to use only your facts, and to list what is missing, fixed most of this. You still have to read every line."
 ],
 "faq": [
  {
   "q": "Do I need a paid AI plan for work?",
   "a": "Not to start. Use a free plan for two weeks, write down the tasks you repeat every day, and only pay if the free limits get in the way of those tasks."
  },
  {
   "q": "Is it safe to paste client details into an AI tool?",
   "a": "Only after you have read the tool's data settings and your own organisation's rules. Remove names, addresses, account numbers and health details unless you are sure the plan you use allows it and your client would agree."
  },
  {
   "q": "Will AI replace my job?",
   "a": "For most roles, AI changes how the routine parts are done rather than the whole job. The parts that need judgement, relationships and responsibility for the result stay with people."
  },
  {
   "q": "Which AI assistant should I choose?",
   "a": "Pick the one that fits the tools you already use, such as your email and documents, and learn it well. Switching between several assistants wastes more time than any difference between them saves."
  }
 ],
 "sources": [
  {
   "name": "Anthropic: prompt engineering overview",
   "url": "https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview"
  },
  {
   "name": "ICO (UK): guidance on AI and data protection",
   "url": "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/guidance-on-ai-and-data-protection/"
  }
 ],
 "updated": "2026-12-27",
 "checked": "2026-12-27"
}
---
Give AI the slow, low-risk parts of your job: first drafts, summaries, question lists and rewording. Keep the parts you are paid to get right: prices, promises, legal wording and decisions about people. To see where that line falls, we gave one AI assistant six real tasks from six jobs and checked every answer.

:::info How we tested
We ran each prompt once in Gemini on 27 December 2026, on Auto mode, each in its own new chat. The people and businesses are made up. Quotes are copied from the answers, with cuts marked by "...". Another assistant, or a second run, may answer differently.
:::

## What happened in each job?

| Job | Task we gave it | What was good | What needed fixing |
|---|---|---|---|
| Teacher | Five fraction questions with answers | All five answers correct | Nothing wrong. Check the level suits your class |
| Estate agent | A listing from five facts | Short and accurate, with strict rules | With a loose prompt, it added features we never mentioned |
| Bookkeeper | A payment reminder for three invoices and a credit note | The total was right | Tone was a little flat |
| Shop owner | A reply about a broken mug | Kind and clear | With a loose prompt, it said a refund had been started |
| Recruiter | A job advert from five facts | Plain and friendly | It added "no prior experience is needed" |
| Freelancer | Questions to ask before pricing a website | Six useful questions | Nothing wrong. Some may be too technical for the client |

The pattern: **the sums were fine and the invented details were not.** That is the opposite of what many people check for.

## Teachers: quizzes and answer keys

```prompt
You are a maths teacher. Write 5 quiz questions on adding fractions with different denominators for 11-year-olds, from easy to hard. Then give an answer key with each answer in its simplest form. No introduction. Write fractions like 1/2.
```

It started with 1/4 + 1/2 and finished with 5/6 + 3/4. We worked out all five separately in code, and the answer key was right each time.

**Hand over:** practice questions, easier and harder versions, a first lesson outline. **Keep:** checking every answer, and anything about a named pupil.

## Estate agents: listings

This was the clearest difference. First, a loose prompt:

```prompt
Write a property listing for a two-bedroom flat on the third floor with a balcony and a new kitchen, near the station.
```

The kitchen now had features we never mentioned:

> Contemporary cabinetry, worktops, and integrated appliances designed for everyday cooking and storage.

It also said the living room had "direct balcony access". We had not said where the balcony was. A buyer who finds no integrated appliances has a fair complaint.

Then the strict version:

```prompt
You are an experienced estate agent. Using only the facts below, write a property listing for first-time buyers in a warm, plain tone, under 90 words. Do not invent details. At the end, list anything you needed but did not have.
Facts: two-bedroom flat, third floor, balcony, new kitchen, near the station.
```

> A welcoming two-bedroom flat on the third floor, ideal for first-time buyers. Enjoy a new kitchen for everyday cooking and a balcony for fresh air.

It then listed what was missing, including the price, lease length, service charge and lift access. That list is a useful checklist before a viewing.

**Hand over:** the first draft and follow-up messages. **Keep:** sizes, tenure, prices and every feature. Type those in from your own records.

## Bookkeepers: chasing payment

We gave it invoices for 386.40, 1,219.75 and 94.60, less a credit note of 57.25, and asked for a polite email with the total. It gave **1,643.50**, which is correct.

It also noticed what we had left out: the client's name, the currency and the payment details.

**Hand over:** reminder emails and document requests. **Keep:** tax, deadlines and the final sum. One correct total is not proof that the next one will be. For a list of overdue invoices, a formula is safer: see our [accounts receivable aging report](/accounts-receivable-aging-report-excel).

## Shop owners: customer replies

Without our refund policy, the AI told the customer: "I've initiated a full refund for your order right away." Nobody had. With the policy in the prompt, it asked for a photo and gave the real refund time instead. Both replies are in our guide to [writing AI prompts that work](/how-to-write-ai-prompts).

**Hand over:** reply templates and first drafts of product descriptions. **Keep:** refund promises, delivery dates and claims about the product.

## Recruiters: job adverts

We said "training given" and told it not to add requirements. It still wrote "No prior experience is needed". That is a hiring decision, and it wasn't the AI's to make.

**Hand over:** the first draft and interview questions. **Keep:** who can apply, pay, and every decision about a person.

## Freelancers: questions before a quote

```prompt
You are an experienced freelance web designer. A client wrote: "We need a new website, nothing fancy, maybe five pages, and it should come up on Google. We want it soon." Write the 6 questions I should ask before I give a price. One line each. Do not suggest a price.
```

One of the six was about who approves the work:

> Who has final sign-off on copy and design, and how quickly can they turn around feedback so we do not stall?

This may be the best use of all. A list of questions can't promise anything on your behalf.

**Hand over:** questions, outlines and meeting summaries. **Keep:** your price, your terms and what you agree to deliver.

## A prompt that works for any job

The strict tests all used the same shape:

```prompt
You are an experienced [JOB]. Using only the facts below, write a [TASK] for [READER] in a warm, plain tone, under [LENGTH] words. Do not invent details. At the end, list anything you needed but did not have.
Facts: [PASTE FACTS]
```

Then read the answer one sentence at a time and ask: "Did I tell it that?"

## What should you never paste into an AI tool?

Find out three things first: whether your chats are used to train the model, how long they are kept, and whether your employer allows the tool. In the UK, the Information Commissioner's Office publishes guidance on AI and data protection. Look for your own country's data regulator if you work elsewhere.

:::warning Keep these out unless you are sure
Names with personal details, addresses, account or card numbers, health information, passwords, and anything a client told you in confidence. Our tests used made-up details for this reason.
:::

## A two-week plan to start

1. Pick one assistant. We compared the [prices of ChatGPT, Claude and Gemini](/chatgpt-vs-claude-vs-gemini).
2. Give it one real task a day, with the private details taken out.
3. Write down how long the task took, **including your checking time**.
4. Keep the prompts that worked in one document.
5. After two weeks, pay for a plan only if you saved more time than it costs.
