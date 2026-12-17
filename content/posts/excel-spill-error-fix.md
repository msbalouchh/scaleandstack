{
 "slug": "excel-spill-error-fix",
 "section": "fix-it",
 "kicker": "Excel",
 "quick": true,
 "title": "#SPILL! error in Excel: what it means and how to fix it",
 "seoTitle": "#SPILL! error in Excel: causes and fixes",
 "description": "Seeing #SPILL! in Excel? Here are the seven causes Microsoft lists, how to spot which one you have, and the exact fix for each, with formulas to copy.",
 "standfirst": "Seven causes, one quick way to find yours, and the exact fix for each.",
 "date": "2026-12-17",
 "time": "08:10",
 "image": "https://images.unsplash.com/photo-1783115259399-3a5a3e0e4592",
 "imageAlt": "Hands typing on a laptop displaying a data spreadsheet",
 "imageCredit": "https://unsplash.com/photos/hands-typing-on-a-laptop-displaying-a-data-spreadsheet-9fZuqBYlV1w",
 "takeaways": [
  "#SPILL! means a formula wants to fill several cells but something stops it.",
  "The most common cause is data or text already sitting in the cells the result needs.",
  "Click the error, then the warning icon, to see Excel's own reason and the option Select Obstructing Cells.",
  "Spilling formulas do not work inside Excel tables: move the formula out or convert the table to a range."
 ],
 "faq": [
  {"q": "What does #SPILL! mean in Excel?", "a": "It means a formula returns several results that should spill into neighbouring cells, but Excel cannot put them there. The reason might be blocked cells, merged cells, a table or a result that is too big."},
  {"q": "How do I find what is blocking the spill?", "a": "Select the cell with the error, click the warning icon next to it and choose Select Obstructing Cells. Excel highlights the cells in the way so you can clear or move them."},
  {"q": "Can I stop a formula from spilling at all?", "a": "Yes. Point the formula at a single value instead of a whole range, or put @ in front of the range, for example =VLOOKUP(@A:A,A:C,2,FALSE), then copy it down. That returns one result per cell."},
  {"q": "Why did my old spreadsheet start showing #SPILL!?", "a": "Newer versions of Excel let formulas return several results at once. An older formula that refers to a whole column can now try to return a result for every row, which can run past the edge of the sheet."}
 ],
 "sources": [
  {"name": "Microsoft: How to correct a #SPILL! error", "url": "https://support.microsoft.com/en-us/office/how-to-correct-a-spill-error-ffe0f555-b479-4a17-a6e2-ef9cc9ad4023"},
  {"name": "Microsoft: XLOOKUP function", "url": "https://support.microsoft.com/en-us/office/xlookup-function-b7fd680e-6d10-43e6-84f9-88eae8bf5929"}
 ]
}
---
The #SPILL! error means your formula returns several results that should fill the cells next to it, but Excel cannot put them there. Usually something is already in the way. To fix it, click the cell with the error, click the yellow warning icon beside it and read the reason Excel gives. If it says the spill range is not blank, choose **Select Obstructing Cells**, then clear or move what is in those cells.

## Find your cause in ten seconds

Microsoft lists seven reasons for #SPILL!. The warning icon tells you which one you have.

| What Excel says | What it means | Quick fix |
|---|---|---|
| Spill range isn't blank | Data or text is in the cells the result needs | Clear or move the blocking cells |
| Spill range has merged cells | Merged cells are in the way | Unmerge them, or move the formula |
| Spill range in table | The formula is inside an Excel table | Move it out, or convert the table to a range |
| Spill range is too big | The result would run past the edge of the sheet | Refer to the rows you need, not whole columns |
| Indeterminate size | The result size keeps changing | Avoid random functions setting the size |
| Out of memory | The result is too large to calculate | Use a smaller range |
| Unrecognised or fallback | Excel cannot tell what is wrong | Check the formula has all its arguments |

## Fix 1: the spill range isn't blank

This is the cause you will see most often. A formula such as `=SORT(A2:A50)` needs 49 empty cells below it. If even one has a value, a space or an invisible character, the whole result is blocked.

1. Click the cell showing #SPILL!.
2. Click the warning icon and choose **Select Obstructing Cells**.
3. Delete or move whatever is highlighted.

:::tip Watch for invisible blockers
A cell that looks empty might hold a space or a formula that returns an empty text string. Select Obstructing Cells finds these too, so trust it over your eyes.
:::

## Fix 2: merged cells in the way

Merged cells cannot hold spilled results. Select the merged cells in the spill path and click **Merge & Center** to unmerge them, or move your formula to an area with no merged cells. Select Obstructing Cells shows exactly which merged cells are the problem.

## Fix 3: the formula is inside a table

Microsoft's help says spilled array formulas are not supported in Excel tables. You have two options:

1. Move the formula to a cell outside the table.
2. Convert the table to a normal range: click inside the table, then choose **Table Design**, then **Convert to Range**.

If you want to keep the table, write a formula that returns one value per row instead, using the @ method in Fix 4.

## Fix 4: the result runs past the edge of the sheet

This often happens with older lookup formulas that refer to a whole column. Microsoft gives this example:

```formula
=VLOOKUP(A:A,A:C,2,FALSE)
```

Because `A:A` is the entire column, Excel tries to return a result for every row in the sheet, which is more than the grid can hold. Microsoft suggests three fixes:

```formula
=VLOOKUP(A2:A7,A:C,2,FALSE)
```

This looks up only the values you need and spills a small result.

```formula
=VLOOKUP(A2,A:C,2,FALSE)
```

This looks up one row; copy it down the column.

```formula
=VLOOKUP(@A:A,A:C,2,FALSE)
```

The @ asks Excel for one value from that row, then you copy the formula down. Microsoft notes this works inside tables but does not return a spilled result.

## Fix 5: indeterminate size

Functions like RAND, RANDARRAY and RANDBETWEEN recalculate every time the sheet changes. If one of them sets how many results a formula returns, such as `=SEQUENCE(RANDBETWEEN(1,1000))`, Excel cannot work out the spill size and shows #SPILL!. Use a fixed number for the size instead.

## Fix 6: out of memory

The formula would return more data than Excel can handle. Point it at a smaller range, or split the work into several formulas.

## Fix 7: the unrecognised or fallback error

When Excel cannot identify the cause, Microsoft's advice is to check that the formula includes every required argument. Retype it carefully, or build it again with the Insert Function button so Excel prompts you for each part.

## Why this error appears at all

Newer versions of Excel let one formula return a whole list of results, which Excel calls a dynamic array. Formulas such as SORT, FILTER, UNIQUE and SEQUENCE use this, and XLOOKUP can too when it returns several columns. It saves a lot of copying formulas down, but the cells for the results must be free. Our guide to [XLOOKUP vs VLOOKUP](/xlookup-vs-vlookup) has an example of a lookup that spills across two columns.
