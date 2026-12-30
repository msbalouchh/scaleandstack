{
 "slug": "find-duplicate-invoices-excel",
 "section": "sheets-excel",
 "kicker": "Free template",
 "title": "How to find duplicate invoices in Excel, including the ones a normal check misses",
 "seoTitle": "How to find duplicate invoices in Excel (free checker)",
 "description": "How to find duplicate invoices in Excel: four checks tested on five planted duplicates, the formulas to copy and a free checker file. No sign-up.",
 "standfirst": "We hid five duplicate bills in a list of 18 and tried the usual formulas. Checking the invoice number alone found two. Here is what caught the rest, and a free file that does it for you.",
 "date": "2026-12-23",
 "time": "00:30",
 "image": "https://images.unsplash.com/photo-1772663042999-f2d61d02b7be",
 "imageAlt": "Black numbers scattered on white paper",
 "imageCredit": "https://unsplash.com/photos/scattered-black-numbers-on-white-paper-background-OBgh6h_2yL0",
 "takeaways": [
  "Check supplier and invoice number together. Two suppliers can both have an invoice 1001.",
  "Clean the number first, so AB-241 and ab/241 count as the same bill.",
  "Then look for the same supplier and amount a few days apart. That finds mistyped numbers.",
  "Mark repeats, don't delete them. Remove Duplicates deletes rows for good."
 ],
 "faq": [
  {
   "q": "How do I highlight duplicate invoice numbers in Excel?",
   "a": "Select the invoice number column, then choose Home, Conditional Formatting, Highlight Cells Rules, Duplicate Values, pick a colour and select OK. It looks at the number only, so it will also colour two different suppliers who both used the same number."
  },
  {
   "q": "Can I find duplicates in Excel without deleting them?",
   "a": "Yes. Use conditional formatting to colour them, or a COUNTIFS formula in a spare column to label them. Neither changes your list. Remove Duplicates is different: it permanently deletes rows, so only use it on a copy."
  },
  {
   "q": "Why does Excel say two different long invoice numbers are the same?",
   "a": "COUNTIF and COUNTIFS turn text that looks like a number into a number, and Excel keeps only 15 digits. Two longer numbers that differ at the end can then look equal. Joining the supplier name to the number avoids it."
  },
  {
   "q": "Does the checker work in Google Sheets?",
   "a": "It uses only common functions such as COUNTIFS, SUBSTITUTE and MID, so it should. We tested it in LibreOffice Calc and have not tested it in Google Sheets, so try the Example tab first."
  }
 ],
 "sources": [
  {
   "name": "Microsoft: Find and remove duplicates",
   "url": "https://support.microsoft.com/en-us/excel/find-and-remove-duplicates"
  },
  {
   "name": "Microsoft: COUNTIFS function",
   "url": "https://support.microsoft.com/en-gb/excel/functions/countifs-function"
  },
  {
   "name": "ICAEW Excel Community: Listing duplicates",
   "url": "https://www.icaew.com/technical/technology/excel-community/excel-community-articles/2025/listing-duplicates"
  },
  {
   "name": "Exceljet: Count long numbers without COUNTIF",
   "url": "https://exceljet.net/formulas/count-long-numbers"
  }
 ]
}
---
To **find duplicate invoices in Excel**, put this in a spare column and fill it down: `=COUNTIFS(B:B,B2,C:C,C2)`, with suppliers in column B and invoice numbers in C. Anything above 1 has been entered more than once. It only finds exact copies, though. A bill typed as AB-241 one week and ab/241 the next gets through.

So we tested it. We made a list of 18 bills, hid five duplicates in it and ran the usual formulas.

## Which formula finds the most duplicates?

| Check | Found (of 5) | False alarms |
|---|---|---|
| Invoice number only | 2 | 1 |
| Supplier + invoice number | 1 | 0 |
| Supplier + amount | 4 | 2 |
| Our checker, all steps below | 5 | 1 |

These were the five we hid:

| First entry | Second entry | What went wrong |
|---|---|---|
| Brightside Print, BP-1041 | Brightside Print, BP-1041 | Entered twice |
| Delta Supplies, AB-241 | Delta Supplies, ab/241 | Typed in another style |
| Fenwick Repairs, 240 | Fenwick Repairs, 240a | A letter was added |
| Summit IT, 1187 | Summit IT, 1178 | Two digits swapped |
| Northgate Ltd, 1001 | Northgate Limited, 1001 | Supplier saved under two names |

The list also had bills that look odd but are fine: monthly rent, a weekly cleaner, and a second supplier who happened to have an invoice 1001. The names are made up. We ran everything in LibreOffice Calc, a free spreadsheet app, on 22 December 2026. It's a small list built to be awkward, so treat the scores as a guide to what each check misses. Your own list will score differently.

