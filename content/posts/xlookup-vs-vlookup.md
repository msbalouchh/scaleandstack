{
 "slug": "xlookup-vs-vlookup",
 "section": "sheets-excel",
 "kicker": "Formulas",
 "quick": true,
 "title": "XLOOKUP vs VLOOKUP: which one to use, with real examples",
 "seoTitle": "XLOOKUP vs VLOOKUP: differences and examples",
 "description": "XLOOKUP vs VLOOKUP explained: what each does, the key differences, which Excel and Google Sheets versions have XLOOKUP, and formulas you can copy.",
 "standfirst": "XLOOKUP fixes VLOOKUP's biggest traps. Here is how both work, when you still need VLOOKUP, and formulas to copy.",
 "date": "2026-12-17",
 "time": "08:20",
 "image": "https://images.unsplash.com/photo-1784334312040-5b3d4cf78b88",
 "imageAlt": "Hand operating a laptop showing a data spreadsheet on a desk",
 "imageCredit": "https://unsplash.com/photos/hand-operating-laptop-displaying-data-spreadsheet-on-a-desk-qLf_ML_Rfq8",
 "takeaways": [
  "Use XLOOKUP if everyone who opens the file has Excel 2021 or later, Microsoft 365, Excel for the web or Google Sheets.",
  "XLOOKUP finds an exact match by default; VLOOKUP looks for an approximate match unless you add FALSE.",
  "XLOOKUP can look left, return several columns and show your own message when nothing is found.",
  "Use VLOOKUP only when the file must work in Excel 2019 or earlier."
 ],
 "faq": [
  {"q": "Is XLOOKUP available in Excel 2016 or 2019?", "a": "No. Microsoft's help page says XLOOKUP is not available in Excel 2016 and Excel 2019. It is in Microsoft 365, Excel 2021, Excel 2024, Excel for the web and the mobile apps."},
  {"q": "Does Google Sheets have XLOOKUP?", "a": "Yes. Google Sheets has an XLOOKUP function with the same idea: search key, lookup range, result range, then optional missing value, match mode and search mode."},
  {"q": "Why does my VLOOKUP return the wrong value?", "a": "The most common reason is a missing FALSE at the end. Without it, VLOOKUP uses approximate match, which can return a nearby value instead of an error. Add FALSE for an exact match."},
  {"q": "Is XLOOKUP slower than VLOOKUP?", "a": "For everyday spreadsheets you will not notice a difference. On very large, sorted lists, XLOOKUP's binary search mode can make lookups faster."}
 ],
 "sources": [
  {"name": "Microsoft: XLOOKUP function", "url": "https://support.microsoft.com/en-us/office/xlookup-function-b7fd680e-6d10-43e6-84f9-88eae8bf5929"},
  {"name": "Microsoft: VLOOKUP function", "url": "https://support.microsoft.com/en-us/office/vlookup-function-0bbc8083-26fe-4963-8ab8-93a18ad188a1"},
  {"name": "Google: XLOOKUP in Google Sheets", "url": "https://support.google.com/docs/answer/12405947"}
 ]
}
---
Use XLOOKUP if your version of Excel has it, and VLOOKUP only when the file must work in older Excel. XLOOKUP finds an exact match by default, can look to the left, can return several columns at once and lets you choose what to show when nothing is found.

According to Microsoft, XLOOKUP is in Microsoft 365, Excel 2021, Excel 2024, Excel for the web and the mobile apps, but not in Excel 2016 or Excel 2019.

## The quick comparison

| | XLOOKUP | VLOOKUP |
|---|---|---|
| Default match | Exact | Approximate, unless you add FALSE |
| Look to the left | Yes | No, the lookup column must be first |
| Return several columns | Yes, from one formula | No, one column per formula |
| Breaks if you insert a column | No | Often, because it uses a column number |
| Custom "not found" message | Built in | Needs IFERROR or IFNA around it |
| Search from the bottom up | Yes | No |
| Works in Excel 2019 and earlier | No | Yes |

## How VLOOKUP works

```formula
=VLOOKUP(lookup_value, table_array, col_index_num, [range_lookup])
```

VLOOKUP searches the first column of a table and returns a value from the column number you give it. To find the price of product code A102 in a table in A2:C100, where price is the third column:

```formula
=VLOOKUP("A102", A2:C100, 3, FALSE)
```

:::warning The FALSE that catches everyone
If you leave out the last argument, VLOOKUP uses approximate match. On an unsorted list this can return a wrong value instead of an error, which is worse because it looks right. Always add FALSE unless you really want approximate match.
:::

## How XLOOKUP works

Microsoft gives the syntax as:

```formula
=XLOOKUP(lookup_value, lookup_array, return_array, [if_not_found], [match_mode], [search_mode])
```

Instead of a table and a column number, you point to the column to search and the column to return. The same price lookup becomes:

```formula
=XLOOKUP("A102", A2:A100, C2:C100, "Not found")
```

Because you point at the return column directly, inserting a new column in the middle of the table does not break the formula.

### The optional settings

- **if_not_found**: what to show when there is no match. If you leave it out, you get #N/A.
- **match_mode**: 0 for exact match (the default), -1 for exact or the next smaller item, 1 for exact or the next larger item, and 2 for wildcard matching with `*`, `?` and `~`.
- **search_mode**: 1 searches from first to last (the default) and -1 from last to first. 2 and -2 use a faster binary search, but Microsoft warns the list must be sorted first or the results will be wrong.

## Five XLOOKUP examples you can copy

### 1. Look to the left

Find a customer's name (column A) from their email address (column C):

```formula
=XLOOKUP(F2, C2:C500, A2:A500, "No customer")
```

VLOOKUP cannot do this without moving columns around.

### 2. Return several columns at once

Return name and department (columns B and C) for an employee ID:

```formula
=XLOOKUP(F2, A2:A200, B2:C200)
```

The answer spills into two cells. Make sure the cells to the right are empty, or you will see a #SPILL! error. Our guide to [fixing the #SPILL! error](/excel-spill-error-fix) explains what to do.

### 3. Find the most recent entry

Find the last order for a customer in a list sorted by date, by searching from the bottom up:

```formula
=XLOOKUP(F2, B2:B1000, D2:D1000, "No orders", 0, -1)
```

### 4. Grade bands with "next smaller" match

With minimum scores in A2:A6 (0, 40, 50, 60, 70) and grades in B2:B6:

```formula
=XLOOKUP(F2, A2:A6, B2:B6, , -1)
```

A score of 55 returns the grade for 50, the next smaller item.

### 5. Partial matches with wildcards

Find the first product whose name contains "desk":

```formula
=XLOOKUP("*desk*", B2:B300, C2:C300, "None", 2)
```

## XLOOKUP in Google Sheets

Google Sheets has its own XLOOKUP. Google's help page gives the syntax as `XLOOKUP(search_key, lookup_range, result_range, missing_value, match_mode, search_mode)`, with exact match and first-to-last search as the defaults. The examples above work the same way in Sheets.

## When to still use VLOOKUP

Stick with VLOOKUP, or INDEX and MATCH, when the workbook will be opened in Excel 2019 or earlier. In those versions an XLOOKUP formula will not calculate. If you are not sure what everyone uses, ask before switching a shared file. If you need a total rather than a single value, see our [SUMIFS examples](/sumifs-excel).
