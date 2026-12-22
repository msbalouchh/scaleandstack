{
 "slug": "print-barcode-labels-from-excel",
 "section": "sheets-excel",
 "kicker": "Tested",
 "title": "How to print barcode labels from Excel, and why some won't scan",
 "seoTitle": "How to print barcode labels from Excel (free, no Word)",
 "description": "How to print barcode labels from Excel free, with no Word or fonts. We tested codes on seven label sizes to find how long is too long to scan.",
 "standfirst": "Paste your list, pick your label sheet, print. We also tested seven label sizes to find the point where a code gets too long to scan.",
 "date": "2026-12-24",
 "time": "08:00",
 "image": "https://images.unsplash.com/photo-1758543102397-e14b5dfdd8bd",
 "imageAlt": "A handheld barcode scanner standing in its charging dock on a table",
 "imageCredit": "https://unsplash.com/photos/barcode-scanner-device-in-charging-dock-on-table-UnAB9U3D4rA",
 "takeaways": [
  "Paste codes, names and prices from Excel into a free label maker, then print the PDF at 100%.",
  "Codes of 8 characters or fewer read on every label size we tested.",
  "On a 50 × 30 mm roll label, keep mixed codes to 12 characters.",
  "Set the code column to Text first, or Excel removes the 0 at the front."
 ],
 "faq": [
  {
   "q": "Can I print barcodes from Excel for free?",
   "a": "Yes. Copy your list from Excel, paste it into a free label maker and print the PDF. Word for Windows can also draw barcodes in a mail merge, with no extra software."
  },
  {
   "q": "What is the best barcode type for my own products?",
   "a": "Code 128 for stock you track yourself, because it takes letters and numbers. To sell in shops you need an EAN-13 or UPC-A barcode with a number from GS1."
  },
  {
   "q": "Why does Excel remove the 0 from my barcode number?",
   "a": "Excel treats the code as a number, and numbers don't start with 0. Set the column to Text before you type or paste. Changing it later doesn't bring the 0 back."
  },
  {
   "q": "Can I print barcode labels from Google Sheets?",
   "a": "Yes. Copy the same columns from Google Sheets and paste them into the label maker."
  },
  {
   "q": "Do I need a label printer?",
   "a": "No. A normal office printer and a sheet of sticky labels work. A roll printer is handy if you print a few labels at a time, but many print fewer dots, so keep your codes shorter."
  }
 ],
 "sources": [
  {
   "name": "Microsoft: Keeping leading zeros and large numbers",
   "url": "https://support.microsoft.com/en-us/excel/keeping-leading-zeros-and-large-numbers"
  },
  {
   "name": "Microsoft: Add barcodes to labels",
   "url": "https://support.microsoft.com/en-us/word/add-barcodes-to-labels"
  },
  {
   "name": "Microsoft: Field codes, MergeBarcode",
   "url": "https://support.microsoft.com/en-au/word/field-codes-mergebarcode"
  },
  {
   "name": "GS1 Sweden: Barcode size guide",
   "url": "https://gs1.se/en/guides/how-to-guides/size-guide/"
  },
  {
   "name": "GS1: Get a barcode",
   "url": "https://www.gs1.org/standards/get-barcodes"
  },
  {
   "name": "Trump Excel: Create barcodes in Excel",
   "url": "https://trumpexcel.com/?p=44943"
  }
 ]
}
---
To **print barcode labels from Excel** without Word or a barcode font, copy your codes, names and prices, paste them into our free [barcode label maker](/barcode-label-maker), pick your label sheet and download the PDF. Print it at 100%. It takes a couple of minutes, needs no sign-up, and your product list stays on your own device.

Printing is the easy part. The usual trouble is a sheet of labels that looks perfect and won't scan. That often starts in the spreadsheet, or with a code that's too long for the sticker. So we tested the second one.

## How long can a barcode be on each label size?

We made labels with codes from 6 to 32 characters, six different codes at each length, on seven label sizes. Then we turned each label into the dots a printer would lay down and read them back with scanning software. This table shows the longest length where all six codes still read.

| Label | Office printer (300 dpi) | Roll printer (203 dpi) | Numbers only, roll printer |
|---|---|---|---|
| 40 × 20 mm | 16 | 8 | 10 |
| 38 × 21 mm (65 a sheet) | 16 | 8 | 16 |
| 50 × 30 mm | 20 | 12 | 24 |
| 63.5 × 38 mm (21 a sheet) | 24 | 16 | 28 |
| 2⅝ × 1 in (30 a sheet) | 28 | 16 | 20 |
| 70 × 37 mm (24 a sheet) | 28 | 18 | 32 |
| 4 × 2 in (10 a sheet) | 32 | 28 | 32 |

The codes mixed letters and numbers, like A4K7, except in the last column. We stopped at 32 characters, so some labels may take more.

What to do with that:

