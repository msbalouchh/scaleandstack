{
 "slug": "countifs-excel",
 "section": "sheets-excel",
 "kicker": "Formulas",
 "title": "COUNTIFS in Excel and Google Sheets: 6 examples you can copy",
 "seoTitle": "COUNTIFS in Excel: 6 examples you can copy",
 "description": "COUNTIFS in Excel and Google Sheets with six worked examples on one order list: two conditions, dates, wildcards, blanks and OR, plus a free practice file.",
 "standfirst": "COUNTIFS counts the rows that pass every test you set. Here are six examples on one small order list, a free practice file, and the mistakes that give a wrong count.",
 "date": "2026-12-18",
 "time": "06:10",
 "image": "https://images.unsplash.com/photo-1522071820081-009f0129c71c",
 "imageAlt": "Group of people working together around laptops",
 "imageCredit": "https://unsplash.com/photos/group-of-people-using-laptop-computer-QckxruozjRg",
 "takeaways": [
  "COUNTIFS counts rows that meet every condition: =COUNTIFS(range1, test1, range2, test2, ...).",
  "Put text and operators in quotes (\"UK\", \">=5\") and join dates with & (\">=\"&DATE(2026,11,1)).",
  "For \"this or that\", add two COUNTIFS together. Conditions inside one COUNTIFS are always \"and\".",
  "A count can become a rate: divide one COUNTIFS by another to get a return rate or a late rate."
 ],
 "faq": [
  {
   "q": "What is the difference between COUNTIF and COUNTIFS?",
   "a": "COUNTIF tests one condition. COUNTIFS can test several, across different columns, and counts a row only when all of them are true. COUNTIFS also works with a single condition, so you can use it every time."
  },
  {
   "q": "Does COUNTIFS work in Google Sheets?",
   "a": "Yes. Google's help page lists it with the same order of range, then criterion, repeated for each extra condition. Extra ranges must have the same number of rows and columns as the first one."
  },
  {
   "q": "How do I count blank cells with COUNTIFS?",
   "a": "Use empty quotes as the test: =COUNTIFS(E2:E13,\"\"). To count cells that are not blank, use \"<>\". Don't point the test at an empty cell, because Excel treats an empty criteria cell as 0."
  },
  {
   "q": "Can COUNTIFS use OR?",
   "a": "Not inside one formula on its own. Add two COUNTIFS together, such as one for UK plus one for India. Make sure no row can match both, or it will be counted twice."
  }
 ],
 "sources": [
  {
   "name": "Microsoft: COUNTIFS function",
   "url": "https://support.microsoft.com/en-gb/excel/functions/countifs-function"
  },
  {
   "name": "Google: COUNTIFS (Docs Editors Help)",
   "url": "https://support.google.com/docs/answer/3256550?hl=en"
  }
 ]
}
---
**COUNTIFS** counts how many rows meet all the conditions you set. Write a range, then the test for that range, and repeat for each extra condition: `=COUNTIFS(B2:B13,"UK",D2:D13,"Delivered")` counts delivered orders to the UK. The pattern is the same in Excel and Google Sheets. Six examples follow, all on one small order list.

We ran every formula below in LibreOffice Calc, a free spreadsheet app, and the results shown are the ones it returned. The syntax was checked against Microsoft's and Google's help pages on 18 December 2026.

## How does the COUNTIFS formula work?

```formula
=COUNTIFS(criteria_range1, criteria1, [criteria_range2, criteria2], ...)
```

| Part | What it means | Example |
|---|---|---|
| criteria_range1 | The first column to test | B2:B13 |
| criteria1 | The test for that column | "UK" or ">=5" |
| criteria_range2, criteria2 | Optional extra column and test | D2:D13,"Delivered" |

The formula checks the first cell of every range, then the second cell of every range, and so on. When all the cells in that position pass, the count goes up by 1. Every range must therefore have the same number of rows and columns, though the columns don't need to sit next to each other.

## The practice list

The examples use this list in cells A1:E13. You can [download the practice file (.xlsx)](/files/countifs-examples.xlsx) with the list and the main formulas already in it, or copy the table into a blank sheet. The last two orders have no delivery time because they haven't arrived.

| Date (A) | Country (B) | Product (C) | Status (D) | Days to deliver (E) |
|---|---|---|---|---|
| 2 Nov 2026 | UK | Mug blue | Delivered | 3 |
| 4 Nov 2026 | US | Tote bag | Delivered | 8 |
| 9 Nov 2026 | UK | T-shirt | Returned | 4 |
| 13 Nov 2026 | India | Mug white | Delivered | 11 |
| 18 Nov 2026 | US | Mug blue | Delivered | 6 |
| 21 Nov 2026 | UK | Tote bag | Delivered | 2 |
| 27 Nov 2026 | US | T-shirt | Returned | 9 |
| 30 Nov 2026 | UK | Mug white | Delivered | 5 |
| 3 Dec 2026 | India | Tote bag | Delivered | 12 |
| 7 Dec 2026 | US | Mug blue | Delivered | 7 |
| 11 Dec 2026 | UK | T-shirt | Shipped | |
| 14 Dec 2026 | US | Mug white | Shipped | |

