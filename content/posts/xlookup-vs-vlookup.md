{
 "slug": "xlookup-vs-vlookup",
 "section": "sheets-excel",
 "kicker": "Formulas",
 "quick": true,
 "title": "XLOOKUP vs VLOOKUP: which one to use, with real examples",
 "seoTitle": "XLOOKUP vs VLOOKUP: differences and examples",
 "description": "XLOOKUP vs VLOOKUP with pictures: how each one works, seven tested examples on one small table, the errors you will meet and a free practice file.",
 "standfirst": "See what each formula really does, on one small table. Then practise in a free file that checks your answers.",
 "date": "2026-12-17",
 "time": "08:20",
 "takeaways": [
  "Use XLOOKUP if everyone who opens the file has Excel 2021 or later, Microsoft 365, Excel for the web or Google Sheets.",
  "XLOOKUP looks for an exact match unless you say otherwise. VLOOKUP does the opposite: leave out FALSE and it can return a wrong answer with no error.",
  "XLOOKUP can look left, return several columns, search from the bottom and show your own message.",
  "For Excel 2019 or earlier, use VLOOKUP with FALSE, or INDEX and MATCH."
 ],
 "faq": [
  {
   "q": "Is XLOOKUP available in Excel 2016 or 2019?",
   "a": "No. Microsoft says XLOOKUP is not available in Excel 2016 and Excel 2019. You may still meet it there in a file someone made in a newer version."
  },
  {
   "q": "Does Google Sheets have XLOOKUP?",
   "a": "Yes. It works the same way, with the same match and search settings. Google calls the parts search_key, lookup_range, result_range, missing_value, match_mode and search_mode."
  },
  {
   "q": "Why does my VLOOKUP return the wrong value?",
   "a": "Most often because FALSE is missing at the end. Without it, VLOOKUP looks for a near match and expects a sorted list. The second common reason is that someone added a column, so the column number now points at the wrong one."
  },
  {
   "q": "Is XLOOKUP case-sensitive?",
   "a": "No. Like VLOOKUP, it treats 'desk', 'Desk' and 'DESK' as the same."
  },
  {
   "q": "Can XLOOKUP return more than one match?",
   "a": "No. It returns one match: the first, or the last if you set search_mode to -1. To list every match, use FILTER. To add them up, use SUMIFS."
  }
 ],
 "sources": [
  {
   "name": "Microsoft: XLOOKUP function",
   "url": "https://support.microsoft.com/en-us/office/xlookup-function-b7fd680e-6d10-43e6-84f9-88eae8bf5929"
  },
  {
   "name": "Microsoft: VLOOKUP function",
   "url": "https://support.microsoft.com/en-us/office/vlookup-function-0bbc8083-26fe-4963-8ab8-93a18ad188a1"
  },
  {
   "name": "Google: XLOOKUP in Google Sheets",
   "url": "https://support.google.com/docs/answer/12405947"
  }
 ],
 "updated": "2026-12-26",
 "checked": "2026-12-26"
}
---
Use XLOOKUP if everyone who opens the file has Excel 2021 or later, Microsoft 365, Excel for the web or Google Sheets. Use VLOOKUP only when the file must work in Excel 2019 or earlier. Both find a value in one column and bring back something from the same row. XLOOKUP does it with fewer traps.

You can [download the practice file (.xlsx)](/files/xlookup-practice.xlsx) with every table and formula on this page. Type your own formula and it tells you if the answer is right.

## What is the difference?

Here both formulas find the price of product A102.

:::diagram lookup-how
Blue is where the formula searches. Green is what it brings back. Red is the wrong column.
:::

```formula
=VLOOKUP("A102", A2:C7, 3, FALSE)
```

```formula
=XLOOKUP("A102", A2:A7, C2:C7, "Not found")
```

Both give **120**. The difference shows up later, when the sheet changes.

| | XLOOKUP | VLOOKUP |
|---|---|---|
| Normal match | Exact | Near match, unless you add FALSE |
| Can look left | Yes | No, it searches the first column only |
| Several columns at once | Yes, one formula | One column for each formula |
| Someone adds a column | Still right | Often wrong, because it counts columns |
| Your own "not found" text | Built in | Needs IFNA around it |
| Search from the bottom | Yes | No |
| Works in Excel 2016 and 2019 | No | Yes |

## Why does VLOOKUP return the wrong answer?

This is the mistake that costs people the most, because nothing looks broken.

:::diagram lookup-trap
The names are not in A to Z order. Without FALSE, VLOOKUP expects a sorted list and stops in the wrong place.
:::

Zoe's score is 10. VLOOKUP without FALSE says 50. There is no error and no warning, only a wrong number in your report. **Always end VLOOKUP with FALSE** unless you want a near match on a sorted list.

## How do you write an XLOOKUP?

```formula
=XLOOKUP(lookup_value, lookup_array, return_array, [if_not_found], [match_mode], [search_mode])
```

