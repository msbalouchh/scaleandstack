# Makes three free files in static/files: xlookup-practice, first-customers-tracker, idea-validation-sheet.
# Needs xlsxwriter. XLOOKUP answers were worked out by hand and checked in a second formula engine, so previews show them too.
import xlsxwriter
from datetime import date
OUT = 'static/files/'
def book(name, head):
    wb = xlsxwriter.Workbook(OUT + name, {'use_future_functions': True})
    F = lambda **k: wb.add_format({'font_name': 'Arial', 'font_size': 11, 'valign': 'vcenter', **k})
    return wb, F, dict(t=F(bold=True, font_size=15), h=F(bold=True, font_color='#FFFFFF', bg_color=head, text_wrap=True, border=1, border_color='#D5DAE2'),
        n=F(), w=F(text_wrap=True, valign='top'), c=F(border=1, border_color='#D5DAE2'), cw=F(border=1, border_color='#D5DAE2', text_wrap=True, valign='top'),
        i=F(align='left', bg_color='#FFF6D6', border=1, border_color='#D5DAE2', text_wrap=True, valign='top'), idate=F(bg_color='#FFF6D6', border=1, border_color='#D5DAE2', num_format='d mmm yyyy', align='left', valign='top'),
        d=F(border=1, border_color='#D5DAE2', num_format='d mmm yyyy', align='left', valign='top'), p=F(border=1, border_color='#D5DAE2', num_format='0.0%', align='left'), ip=F(bg_color='#FFF6D6', border=1, border_color='#D5DAE2', num_format='0%', align='left'),
        f=F(font_name='Consolas', font_size=10, border=1, border_color='#D5DAE2', text_wrap=True, valign='top'), b=F(bold=True, border=1, border_color='#D5DAE2', align='left'), num=F(border=1, border_color='#D5DAE2', align='left'))

def tidy(wb):
    for ws in wb.worksheets():
        ws.set_landscape(); ws.set_paper(9); ws.fit_to_pages(1, 0)
        if ws.get_name() in ('People', '2 Interviews'): ws.repeat_rows(3)

# ---------- 1. XLOOKUP practice ----------
wb, F, s = book('xlookup-practice.xlsx', '#1F6F4A')
pr = wb.add_worksheet('Practice')
def table(name, rows, widths, pct=()):
    ws = wb.add_worksheet(name); ws.freeze_panes(1, 0)
    for r, row in enumerate(rows):
        for c, v in enumerate(row): ws.write(r, c, v, s['h'] if r == 0 else s['p'] if c in pct else s['num'])
    for c, w in enumerate(widths): ws.set_column(c, c, w)
table('Products', [['Code', 'Product', 'Price', 'Stock'], ['A101', 'Desk lamp', 25, 14], ['A102', 'Office chair', 120, 6], ['A103', 'Standing desk', 340, 3], ['A104', 'Monitor stand', 45, 20], ['A105', 'Desk mat', 18, 35], ['A106', 'Filing box', 12, 0]], [10, 20, 10, 10])
table('Orders', [['Order', 'Customer', 'Amount'], [1, 'Sara', 80], [2, 'Imran', 150], [3, 'Sara', 60], [4, 'Lena', 210], [5, 'Sara', 95]], [10, 14, 10])
table('Discounts', [['Order total from', 'Discount'], [0, 0], [50, .05], [100, .1], [250, .15]], [18, 12], (1,))
table('Months', [['', 'Jan', 'Feb', 'Mar'], ['Tea', 120, 140, 90], ['Coffee', 200, 180, 210], ['Cake', 75, 60, 95]], [12, 8, 8, 8])
table('Scores', [['Name', 'Score'], ['Zoe', 10], ['Adam', 20], ['Maya', 30], ['Ben', 40], ['Lena', 50]], [12, 10])
Q = [('1. Price of product A102', '=XLOOKUP("A102",Products!A2:A7,Products!C2:C7,"Not found")', 120),
 ('2. Look left: code for "Desk mat"', '=XLOOKUP("Desk mat",Products!B2:B7,Products!A2:A7,"Not found")', 'A105'),
 ('4. Last order from Sara', '=XLOOKUP("Sara",Orders!B2:B6,Orders!C2:C6,"No orders",0,-1)', 95),
 ('5. Discount for an order of 180', '=XLOOKUP(180,Discounts!A2:A5,Discounts!B2:B5,,-1)', .1),
 ('6. Price of the first product with "desk" in its name', '=XLOOKUP("*desk*",Products!B2:B7,Products!C2:C7,"None",2)', 25),
 ('7. Tea sales in February', '=XLOOKUP("Feb",Months!B1:D1,XLOOKUP("Tea",Months!A2:A4,Months!B2:D4))', 140),
 ('A code that does not exist', '=XLOOKUP("A999",Products!A2:A7,Products!C2:C7,"Not found")', 'Not found'),
 ('VLOOKUP, done right', '=VLOOKUP("A102",Products!A2:C7,3,FALSE)', 120),
 ('VLOOKUP trap: Zoe\'s score without FALSE (wrong on purpose)', '=VLOOKUP("Zoe",Scores!A2:B6,2)', 50),
 ('The same with FALSE (right)', '=VLOOKUP("Zoe",Scores!A2:B6,2,FALSE)', 10),
 ('For old Excel: look left with INDEX and MATCH', '=INDEX(Products!A2:A7,MATCH("Desk mat",Products!B2:B7,0))', 'A105')]
