{
 "slug": "reconcile-two-lists-excel",
 "section": "sheets-excel",
 "kicker": "Free template",
 "title": "How to reconcile two lists in Excel and find every difference",
 "seoTitle": "How to Reconcile Two Lists in Excel (Free Template)",
 "description": "How to reconcile two lists in Excel: clean the references, compare counts and totals, and explain every difference. Tested formulas and a free file.",
 "standfirst": "We planted nine traps in two short lists and ran the usual lookup check. It raised seven alarms, five of them false, and missed three of the five real problems. Here is the check that found all five with no false alarms, and a free file that does it.",
 "date": "2026-12-30",
 "time": "09:40",
 "checked": "2026-12-27",
 "takeaways": [
  "Clean the reference first: TRIM, remove the web space CHAR(160), and UPPER. Most false 'missing' rows are spaces or numbers saved as text.",
  "Count each reference in both lists. A bill charged twice looks 'found' to a normal lookup.",
  "Compare the totals for each reference, not just whether it exists.",
  "Finish with a check line: the differences you found should add up to the gap between the two totals."
 ],
 "faq": [
  {
   "q": "What is the best formula to compare two lists in Excel?",
   "a": "For each row, count how often its cleaned reference appears in the other list with COUNTIF. Zero means it is missing. Then compare SUMIFS totals for the same reference to catch wrong amounts and double entries."
  },
  {
   "q": "Why does Excel say an item is missing when I can see it in both lists?",
   "a": "Usually the two cells are not the same: one has a space at the end, a non-breaking space copied from a web page or PDF, or a number stored as text. Compare a cleaned key, made with UPPER, TRIM and SUBSTITUTE, instead of the raw cell."
  },
  {
   "q": "Is COUNTIF case-sensitive?",
   "a": "No. COUNTIF, MATCH and XLOOKUP treat inv-1004 and INV-1004 as the same. In our test the usual check found the lowercase reference without any help."
  },
  {
   "q": "Can I use this to reconcile a bank statement?",
   "a": "Yes, if both lists share a reference such as an invoice number. Bank lines often have no clean reference, so you may need to match on date and amount instead, which this file doesn't do."
  },
  {
   "q": "Does the template work in Google Sheets?",
   "a": "It uses only common functions such as COUNTIF, SUMIFS, TRIM, SUBSTITUTE and UPPER, so it should. We tested it in LibreOffice Calc, not in Excel or Google Sheets, so try the example file first."
  }
 ],
 "sources": [
  {"name": "Microsoft: TRIM function", "url": "https://support.microsoft.com/office/trim-function-410388fa-c5df-49c6-b16c-9e5630b479f9"},
  {"name": "Microsoft: How to correct a #N/A error", "url": "https://support.microsoft.com/en-us/excel/how-to-correct-a-n-a-error"},
  {"name": "Excel University: Compare two lists in Excel", "url": "https://www.excel-university.com/compare-two-lists-in-excel/"}
 ]
}
---
To **reconcile two lists in Excel**, give every row a clean match key, then use COUNTIF to see whether that key appears in the other list, and SUMIFS to compare the totals for it. That shows four kinds of difference: items missing from one list, amounts that differ, items entered twice and rows with no reference. A final check line proves you've explained the whole gap.

The rest of this guide shows why a plain lookup isn't enough, then builds the check step by step. Or skip to the free file.

## Download the free template

- [Reconcile two lists template (.xlsx)](/files/reconcile-two-lists.xlsx): empty, with room for 500 rows in each list.
- [Example file (.xlsx)](/files/reconcile-two-lists-example.xlsx): the same file with our two test lists in it.

Paste one list into **Our list** and the other into **Their list**: reference, date and amount. The grey columns and the Summary sheet fill in by themselves. There are no macros and no sign-up.

## What goes wrong with the usual lookup check?

