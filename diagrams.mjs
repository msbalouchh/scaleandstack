// Diagrams used inside articles with  :::diagram name  /  caption  /  :::
// They are HTML, not pictures: the text is real text, so it scales on phones and screen readers can read it.
// Colours come from the topic (--bg, --fg). Screens drawn here are simplified drawings, never screenshots: say so in the caption.
const e = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const hd = t => `<span class="dgh">${t}</span>`;
// small spreadsheet. mark = { 'row,col': class } for single cells, cols = { col: class } for whole columns
const sheet = (rows, cols = {}, mark = {}) => `<table class="ss"><thead><tr><td></td>${rows[0].map((_, c) => `<td>${'ABCDEFG'[c]}</td>`).join('')}</tr></thead><tbody>${rows.map((r, i) => `<tr><td>${i + 1}</td>${r.map((v, c) => `<td class="${i ? '' : 'hd '}${mark[i + ',' + c] || (i ? cols[c] || '' : '')}">${e(v)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const PROD = [['Code', 'Product', 'Price'], ['A101', 'Desk lamp', 25], ['A102', 'Office chair', 120], ['A103', 'Standing desk', 340]];

const D = {
  'chrome-steps': () => `<ol class="dg3 num">
<li>${hd('Open the menu')}<div class="win"><div class="wb"><i></i><i></i><i></i><span class="url">Address bar</span><b class="hot">⋮</b></div><div class="wc"></div></div><span>Three dots, top right</span></li>
<li>${hd('Help, then About')}<div class="win"><ul class="menu"><li>New tab</li><li>Settings</li><li class="hot">Help ›</li><li class="sub hot">About Google Chrome</li></ul></div><span>Near the bottom of the menu</span></li>
<li>${hd('Relaunch')}<div class="win"><div class="wc about"><strong>About Chrome</strong><span>Version 159.0.8154.112</span><b class="hot">Relaunch</b></div></div><span>Then check the number again</span></li></ol>`,

  'chrome-version': () => `<div class="ver"><div class="vr"><span>You need</span><b>159</b><b>0</b><b>8154</b><b class="good">112</b></div><div class="vr"><span>You have</span><b>159</b><b>0</b><b>8154</b><b class="bad">90</b></div><div class="vr res"><span></span><i>same</i><i>same</i><i>same</i><i>lower</i></div></div><p class="dgr">90 is lower than 112, so this Chrome still needs the update.</p>`,

  'lookup-how': () => `<div class="dg2"><div>${hd('VLOOKUP')}${sheet(PROD, { 0: 'find', 2: 'ret' }, { '2,0': 'find on', '2,2': 'ret on' })}<p>Searches the <mark class="find">first column</mark>, then counts across: 1, 2, <mark class="ret">3</mark>.</p></div><div>${hd('XLOOKUP')}${sheet(PROD, { 0: 'find', 2: 'ret' }, { '2,0': 'find on', '2,2': 'ret on' })}<p>You name <mark class="find">the column to search</mark> and <mark class="ret">the column to return</mark>. No counting.</p></div></div>
<div class="dgsep">Now someone adds a Colour column</div>
<div class="dg2"><div>${hd('VLOOKUP')}${sheet([['Code', 'Product', 'Colour', 'Price'], ['A101', 'Desk lamp', 'White', 25], ['A102', 'Office chair', 'Black', 120]], { 0: 'find', 2: 'badc' }, { '2,0': 'find on', '2,2': 'badc on' })}<p>Column 3 is now Colour. The answer is <strong>Black</strong>, not 120.</p></div><div>${hd('XLOOKUP')}${sheet([['Code', 'Product', 'Colour', 'Price'], ['A101', 'Desk lamp', 'White', 25], ['A102', 'Office chair', 'Black', 120]], { 0: 'find', 3: 'ret' }, { '2,0': 'find on', '2,3': 'ret on' })}<p>The formula moves with the Price column. The answer is still <strong>120</strong>.</p></div></div>`,

  'lookup-trap': () => { const S = [['Name', 'Score'], ['Zoe', 10], ['Adam', 20], ['Maya', 30], ['Ben', 40], ['Lena', 50]]; return `<div class="dg2"><div>${hd('Without FALSE')}<code class="fx">=VLOOKUP("Zoe",A2:B6,2)</code>${sheet(S, {}, { '1,0': 'find on', '5,1': 'badc on' })}<p>Answer: <strong>50</strong>. That is Lena’s score, and there is no error to warn you.</p></div><div>${hd('With FALSE')}<code class="fx">=VLOOKUP("Zoe",A2:B6,2,FALSE)</code>${sheet(S, {}, { '1,0': 'find on', '1,1': 'ret on' })}<p>Answer: <strong>10</strong>. Correct.</p></div></div>`; },

  'offer': () => `<p class="offer">I help <b>small cafés</b> get <b>more Google reviews</b> without <b>awkward asking</b>, for <b>a fixed monthly fee</b>.</p><ul class="olabel"><li><strong>Who</strong> one kind of customer</li><li><strong>Result</strong> what changes for them</li><li><strong>Pain</strong> what they avoid</li><li><strong>Price</strong> so nobody has to ask</li></ul>`,

  'funnel': () => `<ol class="fun">${[[50, 'people you wrote to'], [20, 'replied'], [8, 'had a real talk'], [4, 'bought']].map(([n, t]) => `<li><span><strong>${n}</strong> ${t}</span><span class="fb" style="width:${n * 2}%"></span></li>`).join('')}</ol><p class="dgr">4 of 50 bought, so 8 in every 100. For 10 customers at that rate: 10 ÷ 0.08 = <strong>125 people</strong>.</p>`,

  'follow-up': () => `<ol class="dg3 days"><li>${hd('Day 0')}<span>Write a personal message with one question.</span></li><li>${hd('Day 4')}<span>No reply? Send one short reminder with something useful.</span></li><li>${hd('Day 10')}<span>Still nothing? Close politely, and stop.</span></li></ol>`,

  'week': () => `<ol class="wk">${[['1', 'Problem', 'a'], ['2', 'People', 'a'], ['3', 'Talk', 'a'], ['4', 'Talk', 'a'], ['5', 'Page', 'b'], ['6', 'Visitors', 'b'], ['7', 'Decide', 'c']].map(([n, t, k]) => `<li class="${k}"><b>Day ${n}</b><span>${t}</span></li>`).join('')}</ol><ul class="wkl"><li class="a">Is the problem real?</li><li class="b">Will they act?</li><li class="c">Go, change or stop</li></ul>`,

  'ranges': () => `<div class="rng">${[[50, 3, 2.1, 16.2], [100, 6, 2.8, 12.5], [200, 12, 3.5, 10.2], [500, 30, 4.2, 8.4]].map(([v, s, a, b]) => `<div class="rr"><span><strong>${v} visitors</strong> ${s} sign-ups</span><div class="tr"><i style="left:${a * 5}%;width:${Math.round((b - a) * 50) / 10}%"></i><b style="left:30%"></b></div><em>${a}% to ${b}%</em></div>`).join('')}<div class="rr ax"><span></span><div class="tr"><u style="left:0">0%</u><u style="left:50%">10%</u><u style="left:100%">20%</u></div><em></em></div></div>`,

  'decide': () => `<ol class="flow"><li><div class="q">Do most people describe the problem without your help?</div><div class="n"><b>No</b> Stop, or pick different people</div></li><li><div class="q">Do they already spend time or money on it?</div><div class="n"><b>No</b> The problem is real but not urgent. Look for a sharper one</div></li><li><div class="q">Did enough visitors act on your page, even at the low end of the range?</div><div class="n"><b>No</b> Change the promise, the price or the customer, and test again</div></li><li class="end"><div class="q">Yes to all three: sell it by hand to a few customers first</div></li></ol>`,

  'adobe-switch': () => `<div class="dg2"><div>${hd('The box to clear')}<div class="win pref"><div class="wb"><i></i><i></i><i></i><span class="url">Preferences</span></div><div class="wc"><strong>Generative AI</strong><span class="cb"><b class="box"></b>Enable generative AI features</span></div></div><p>Empty box = off. It is ticked when you first install the app.</p></div><div>${hd('Four places to check')}<ul class="four"><li><strong>Photoshop desktop</strong> version 28.1 or later</li><li><strong>Photoshop web</strong> in App settings</li><li><strong>Lightroom desktop</strong> version 10.1 or later, then restart</li><li><strong>Lightroom Classic</strong> version 16.1 or later</li></ul><p>Changing it in Lightroom desktop does not change Lightroom Classic, web, mobile or iPad.</p></div></div>`,

  'adobe-files': () => `<ol class="dg3"><li>${hd('New edits')}<span class="st ok">Stopped</span><span>Adobe’s generative tools no longer run.</span></li><li>${hd('Old edits')}<span class="st no">Still there</span><span>They stay in the photo and in every export.</span></li><li>${hd('The AI label')}<span class="st no">Still there</span><span>Information already saved in the file is not removed.</span></li></ol>`,
};
export const diagram = name => { if (!D[name]) throw new Error('Unknown diagram: ' + name); return D[name](); };
