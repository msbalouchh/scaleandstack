{
 "slug": "sumifs-excel",
 "section": "sheets-excel",
 "kicker": "Formulas",
 "title": "SUMIFS in Excel: five everyday examples you can copy",
 "seoTitle": "SUMIFS in Excel: 5 examples you can copy",
 "description": "SUMIFS in Excel and Google Sheets explained with five tested examples: one condition, two conditions, numbers, date ranges and wildcards. Formulas to copy.",
 "standfirst": "SUMIFS adds up the numbers that match all your conditions. Here is the syntax, five worked examples on one small sales table, and the mistakes that return zero.",
 "date": "2026-12-17",
 "time": "08:05",
 "image": "https://images.unsplash.com/photo-1783113938335-ba83ccde7f5f",
 "imageAlt": "Person working on a laptop with a spreadsheet outdoors",
 "imageCredit": "https://unsplash.com/photos/person-working-on-a-laptop-with-a-spreadsheet-outdoors-RbQ4j2ggOmY",
 "takeaways": [
  "SUMIFS adds the cells in one range that meet every condition you set: =SUMIFS(sum_range, criteria_range1, criteria1, ...).",
  "The range to add comes first in SUMIFS, but third in SUMIF. Mixing them up is the most common mistake.",
  "Put text and operators in quotes (\"North\", \">500\") and join dates with & (\">=\"&DATE(2026,11,1)).",
  "Every criteria range must be the same size and shape as the sum range."
 ],
 "faq": [
  {"q": "What is the difference between SUMIF and SUMIFS?", "a": "SUMIF checks one condition and SUMIFS can check many. The argument order also differs: in SUMIFS the range to add comes first, while in SUMIF it comes third."},
  {"q": "How many conditions can SUMIFS have?", "a": "Microsoft says you can enter up to 127 range and criteria pairs in Excel."},
  {"q": "Why does my SUMIFS return 0?", "a": "Usually because a text condition is missing its quotation marks, the text doesn't match exactly (watch for extra spaces), or numbers and dates are stored as text. Check each condition on its own first."},
  {"q": "Does SUMIFS work in Google Sheets?", "a": "Yes. Google Sheets uses the same order: SUMIFS(sum_range, criteria_range1, criterion1, ...). It adds a row only when all the criteria are met."},
  {"q": "Can SUMIFS use OR logic?", "a": "Not directly: all conditions must be true. For an either/or total, add two SUMIFS together, for example one for North plus one for South."}
 ],
 "sources": [
  {"name": "Microsoft: SUMIFS function", "url": "https://support.microsoft.com/en-us/office/sumifs-function-c9e748f5-7ea7-455d-9406-611cebce642b"},
  {"name": "Google: SUMIFS function (Docs Editors Help)", "url": "https://support.google.com/docs/answer/3238496"}
 ]
}
---
**SUMIFS** adds up the numbers in one column only where other columns meet all the conditions you set. The pattern is `=SUMIFS(what to add, where to look, what to match)`, and you can repeat the last two parts for each extra condition. It works the same way in Excel and Google Sheets. Below are five examples on one small table, with the results checked in code.

## How does the SUMIFS formula work?

Microsoft's help page gives the syntax as:

```formula
=SUMIFS(sum_range, criteria_range1, criteria1, [criteria_range2, criteria2], ...)
```

| Part | What it means |
|---|---|
| sum_range | The cells to add up, such as an Amount column |
| criteria_range1 | The cells to test, such as a Region column |
| criteria1 | The test, such as "North" or ">500" |
| criteria_range2, criteria2 ... | Optional extra tests. Excel allows up to 127 pairs |

A row is only added when it passes **every** test. Each criteria range must have the same number of rows and columns as the sum range.

## The sample table

All five examples use this table in cells A1:D11. Copy it into a sheet to follow along.

| Date (A) | Region (B) | Rep (C) | Amount (D) |
|---|---|---|---|
| 28/10/2026 | North | Sam | 420 |
| 03/11/2026 | South | Jade | 650 |
| 05/11/2026 | North | Jon | 310 |
| 12/11/2026 | East | Sam | 780 |
| 14/11/2026 | North | Sam | 530 |
| 20/11/2026 | South | Priya | 290 |
| 25/11/2026 | East | Jade | 915 |
| 29/11/2026 | North | Jade | 475 |
| 02/12/2026 | South | Jon | 860 |
| 08/12/2026 | North | Priya | 240 |