The method most people reach for puts a MATCH or VLOOKUP next to each row and marks it "Missing" if the lookup fails. A [good guide from Excel University](https://www.excel-university.com/compare-two-lists-in-excel/) uses XLOOKUP and FILTER the same way. It works when both lists are tidy.

To see what happens when they aren't, we made two short lists for an invented supplier: 12 bills in our records and 12 lines on their December statement. We planted these problems:

| Reference | What we planted | Real problem? |
|---|---|---|
| INV-1002 | A space at the end in our list | No |
| 1003 | A number in our list, text in theirs | No |
| inv-1004 | Lowercase in our list | No |
| INV-1009 | A non-breaking space on their statement, as you get when copying from a web page or PDF | No |
| INV-1005 | 250.00 in our list, 205.00 on theirs | Yes |
| INV-1006 | Only on their statement | Yes |
| INV-1007 | Only in our list | Yes |
| INV-1008 | Once in our list, twice on theirs | Yes |
| (blank) | 18.00 in our list with no reference | Yes |

Then we ran both checks in LibreOffice Calc on 27 December 2026.

| | Usual check (MATCH on the reference) | Our version |
|---|---|---|
| Rows marked as a problem | 7 | 8 |
| False alarms | 5 | 0 |
| Real problems found | 2 of 5 | 5 of 5 |
| Missed | INV-1005, INV-1008, the blank row | Nothing |
| Shows the money gap is explained | No | Yes, 0 left over |

The usual check failed in two directions. It called INV-1002, 1003 and INV-1009 missing, on one side or both, because the cells weren't exactly the same. And it said "Found" for the bill charged twice and the bill with the wrong amount, because it only asks whether a reference exists. It ignored the blank row completely. The lowercase inv-1004 caused no trouble: MATCH isn't case-sensitive.

Microsoft's own [help on #N/A errors](https://support.microsoft.com/en-us/excel/how-to-correct-a-n-a-error) names the same two causes of false "missing" results: extra spaces, and a lookup value and source data of different types, such as a number looked up in a column of text.

## 1. Put the two lists side by side

Give each list its own sheet with the same three columns: **Reference**, **Date** and **Amount**. The reference is whatever both sides use: an invoice number, an order number, a product code, an employee ID.

Keep credit notes as negative amounts. Don't sort or delete anything yet. You want to see every row.

## 2. Make a clean match key

In column D of each sheet, turn the reference into a key that ignores spaces, case and number formats:

```formula
=IF(A2="","",UPPER(TRIM(SUBSTITUTE(A2,CHAR(160)," "))))
```

Read it from the inside out:

- **SUBSTITUTE(A2,CHAR(160)," ")** swaps the non-breaking space for a normal one. Microsoft's [TRIM page](https://support.microsoft.com/office/trim-function-410388fa-c5df-49c6-b16c-9e5630b479f9) says TRIM on its own does not remove this character, which is common in text copied from the web.
- **TRIM** removes spaces at the start and end, and doubled spaces in the middle.
- **UPPER** makes the case the same. COUNTIF doesn't need it, but it makes the key easier to read.

Because TRIM always returns text, the number 1003 and the text "1003" both become the key 1003. That one formula cleared every false alarm in our test.

:::warning Keys need the same pattern on both sides
The key can't fix references that are written differently, such as INV-1003 in one list and 1003 in the other. Fix those by hand, or add a SUBSTITUTE that removes the "INV-" part on both sheets.
:::

## 3. How do you find items that are missing from one list?

Count how many times each key appears in the other list. In **Our list**, column F:

```formula
=IF(D2="","",COUNTIF('Their list'!$D$2:$D$501,D2))
```

Zero means the item isn't on their list at all. Put the same formula on **Their list**, pointing back at **Our list**. Missing items then show up on both sides: INV-1007 on ours, INV-1006 on theirs.

In column E, count the key in its own list too:

```formula
=IF(D2="","",COUNTIF($D$2:$D$501,D2))
```

If E and F don't match, something was entered a different number of times. That's how the double charge for INV-1008 shows up: 1 in our list, 2 on theirs.

## 4. Compare the totals for each reference

A reference can be on both lists and still be wrong. Add up each key's amounts on both sides. Column G is this list and column H is the other:

```formula
=IF(D2="","",ROUND(SUMIFS($C$2:$C$501,$D$2:$D$501,D2),2))
```

```formula
=IF(D2="","",ROUND(SUMIFS('Their list'!$C$2:$C$501,'Their list'!$D$2:$D$501,D2),2))
```

ROUND stops tiny decimal leftovers from looking like a difference. Comparing totals, not single rows, also handles a bill paid in two parts: if the parts add up, it matches.

## 5. Give every row a status

Column I turns the numbers into one word you can filter on:

```formula
=IF(AND(A2="",C2=""),"",IF(D2="","Check: no reference",IF(F2=0,"Missing from other list",IF(E2<>F2,"Listed a different number of times",IF(G2<>H2,"Amount differs","Matched")))))
```

The order matters. A row with an amount but no reference is caught first, so it can't hide. In the template, anything that isn't "Matched" turns pink.

Our test lists ended up with four rows to look at on each side, and every one was a real problem.

## How do you know the reconciliation is finished?

Most guides stop at a list of differences. The harder question is whether that list explains all of the gap. The Summary sheet answers it:

| Line on the Summary sheet | Our test |
|---|---|
| Total of our list | 1,778.75 |
| Total of their list | 1,515.75 |
| Difference (their total minus ours) | -263.00 |
| Only on their list | 130.00 |
| Only on our list | -410.00 |
| On both lists, but amounts or counts differ | 35.00 |
| Rows with no reference | -18.00 |
| **Left unexplained** | **0.00** |

The 35.00 is the two INV-1008 lines and the 205.00 on their list, less our 80.00 and 250.00: 365.00 minus 330.00. If the last line isn't zero, a row has an amount but no status, or a formula didn't reach far enough down. Don't sign off until it reads 0.00.

## What should you do with the differences?

- **Missing from their list:** check you weren't sent a credit, or that the bill isn't still in someone's inbox.
- **Missing from our list:** you may owe money you haven't recorded. Ask for a copy of the invoice.
- **Listed a different number of times:** ask before paying. Our [duplicate invoices guide](/find-duplicate-invoices-excel) has more checks for repeated bills.
- **Amount differs:** compare both copies of the invoice. A swapped pair of digits, like 250 and 205, is a common typing error.
- **No reference:** find the paperwork and add the reference, then let the check run again.

If you're reconciling what customers owe you rather than what you owe, the same steps work on your sales list. Our [aging report template](/accounts-receivable-aging-report-excel) then shows who is late.

## Can you do this with XLOOKUP or FILTER instead?

Yes. In Excel versions that have them, you can list every missing item in one formula, such as this one, which lists every row of their list that isn't on ours:

```formula
=FILTER('Their list'!A2:C501,COUNTIF('Our list'!D2:D501,'Their list'!D2:D501)=0)
```

We haven't tested that formula, because LibreOffice 24.2 has no FILTER function. Our [XLOOKUP guide](/xlookup-vs-vlookup) explains how those functions work. Our file uses COUNTIF and SUMIFS because almost every spreadsheet app has them, and because a status on every row is easier to filter and check than a separate list. Whichever you use, compare cleaned keys and totals, not raw cells.

To count with more than one condition, such as supplier and month, see our [COUNTIFS guide](/countifs-excel).

## Limits of this check

- It needs a shared reference. Lists matched only on date and amount, such as many bank statements, need a different approach: our [bank reconciliation in Excel guide](/bank-reconciliation-excel) shows one.
- It treats references as text. Very long numbers and numbers with leading zeros can still trip COUNTIF, as our duplicate invoices guide explains. Adding a letter or a supplier name in front of the reference avoids it.
- We tested the files in LibreOffice Calc 24.2, not in Excel or Google Sheets. The test lists are invented, so open the example file and check it does what you expect before you rely on it.
