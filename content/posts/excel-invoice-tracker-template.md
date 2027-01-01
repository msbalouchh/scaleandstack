{
 "slug": "excel-invoice-tracker-template",
 "section": "sheets-excel",
 "kicker": "Free template",
 "title": "Excel invoice tracker template that knows who has really paid",
 "seoTitle": "Excel Invoice Tracker Template (Free, Tested)",
 "description": "Free Excel invoice tracker template: due dates, part payments, credit notes and a chase list work out by themselves. Tested on 15 invoices, with the formulas.",
 "standfirst": "We ran the status formula most trackers use on 15 invoices. It called a client with 1,200 still to pay 'Paid', and put a paid bill on the chase list. Here is a tracker that catches both, free to download.",
 "date": "2026-12-30",
 "time": "09:00",
 "checked": "2026-12-25",
 "takeaways": [
  "Work out status from the balance still owed, not from whether a paid date has been typed.",
  "Keep credit notes as negative amounts, so they lower what a client owes instead of looking overdue.",
  "Leave the days-to-pay cell blank until an invoice is paid in full, or your average goes badly wrong.",
  "Check that invoiced, minus credit notes, minus received, equals what is still owed. If it doesn't, a row is wrong."
 ],
 "faq": [
  {"q": "How do I make an invoice tracker in Excel?", "a": "List one invoice per row with the number, client, invoice date, payment terms, amount and money received. Add formulas for the due date, the balance, the status and the days overdue, then a summary that adds up what is owed. Our free template has all of these ready."},
  {"q": "What is the formula for an overdue invoice in Excel?", "a": "With the due date in E2, the balance in H2 and the report date in a cell called B3, use =IF(AND(H2>0,$B$3>E2),$B$3-E2,\"\"). It gives the days overdue, and stays blank for paid invoices and ones not yet due."},
  {"q": "Should I use TODAY() in an invoice tracker?", "a": "Use it in one cell only, then point every formula at that cell. You can then type a fixed date to see the tracker as it was on a past day. If the date doesn't update, Microsoft says to check that calculation is set to Automatic."},
  {"q": "Is an invoice tracker the same as an aging report?", "a": "No. A tracker is your day-to-day list of invoices, payments and chasing. An aging report groups what is still owed by how late it is, such as 1 to 30 or over 90 days, usually once a month."},
  {"q": "Does the template work in Google Sheets?", "a": "It uses common functions such as IF, SUMIFS, COUNTIFS, EDATE and SUMPRODUCT. We tested it in LibreOffice Calc, not in Excel or Google Sheets, so open the example file first and check the totals match ours."}
 ],
 "sources": [
  {"name": "Microsoft: SUMIFS function", "url": "https://support.microsoft.com/en-us/excel/sumifs-function"},
  {"name": "Microsoft: TODAY function", "url": "https://support.microsoft.com/en-us/excel/today-function"}
 ]
}
---
An **Excel invoice tracker template** needs one row per invoice and five formulas: the due date, the balance still owed, a status, the days overdue and the days it took to get paid. The status is where most trackers go wrong. If it only asks "has someone typed a paid date?", part payments, credit notes and forgotten dates all end up in the wrong place.

You can build one with the steps below, or download ours.

## Download the free invoice tracker

- [Invoice tracker template (.xlsx)](/files/invoice-tracker.xlsx): empty, with room for 500 invoices.
- [Example file (.xlsx)](/files/invoice-tracker-example.xlsx): the same tracker with our 15 test invoices in it.

There are no macros and no sign-up. You type in the white columns and the shaded ones work themselves out. Overdue rows turn red, rows with a mistake turn yellow and paid rows go grey.

## What does a typical tracker get wrong?

Many trackers mark an invoice paid as soon as a date appears in the "Date paid" column:

```formula
=IF(I2<>"","Paid",IF(TODAY()>E2,"Overdue","Unpaid"))
```

That is fine when every client pays every bill in one go and you never make a typing mistake. To see what happens otherwise, we made a list of 15 invoices for five invented clients, with a report date of 31 December 2026. It included two part payments, a credit note and two common slips. Then we ran that formula and ours side by side.

| | Usual formula | Our tracker |
|---|---|---|
| Invoices shown as overdue | 5 | 4 |
| Overdue amount | 2,470 | 2,520 |
| Labels that were wrong | 3 of 15 | 0 |
| Rows flagged for checking | none | 1 |
| Average days to pay | -30,896.2 | 21.3 |

The overdue total looks close, but it is made of the wrong invoices:

| Problem in the list | What the usual formula did |
|---|---|
| A 2,200 bill with 1,000 paid, and a date typed in by mistake | Called it "Paid", so 1,200 dropped off the chase list |
| A 900 bill paid in full, with no date typed | Called it "Overdue", so you'd chase a client who has paid |
| A credit note for -150 | Called it "Overdue" and took 150 off the overdue total |
| A 720 bill with 400 paid | Counted all 720 as overdue instead of 320 |

The average days to pay was the worst. Excel treats a blank date as zero, so every unpaid invoice counted as about 46,000 days early. Our version only averages invoices paid in full with a date.

We ran both in LibreOffice Calc, a free spreadsheet app, on 25 December 2026. The list was built to be awkward, so the gap in your own tracker may be smaller. It only takes one wrong label to chase the wrong client, though.

## 1. Set up the columns

Put each invoice on its own row. These are the columns in our template:

| Column | What goes in it | You type it? |
|---|---|---|
| A Invoice no | Your invoice number | Yes |
| B Client | The client's name, spelled the same way every time | Yes |
| C Invoice date | The date on the invoice | Yes |
| D Terms (days) | Days the client has to pay, such as 14 or 30 | Yes |
| E Due date | Invoice date plus terms | No |
| F Amount | The invoice total. Credit notes are negative | Yes |
| G Paid so far | Everything received so far for this invoice | Yes |
| H Balance | Amount minus paid so far | No |
| I Date paid in full | The day the last payment arrived | Yes |
| J Status | Worked out from the rest | No |
| K Days overdue | Blank unless money is owed and late | No |
| L Last chased | The day you last sent a reminder | Yes |
| M Next chase | When to chase again | No |
| N Days to pay | Days from invoice to final payment | No |

Put the report date in one cell. In our file it's on the Summary sheet in B3, and it holds `=TODAY()`. Every formula points at that cell rather than calling TODAY() itself, so you can type a past date and see the tracker as it was that day. If the date doesn't move on by itself, Microsoft says to check that calculation is set to Automatic under File, Options, Formulas.

## 2. Work out the due date and balance

The due date adds the terms to the invoice date, and uses 30 days if you leave the terms blank:

```formula
=IF(C2="","",C2+IF(D2="",30,D2))
```

The balance is what is still owed. N() turns a blank into zero, so an empty "Paid so far" cell doesn't cause an error:

```formula
=IF(A2="","",ROUND(N(F2)-N(G2),2))
```

ROUND stops tiny leftovers such as 0.0000001 from part payments keeping an invoice open.

## 3. Give each invoice a status

This is the formula that fixes the problems above. It looks at the balance first, and only then at the dates:

```formula
=IF(A2="","",IF(OR(C2="",F2=""),"Check: date or amount missing",IF(F2<0,"Credit note",IF(AND(I2<>"",H2>0),"Check: paid date but money owed",IF(H2<=0,"Paid",IF(Summary!$B$3>E2,IF(N(G2)>0,"Part paid, overdue","Overdue"),IF(E2-Summary!$B$3<=7,"Due within 7 days",IF(N(G2)>0,"Part paid","Not due yet"))))))))
```

It gives one of nine labels:

| Status | When |
|---|---|
| Check: date or amount missing | The invoice date or amount is blank |
| Credit note | The amount is negative |
| Check: paid date but money owed | A paid date is typed but the balance isn't zero |
| Paid | Nothing left to pay |
| Overdue | Past the due date, nothing paid |
| Part paid, overdue | Past the due date, some paid |
| Due within 7 days | Due today or in the next 7 days |
| Part paid | Some paid, not due yet |
| Not due yet | Nothing paid, due later |

The two "Check" labels are there on purpose. In our test, the part payment with a paid date typed in by mistake came out as "Check: paid date but money owed" instead of quietly vanishing.

## 4. Count the days overdue and plan the next chase

```formula
=IF(OR(A2="",E2=""),"",IF(AND(N(H2)>0,Summary!$B$3>E2),Summary!$B$3-E2,""))
```

This stays blank for paid invoices and ones not yet due, so you can sort by it and start at the top.

The next chase date is today if you haven't chased yet, or a week after the last reminder:

```formula
=IF(K2="","",IF(L2="",Summary!$B$3,MAX(Summary!$B$3,L2+7)))
```

Change the 7 if you'd rather chase every 10 or 14 days. When a client has gone quiet for a while, our [accounts receivable aging report](/accounts-receivable-aging-report-excel) groups what each client owes by how late it is.

## 5. Measure how long clients take to pay

```formula
=IF(OR(A2="",I2="",C2=""),"",IF(N(H2)<=0,I2-C2,""))
```

It only fills in once an invoice is paid in full and has a date. In our example, four invoices qualified, which took 25, 28, 24 and 8 days: an average of 21.3. Three of the four arrived by the due date, so the Summary sheet shows 75% paid on time.

## How do you see what you're owed in total?

The Summary sheet adds it all up with SUMIFS and COUNTIFS. If you're new to these, our [SUMIFS guide](/sumifs-excel) explains them step by step.

| Line | Formula (500 rows) | Our example |
|---|---|---|
| Invoiced | `=SUMIFS(F2:F501,F2:F501,">0")` | 12,900.50 |
| Credit notes | `=SUMIFS(F2:F501,F2:F501,"<0")` | -150.00 |
| Received so far | `=SUM(G2:G501)` | 4,845.50 |
| Still owed | positive balances plus credit notes | 7,905.00 |
| Of which overdue | `=SUMIFS(H2:H501,K2:K501,">0")` | 2,520.00 |
| Due within 7 days | `=SUMIFS(H2:H501,J2:J501,"Due within 7 days")` | 2,900.00 |

(The formulas in the file start with `Invoices!` because they read the other sheet.)

The last line is a check: invoiced, plus credit notes, minus received, minus still owed. It should be 0, and it was in our test. If it isn't, a payment has probably been typed against the wrong row. There is also a table of the last 12 months, with what you invoiced each month and how much of it is still unpaid.

## What else should an invoice tracker do?

Not much, and that's deliberate. A tracker you update in two minutes a day beats a clever one you stop opening. Three habits help more than extra columns:

- **Type payments the day they arrive.** Add them to "Paid so far" rather than overwriting it, and fill in the paid date only when the balance reaches zero.
- **Spell client names the same way.** "Harbour Cafe" and "Harbour Café" count as two clients in any total by client.
- **Check for repeats before you pay supplier bills.** If you also track bills you owe, our guide to [finding duplicate invoices in Excel](/find-duplicate-invoices-excel) catches the ones a simple check misses.
- **Match payments to your bank statement each month.** Our [bank reconciliation in Excel template](/bank-reconciliation-excel) pairs each bank line with your records, even when the same amount appears twice.

If you still need the invoices themselves, the free invoice generator in our [business kit](/business-kit) makes them in your browser.

Rules on payment terms and late payment interest differ by country, and this tracker doesn't add interest. For your own case, check your government's guidance or ask an accountant.
