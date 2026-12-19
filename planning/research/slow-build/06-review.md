# The slow build: independent review of `05-the-slow-build.md` (19 December 2026)

Private working file. Never published. An independent reviewer (Claude) wrote it. It changes no decision and no other file. Marks: [E] my estimate. ₹ lakh unless stated. Model runs: `node planning/model-v42.js` plus small scripts outside the repository.

## Summary (stands alone)

1. The model reproduces almost every figure in sections 0 and 5. I found five real mismatches and two trivial ones. None is large, but two of them make the paper sound kinder than its own model.
2. The worst: the good case does not reach ₹132 lakh in 2031 (₹111 lakh). It reaches the mark only in 2032. "Staying small roughly pays its way" holds only at US$3,500. At US$3,000 it loses ₹47 lakh over 2027 to 2032.
3. The model's dollar prices rise 6% a year at a fixed ₹88. "US$3,000" is really US$3,371 in 2030 and US$3,787 in 2032. The paper never says so. If prices rise 3% and costs 6%, the good case's 2032 falls from ₹170 to ₹96 lakh.
4. Four inputs in the good case are kinder than the lanes support. The owner funds a ₹1.2 crore refit with no least rent; 220 members; organisers who pay US$2,400 net a head; and no rooms for the voices or the founder. Corrected to my central reading [E], the good case pays ₹34 lakh in 2031 and ₹73 lakh in 2032. It needs about US$3,500 (2028 money) to reach the mark in 2032.
5. The weakest input is the "brought" gathering. Lane 2 says teachers charge their own guests US$2,000 to 2,500 a week. Lane 4 says the venue gets 30 to 45% of a leader's price. The model and gate G3 assume organisers pass on about US$2,400 to 2,500 a head.
6. The 2027 programme is sound and cheap. The founder's time and flights are understated: about 8 to 10 hours a week, plus about three weeks of leave [E], not 5 hours.
7. The gate is right in kind. G3 is hard and timed early. G5 (a written room rate) should be required, and the gate lacks a cost test, a safety test and an outcome for "ran but failed G1".
8. The paper missed one option with evidence in lane 1: a longer journey sold by partners abroad, at US$4,500 to 5,500, with the valley as its heart.
9. Scores: honesty of figures 3/5; the 2027 programme 4/5; the gate 3/5; usefulness 4/5.
10. Verdict: YES WITH CHANGES. Eleven required changes, listed in section E.

## A. Arithmetic

### A1. Hand checks (all agree with the model)

**One gathering of 14 at US$3,000, rooms bought (2028).** Revenue 14 × 3,000 × 88 × 0.94 = **34.74**. Rooms 84 head-nights × ₹11,500 × 1.18 = 11.40. Staff rooms 2 × 6 × ₹5,000 × 1.05 = 0.63. Teacher and two guides 7 days × ₹14,000 = 0.98. Table 84 × ₹600 = 0.50. Transfers 1.50. Care ₹5,000 × 14 = 0.70. Voices 1.20. Ground cost **16.91**. Keep 5% 1.74, cards 3.5% 1.22, refunds 3% 1.04, selling 12.5% 4.34: **8.34**. Cost 25.25. Gross profit **9.49 (27%)**. Correct.

**Founding gathering of 12, partner at 15%, no selling cost.** Revenue 29.78. Ground cost 15.11 × 1.15 = 17.38. Keep, cards, refunds 11.5% = 3.42. Gross profit **8.98**. Correct. Ten guests 6.65, block rate 10.73, break-even US$2,000 (gross 0.19): all correct.

**Good case.** 2031: revenue 748, gross 321, people 149, overheads 61, owner's income **111**. 2032: 936, 401, 164, 67, **170**. Correct.

**What it takes, 2030.** Rooms bought at US$3,000: 22 gatherings give 130.1, 23 give 140.8, so 23. US$4,000: 11 give 121.6, 12 give 142.2, so 12. A managed house at US$3,000: 16 give 119.3, 17 give 135.3, so 17. Correct. But at 23 gatherings the team stays at five people with ₹963 lakh of revenue: these counts are floors.