pr.write('A1', 'XLOOKUP and VLOOKUP practice', s['t']); pr.set_row(0, 26)
pr.write('A2', 'Type your own formula in the yellow cells. Column D tells you if it gives the same answer as the guide. The numbers match the examples in the guide.', s['n'])
for c, v in enumerate(['What to find', 'Formula from the guide', 'Your formula', 'Check', 'Answer (live formula)']): pr.write(3, c, v, s['h'])
for i, (q, f, v) in enumerate(Q):
    r = 4 + i; pr.set_row(r, 36)
    pr.write(r, 0, q, s['cw']); pr.write_string(r, 1, f, s['f']); pr.write_blank(r, 2, None, s['ip'] if v == .1 else s['i'])
    pr.write_formula(r, 3, f'=IF(ISBLANK(C{r+1}),"",IF(IFERROR(C{r+1}=E{r+1},FALSE),"Correct","Not yet"))', s['cw'], '')
    pr.write_formula(r, 4, f, s['p'] if v == .1 else s['num'], v)
r = 4 + len(Q) + 1
pr.write(r, 0, '3. One formula, three columns: details for A104', s['cw']); pr.write_string(r, 1, '=XLOOKUP("A104",Products!A2:A7,Products!B2:D7)', s['f']); pr.set_row(r, 36)
pr.write_dynamic_array_formula(r, 4, r, 6, '=XLOOKUP("A104",Products!A2:A7,Products!B2:D7)', s['num'], 'Monitor stand'); pr.write_number(r, 5, 45, s['num']); pr.write_number(r, 6, 20, s['num'])
pr.write(r + 2, 0, 'XLOOKUP needs Excel 2021, Excel 2024, Microsoft 365, Excel for the web or Google Sheets. In Excel 2016 and 2019 those rows show an error. Made by Scale & Stack: www.scaleandstack.com/xlookup-vs-vlookup', s['n'])
for c, w in enumerate([44, 58, 30, 12, 26, 10, 10]): pr.set_column(c, c, w)
pr.freeze_panes(4, 0); tidy(wb); wb.close()

# ---------- 2. First customers tracker ----------
wb, F, s = book('first-customers-tracker.xlsx', '#0B5545')
ws = wb.add_worksheet('People'); N = 204
ws.write('A1', 'First customers tracker', s['t']); ws.set_row(0, 26)
ws.write('A2', 'Fill in the yellow cells, one row per person. The five rows are made-up examples: type over them. "Follow up on" is 4 days after you wrote, until they reply.', s['n'])
for c, v in enumerate(['Name', 'Where you found them', 'Date you wrote', 'Replied?', 'Talked?', 'Bought?', 'Asked for an introduction?', 'Follow up on', 'Notes: what nearly stopped them?']): ws.write(3, c, v, s['h'])
ex = [['Example: Amina', 'People I know', date(2027, 1, 4), 'Yes', 'Yes', 'Yes', 'Yes', 'Wanted a fixed price'], ['Example: Tom', 'People I know', date(2027, 1, 4), 'Yes', 'No', 'No', 'No', 'Not now, ask in March'], ['Example: Café Luna', 'Introduction', date(2027, 1, 5), 'Yes', 'Yes', 'No', 'Yes', 'Needs to ask a partner'], ['Example: Dev', 'Online group', date(2027, 1, 6), 'No', 'No', 'No', 'No', ''], ['Example: Hair by Mia', 'Partner business', date(2027, 1, 7), 'Yes', 'Yes', 'Yes', 'No', 'Worried about time']]
for r in range(4, N):
    e = ex[r - 4] if r - 4 < len(ex) else [None] * 8
    for c in range(7):
        ws.write_datetime(r, c, e[c], s['idate']) if c == 2 and e[c] else ws.write(r, c, e[c], s['idate'] if c == 2 else s['i'])
    ws.write_formula(r, 7, f'=IF(OR(C{r+1}="",D{r+1}="Yes"),"",C{r+1}+4)', s['d']); ws.write(r, 8, e[7], s['i'])