Read it as a sentence: *find this, in this column, and give me what is in that column.* The first three parts are needed. The last three are optional.

| Optional part | What you can type |
|---|---|
| if_not_found | Any text, such as "Not found". Leave it out and you get #N/A |
| match_mode | `0` exact (normal), `-1` exact or next smaller, `1` exact or next larger, `2` wildcards |
| search_mode | `1` first to last (normal), `-1` last to first, `2` or `-2` fast search on a sorted list |

Microsoft warns that `2` and `-2` give invalid results if the list is not sorted. Most people never need them.

## Seven XLOOKUP examples to copy

Examples 1, 2, 3 and 6 use this table in cells A1:D7.

| Code (A) | Product (B) | Price (C) | Stock (D) |
|---|---|---|---|
| A101 | Desk lamp | 25 | 14 |
| A102 | Office chair | 120 | 6 |
| A103 | Standing desk | 340 | 3 |
| A104 | Monitor stand | 45 | 20 |
| A105 | Desk mat | 18 | 35 |
| A106 | Filing box | 12 | 0 |

### 1. Find a price from a code

```formula
=XLOOKUP("A102", A2:A7, C2:C7, "Not found")
```

Answer: **120**. In your own sheet, use a cell such as `F2` in place of `"A102"`.

### 2. Look to the left

```formula
=XLOOKUP("Desk mat", B2:B7, A2:A7, "Not found")
```

Answer: **A105**. The code sits to the left of the name, so VLOOKUP can't do this.

### 3. Bring back several columns

```formula
=XLOOKUP("A104", A2:A7, B2:D7)
```

Answer: **Monitor stand, 45, 20**, in three cells. Keep the cells to the right empty, or you get a #SPILL! error. Here is [how to fix #SPILL!](/excel-spill-error-fix).

### 4. Find a customer's last order

With customers in B2:B6 (Sara, Imran, Sara, Lena, Sara) and amounts in C2:C6 (80, 150, 60, 210, 95), oldest first:

```formula
=XLOOKUP("Sara", B2:B6, C2:C6, "No orders", 0, -1)
```

Answer: **95**, her last order. Without the `-1` you get 80, her first.

### 5. Find the right band

With "order total from" in A2:A5 (0, 50, 100, 250) and the discount in B2:B5 (0%, 5%, 10%, 15%):

```formula
=XLOOKUP(180, A2:A5, B2:B5, , -1)
```

Answer: **10%**. 180 is not in the list, so `-1` takes the next smaller number, 100. This works for tax bands, grades and delivery prices too.

### 6. Search for part of a word

```formula
=XLOOKUP("*desk*", B2:B7, C2:C7, "None", 2)
```

Answer: **25**, the price of Desk lamp. The stars mean "anything can be here". It stops at the first match, so Standing desk and Desk mat are not shown.

### 7. Look down and across together

With months in B1:D1, products in A2:A4 and sales in B2:D4:

```formula
=XLOOKUP("Feb", B1:D1, XLOOKUP("Tea", A2:A4, B2:D4))
```

Answer: tea sales for February, **140** in the practice file. The inside formula finds the Tea row. The outside one picks the Feb column.

## Which error did you get?

| You see | Usual reason | Fix |
|---|---|---|
| #N/A, but the value is there | Extra spaces | Use `TRIM(F2)` as the first part, or clean the list |
| #N/A with numbers | One side is text, the other a number | Use `VALUE(F2)` if the list has real numbers, or `F2&""` if the list is text |
| #VALUE! | The two ranges are different sizes | Make both start and end on the same rows |
| #NAME? | The function name is misspelled, or this Excel has no XLOOKUP | Check the spelling, then use INDEX and MATCH |
| #SPILL! | Something is in the way of the answer | Clear the cells to the right |

If you're comparing two whole lists and getting lots of false #N/A results, our guide to [reconciling two lists in Excel](/reconcile-two-lists-excel) cleans both sides first and checks the totals too.

## What should you use in Excel 2016 or 2019?

VLOOKUP with FALSE is fine when the search column comes first. To look left, use INDEX and MATCH. This is example 2 for older Excel:

```formula
=INDEX(A2:A7, MATCH("Desk mat", B2:B7, 0))
```

It gives **A105** and works in every version. Ask who opens the file before you change a shared sheet to XLOOKUP.

## How do you change a VLOOKUP into an XLOOKUP?

1. Keep the first part: the value you look for.
2. Replace the table with its first column only: `A2:C7` becomes `A2:A7`.
3. Replace the column number with that column: `3` becomes `C2:C7`.
4. Delete FALSE. Add your "Not found" text.
5. Check three answers against the old formula before you delete it.

Need a total instead of one value? See [SUMIFS examples](/sumifs-excel). Need a count? See [COUNTIFS examples](/countifs-excel).
