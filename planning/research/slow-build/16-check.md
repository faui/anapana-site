# Slow build 16: check of 13-the-direction.md, revision 3 (19 December 2026)

Private working file. Never published. An independent check. It changes no decision and no file but this one. Money in ₹ lakh. Model: `model-v42.js`; a fresh `--md` run is identical to `model-v42-outputs.md`.

**Verdict: fit after small fixes.** Every table cell matches the model. Six small points in prose. All fourteen required fixes and all six optional ones are made.

## Job 1. Figures

**What agrees.** Every cell of §0 point 4 (all seven rows, capital included), §5.1, §5.2 (all 22 rows), §5.3 (all 14 rows), §5.4 (all 29 rows), §5.5 and §5.6. The weeks and room rates in §5.2 (9 / 12.5 / 15 weeks at ₹8,700 / 8,625 / 8,250; 13 / 17.5 / 20.5 at ₹8,550 / 7,875 / 7,500), which also follow the straight line by hand. Founder days 40 / 86 / 125 and 46. Staff 1.3 / 4 / 7. §3.2: fee 49 against a team gap of 55 (111 less 56) at middle; fee 55 to 68 against 66 to 69 (164 less 95, 180 less 114) at high. §2.1 step table: 3.2 (11.70 less 8.53), 0.7 and 1.4. ₹50 and ₹60 lakh (8 × 84 × 7,500, then × 1.18). ₹8.6 and ₹5.8 lakh a licensee, five leave 29. Company stays 1.4 / 2.9 / 4.4 and ₹48,000. §5.5 prices and room rates.
**Prose arithmetic that holds.** "Leads by ₹13 lakh" (96 less 83) and "trails by ₹8 lakh" (104 less 96). "About ₹13 lakh" one gathering fewer (30 to 17; 83 to 70). Handler "₹16 to 21" (46 less 30; 104 less 83). "Twice that" (61 less 30 = 31; 125 less 83 = 42; near enough). "₹54 lakh if run to 2032" (5 + 8 + 9 + 10 + 11 + 11). "Lose ₹8 to 11 a year". "₹14.4 lakh and keeps ₹5.8 lakh" (12 × 1.2; 40% = 5.76). "₹1.42 lakh" (1.2 × 1.18). ₹20.4 lakh (12 × 1.7). ₹115 lakh (48 + 30 + 37). Smaller office "₹13 lakh" (43 less 30; 96 less 83). Chair cost 58% (30 + 15 + 5 + 3 + 5). Round 1 at 60% volume, 77 to 85. Voices ₹1.8 lakh (6 × 30,000). G3 at ₹9,700 gives −1; G8 at 20% gives 14.

**Mismatches (6, all small, all in prose).**

| # | Paper's line | Paper says | Model says |
|---|---|---|---|
| 1 | §2.1, first caution | Two unfilled weeks "cost ₹15 to 20 lakh" | 19 to 21 (middle 2031 and 2032: 21, 20; high 2030 to 2032: 19 each). Say "about ₹20 lakh" |
| 2 | §5.2, reading 1 | A team pays ₹30 lakh "after three losing years" | It loses four years: −9 / −24 / −20 / −6 in 2028 to 2031 |
| 3 | §5.3, reading 5 | "About 46 days in the valley ... by 2031" | 46 is the 2032 figure |
| 4 | §0 point 8 | "₹20 to 55 lakh at risk on the way" | Not traceable. At risk by end 2029 in the middle and circle cases is 18 to 34 (49 with our own team). Capital is 27 to 54. Name which is meant |
| 5 | §10, FINA-15 row | Founding dues "would offset about half of the ₹7 lakh" | Ten at ₹60,000 is ₹6 lakh gross, most of ₹7 lakh; at 60% cost to serve ₹2.4 lakh is kept, about a third. Say which |
| 6 | §0 point 4, first note | The second column is "a team of our own, rooms at list price" | True for middle and high. The low row's −9 is the thin company with rooms at list (round 1's "stay small" was thin too). Say so for the low row |

Not traceable in the saved tables, not counted: §2.1 "little below 15 weeks; nothing below 26" for a managed house (carried from earlier revisions); §1 "₹12 to 43 lakh" share and §5.3 "about 50 guests" (accepted by `15`).

## Job 2. The review's fixes

| Fix | Status | Evidence |
|---|---|---|
| 1. Room thresholds; "one gathering fewer" row; model rule | Done | Model now blends by weeks (`roomAuto` straight line); §5.2 explains; §5.4 row; §0 note |
| 2. Circle on tested terms, with a lead; beside 23 / 60 / 65; rename "corrected" | Done | §0 table rows 4 to 6; §5.3 rows; "revision D's terms" used, "corrected" gone |
| 3. §6 founding circle (money or pledge, 5 to 9, consent, stranger test, ₹1.2 lakh, cost to serve, who pays) | Done | §6 "One earlier test". Consent is put as the founder's private matter, kept out of the register |
| 4. G3, G8 tightened; G9 a gate | Done | §6 gate: ₹9,000; 15% or 25%; G9 a gate for the circle as engine |
| 5. Four sentences in §0 | Done | §0.6 "may pay"; §0.5 "if a written rate near ₹8,700"; §0.10 "costs little beyond"; "if it is paid" |
| 6. Founder days | Done | §0.9 "40 to 125 days"; private stays now count two days in the model (`pvFounderDays`) |
| 7. Odds 3 to 6%; middle ₹20 to 65 | Done | §0.7, §0.8, §5.7 |
| 8. §4 difference 1, conditional odds, three failure points, capital 18 | Done | §4 "Weight, not presence"; strategist's odds; three new bullets; "18 on revision D's terms" |
| 9. Low row capital 64; readings 1 and 4 | Done | §5.3 table and readings 1, 4 |
| 10. 5% line about ₹1 lakh | Done | §2.1 third caution |
| 11. Column head; note on circle's range | Done | §0 table head; last note |
| 12. §9 on B5 and B1; model private-stay days | Done | §9 third bullet; model line 139 |
| 13. Houses within 30 minutes | Done | §2.1 fourth caution; §6 "The house and the valley"; §8.13 |
| 14. No yearly company agreement | Done | §0.6; §2.3 last finding and verdict table |

Worth doing: all six done. §5.4 has both harsh-side rows (61 / 125; 43 / 96), the ₹20 lakh lead row (24 / 77), the licence row labelled against lane `09`, §5.3 reading 6 on the combined row, reading 7 on GST on dues, and the handler named an upside in §0, §5.2 and §8.4.

## Job 3. Consistency

- **§0 against §5, §6 and §10.** Agrees on every figure, the odds (45%, 30%, 15 to 20%, about 5%), the days, the gate and the advance of ₹1.8 lakh. One softness: §0.10 counts "a dated pledge" without the §6 rule that only pledges paid within 30 days of the route opening count. Add "paid within 30 days".
- **Stale figures.** None survive. "₹34 lakh" and "5 to 8%" appear only where revision 3 says what it changed. No 50 / 38 / 83, "one in twelve", "35 to 65", "45 to 80 days" or stepped "₹8,100 from twelve". Every ₹8,100 is the sixteen-week point of the line.
- **Is §0 stronger than §5?** No, apart from mismatch 4. §0 shows the tested circle beside ₹1.7 lakh, names the room rate and the partner's fee as unquoted, gives the one-gathering-fewer cost and calls the handler an upside. "Cuts the capital at risk by half or more" holds (234 to 52; 111 to 38; 95 to 40).

**Fixes still needed:** the six mismatches above, and "paid within 30 days" in §0.10.
