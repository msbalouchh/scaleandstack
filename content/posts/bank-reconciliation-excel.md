{
 "slug": "bank-reconciliation-excel",
 "section": "sheets-excel",
 "kicker": "Free template",
 "title": "Bank reconciliation in Excel: formulas that catch what lookups miss",
 "seoTitle": "Bank Reconciliation in Excel With Formulas (Free File)",
 "description": "How to do a bank reconciliation in Excel with formulas: match by amount even when it repeats, flag far-apart dates and typos, and prove the balance. Free file.",
 "standfirst": "We planted five problems in one month of a made-up cash book and bank statement. The usual lookup on the amount missed two of them and left the books £45 out. Here is the version that caught all five, and a free file that does it.",
 "date": "2027-01-01",
 "time": "09:00",
 "checked": "2027-01-01",
 "takeaways": [
  "Number each repeated amount (first £45, second £45) with COUNTIFS, so each bank line pairs with one cash book line, not the first one it finds.",
  "Check how many days apart a matched pair is. The same amount three weeks apart is often two different payments.",
  "When a line on each side stays unmatched, test whether the gap divides by 9. That is the classic sign of two swapped digits.",
  "Fix the cash book, then prove it: the adjusted bank balance must equal the adjusted cash book balance."
 ],
 "faq": [
  {
   "q": "What is the formula for a bank reconciliation?",
   "a": "Adjusted bank balance = statement closing balance + money paid in but not yet on the statement - payments not yet on the statement. It must equal your cash book balance after you add bank fees, interest and other lines you hadn't recorded, and correct any typing errors."
  },
  {
   "q": "How do I match bank transactions in Excel when there is no reference?",
   "a": "Match on the amount, but give each repeated amount a number with COUNTIFS (for example -4500#1 and -4500#2), and keep both lists in date order. Then check the days between the two dates of each matched pair."
  },
  {
   "q": "Why doesn't VLOOKUP or MATCH work for bank reconciliation?",
   "a": "Both return the first match they find. If you paid the same amount twice and only one payment has cleared, both cash book lines find that one bank line, so the payment still waiting looks done."
  },
  {
   "q": "Does the template work in Google Sheets or older Excel?",
   "a": "It uses only MATCH, INDEX, COUNTIFS, SUMIFS, SUMPRODUCT and IFERROR, which are in all current versions of Excel and in Google Sheets. We tested it in LibreOffice Calc 24.2, not in Excel or Google Sheets, so try the example file first."
  }
 ],
 "sources": [
  {"name": "Microsoft: MATCH function", "url": "https://support.microsoft.com/en-gb/excel/functions/match-function"},
  {"name": "Microsoft: COUNTIFS function", "url": "https://support.microsoft.com/office/countifs-function-dda3dc6e-f74e-4aee-88bc-aa8c2a866842"},
  {"name": "AccountingCoach: What is a transposition error?", "url": "https://accountingcoach.com/blog/what-is-a-transposition-error"},
  {"name": "ExcelDemy: How to do bank reconciliation in Excel", "url": "https://www.exceldemy.com/how-to-do-bank-reconciliation-in-excel/"}
 ]
}
---
To do a **bank reconciliation in Excel with formulas**, put your cash book and your bank statement on two sheets, give each line a match key made from its amount and how many times that amount has appeared so far, and look the key up in the other sheet. Unmatched lines are your timing items and mistakes. A last check proves the adjusted bank balance equals your cash book.

This guide shows what goes wrong with a plain lookup, then builds the formulas one column at a time. Or skip straight to the free file.

## Download the free template

- [Bank reconciliation template (.xlsx)](/files/bank-reconciliation.xlsx): empty, with room for 500 lines on each side.
- [Example file (.xlsx)](/files/bank-reconciliation-example.xlsx): the same file with our test month in it.

Paste your lines into the yellow columns of **Cash book** and **Bank statement**: date, description and amount, with money in as a plus and money out as a minus. Type both closing balances on the **Summary** sheet. The grey cells fill in by themselves. There are no macros and no sign-up.

## Why does the usual lookup miss things?

