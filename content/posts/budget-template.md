{
 "slug": "budget-template",
 "section": "sheets-excel",
 "kicker": "Free template",
 "title": "Free monthly budget template for Excel and Google Sheets",
 "seoTitle": "Free budget template for Excel and Sheets",
 "description": "Download a free monthly budget template for Excel and Google Sheets. It tracks plan vs actual, bills still to pay and what is safe to spend. No sign-up.",
 "standfirst": "One file, no sign-up. Enter your plan once, add payments as they happen, and the sheet shows where you are over, which bills are still due and what is safe to spend.",
 "date": "2026-12-18",
 "time": "06:20",
 "image": "https://images.unsplash.com/photo-1543269664-56d93c1b41a6",
 "imageAlt": "Woman sitting at a table holding a tablet",
 "imageCredit": "https://unsplash.com/photos/woman-sitting-around-table-holding-tablet-JBwcenOuRCg",
 "takeaways": [
  "Download the blank .xlsx file or the filled-in example. Both are free and need no account.",
  "You type three things: your plan, your transactions and your bills. Formulas do the rest.",
  "\"Safe to spend\" takes off bills that have not been paid yet, so the number is lower and more honest than your bank balance.",
  "A built-in check shows any transaction with a missing or misspelled category."
 ],
 "faq": [
  {
   "q": "Is the budget template really free?",
   "a": "Yes. Both files download straight from this page, with no sign-up. You can change the categories, colours and formulas as you like."
  },
  {
   "q": "Does the template work in Google Sheets?",
   "a": "It is built as an .xlsx file with standard functions such as SUMIFS and COUNTIFS, which Google Sheets also has. Upload it to Google Drive and open it with Google Sheets. We tested it in LibreOffice Calc, so check the example figures after you import it."
  },
  {
   "q": "Do I need a new file every month?",
   "a": "No. Change the month in cell B3 and every total moves to that month. Keep adding transactions to the same list, which has room for 999 rows, and update your plan when it changes."
  },
  {
   "q": "What currency does it use?",
   "a": "None. The amounts are plain numbers, so it works for any currency. Keep to one currency in a file, because the sheet does not convert money."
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
This free **monthly budget template** works out plan against actual spending, the bills you still have to pay and how much is safe to spend. Download the Excel file, or open it in Google Sheets. You enter your plan, your payments and your bills; the formulas do the sums. No sign-up, no macros.

:::tip Download the template
[Blank budget template (.xlsx)](/files/budget-template.xlsx) – ready for your own numbers.

[Filled-in example (.xlsx)](/files/budget-template-example.xlsx) – the worked month shown below.

To use it in Google Sheets, upload the file to Google Drive, then open it with Google Sheets.
:::

We recalculated both files in LibreOffice Calc on 18 December 2026 and found no formula errors. We also added up the example month separately in code, and the totals matched. We have not tested it in every version of Excel or in Google Sheets, so compare the example file with the figures on this page first.

## What's in the budget template?

| Sheet | What you enter | What it works out |
|---|---|---|
| Budget | The month and your planned amounts (blue cells) | Actual totals, amount left, status, savings rate, safe to spend |
| Transactions | Date, description, category, amount | Nothing: this is your list |
| Bills | Bill name, category, amount, due day | Due date this month, and Paid or To pay |
| How to use | Nothing | Short instructions |

## How do you use the monthly budget template?

1. **Set the month.** On the Budget sheet, type the first day of the month in B3, for example 1 January 2027.
2. **Type your plan** in the blue cells. Start with fixed costs such as rent, then food and transport, then the rest.
3. **List your bills** with the day of the month each one is due. If you type 31 and the month is shorter, the sheet uses the last day.
4. **Add transactions** as they happen, or once a week from your bank statement. Use positive numbers for both income and spending. The category decides which it is.
5. **Look at two cells:** Safe to spend (C30) and Check (C31). The check should be 0.

Next month, change B3 and carry on in the same list. Your old transactions stay put.

## A worked example month

The example file is for one person with a 2,600 salary and some freelance work in January 2027. The numbers are invented, with no currency.

| Category | Planned | Actual | Left | Status |
|---|---|---|---|---|
| Rent or mortgage | 950.00 | 950.00 | 0.00 | On budget |
| Utilities | 180.00 | 196.30 | -16.30 | Over |
| Internet and phone | 45.00 | 45.00 | 0.00 | On budget |
| Groceries | 380.00 | 369.25 | 10.75 | Close |
| Transport | 140.00 | 95.00 | 45.00 | OK |
| Insurance | 60.00 | 60.00 | 0.00 | On budget |
| Debt payments | 150.00 | 150.00 | 0.00 | On budget |
| Health | 40.00 | 18.50 | 21.50 | OK |
| Eating out | 120.00 | 135.50 | -15.50 | Over |
| Subscriptions | 35.00 | 22.00 | 13.00 | OK |
| Shopping and fun | 200.00 | 129.00 | 71.00 | OK |
| Savings | 400.00 | 400.00 | 0.00 | On budget |
| **Total out** | **2,700.00** | **2,570.55** | **129.45** | |

Income was 3,020 (2,600 salary plus 420 from freelance work), against a plan of 2,900. Here is the summary:

| Line | Amount | How it is worked out |
|---|---|---|
| Money left over | 449.45 | 3,020.00 income minus 2,570.55 out |
| Bills still to pay | 45.00 | Water 32 plus cloud storage 13 |
| Safe to spend | 404.45 | 449.45 minus 45.00 |
| Savings rate | 13.2% | 400 saved out of 3,020 income |

Two categories went over, by 31.80 in total, yet the month is still fine because other categories came in under. That is why the total matters more than one red cell. If the same category is red three months in a row, the plan is probably wrong, so raise it and lower another one.

## The formulas, explained

### Actual spending per category

```formula
=SUMIFS(Transactions!$D$2:$D$1000,Transactions!$C$2:$C$1000,$A12,Transactions!$A$2:$A$1000,">="&$B$3,Transactions!$A$2:$A$1000,"<"&EDATE($B$3,1))
```

It adds up the amounts where the category matches the name in column A and the date falls in the chosen month. `EDATE($B$3,1)` gives the first day of the next month. Our [SUMIFS guide](/sumifs-excel) explains each part with smaller examples.

### The status column

```formula
=IF(AND(B12=0,C12=0),"",IF(C12>B12,"Over",IF(C12=B12,"On budget",IF(C12>=0.9*B12,"Close","OK"))))
```

"Close" appears when you have used 90% or more of the plan. Change 0.9 to 0.8 if you want an earlier warning.

### Paid or still to pay

```formula
=IF(A2="","",IF(COUNTIFS(Transactions!$B$2:$B$1000,A2,Transactions!$A$2:$A$1000,">="&Budget!$B$3,Transactions!$A$2:$A$1000,"<"&EDATE(Budget!$B$3,1))>0,"Paid","To pay"))
```

COUNTIFS looks for a transaction in this month with the same description as the bill. The words must match, so a bill called "Water" needs a transaction called "Water", not "Water bill". There are more examples in our [COUNTIFS guide](/countifs-excel).

### The check

```formula
=ROUND(SUMIFS(Transactions!$D$2:$D$1000,Transactions!$A$2:$A$1000,">="&$B$3,Transactions!$A$2:$A$1000,"<"&EDATE($B$3,1))-C9-C24,2)
```

This takes everything in the month and subtracts what the budget has counted. If it isn't 0, a transaction has no category or a misspelled one. In the file, the cell turns red.

## Build it yourself in Google Sheets

If you would rather start from a blank sheet, name three tabs exactly **Budget**, **Transactions** and **Bills**, and use this layout so the formulas above fit:

| Tab | Cells | What goes there |
|---|---|---|
| Budget | B3 | First day of the month |
| Budget | A6:A8, B6:B8 | Income names and planned amounts |
| Budget | A12:A23, B12:B23 | 12 spending categories and planned amounts |
| Budget | C6:C8, C12:C23 | The "actual" formula, copied down with A6 or A12 as the start |
| Budget | C9 and C24 | `=SUM(C6:C8)` and `=SUM(C12:C23)` |
| Budget | C29 | `=SUMIFS(Bills!$C$2:$C$40,Bills!$F$2:$F$40,"To pay")` |
| Budget | C30 | `=C9-C24-C29` |
| Transactions | A1:D1 | Date, Description, Category, Amount |
| Bills | A1:F1 | Bill, Category, Amount, Due day, Due date, Status |

For the category list, add a drop-down to the Category column so that you pick a name and can't misspell it.

## Common questions when the numbers look wrong

| Problem | Likely cause |
|---|---|
| Every actual is 0 | B3 is in a different month from your transactions, or the dates were pasted as text |
| A bill says To pay, but you paid it | The transaction description doesn't match the bill name |
| Check is not 0 | A category is missing, or was renamed only on the Budget sheet |
| A refund makes spending go up | Enter refunds as a negative amount in the same category |
| Savings look like spending | That is on purpose: money moved to savings is no longer free to spend |

One more limit: the sheet works by the date you enter, so a card payment counts on the day you type, not when it leaves your bank. Pick one method and stick to it.

If you want to pull in extra details, such as a supplier name or a price list, a lookup is the next thing to learn: see [XLOOKUP vs VLOOKUP](/xlookup-vs-vlookup).


Planning the year as well as the money? Our [free 2027 Excel calendar](/excel-calendar-2027) has a leave tracker and works the same way: change one cell and the rest follows.
