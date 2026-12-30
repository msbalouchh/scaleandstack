{
 "slug": "accounts-receivable-aging-report-excel",
 "section": "sheets-excel",
 "kicker": "Free template",
 "title": "Accounts receivable aging report in Excel, without the usual mistakes",
 "seoTitle": "Accounts Receivable Aging Report in Excel (Free Template)",
 "description": "Build an accounts receivable aging report in Excel that handles part payments, credit notes and bad dates. Tested formulas and a free template.",
 "standfirst": "We ran the formula most guides teach on 12 awkward invoices. It said customers owed 10,180. The real figure was 7,860. Here is a version that gets it right, and a free file.",
 "date": "2026-12-23",
 "time": "22:30",
 "image": "https://images.unsplash.com/photo-1642043175009-5997b3a078d8",
 "imageAlt": "A calculator sitting on top of a pile of papers",
 "imageCredit": "https://unsplash.com/photos/a-calculator-sitting-on-top-of-a-pile-of-papers-741iShluYhk",
 "takeaways": [
  "Age the balance still owed, not the original invoice amount.",
  "Give invoices that aren't due yet their own column, or your late total looks far too big.",
  "A blank due date turns into more than 46,000 days late, so check dates before you trust the report.",
  "Always compare the report total with the invoice list. If they differ, a customer name is wrong."
 ],
 "faq": [
  {"q": "What is an accounts receivable aging report?", "a": "It is a list of the money customers owe you, sorted by how late each payment is. Most reports use groups such as not due yet, 1 to 30 days late, 31 to 60, 61 to 90 and over 90."},
  {"q": "What is the Excel formula for aging buckets?", "a": "With days late in H2, use =IF(H2<=0,\"Not due yet\",IF(H2<=30,\"1-30\",IF(H2<=60,\"31-60\",IF(H2<=90,\"61-90\",\"Over 90\")))). Then add up each group with SUMIFS."},
  {"q": "Should I age from the invoice date or the due date?", "a": "Use the due date to see who is late. Aging from the invoice date shows how old the bill is, but it marks customers as late while they are still inside their payment terms. Pick one and say which on the report."},
  {"q": "How do I show credit notes?", "a": "Enter them as a negative amount for the same customer. They then reduce what that customer owes. Use the due date of the invoice they belong to so both land in the same group."},
  {"q": "Does the template work in Google Sheets?", "a": "It uses common functions such as IF, SUMIFS and ROUND, so it should. We tested it in LibreOffice Calc, not in Google Sheets, so try the example file first."}
 ],
 "sources": [
  {"name": "Journal of Accountancy: Accounts receivable aging reports in Excel", "url": "https://www.journalofaccountancy.com/issues/2025/mar/doing-accounts-receivable-aging-reports-in-excel/"},
  {"name": "Microsoft: Convert dates stored as text to dates", "url": "https://support.microsoft.com/en-us/excel/convert-dates-stored-as-text-to-dates"}
 ]
}
---
An **accounts receivable aging report in Excel** needs three formulas: the balance still owed, the number of days late, and a group for each invoice. Then SUMIFS adds up each group by customer. The part most guides skip is what happens with part payments, credit notes, bills that aren't due yet and dates Excel can't read. Those can make the whole report wrong.

You can build it with the steps below, or start from our free file.

## Download the free template

- [Aging report template (.xlsx)](/files/ar-aging-report.xlsx): empty, with room for 500 invoices and 60 customers.
- [Example file (.xlsx)](/files/ar-aging-report-example.xlsx): the same report with our 12 test invoices in it.

There are no macros and no sign-up. Fill in the yellow cells and the rest works itself out.

## Why do so many aging reports come out wrong?