## Download the free checker

[Download the duplicate invoice checker (.xlsx)](/files/duplicate-invoice-checker.xlsx). Paste in the date, supplier, invoice number and amount. It labels each row and adds up the repeats, for up to 300 bills. There are no macros and no sign-up, and the Example tab has our test list.

If you would rather build it yourself, here are the steps.

## 1. Colour the exact copies

Microsoft's own route is the quickest:

1. Select your invoice numbers.
2. Go to **Home > Conditional Formatting > Highlight Cells Rules > Duplicate Values**.
3. Pick a colour and select **OK**.

It's fine for a quick look. It compares numbers and ignores who sent the bill, which is why the number-only check flagged an innocent supplier in our test.

## 2. Clean the invoice numbers

In a spare column (E here), take out spaces, dashes and slashes and make everything capitals:

```formula
=UPPER(SUBSTITUTE(SUBSTITUTE(SUBSTITUTE(C2," ",""),"-",""),"/",""))
```

AB-241, ab/241 and "AB 241" all become AB241.

## 3. Join the supplier to the clean number

In column F:

```formula
=UPPER(TRIM(B2))&"|"&E2
```

Then count it in column G:

```formula
=COUNTIF($F$2:$F$500,F2)
```

Anything above 1 is very likely the same bill.

Joining the two also avoids an Excel trap. COUNTIF treats text that looks like a number as a number, and Excel only keeps 15 digits. Two 18-digit references that differ at the end can come out as "duplicates". ICAEW, the accountants' body, also warns that COUNTIF can't tell a number with leading zeros from one without. With a supplier name in front, the whole thing stays as text.

## 4. Find the same amount a few days apart

This one catches mistyped numbers. With dates in A and amounts in D:

```formula
=COUNTIFS($B$2:$B$500,B2,$D$2:$D$500,D2,$A$2:$A$500,">="&A2-14,$A$2:$A$500,"<="&A2+14)
```

Above 1 means the same supplier billed the same amount within 14 days. Without the date limit, monthly rent gets flagged every time. A weekly bill still will be: our cleaner was the checker's one false alarm. Shorten the gap to 6 days if you have a lot of those.

## 5. Find one supplier saved under two names

Northgate Ltd and Northgate Limited look like different companies to Excel, so leave the name out. Count the clean number and the amount together:

```formula
=COUNTIFS($E$2:$E$500,E2,$D$2:$D$500,D2)
```

Our Harbour Foods bill also had the number 1001, but for a different amount, so it isn't flagged.

## How do you catch invoice 240 and 240a?

[Someone asked this on an Excel forum](https://www.excelforum.com/excel-general/810852-how-to-find-duplicate-invoices-when-the-duplicate-may-contain-a-letter.html) about a list of roughly 16,000 invoices. Staff were adding a letter to get a repeat bill past the system, and both copies were being paid.

Drop a single letter from the end when there's a digit before it, then count the result as in step 3:

```formula
=IF(AND(ISNUMBER(FIND(MID(F2,LEN(F2)-1,1),"0123456789")),ISERROR(FIND(RIGHT(F2,1),"0123456789"))),LEFT(F2,LEN(F2)-1),F2)
```

Look before you accuse anyone. Some suppliers use 240a and 240b for two halves of one job.

## What if each month is on its own sheet?

Add the counts together. With sheets called Nov and Dec, and invoice numbers in column C:

```formula
=COUNTIF(Nov!C:C,C2)+COUNTIF(Dec!C:C,C2)
```

One long list with a date column is easier to live with. You can filter it by month and every check above works on the whole year.

## You found one. Now what?

:::warning Don't press Remove Duplicates yet
Microsoft says it permanently deletes the duplicate data and suggests copying the original to another sheet first. If you were charged twice, those rows are your evidence.
:::

1. **Open both invoices.** Compare the date, the order and what was delivered.
2. **Check the bank.** A bill entered twice may only have been paid once.
3. **If it hasn't been paid,** mark the second one as a duplicate and leave the row in place.
4. **If it was paid twice,** send the supplier both payment dates and ask for a refund or a credit note.
5. **Check the bank details too.** A copy of a real bill with a new account number may be a [fake invoice scam](/fake-invoice-scam).

To keep track of the invoices you send out, and who has really paid them, try our free [Excel invoice tracker template](/excel-invoice-tracker-template). To check your records against a supplier's statement line by line, see [how to reconcile two lists in Excel](/reconcile-two-lists-excel).

Run the check just before each payment run, while the money is still yours.

New to these formulas? Our [COUNTIFS guide](/countifs-excel) has six examples and a practice file, and [SUMIFS](/sumifs-excel) will total what you've paid each supplier. To see who still owes you, build an [accounts receivable aging report](/accounts-receivable-aging-report-excel).