ws.data_validation(4, 1, N - 1, 1, {'validate': 'list', 'source': '=Results!$A$5:$A$10', 'error_type': 'warning'})
ws.data_validation(4, 3, N - 1, 6, {'validate': 'list', 'source': ['Yes', 'No']})
for c, w in enumerate([24, 22, 15, 10, 10, 10, 16, 15, 40]): ws.set_column(c, c, w)
ws.set_row(3, 34); ws.freeze_panes(4, 1); ws.autofilter(3, 0, N - 1, 8); ws.set_landscape(); ws.fit_to_pages(1, 0)
rs = wb.add_worksheet('Results')
rs.write('A1', 'Which channel works?', s['t']); rs.set_row(0, 26); rs.write('A2', 'This page fills itself. You can rename the yellow channels; the list on the People page follows.', s['n'])
for c, v in enumerate(['Where', 'Wrote to', 'Replied', 'Talked', 'Bought', 'Reply rate', 'Bought, of all you wrote to']): rs.write(3, c, v, s['h'])
for i, ch in enumerate(['People I know', 'Introduction', 'Online group', 'Partner business', 'Direct message', 'Event or walk-in']):
    r = 4 + i; k = r + 1; rs.write(r, 0, ch, s['i'])
    rs.write_formula(r, 1, f'=COUNTIFS(People!$B$5:$B${N},$A{k},People!$C$5:$C${N},"<>")', s['num'])
    for c, col in ((2, 'D'), (3, 'E'), (4, 'F')): rs.write_formula(r, c, f'=COUNTIFS(People!$B$5:$B${N},$A{k},People!$C$5:$C${N},"<>",People!${col}$5:${col}${N},"Yes")', s['num'])
    rs.write_formula(r, 5, f'=IF(B{k}=0,"",C{k}/B{k})', s['p']); rs.write_formula(r, 6, f'=IF(B{k}=0,"",E{k}/B{k})', s['p'])
rs.write(10, 0, 'All channels', s['b'])
for c, L in enumerate('BCDE', 1): rs.write_formula(10, c, f'=SUM({L}5:{L}10)', s['b'])
rs.write_formula(10, 5, '=IF(B11=0,"",C11/B11)', s['p']); rs.write_formula(10, 6, '=IF(B11=0,"",E11/B11)', s['p'])
rs.write('A13', 'How many customers do you want?', s['c']); rs.write('B13', 10, s['i'])
rs.write('A14', 'People to write to at your current rate', s['c']); rs.write_formula('B14', '=IF(N(E11)=0,"No sales yet",ROUNDUP(ROUND(B13/(E11/B11),6),0))', s['b'])
rs.write('A15', 'With fewer than about 30 people, treat every rate here as a rough guess.', s['n'])
rs.write('A17', 'Made by Scale & Stack: www.scaleandstack.com/find-first-customers', s['n'])
for c, w in enumerate([40, 13, 11, 11, 11, 12, 18]): rs.set_column(c, c, w)
rs.set_row(3, 34); tidy(wb); wb.close()

# ---------- 3. Idea validation ----------
wb, F, s = book('idea-validation-sheet.xlsx', '#1B3A06')
a = wb.add_worksheet('1 Decide first')
a.write('A1', 'Decide first: what would make you go on, change or stop?', s['t']); a.set_row(0, 26)
a.write('A2', 'Fill in the yellow cells before you talk to anyone. The numbers are examples, not rules. Pick your own.', s['n'])
for r, (k, v, fm) in enumerate([('Who has the problem?', 'Example: owners of small cafés with no office staff', 'i'), ('What is the problem, in their words?', 'Example: "I do my supplier orders at midnight and still forget things"', 'i'), ('What does it cost them today?', 'Example: two evenings a week', 'i'), ('How many interviews will you do?', 10, 'i'), ('Go on if this share already pays or works around it', .5, 'ip'), ('Go on if the page sign-up rate is truly at least', .03, 'ip')], 3):
    a.write(r, 0, k, s['cw']); a.write(r, 1, v, s[fm]); a.set_row(r, 32)