The method in most guides, including a [good one in the Journal of Accountancy](https://www.journalofaccountancy.com/issues/2025/mar/doing-accounts-receivable-aging-reports-in-excel/), takes today's date minus the due date, puts each invoice in a group and adds up the invoice amounts. That works on a tidy list where nobody has paid part of a bill.

Real lists aren't tidy, so we made an awkward one: 12 invoices for six invented customers, with a report date of 28 December 2026. Then we ran both methods on it.

| | Usual formula | Our version |
|---|---|---|
| Total owed | 10,180 | 7,860 |
| Youngest group | 3,020 in "0-30 days" | 1,390 late by 1-30 days, 1,630 not due yet |
| 31-60 days | 3,000 | 1,500 |
| 61-90 days | 2,400 | 600 |
| Over 90 days | 1,760 | 1,200 |
| Date needs checking | Not shown | 1,540 |

The usual formula was out by 2,320. Four things caused trouble:

| Problem in the list | What the usual formula did |
|---|---|
| A 2,400 bill with 1,800 already paid | Counted all 2,400 |
| A 1,500 bill paid in full | Still counted it as owed |
| A due date typed as 12.11.2026, which Excel read as text | Gave an error, so 980 vanished from the totals |
| A blank due date | Treated 560 as more than 46,000 days late |

It also put bills that weren't due yet in the "0-30 days" group. If you phone those customers about late payment, you'll be wrong and they'll remember it.

We ran this in LibreOffice Calc, a free spreadsheet app, on 23 December 2026. The list was built to be difficult, so your own error may be smaller.

## 1. Set up your invoice list

If you don't keep a list yet, our free [Excel invoice tracker template](/excel-invoice-tracker-template) has the same columns and works out the balance and status for you. Otherwise, use one row per invoice, with these columns:

| Column | What goes in it |
|---|---|
| A | Customer |
| B | Invoice number |
| C | Invoice date |
| D | Due date |
| E | Amount |
| F | Paid so far |
| G | Balance |
| H | Days late |
| I | Group |

Put your **report date** in one cell on a separate sheet called Report, for example `B3`. Type a real date for month end, or `=TODAY()` for a report that moves with the calendar. A fixed date is better for anything you send or keep, because the numbers won't change when someone opens it next week.

## 2. Work out the balance still owed

In G2:

```formula
=IF(E2="","",ROUND(E2-F2,2))
```

This is the step that fixes part payments. Enter a credit note as a negative amount in column E, on its own row with the same customer name.

## 3. Work out how many days late

In H2:

```formula
=IF(OR(G2="",G2=0),"",IF(ISNUMBER(D2),Report!$B$3-D2,"Check date"))
```

It leaves paid invoices blank, and says **Check date** when the due date is missing or stored as text. A negative number means the bill isn't due yet.

## 4. Put each invoice in a group

In I2:

```formula
=IF(H2="","",IF(H2="Check date","Check date",IF(H2<=0,"Not due yet",IF(H2<=30,"1-30",IF(H2<=60,"31-60",IF(H2<=90,"61-90","Over 90"))))))
```

An invoice due today counts as not due yet. It becomes one day late tomorrow. Change 30, 60 and 90 if your terms are different.

Select G2 to I2 and fill them down your list.

## 5. Build the report by customer

On the Report sheet, list each customer once from A6 down. Put the group names in B5 to G5, spelled exactly as in the formula: Not due yet, 1-30, 31-60, 61-90, Over 90, Check date.

:::warning Type 1-30 as text
Excel may turn 1-30 into a date. Format those heading cells as Text first, or write "1 to 30" in both places.
:::

In B6, then copy across and down:

```formula
=SUMIFS(Invoices!$G$2:$G$500,Invoices!$A$2:$A$500,$A6,Invoices!$I$2:$I$500,B$5)
```

Add a total column and a total row, and you have your report. If SUMIFS is new to you, our [SUMIFS guide](/sumifs-excel) explains each part.

## 6. Check that it adds up

This one line catches most mistakes. It compares the report with the invoice list:

```formula
=IF(ABS(SUM(Invoices!G2:G500)-H66)<0.005,"Yes","No, something is missing")
```

Change H66 to your own grand total cell.

In our test it said No, and 310 was missing. One customer had been typed as "Fern Books " with a space at the end, so SUMIFS didn't match it to "Fern Books". The example file still has that mistake in it so you can see the warning. Delete the space on the Invoices tab and it turns to Yes.

To clean a whole column of names, use `=TRIM(A2)` in a spare column and paste the results back as values.

## How do you fix dates Excel can't read?

Microsoft's fix is the DATEVALUE function. In a spare cell:

```formula
=DATEVALUE(D2)
```

It gives a number. Fill it down, copy the results, use **Paste Special > Values** over the old dates, then apply a date format. If DATEVALUE gives an error, as it may with dots or a day and month in the wrong order for your computer, retype the date.

Watch dates from another country. 05/11/2026 is 5 November in the UK and 11 May in the US, and Excel won't warn you.

## Who should you contact first?

Don't just start with the oldest. Look for three things:

1. **Check date rows.** Fix these before you contact anyone.
2. **Large balances that are 1-30 days late.** A friendly reminder now often costs you nothing, and the bill may simply have been missed.
3. **Any customer with money in several groups.** That's a pattern, not a slip. Think about asking for payment before you do more work.

Before you send a reminder, open the invoice and check the customer hasn't already paid or raised a problem. A repeated bill can look like a debt too, and our guide shows how to [find duplicate invoices](/find-duplicate-invoices-excel).

## How often should you run it?

Weekly suits most small businesses, on the same day each week. Save a copy at each month end with a fixed report date. Three months of copies will show you whether customers are paying faster or slower, which one report can't.

If you still make invoices by hand, our free [business kit](/business-kit) has an invoice generator that runs in your browser.

This is a guide to the spreadsheet, not accounting advice. Ask your accountant how to treat debts you don't expect to be paid.