Also checked and correct: every row of 5.1, 5.2 and 5.4; capital figures; ₹5 / 18 / 36 to 48 lakh at risk; the 33% and 24% shares in 5.1; the ₹81 / 126 lakh without the circle (9.8); "−₹20 to 24 lakh a year" staying small at US$2,500 (9.1); the 72 lakh of 5.5.

### A2. Mismatches

| # | Place | Paper | Model | Note |
|---|---|---|---|---|
| 1 | §0 item 6; §2 last rows; §8 2031–32 | "Reachable by 2031 or 2032" | 2031: 111, below 132. Mark year 2032 | Overclaim |
| 2 | §0 item 9 | "−₹11 lakh to +₹28 lakh a year by 2030 to 2032" | At US$3,000: −11, −4, +4. The +28 is the US$3,500 case | Mixes two cases |
| 3 | §5.3, circle row, 2032 | 10 | 11 (10 gives 113.7) | Wrong figure |
| 4 | §5.3, managed-house rows | "A managed house" | The model's house starts October 2029 (`EARLY`); §5.2's good case starts October 2030 | Label missing |
| 5 | §5.3 last line; all dollar labels | "168 guests paying ₹3.5 lakh each" | ₹3.72 lakh: US$4,000 in 2028 money is US$4,494 in 2030 at ₹88 | `priceUp` raises the dollar price |
| 6 | §5.6 | "₹25 to 47 lakh more" | 31, 46, 25 | Trivial rounding |
| 7 | §5.2 last line | "most of 96 days" | 96 is nights; about 112 days on site | Trivial |

Also: §5.1 says lane 3's ₹17.8 lakh and the model's ₹17.4 lakh "agree". They are not like for like. Lane 3 has seven nights at 2026 prices and includes the founder's flight (₹1.2 lakh). The model has six nights at 2028 prices and neither the founder's flight nor the founder's room. Like for like, the model is about 9% higher [E]. The conclusion stands; the wording should change.

## B. The model

Effects are on the good case, owner's income 2031 / 2032 (base 111 / 170), unless stated.

**B1. Dollar prices rise 6% a year (too kind in labels, a hidden assumption).** `pp` multiplies the dollar price at fixed ₹88. That is fair in rupees only if the rupee falls about 3% a year and dollar prices rise about 3%. The paper should say so and test it. With prices up 3% a year and costs up 6%: good case 66 / 96; the middle −49 / −48; staying small −17 / −18.

**B2. Brought gatherings are priced at retail (too kind; the largest error of logic).** The model sells a brought gathering at US$3,000 and pays the organiser 15%, so it keeps about US$2,400 a head. The lanes say otherwise. Teachers charge their own guests US$2,000 to 2,500 a week, at about 50% profit (lane 2 §1, row B). The venue is 30 to 45% of a leader's price (`origin-angle/04` §2). Foreign operators spend 76% of a US$3,000 eight-night trip with local suppliers, about US$1,700 for six nights (same file, ATTA). A brought gathering of 14 at US$2,000 net leaves ₹4.9 lakh (20%), not ₹9.5 lakh. With half the gatherings brought at that price: good case 69 / 120.

**B3. The management contract (too kind).** The nightly take is not absurd. 40% of ₹11,500 for 14 heads is about ₹64,000 a house-night. A villa owner nets about 70% of a ₹75,000 to 1,00,000 list for 12 rooms under a manager (lane 3 §1). What is not believable is the rest: the owner pays a ₹1.2 crore refit, takes no least rent, and lets the business use the house for only 126 nights. Lane 3 §7 found no such contract, no refit terms and no minimum guarantee. An owner who spends ₹1.2 crore will want a floor. The paper's own 60% with ₹30 lakh least rent should be the central case: 72 / 122. On those terms the good case misses the mark in 2032.

**B4. Membership (somewhat kind).** 220 members at ₹40,000 rising 6% a year give ₹111 lakh of dues and ₹44 lakh of margin in 2032. Lane 4 §3 reads 150 to 200 members and ₹18 to 40 lakh of margin by year three to five. 220 is above the top of that range. With 150 by 2032: 102 / 156.