a.set_column(0, 0, 50); a.set_column(1, 1, 64)
b = wb.add_worksheet('2 Interviews')
b.write('A1', 'Interview notes', s['t']); b.set_row(0, 26); b.write('A2', 'Write what they did, not what they think of your idea. The first two rows are made-up examples: type over them.', s['n'])
for c, v in enumerate(['Name', 'Last time it happened', 'What they did about it', 'What it cost (time or money)', 'Already pays or works around it?', 'Problem in their own words', 'Who else should I ask?']): b.write(3, c, v, s['h'])
ex = [['Example: Rosa', 'Last Tuesday', 'Wrote orders on paper, rang two suppliers', '2 hours', 'Yes', '"I only see the gap when the milk is gone"', 'Her cousin\'s bakery'], ['Example: Karim', 'Could not remember', 'Nothing', 'Nothing', 'No', '"It\'s fine, really"', '']]
for r in range(4, 34):
    for c in range(7): b.write(r, c, ex[r - 4][c] if r - 4 < 2 else None, s['i'])
b.data_validation(4, 4, 33, 4, {'validate': 'list', 'source': ['Yes', 'No']})
for c, w in enumerate([20, 22, 32, 20, 18, 40, 24]): b.set_column(c, c, w)
b.set_row(3, 34); b.freeze_panes(4, 1); b.set_landscape(); b.fit_to_pages(1, 0)
d = wb.add_worksheet('3 Result')
d.write('A1', 'What the week showed', s['t']); d.set_row(0, 26); d.write('A2', 'Type your page visitors and sign-ups in the yellow cells. The rest fills itself.', s['n'])
rows = [('Interviews done', "=COUNTA('2 Interviews'!A5:A34)", 'num'), ('Already pay or work around it', "=COUNTIFS('2 Interviews'!A5:A34,\"<>\",'2 Interviews'!E5:E34,\"Yes\")", 'num'), ('Share', '=IF(B4=0,"",B5/B4)', 'p'), ('Your target share', "='1 Decide first'!B8", 'p'), None, ('Page visitors', 100, 'i'), ('Sign-ups or orders', 6, 'i'), ('Your rate', '=IF(N(B9)=0,"",B10/B9)', 'p'),
 ('Likely lowest true rate', '=IF(N(B9)=0,"",(B11+1.959964^2/(2*B9)-1.959964*SQRT(B11*(1-B11)/B9+1.959964^2/(4*B9^2)))/(1+1.959964^2/B9))', 'p'), ('Likely highest true rate', '=IF(N(B9)=0,"",(B11+1.959964^2/(2*B9)+1.959964*SQRT(B11*(1-B11)/B9+1.959964^2/(4*B9^2)))/(1+1.959964^2/B9))', 'p'), ('Your target rate', "='1 Decide first'!B9", 'p'), None,
 ('Problem', '=IF(B4<\'1 Decide first\'!B7,"Keep going: "&(\'1 Decide first\'!B7-B4)&" more interviews to do",IF(B6>=B7,"Strong: your target is met","Weak: your target is missed"))', 'b'),
 ('Offer', '=IF(N(B9)=0,"No visitors yet",IF(B12>=B14,"Strong: even the lowest likely rate meets your target",IF(B13<B14,"Weak: even the highest likely rate misses your target","Not clear yet: send more people to the page")))', 'b')]
for i, x in enumerate(rows):
    if x: d.write(3 + i, 0, x[0], s['c']); d.write(3 + i, 1, x[1], s[x[2]])
d.write(18, 0, 'The range is a 95% Wilson score interval. It assumes your visitors are like your real customers.', s['n']); d.write(19, 0, 'Made by Scale & Stack: www.scaleandstack.com/validate-startup-idea', s['n'])
d.set_column(0, 0, 40); d.set_column(1, 1, 56); tidy(wb); wb.close()