## Example 1: count one thing

How many orders have been delivered?

```formula
=COUNTIFS(D2:D13,"Delivered")
```

**Result: 8.** With one condition, COUNTIFS does the same job as COUNTIF. Starting with COUNTIFS means you can add a second condition later without rewriting the formula.

## Example 2: COUNTIFS with two conditions

How many orders were delivered to the UK?

```formula
=COUNTIFS(B2:B13,"UK",D2:D13,"Delivered")
```

**Result: 3.** There are five UK orders, but one was returned and one is still on its way.

## Example 3: count numbers between two values

How many orders took 5 to 8 days to arrive?

```formula
=COUNTIFS(E2:E13,">=5",E2:E13,"<=8")
```

**Result: 4** (8, 6, 5 and 7 days). Use the same column twice, once for the lower limit and once for the upper limit. If your limits are in cells, join them with &, for example `">="&H1`.

## Example 4: count dates in a month

How many orders came in during November 2026?

```formula
=COUNTIFS(A2:A13,">="&DATE(2026,11,1),A2:A13,"<"&DATE(2026,12,1))
```

**Result: 8.** "Before 1 December" is safer than "up to 30 November". If your dates include a time, an order placed at 3pm on 30 November is later than midnight on the 30th, so a `<=` test would miss it.

## Example 5: part of a word, or "not equal to"

How many orders were for mugs, whatever the colour?

```formula
=COUNTIFS(C2:C13,"Mug*")
```

**Result: 6.** The asterisk stands for any characters. A question mark stands for exactly one. To find a real asterisk or question mark, put a tilde (~) before it.

How many orders went outside the UK?

```formula
=COUNTIFS(B2:B13,"<>UK")
```

**Result: 7.** The 5 UK orders and these 7 add up to 12, the full list. That kind of check takes seconds and catches most typing errors.

## Example 6: blank and filled cells

Which US orders have no delivery time yet?

```formula
=COUNTIFS(B2:B13,"US",E2:E13,"")
```

**Result: 1.** To count the opposite, all rows where a delivery time is filled in:

```formula
=COUNTIFS(E2:E13,"<>")
```

**Result: 10.**

## How do you use COUNTIFS with OR?

Conditions inside one COUNTIFS are joined by "and". For "UK or India", add two counts:

```formula
=COUNTIFS(B2:B13,"UK")+COUNTIFS(B2:B13,"India")
```

**Result: 7.** A shorter version, `=SUM(COUNTIFS(B2:B13,{"UK","India"}))`, also returned 7 in our test. The longer one is easier for a colleague to read.

## Turn a count into a rate

A count on its own can mislead. The US and the UK each have one return in this list, but what matters is the share of orders:

```formula
=COUNTIFS(B2:B13,"US",D2:D13,"Returned")/COUNTIFS(B2:B13,"US")
```

**Result: 0.2, or 20%** once you format the cell as a percentage. Copy the formula for each country and you get a small report:

| Country | Orders | Returned | Return rate | Took over 10 days |
|---|---|---|---|---|
| UK | 5 | 1 | 20% | 0 |
| US | 5 | 1 | 20% | 0 |
| India | 2 | 0 | 0% | 2 |

Now the list says something useful: returns are the same in the UK and US, while both orders to India were slow. With only 12 orders that is a hint and not proof, so check again when you have more.

## Why does COUNTIFS give 0 or an error?

| What you see | Likely cause | Fix |
|---|---|---|
| #VALUE! | The ranges are different sizes, such as B2:B13 and D2:D12 | Make every range start and end on the same rows |
| 0, but you can see matches | A space at the end of the test or the cell. "Delivered " with a space returned 0 in our test | Clean the column with TRIM, or retype the test |
| 0 on a blank test | The test points to an empty cell, which Excel treats as 0 | Use "" for blank cells |
| 0 on dates or numbers | The cells hold text that looks like a date or number | Convert the column to real dates or numbers |
| Too low | You wanted "or", but wrote two tests on the same column | Add two COUNTIFS together |
| Error when you press Enter | Some regional settings use semicolons between arguments | Try ; in place of , |

## COUNTIFS, SUMIFS or a lookup: which one do you need?

| Your question | Use |
|---|---|
| How many orders? | COUNTIFS |
| How much money? | [SUMIFS, with five examples](/sumifs-excel) |
| What is the price or email for this one item? | [XLOOKUP or VLOOKUP](/xlookup-vs-vlookup) |

One thing to watch when you swap between them: SUMIFS starts with the column to add up, while COUNTIFS goes straight to the first test. To see both working in a real sheet, open our [free monthly budget template](/budget-template), where COUNTIFS marks each bill as paid.

## Which versions have COUNTIFS?

Microsoft lists it for Excel in Microsoft 365 (Windows and Mac), Excel 2024, 2021, 2019 and 2016, and Excel on the web. Google Sheets has it too.


For a bigger example, our [free 2027 Excel calendar](/excel-calendar-2027) uses COUNTIFS to find who is on leave each day.