**B5. Rooms for the voices and the founder are missing (an omission).** The paper says voices stay two or three nights, and the founder convenes on site. The model buys two staff rooms (teacher and host). Four voices for one or two nights and the founder for six nights add about ₹1.3 to 2.2 lakh a gathering in bought rooms [E]. At ₹1.5 lakh: one gathering of 14 earns 7.99, not 9.49; good case 86 / 140; staying small −12 / −7.

**B6. The two cost corrections from lane 3 (fair).** ₹1.5 lakh for transfers is fair for 12 guests (lane 3 §6 case A: ₹1.18 lakh in 2026, plus entries). It is slightly kind for 14 to 16 guests, who arrive on separate flights (case B: ₹1.61 lakh in 2026, about ₹1.8 lakh in 2028). ₹5,000 a head is fair: case A's doctor and sundries come to about ₹4,250 a head, and lane 3 §3 makes the guest's own cover the standard. At ₹1.7 lakh: 108 / 166. Small.

**B7. Rooms (fair, with a cushion).** ₹11,500 is a blend: 60% in rooms alone at ₹13,500 and 40% as couples. Lane 3 §6's own block costing gives about ₹9,500 a guest-night before tax, rooms alone. So the base carries a cushion, and the ₹9,700 block rate is lane 3's estimate, still unquoted. One caveat: §5.6 says "rooms alone for every guest". In the model, 40% come as couples and share.

**B8. The team (thin, and the middle is partly an artefact).** Seven people can run 126 nights only with house staff or villa staff doing the service. Sixteen back-to-back weeks also need a second on-site host and someone to look after the organisers. Add about ₹25 to 30 lakh a year from 2031 [E]. The founder is on site about 112 days and does all the selling, unpaid. The middle carries a kitchen lead and a head teacher with no house to cook in. Without them it earns −19 / 13 / 36 in 2030 / 31 / 32. That is still a poor return on ₹95 lakh, but it is not a structural loss.

**B9. Other omissions** (each small alone [E]):
- The partner's insurance surcharge for foreign guests (lane 3 §6 excludes it).
- Public liability insurance.
- Withholding tax or GST on fees paid to organisers abroad (extend counsel question C3).
- Deposits of 25 to 30% on house blocks, paid months before guests pay their balances (lane 3 §1).
- The loss when a whole departure is cancelled (weather, an incident).
- The founder's flights in 2027: lane 3 puts one at ₹1.2 lakh, but `explore` holds ₹1.4 lakh for two whole visits.
- Tax: "owner's income" works as salary. Taken as a dividend, ₹132 lakh needs about ₹176 lakh before tax at 25.17%. The paper should say which.

Fairly left out: tips (guests pay them); repairs (in capex); the Mumbai evenings and the monthly hour (near zero on free tiers).

**B10. Minor.** `needed()` holds the team and overheads fixed, so its counts are floors. In 2030 the house counts for a quarter of the year, although October to December holds a large share of the season. That is harsh, and small.

**My central reading [E]** (B3 at 60% with ₹30 lakh least rent; B4 at 150 members; B5 at ₹1.5 lakh; B6 at ₹1.7 lakh): good case −19 / 34 / 73 in 2030 / 31 / 32, capital ₹100 lakh, no mark by 2032. At US$3,500: 27 / 107 / 162, mark in 2032. At US$4,000: mark in 2031. Add B2 on top and the US$3,000 good case nearly vanishes.

## C. The reasoning

**(1) Start now, small; the four things.** Well supported. Lane 1 is consistent: paid gatherings in others' places, filled by the founder's network. The letter, the hour, thirty conversations and one priced gathering are the right four. Two weaknesses:
- **Time.** Five hours a week is too low for 30 conversations, 12 letters, 10 hours, quotes, a page, a safety file and a call with each guest. That is about 350 to 450 hours, or 8 to 10 hours a week, plus the gathering and a visit as leave [E].
- **The selling window is short.** Deposits open in September and go/no-go is 15 October: six weeks, with a letter only eight months old. Lane 2 §7 expects 6 to 14 deposits, so ten is the upper middle. Open deposits through the partner from July, which needs the partner signed by June.