- **Keep codes to 8 characters** and they read on every label we tried, on both kinds of printer.
- **On a small roll printer, shorten the code first.** The same 20-character code that read every time at 300 dpi failed on a 50 × 30 mm label at 203 dpi.
- **Numbers take up less room than letters.** Code 128 can pack two digits into one block of bars.

This was a computer test, not a stack of printed stickers. Ink, paper and an old scanner all make things harder, so stay a few characters under these limits. We ran it on 22 December 2026 with Code 128, the usual choice for your own stock codes, with a product name and price on each label.

## 1. Check your codes before you print

Excel changes some product codes without telling you. Microsoft says it removes the 0 at the front of a number, shows long numbers as something like 1.23E+15, and keeps only 15 digits. A barcode made from the changed number will scan. It will just be the wrong product.

- **A missing first 0.** US product codes can start with 0, and 012345678905 turns into 12345678905.
- **Shortened numbers.** 5.01E+12 is not a barcode number.
- **Extra spaces.** "MUG-RED " with a space at the end is a different code from "MUG-RED".
- **The same code on two products.** The till or stock app can't tell them apart.

Set the column to **Text** before you type or paste the codes: select it, press Ctrl+1 and choose Text. Changing it afterwards doesn't bring back a 0 that has already gone.

If your 12-digit codes have lost their first 0, this puts it back:

```formula
=TEXT(A2,"000000000000")
```

Use 13 zeros for 13-digit codes.

:::tip Free file that checks this for you
[Download the barcode label list (.xlsx)](/files/barcode-label-list.xlsx). It flags lost zeros, extra spaces, repeated codes and long codes, for up to 300 products. A second tab works out the last digit of a shop barcode number. No macros and no sign-up.
:::

## 2. Copy your list from Excel

Put your columns in this order: **code, product name, price, number of labels**. Only the code is needed. Select the rows and copy them. Google Sheets works the same way.

## 3. Paste and choose your label sheet

1. Open the [barcode label maker](/barcode-label-maker) and select **Paste from Excel**.
2. Paste your rows and select **Add these**.
3. Choose the barcode type. Keep **Code 128** for your own codes.
4. Choose your label sheet by size. The size is usually printed on the packet.
5. Using a sheet with some labels gone? Set **Start at label number** to the first one left.

The page shows your labels as you go and tells you if a code is wrong or too long.

## 4. Print one test page

Download the PDF and print it on plain paper first. Hold it against your label sheet in front of a window to see if the labels line up.

In the print window choose **Actual size** or **100%**, not "Fit to page". Fitting to the page shrinks everything. The labels drift out of line, and in our test the longest codes stopped reading on several sheets when we printed them at 94%.

Scan one label with the scanner you'll really use before you print the rest.

## Can you do it with Word instead?

Yes, if you have Word for Windows. Word can draw real barcodes during a mail merge, so you don't need a font. Microsoft lists it for Word 2016 and later, and says the steps may differ on a Mac or on the web.

1. In Word, go to **Mailings > Start Mail Merge > Labels** and pick your label.
2. Choose **Select Recipients > Use an Existing List** and open your Excel file.
3. Click in the first label and press **Ctrl+F9**. Don't type the curly brackets yourself, because that doesn't work.
4. Between the brackets, type this. "Code" is the name of your column:

```formula
MERGEBARCODE Code CODE128 \t
```

5. Select **Update Labels**, then **Preview Results**.

The `\t` prints the code under the bars. We took these steps from Microsoft's own pages and haven't tested them ourselves. Word suits you if you want to design the label. For a plain price-and-barcode sticker, it's more work.

## Why won't my Excel barcode font scan?

It's a common complaint. In [one Microsoft forum thread](https://learn.microsoft.com/en-us/answers/a/11312762), Code 128 barcodes made with a font looked fine and no scanner would read them. The thread was closed with no accepted fix.

The likely reason is that a font only changes how letters look. Code 128 also needs a start mark, a stop mark and a check character worked out from your code. Without them, it's a pattern of bars that means nothing.

Code 39 fonts are simpler, but the code needs an asterisk at each end, like `*MUG-RED*`, and capital letters only. The barcode is also wider, which matters on a small label.

## Can I make up a barcode number to sell in shops?

No. For your own stockroom you can use any code you like. To sell through other shops, the number has to be yours, and you get it from [GS1](https://www.gs1.org/standards/get-barcodes). Many marketplaces ask for one too.

Size matters more here. For a product scanned at a shop till, GS1 sets a smallest size for EAN-13 bars: 18.28 mm tall, not counting the number underneath. On our label maker, the 24, 21 and 10-label sheets are tall enough with a name and price showing. The 30 and 65-label sheets are not.

Selling at a market or online as well? Work out your prices first with the [price list maker](/price-list-maker), then print them on the labels. You can also put a [QR code](/qr-code-generator) by the till that opens your shop page, and check your listings against our [product page checklist](/product-page-checklist).