The whole Amount column adds up to 5,470.

## Example 1: total for one region

How much did the North region sell?

```formula
=SUMIFS(D2:D11, B2:B11, "North")
```

**Result: 1,975.** Text conditions go in quotation marks, and the text must match the cell exactly, apart from any wildcards.

## Example 2: two conditions at once

How much did Sam sell in the North?

```formula
=SUMIFS(D2:D11, B2:B11, "North", C2:C11, "Sam")
```

**Result: 950.** Each extra condition is another range-and-test pair. Sam's East sale (780) isn't counted, because both conditions must be true.

## Example 3: numbers greater than a value

What's the total of South sales over 500?

```formula
=SUMIFS(D2:D11, B2:B11, "South", D2:D11, ">500")
```

**Result: 1,510.** Put the operator inside the quotes. To use a value from a cell, join it with &: `">"&F1`.

## Example 4: a date range

What were total sales in November 2026?

```formula
=SUMIFS(D2:D11, A2:A11, ">="&DATE(2026,11,1), A2:A11, "<="&DATE(2026,11,30))
```

**Result: 3,950.** Use the same column twice, once for the start date and once for the end date. Building the date with `DATE(year, month, day)` avoids problems with different date formats around the world, such as 11/12 meaning 11 December in the UK and November 12 in the US.

## Example 5: wildcards and "not equal to"

How much did reps whose names start with J sell?

```formula
=SUMIFS(D2:D11, C2:C11, "J*")
```

**Result: 3,210** (Jade and Jon). An asterisk matches any run of characters and a question mark matches one character. To search for a real * or ?, put a tilde (~) in front of it.

And everything except the North region:

```formula
=SUMIFS(D2:D11, B2:B11, "<>North")
```

**Result: 3,495.** The `<>` operator means "not equal to". Check: 1,975 for North plus 3,495 for the rest equals the 5,470 total.

## Make the conditions easy to change

Typing "North" or a date into the formula works, but a small input area is easier to reuse. Put the region in F1 and the start and end dates in F2 and F3, then point the formula at those cells:

```formula
=SUMIFS(D2:D11, B2:B11, F1, A2:A11, ">="&F2, A2:A11, "<="&F3)
```

Change F1 to South, or F2 and F3 to another month, and the total updates. With North in F1 and 1 and 30 November 2026 in F2 and F3, this returns 1,315 (310 + 530 + 475). Format F2 and F3 as dates so Excel and Sheets read them correctly.

## SUMIF vs SUMIFS: which should you use?

| | SUMIF | SUMIFS |
|---|---|---|
| Number of conditions | One | One or more (up to 127 pairs in Excel) |
| Where the sum range goes | Third argument | First argument |
| Example | =SUMIF(B2:B11,"North",D2:D11) | =SUMIFS(D2:D11,B2:B11,"North") |

Both formulas above return 1,975. Microsoft points out the argument order difference specifically, because copying a SUMIF and adding a condition is a common way to break a formula. Using SUMIFS everywhere avoids that.

## Why does SUMIFS return 0 or the wrong total?

1. **Missing quotes around text.** Microsoft lists this as the usual cause of a 0 result.
2. **Text that looks the same but isn't.** "North " with a trailing space won't match "North". Use TRIM to clean imported data.
3. **Numbers or dates stored as text.** They won't match a numeric or date test. A quick fix is to multiply the column by 1 in a helper column.
4. **Ranges of different sizes.** Every criteria range must be the same shape as the sum range.
5. **TRUE and FALSE in the sum range.** Microsoft says TRUE is treated as 1 and FALSE as 0.

To count rows instead of adding them up, use [COUNTIFS](/countifs-excel). To see SUMIFS in a full sheet, open our [free monthly budget template](/budget-template). If a lookup is the real job rather than a total, see our guide to [XLOOKUP vs VLOOKUP](/xlookup-vs-vlookup). And if a newer dynamic formula shows a #SPILL! error, our [#SPILL! fix](/excel-spill-error-fix) explains why.

## Which versions support SUMIFS?

Microsoft lists SUMIFS in Excel for Microsoft 365 (Windows and Mac), Excel for the web, Excel 2024, Excel 2021, Excel 2019 and Excel 2016. Google Sheets supports it with the same argument order.