**(2) The five things not to start.** I agree with all five. One risk sits under "no company until the gate": the plan depends on counsel answering C1 (a partner selling as principal under the host's name). If C1 blocks, the company comes forward and so does about ₹5 to 8 lakh. Two items belong on the list: no hire, and no public Weekends (lane 4 §8).

**(3) The gate.**
- G1, G2, G6 and G7 are good tests.
- G3 is the right test, but it is set above the evidence (B2) and timed early. Organisers' calendars fill 9 to 18 months ahead, and they will want to see a gathering first (lane 2 §4). As written, only a teacher with a strong following passes it.
- G4 asks for letters of intent, which cost the buyer nothing. Ask for a held date and a signed booking form.
- G5 should be required. The paper's own reading (5.4) is that "price and room cost decide it".
- The gate tests demand but never cost. Add a test that the real ground cost came within 10% of the model, and that there was no serious incident.
- The paper defines Pass, Half and Fail, but not "it ran and G1 failed" (discounted, or under six from abroad).

A part-time founder abroad can plausibly meet G1, G2, G5, G6 and G7 in twelve months. G3 is the hard one. I put a full Pass at 20 to 30% [E].

**(4) "Not by 2030; possible by 2031–32; odds 10 to 15%."** "Not by 2030" is right and well argued. "2031–32" should read "2032": the good case pays ₹111 lakh in 2031. On my central reading the mark needs the good volumes and about US$3,500 together. Odds for the good path: 5 to 10% [E], not 10 to 15%.

**(5) "Price matters more than the house."** True in the arithmetic (23 to 12 weeks, against 23 to 17). But the price lever is limited by demand, and the house lever by its terms; neither is proven. The robust point is the one in 5.5: a written block rate is the one lever the founder can secure before any buyer exists. Also, every dollar label in this argument rises 6% a year (B1).

**(6) "The middle loses money."** Mostly fair. Part of the loss is a kitchen lead and a head teacher with no house (B8). The real lesson, which the paper draws, is that the team follows sales.

**(7) "Staying small roughly pays its way."** An overclaim. At US$3,000 it loses ₹47 lakh over 2027 to 2032 and needs ₹55 lakh. With rooms for voices (B5) it never turns positive by 2032. It pays its way at US$3,500 (−4 to +28 from 2029) or with a written block rate (−1 to +21 from 2030).

**Lanes used beyond what they support.**
- Lane 2's teacher economics are not reflected in the brought line (B2).
- Lane 3 §7 found no contract terms, yet the central good case assumes the kindest ones (B3).
- Lane 4 §3's range for the circle is exceeded (B4).
- The lane 3 cost comparison is not like for like (A2).

Lane 1 is used fairly, and lane 4's timeline evidence is reported straight.

**Too gloomy anywhere?** A little:
- The rooms carry a cushion (B7).
- The 2030 house quarter is harsh (B10).
- Nothing is credited for a December–January diaspora week sold through an alumni body at a higher price.

## D. What is missing

**D1. A longer journey sold by partners abroad.** This is the strongest option not considered, and it fits the frame.
- **The evidence.** Lane 1's pilgrimage case: US$7,450 for 14 days, sold by a magazine and meditation centres on commission, run by the founder's own Indian firm, with no place of its own in 38 years. It is the one priced anchor at about US$500 a night without a taught course.
- **The idea.** A Maharashtra journey of nine or ten nights at about US$4,500 to 5,500: the kept valley for five or six nights, plus the rock-cut caves and one night in Mumbai. The founder convenes it, partners abroad sell it, and no house is needed.
- **The cost.** Lane 3 §6 case B costs 16 guests for ten nights. It breaks even at US$2,510 and earns 35% at US$4,118.
- **Why it helps.** Each sale carries more revenue and more nights, so fewer sales reach the mark. It should be costed as a case and tested in the conversations.

**D2. A ground package for leaders, priced as leaders buy.** Lane 4 §7 and `origin-angle/04` §2 describe it. Sell a fixed six-night package at about US$1,700 to 2,000 net, and let the leader own the price. It fills weeks without the founder selling seats. Treat it as a separate, thinner line, not as "brought" at retail.

**D3. Use the founding gathering for the gate twice.** Offer two places at cost to organisers abroad. Seeing it is what lets an organiser sign for G3.

## E. Verdict

| Criterion | Score (1–5) |
|---|---|
| Honesty of the figures | 3 |
| Soundness of the 2027 programme | 4 |
| Quality of the gate | 3 |
| Usefulness to a founder deciding what to do next | 4 |

**Fit to put in front of the founder after corrections: YES WITH CHANGES.**

### Required changes

1. **§0 item 6, §2 (last two rows), §8 (2031–32).** Replace "2031 or 2032" with "2032 in the good case; ₹111 lakh in 2031 falls short".
2. **§0 item 9, §5.2, §0 item 8.** Give the stay-small range at US$3,000 (−11 / −4 / +4; ₹47 lakh lost over 2027–32). Replace "roughly pays its way" with "pays its way only at US$3,500 or with a written block rate".
3. **§5.3.** Circle row, 2032: 10 becomes 11. Label the managed-house rows "from October 2029". Add: "counts are floors: the team and overheads are held as planned".
4. **§5 opening paragraph, §5.3 last line.** State that dollar prices are in 2028 money and rise 6% a year at ₹88 (US$3,000 = US$3,371 in 2030, US$3,787 in 2032). Change "₹3.5 lakh" to "₹3.7 lakh". Add a 5.4 row: prices rising 3% a year (middle −52 / −48).
5. **Model (`gwVoices` or a new line) and §5.1.** Add rooms for the voices and the founder (about ₹1.5 lakh a gathering) and rerun every table.
6. **Model and §4 ("How it fills"), §7 G3.** Price brought gatherings as organisers buy: a net price a head, with no couples factor and no cut. Add a case at US$2,000 net. Say plainly that G3's US$2,500 is above the evidence in lane 2 and `origin-angle/04`.
7. **§0 item 6, §5.2, §5.5.** Make the house at 60% with ₹30 lakh least rent the central good case, and show the 40%, no-floor case as upside. Lane 3 §7 found no refit-funded, no-floor contract.
8. **§0 item 6, §5.2, §9 item 8.** Take membership at 150 by 2032 as central and 220 as upside (lane 4 §3). Restate the good case and the odds (5 to 10% [E]) after changes 5 to 8.
9. **§7.**
   - Make G5 required.
   - Add G8: the real ground cost came within 10% of the model, with gross profit of ₹6 lakh or more at ten guests, and no serious incident.
   - G4: change letters of intent to a held date with a signed booking form.
   - Define the outcome when the gathering ran but G1 failed.
10. **§5.1, the lane 3 comparison.** Make it like for like, or say that lane 3 includes the founder's flight and the model includes neither the flight nor the room.
11. **§6 and §2 ("Year one part-time").** Founder time becomes 8 to 10 hours a week plus about three weeks of leave [E]. Budget the 2027 flights (₹1.2 lakh each, lane 3 §6), or state that they are the founder's own.

### Suggested changes

- Add D1 (a partner-sold journey of nine or ten nights) as a costed case. Add the leaders' ground package (D2) as a separate line.
- Open deposits from July 2027. Offer two places at cost in the founding gathering to organisers abroad.
- Add "no hire" and "no public Weekends" to the things not to start. Note the C1 risk to "no company until the gate".
- Show the middle without a kitchen lead or head teacher (−19 / 13 / 36), so its loss is not overstated.
- Extend counsel question C3 to cover GST and withholding on payments to organisers abroad. Say how owner's income is taken (salary or dividend).
- In §5.6, say that 40% of gathering guests come as couples and share a room.
- Count the 2030 house by its share of the season, not a quarter of the year.
