# The slow build: second check of revision 2 (19 December 2026)

Private working file. Never published. A second, independent checker (Claude) wrote it. It checks `05-the-slow-build.md` (revision 2) and `planning/model-v42.js` (revision B) against `06-review.md`. It changes no other file. Marks: [E] my estimate. ₹ lakh unless stated.

## Summary (stands alone)

1. Every number in the tables of sections 5.1 to 5.4 matches the model exactly. My five hand checks from the code's inputs agree to the second decimal. `model-v42-outputs.md` matches a fresh run.
2. I found seven mismatches. Three matter, and all three are in the wording, not the tables. Section 0 says US$3,000 "does not pay at any size" and the mark "needs a higher price". But the paper's own §5.2 and §5.5 show a leased house reaching ₹151 lakh in 2032 at US$3,000, and ₹146 lakh in 2031 at US$3,500.
3. The code of revision B has no error of logic that moves a headline. Two quiet choices lean kind: own-list selling at 10% (revision A carried 12.5%), and twelve room-nights for the founder and the voices, fewer than §4's "two or three nights" for four voices.
4. Of the eleven required changes, ten are DONE and one is PARTLY done (no. 5, the voices' rooms). Two sentences became harsher than the model: §0 item 5 and §9 item 2.
5. Section 0 is a fair one-page statement, with one gap: it never says that a house the business leases and refits is the one route to the mark at US$3,000. The frame rules that route out, so the paper should say so outright, not leave it unsaid.
6. Verdict: FIT AFTER SMALL FIXES. Eleven fixes, listed in section E. None changes a table.

## A. Figures

### A1. Hand checks from the inputs (all agree)

**(i) Own list, 14, US$3,000, rooms bought (2028).** Revenue 14 × 3,000 × 0.94 × 88 = **34.74**. Rooms (84 + 12) × ₹11,500 × 1.18 = 13.03. Staff rooms 0.63. Teacher and guides 7 × ₹14,000 = 0.98. Table 0.50. Transfers 1.70. Care 0.70. Voices 1.20. Ground 18.74. Keep, cards, refunds and filling, 21.5% = 7.47. Gross profit **8.53 (25%)**. Rooms are 37.5% of revenue: §5.1's "about 37%" is right.

**(ii) A leader's week, 14 at US$2,000 net.** Revenue 14 × 2,000 × 88 = **24.64**. Rooms 84 × 11,500 × 1.18 = 11.40. Staff rooms 0.63. Guides only 7 × ₹6,000 = 0.42. Table 0.50. Transfers 1.70. Care 0.70. Ground 15.35. Keep, bank fees and refunds, 9% = 2.22. Gross profit **7.07 (29%)**.

**(iii) Founding gathering, 12, partner at 15%, no selling cost.** Revenue 29.78. Ground (72 + 12 room-nights) 16.94 × 1.15 = **19.48** ("₹19.5 lakh" is right). Price lines 11.5% = 3.42. Gross profit **6.87**. Break-even US$2,218 at 12 and US$2,378 at 10: "about US$2,200 and 2,400" is right.

**(iv) Good case, 2032.** Index 1.06^4 = 1.2625; wages 1.07^4 = 1.3108. Gathering and private revenue 604.6 × 1.2625 = 763.3, plus 150 members × ₹40,000 × 1.2625 = 75.7: **839.0**. Direct cost: own and body 11.2 × 15.01 × 1.2625 = 212.3; leaders 4.8 × 12.51 × 1.2625 = 75.8; private stays 59.1; price lines 135.0; members 45.4. Gross profit **311.4**. Rent paid (133.9) is above the least rent (37.9), so no top-up. People: 112 at 2028 wages × 1.3108 = 146.8, plus house staff 52.4 = **199.2** (9 FTE). Overheads 53 × 1.2625 = **66.9**. Owner's income **45.2**.

**(v) The price the good case needs.** Each extra dollar of the 2028 price adds 0.1285 in 2032 (11.2 full-price gatherings × 14 × 82.72 × 1.2625 × 0.785). (132 − 45.2) / 0.1285 = US$675, so **US$3,675** ✓. Charged in 2032: 3,675 × 1.2625 = US$4,640. For 2031 the solver gives US$4,179 ✓.

Also checked and right: every row of 5.1, 5.2, 5.3 and 5.4; the leased and no-house rows at US$3,500 (−6 / 4 / 47 / 86 / 134 and −10 / −9 / 48 / 146 / 215); §5.5's +13 / +24 and +56 / +77; ₹151 lakh and ₹1.9 crore for the lease; the good case at US$4,000 with prices rising 3% (88); the decided team at +27 to 47; ₹7 / 25 / 54 to 64 lakh at risk; 88 and 55 founder days; 224 guests, 126 nights, ₹8.4 crore; ₹3.7 lakh a head in 2030; ₹176 lakh as a dividend.

### A2. Mismatches

| # | Place | Paper | Model | Weight |
|---|---|---|---|---|
| 1 | §0 item 5 | At US$3,000 it "does not pay its owner at any size a season allows" | Good case with a leased house at US$3,000: 15 / 93 / **151** (2030 / 31 / 32); mark in 2032 (§5.5 cites the 151) | Substantive |
| 2 | §0 item 6; §2 last row; §12 row 2 | "Needs the good case and a higher price together"; "2032 at the earliest" | Leased house at US$3,500: **146 in 2031** (§5.2's own bold) | Substantive |
| 3 | §9 item 2 | "At 3%, nothing here pays" | Good case at US$4,000: 88 in 2032. Leased at US$3,500: 136, mark in 2032 | Too harsh |
| 4 | §0 item 9 | Stay small "pays its way only at US$3,500, or with a written block rate" | Only from 2031: 2 / 12 at US$3,500; 3 / 13 at the block rate; −7 and −6 in 2030 | Missing qualifier |
| 5 | §6, "two places at cost" | "Still leaves about ₹5 lakh" | 4.3 if the two pay their marginal cost; 5.4 if they pay the average. G2's floor is ₹4 lakh | Minor |
| 6 | §0 item 6 | "About US$4,650 charged in 2032" | US$4,640 (as §5.2 says) | Trivial |
| 7 | §0 item 8 | "Loses ₹17 to 48 lakh a year" | 16 to 48 (2028 is −16) | Trivial |

The tables carry no wrong figure.

## B. The code of revision B

- **Three ways to fill.** Correct. Own and body take the couples factor and a 10% cut. The leader pays net, with no couples factor, no voices, no day teacher and no extra rooms. The 10% for a body is supported (lane 4: "an organiser paid 10%"). But own-list filling also fell to 10%, and `06-review.md` A1 shows revision A at 12.5%. §12 does not list this. At 12.5%, an own-list gathering earns 7.66, not 8.53, and the good case earns 1 / 38 in 2031 / 32, not 7 / 45. Revision A is not in git, so I could not confirm the old value.
- **Extra room-nights.** Correctly added to head-nights, to the house share and to the rent paid. Twelve covers the founder (6) and voices for 1.5 nights each. §4 says voices stay "two or three nights", which means at least 8, so 14 in all. At 14 the good case earns 42 in 2032; at 18, 36. The extras' meals are not costed (₹0.07 lakh, negligible). A leader's week still buys two staff rooms but gives the leader no free room. These roughly offset.
- **The house in its opening year.** 40% of departures but a quarter-year of staff and least rent. That is defensible: the departures follow the season, the costs follow the calendar. The least-rent top-up compares rent before tax and adds tax on the gap. Correct.
- **Journey.** Only the six valley nights sit in the house, in both the direct cost and the rent paid. Correct. The 5% keep falls on the whole ten-night price, Mumbai included: slightly harsh, small.
- **Membership.** Dues rise with prices; 60% to serve; no keep or refunds. Correct.
- **Founder's days.** 7 a gathering, 2 a leader's week, 11 a journey, none for private stays. Correct as coded. Private stays at zero is light [E].
- **`needed()`.** It sets one year's gatherings and 14 heads and holds the team. Correct; the counts are floors, as §5.3 says.
- **2027.** `explore` holds two visits (₹1.4 lakh), but §6 plans one (₹0.7 lakh). A ₹0.7 lakh cushion.

None of these moves a headline in the tables. The selling cost and the voices' nights together could take the good case's 2032 from 45 to about 35 [E].

## C. The eleven required changes

| # | Change | Status | Where |
|---|---|---|---|
| 1 | 2032, not 2031 | DONE | §0 item 6, §2, §8. But see A2 #2: the lease row breaks "at the earliest" |
| 2 | Stay small at US$3,000; drop "roughly pays its way" | DONE | §0 item 9, §5.2, §12. The sum over 2027–32 (−74) is not stated |
| 3 | §5.3 circle row, house label, floors | DONE | Circle row removed; "from October 2029"; floors note |
| 4 | 2028 money, ₹3.7 lakh, a 3% row | DONE | Opening note, §5 note, §5.3, §5.4 (−62 / −71) |
| 5 | Rooms for voices and founder | PARTLY | 12 room-nights in the model and §5.6; fewer than §4's "two or three nights" implies |
| 6 | Leaders priced net; a US$2,000 case; say G3 is above evidence | DONE | Model, §4, §5.1, §5.4, G5. US$1,700 also shown |
| 7 | House at 60% with ₹30 lakh least rent central | DONE | §5.2, §5.5; 40% as upside |
| 8 | 150 members central; restated odds | DONE | §5.2, §9 item 9; odds 5% and 5 to 10% |
| 9 | Gate: block rate required, cost test, held date, "ran short" | DONE | §7 G2, G3, G5, G7, outcomes. Profit floor ₹4 lakh, not ₹6: fair under revision B |
| 10 | Lane 3 comparison like for like | DONE | §5.1: "the model is the higher by about a tenth" (19.5 / 17.8 = +9.6%) |
| 11 | Founder's hours, leave and flights | DONE | §2, §6, `explore` |

All the suggested changes are also made: journey, leaders' package, July deposits, two places at cost, no hire, no public Weekends, the C1 risk, the middle without kitchen and teacher, C3 extended, salary or dividend, couples, the house's season share.

**Over-corrected.** §0 item 5 and §9 item 2 are harsher than the model (A2 #1, #3). Transfers at ₹1.7 lakh for every gathering are slightly harsh for 12 guests (the review called ₹1.5 lakh fair). The 2027 cushion is small.

**New kindness, unannounced.** Own-list selling at 10% (B, first point).

## D. Is section 0 fair?

Mostly yes. It states the model's central results plainly: ₹45 lakh in 2032, about US$3,700 needed, mark no earlier than 2032, staying small costs money. The 2027 programme and the gate are summarised straight.

Sentences that could mislead a careful founder:
- **Item 5**, "at any size a season allows". True only if the business never takes a lease. The founder may later read §5.5 and wonder why the lease was left out of the answer.
- **Item 6**, "the mark needs the good case and a higher price together". There is a second route: the business leases and refits a house itself, with ₹1.3 to 1.9 crore at risk and no such lease found (lane 3 §7). The frame excludes it. Section 0 should say so, not leave it unsaid.
- **Item 9**, "it pays its way only at US$3,500, or with a written block rate". It does so only from 2031, and only by ₹2 to 15 lakh.

## E. Verdict

**FIT AFTER SMALL FIXES.**

1. §0 item 5, first sentence: "At US$3,000 a head, this does not pay its owner at any size a season allows, unless the business leases and refits a house itself, which the frame rules out (section 5.5)."
2. §0 item 6, add after "Not in 2030.": "The one other route is a house the business leases and refits for ₹1.2 crore: ₹151 lakh in 2032 at US$3,000, or ₹146 lakh in 2031 at US$3,500, with ₹1.3 to 1.9 crore at risk. No such lease was found (lane 3 §7)."
3. §2 last row and §12 row 2: "2032 at the earliest" becomes "2032 at the earliest without a large investment; 2031 only with a leased house the business refits".
4. §9 item 2: "At 3%, nothing here pays" becomes "At 3%, the good case loses ₹26 lakh in 2032 and, even at US$4,000, pays ₹88 lakh."
5. §0 item 9: "It pays its way only at US$3,500, or with a written block rate" becomes "It pays its way only from 2031, and only at US$3,500 or with a written block rate (₹2 to 15 lakh a year)". Add: "₹74 lakh lost over 2027 to 2032 at US$3,000."
6. §6, "Two of the twelve places": "about ₹5 lakh" becomes "₹4.3 to 5.4 lakh, by how 'at cost' is set; close to G2's floor of ₹4 lakh".
7. §0 item 6: "about US$4,650" becomes "about US$4,640".
8. §0 item 8: "₹17 to 48 lakh" becomes "₹16 to 48 lakh".
9. §5.1, under the first table: add "The house rows leave out the house staff (₹40 lakh a year at 2028 wages) and, for the lease, the ₹1.2 crore refit."
10. §12 and §5.6: state that own-list filling is costed at 10% of revenue (revision A: 12.5%). At 12.5% the good case earns ₹38 lakh in 2032, not ₹45 lakh. Either restore 12.5% or list the change.
11. §4 ("The voices are guests in the house for two or three nights") and §5.6: make them agree. Either "one or two nights", or raise `gwExtraRooms` to 14 and rerun (good case 2032: ₹42 lakh).