Most guides match lines on a transaction ID, or on the amount when there is no ID. [ExcelDemy's walk-through](https://www.exceldemy.com/how-to-do-bank-reconciliation-in-excel/), for example, uses MATCH on a transaction number, then works out the adjusted balances by hand. That is fine when every line has a clean reference. Bank statements often don't.

Matching on the amount has a hidden problem. Microsoft's own page says MATCH with a match type of 0 "finds the first value that is exactly equal" to what you are looking for. So when the same amount appears twice in your cash book, both lines find the same bank line.

To test it, we made up one month for a small business: 12 lines in the cash book, 12 on the bank statement, both starting from an agreed balance of £2,400.00 on 30 November 2026. We planted five problems:

| What we planted | Why it matters |
|---|---|
| Two cheques for £45.00. Only the first has cleared | The second is still to come off the account |
| A £1,250.00 payment typed as £1,520.00 in the cash book | A real mistake to correct |
| A £75.00 refund on the statement on 9 December, and a different £75.00 customer payment in the cash book on 30 December | Same amount, two different items |
| A £500.00 customer payment paid in on 29 December, not yet on the statement | A normal timing item |
| A £8.50 account fee and £1.12 interest on the statement only | Lines to add to the cash book |

We ran both methods in LibreOffice Calc on 31 December 2026.

| | Usual check (MATCH on the amount) | Our version |
|---|---|---|
| Second £45 cheque | Marked "Found" (wrong) | Not on statement yet |
| £1,520 v £1,250 | Both marked missing | Both marked as a possible typo |
| The two £75 items | Marked "Found" (wrong) | Matched, but flagged: 21 days apart |
| £500 payment in | Marked missing | Not on statement yet |
| Fee and interest | Marked missing | Not in cash book |
| Difference left after the adjustments | £45.00 | £0.00 |

The usual check left the books £45 out with nothing to say why. Worse, it quietly paired the refund with the customer payment. That pair didn't show up in the difference at all, because the two amounts were the same, so the error would have stayed hidden.

## How to set up the match key

Put the date in column A, the description in B and the amount in C on both sheets. Keep each sheet in date order, oldest first. The formulas below are for row 2; fill them down.

**Column D: which time this amount has appeared.** The range grows as you fill down, so the first £45.00 gets 1 and the second gets 2.

```formula
=IF(C2="","",COUNTIFS($C$2:C2,C2))
```

**Column E: the match key.** The amount in pennies (or cents) joined to that number, so -45.00 becomes -4500#1 and then -4500#2. Using whole pennies avoids tiny rounding differences in decimals.

```formula
=IF(C2="","",ROUND(C2*100,0)&"#"&D2)
```

**Column F: the row of the same key on the other sheet.** On the Cash book sheet, look in the Bank statement sheet, and the other way round.

```formula
=IF(E2="","",IFERROR(MATCH(E2,'Bank statement'!$E$2:$E$501,0),""))
```

Now the first £45 cheque in the cash book pairs with the first £45 on the statement, and the second has nothing to pair with. That is exactly right.

## How do you spot a false match?

Pairing by amount can still join two different items, as our £75 test showed. The date gives it away. Columns G and H fetch the other line's date and count the days between them:

```formula
=IF(F2="","",INDEX('Bank statement'!$A$2:$A$501,F2))
```

```formula
=IF(F2="","",ABS(G2-A2))
```

The template flags any matched pair more than 7 days apart. You can change the 7 on the Summary sheet. Cheques can take longer to clear than card payments, so pick a number that suits your account.

## How to find typing mistakes

When a line stays unmatched on both sides around the same date, it is often the same payment typed wrongly. AccountingCoach explains that when two digits are swapped, the difference "is evenly divisible by 9". Our £1,520.00 and £1,250.00 differ by £270.00, which is 30 × 9.

Column I counts the unmatched lines on the other sheet within 5 days, with the same sign, whose difference divides by 9:

```formula
=IF(OR(C2="",F2<>""),"",SUMPRODUCT(('Bank statement'!$F$2:$F$501="")*('Bank statement'!$C$2:$C$501<>"")*(ABS('Bank statement'!$A$2:$A$501-A2)<=5)*(SIGN('Bank statement'!$C$2:$C$501)=SIGN(C2))*(MOD(ROUND(ABS('Bank statement'!$C$2:$C$501-C2)*100,0),9)=0)))
```

Treat it as a hint, not proof. Roughly one difference in nine divides by 9 by chance, so open both lines and look before you change anything.

Column J then gives each line a plain status: Matched, Not on statement yet (or Not in cash book), Check: same amount, X days apart, or Not matched: possible typo. Every status except Matched turns pink.

## How do you prove the reconciliation balances?

This is the standard bank reconciliation, worked out by the Summary sheet:

| Line | Formula on the Summary sheet |
|---|---|
| Closing balance on the statement | You type it |
| Add money in the cash book, not on the statement | SUMIFS of plus amounts whose status starts with "Not" |
| Less payments in the cash book, not on the statement | SUMIFS of minus amounts whose status starts with "Not" |
| **Adjusted bank balance** | The three lines added up |
| Closing balance in the cash book | You type it |
| Lines on the statement, not in the cash book | SUMIFS of statement lines whose status starts with "Not" |
| **Adjusted cash book balance** | The two lines added up |
| **Difference** | Should be 0 |

Be clear about what the difference proves. It shows you pasted every line and typed both closing balances correctly. It can't tell a timing item from a mistake. That is your job, using the pink rows.

## Fix the cash book, then run it again

In our test month, the pink rows told us what to do:

1. Correct the Brightline payment from £1,520.00 to £1,250.00.
2. Add the £75.00 supplier refund, the £8.50 fee and the £1.12 interest to the cash book.
3. Leave the second £45 cheque, the £500 and the 30 December £75 alone. They are timing items and should clear next month.

After those changes, every line matched except the three timing items, and both sides came to **£3,393.18**: a statement balance of £2,863.18, plus £575.00 paid in, less £45.00 still to clear. The usual MATCH check, run on the same corrected lists, was still £30.00 out, because it still marked the second cheque and the second £75 as found.

If you send invoices from a list, our [invoice tracker template](/excel-invoice-tracker-template) helps you see which customer payments to expect on the statement.

## When this check isn't enough

- **Lines that a bank adds together.** If the bank pays in three card takings as one deposit, no single cash book line matches it. Add them up in the cash book first, or note the batch.
- **Cheques cleared out of order.** If two cheques for the same amount clear in the opposite order, the pairs swap. The balance is still right, and the days-apart column will show it.
- **Other kinds of matching.** If both lists do share a clean reference, our [guide to reconciling two lists](/reconcile-two-lists-excel) matches on that instead, and our [SUMIFS guide](/sumifs-excel) explains the totals used here.
- **Tested in LibreOffice.** We tested the files in LibreOffice Calc 24.2, not in Excel or Google Sheets. The business and its lines are made up. Open the example file and check it behaves as you expect before you rely on it.

This is a spreadsheet method, not accounting advice. If your accounts are audited, or the bank and your records still don't agree, ask your accountant or bookkeeper.
