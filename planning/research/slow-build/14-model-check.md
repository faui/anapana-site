# Slow build 14: check of model v4.2 revision C and of the figures in 13-the-direction.md (19 December 2026)

Private working file. Never published. An independent check. It changes no decision and no file but this one.

## Verdict

**Fit after fixes.** The arithmetic is right: revision B prints unchanged, all six hand checks agree, and almost every figure in the paper matches the model.
What matters most: (1) the season's allotment at ₹7,500 is used where the paper's own proof rule says it should not be (middle demand in 2030), and its guaranteed weeks carry no cost; (2) the reading under table 4.3 credits the room rate with ₹71 lakh when it carries all of the ₹113 lakh gain, and calls the house a cost when, against rooms at list, it was a gain.
(3) Several inputs of the thin cases are kind. Set to fairer values together, HIGH thin staged 2032 falls from 158 to about 101 (about 81 with an operations lead) and MIDDLE from 89 to about 66. No thin case then reaches the mark by 2032.

## A. Revision B unchanged

Fresh run of `node planning/model-v42.js --md` against the revision B baseline (`diff`):
- Line 1 differs: "revision B" became "revision C".
- Lines 128 to 208 are added: the section "ROUND 2 (revision C)" and its four tables, plus two lines of text.
- Nothing else differs. Every revision B table prints the same, figure for figure.
- The saved file `planning/model-v42-outputs.md` is identical to the fresh run.

The journey change (nights away from the valley at ₹11,500) cannot show in revision B: there the valley rate is also ₹11,500, so the blended rate is the same.

## B. The new code

No arithmetic error found. Checked and fine:
- The keep (5%) is on every new departure line (`accountStay` goes through the same line loop) and on named support. Licence income carries no keep, which is fair: the licensee runs in its own house.
- Inflation: `sponsor` and `licFee` rise with the price index, `roomByYear` with the cost index, the second convener with wages. Consistent with revision B.
- GST: all new prices are net. Rooms in company stays carry 18% like every other line. Sponsorship at 18% is outside the price, as the research says.
- Year indices: `roomByYear`, `ground` and `regTrain` use the calendar year `i`; volumes, `sponsor` and `licN` use the lagged year `a`. STAGED = [2027 11,500; 2028 8,700; 2029 8,700; 2030 on 7,500], as its comment says.
- `THIN` replaces the whole team: no manager, no kitchen lead, no head teacher, so the day teacher is paid on every departure but a leader's week. `regTrain` is zero. No house is inherited. `setup` (₹8 lakh in 2028) stays. The OWN cases keep revision B's team, registration and ground fee to 2029, as they should.
- The `roomByYear` override reassigns `o` inside the loop after `oo` is made. Rooms still come out right, because `directCost` reads the room from the line, built from the new `o`.
- The partner's fee multiplies the whole of `directCost`: rooms, voices and transfers as well as the ground. So the paper's "15% of the ground cost" is in fact 15% of everything bought.

Findings, in order of weight:

| # | Place | Finding | Effect on 2032 (MID / HIGH, staged) | Fix |
|---|---|---|---|---|
| B1 | `STAGED`; `runModel` | The allotment's guaranteed weeks carry no cost and nothing checks that the weeks are filled. The research rate of ₹7,500 is for a season of 20 weeks (1,680 head-nights, file 10 §ii). Week-equivalents used (a gathering or journey = 1, a 3-night stay = 0.5): MID 9 / 12.5 / 15 in 2030 to 2032; HIGH 13 / 18 / 21.5. Only HIGH in 2032 fills a season | Rate ₹8,100 where the season is not full: −13 / −19. Allotment for MID from 2031, as the proof rule requires: MID 2030 falls from 30 to 17; 2032 unchanged | Add a `guarantee` input (weeks a year) and charge the shortfall: (guaranteed weeks − week-equivalents used) × 84 head-nights × rate × 1.18 × cost index. For T_MID use `roomByYear: [11500, 8700, 8700, 8700, 7500, 7500]` |
| B2 | `ground`, `directCost` | No GST on the partner's fee. On the 5% tour route the business cannot reclaim the 18% on the partner's invoice. Inherited from revision B, but there the fee ran two years; in the thin case it runs every year | −7 / −11 | Add `gstGround: 0.18` and multiply the fee part by it; or mark it for counsel next to C6 |
| B3 | `runModel`, line 228 | `roomByYear` follows the calendar year, so in "Everything a year late" the allotment arrives in 2030 though the volumes that justify it arrive in 2031 | That row is kind; MID 2030 −24 would be worse | Index `roomByYear` with `a`, or shift STAGED by a year in that row |
| B4 | `RESORT5` | 5% GST holds only for a room billed at ₹7,500 or less in nominal rupees. The model inflates the rate 6% a year, so by 2031 to 2032 the room share of a ₹7,500 head-night is near or over the line. It also applies 5% to the journeys' Mumbai nights at ₹11,500 | The "2031 in a resort" reading is kind | Apply 5% only while the inflated room share is under ₹7,500; keep 18% on `jrRoomOut` |
| B5 | `privateStay`, `accountStay`, licence | Founder days: private stays count 0 (inherited); a company stay counts 1; the licence's twelve founder-days a licensee are not counted. No money effect | Days, not money | Give `privateStay` `founderDays: 2`; set `acFounderDays` to 2 or 3; add 12 × `licN` to `days` |
| B6 | `houseMinManaged: 15` case | The kinder house floor applies from the opening year; file 10 says from year two | Small, 2030 only | Floor 0 in the opening year |
| B7 | `journey()` | The blended room rate also sets the rent in house cases, so rent is charged on Mumbai nights | Small, house cases with journeys only | Use `gwRoom` for the house share |
| B8 | `licFee` | 6% on 4 × 12 × US$3,000 leaves out the couples factor (0.94): ₹8.6 lakh, not ₹9.1 | Under ₹1 lakh a licensee | Optional |

## C. Six hand checks

Done in python from BASE and the case overrides, not with the model's functions. 2028 prices unless stated.

1. **Gathering of 14, own list, US$3,000, rooms ₹8,700.** Revenue 14 × 3,000 × 0.94 × 88 = ₹34.74 lakh. Head-nights 14 × 6 + 12 = 96; rooms 96 × 8,700 × 1.18 = 9.86. Staff rooms 2 × 6 × 5,000 × 1.05 = 0.63. Day teacher and guides 7 × 14,000 = 0.98. Table 84 × 600 = 0.50. Transfers 1.70; per head 0.70; voices 1.20. Revenue-linked (keep 5%, cards 3.5%, refunds 3%, filling 10% = 21.5%) 7.47. Cost 23.04, gross profit **11.70**. Model 11.70. Agrees.
2. **The same with the partner at 15%.** Direct part 15.57 × 1.15 = 17.90, plus 7.47 = 25.37; gross profit **9.37**. Model 9.37. Agrees.
3. **Company stay, 12 × 3 at ₹35,000, rooms ₹11,500.** Revenue 12.60. Head-nights 36 + 4 = 40; rooms 40 × 11,500 × 1.18 = 5.43. Staff rooms 0.32; teacher and guides 4 × 14,000 = 0.56; table 0.22; coach 0.35; per guest 0.30; voices 0.60. Revenue-linked 13% = 1.64. Cost 9.41, gross profit **3.19**. Model 3.19. Agrees.
4. **The same, rooms ₹8,700.** Rooms 4.11; cost 8.09; gross profit **4.51**. Model 4.51. Agrees.
5. **Named support of ₹8 lakh.** 8 × (1 − 0.25 serve − 0.05 keep) = **₹5.6 lakh**. Model 5.6. Agrees.
6. **MIDDLE thin, rooms ₹8,700, 2030.** Cost and price index 1.1236, wage index 1.1449, partner 15%. Departures: 5 gatherings of 13 (2 own, 1.5 body, 1.5 leader), 3 private stays, 1 journey (room (6 × 8,700 + 4 × 11,500) / 10 = 9,820), 3 company stays, support ₹5 lakh × 1.1236. Revenue 308.7; direct cost 229.0; gross profit 79.7. People (8 × 1 + 12 × 0.5 + 7 × 0.25) × 1.1449 = 18.0. Overheads (8 + 8 + 16 + 6 + 2) × 1.1236 = 44.9. Owner's income **16.7**. Model prints 17 (16.73). Agrees.

## D. The paper's figures against the model

Checked every model figure in sections 0, 2, 3, 4, 6 and 7. These agree: table 0.3 figures and capitals; 0.4 (29 / 87 / 119 / 158); 0.7 (50 to 90, 55 to 72 days); the keep "₹15 to 46 lakh" (15.4 MID 2030, 46.4 HIGH 2032); 2.1 (11.70 against 8.53; a further 1.36); 2.2 (₹9.1 and ₹6.1 lakh; five about ₹30 lakh); 2.3 company stays (3.19, 4.51, 5.08); section 3 partner's fee (40.3 MID, 61.0 HIGH in 2032) and team gap (111 − 36 = 75; 147 − 85 = 62); all of tables 4.1, 4.2, 4.3 and 4.4; the founding gathering (6.87, 8.92, 10.06 computed); staff 1.25 / 3 / 6; HIGH 2032: 196 abroad, 129 nights, 111 days, revenue 1,003; at risk 7; 16.7 to 21.8; 16.7 to 31.1 (round 1: 7, 25, 54 to 64); every cell of table 4.5 (solved: US$4,138 / 3,239 / 2,676; 4,926 / 4,058 / 3,557; 6,062 / 4,636 / 3,672; rooms ₹4,320 / 6,859 / 8,308); 7.4 (62); 7.8 (55 to 72; 92 to 111).

Mismatches:

| # | Where | Paper says | Model says | Fix |
|---|---|---|---|---|
| D1 | §4.4, last reading | "A team at that volume lost ₹77 to 82 lakh a year in round 1" | −77 / −85 / −82 (2030 to 2032) | "₹77 to 85 lakh" |
| D2 | §4.3, reading | "Of the ₹113 lakh gained, ₹71 lakh comes from a room rate nobody has quoted" | The ₹9,700 of step 2 is unquoted too. Round 1's good case with no house and rooms at list pays 21 (2032), so step 2 is −24 for dropping the house and +48 for ₹9,700. Unquoted room rates carry 48 + 32 + 39 = ₹119 lakh, more than the whole gain | "All of the gain, and more, comes from room rates nobody has quoted" |
| D3 | §4.3, reading | "The house of round 1 was a cost, not a gain" | Against rooms at list the house was a gain of ₹24 lakh (45 against 21). It is a cost only against rooms at ₹9,700 | "The house was worth less than a block rate of ₹9,700, if one can be had" |
| D4 | §0.3, §4.2, §4.4, §4.5 (MIDDLE 2030) | MIDDLE thin staged 2030 = 30; price needed in 2030 US$6,075 | The allotment from 2030 breaks the paper's own rule (§2.1, §3: twelve weeks on deposit). MIDDLE 2030 has 6 week-long departures, about 9 week-equivalents. With the allotment from 2031: 17 / 51 / 89 | Use the allotment from 2031 at middle demand, or say the 2030 figure assumes the rule is waived |
| D5 | §0.6 | The mark comes in 2031 "only at about US$3,250 a head, or in a resort that bills rooms at 5% tax" | Table 4.4 also reaches 2031 with company stays at ₹40,000 (132 in 2031) | Add "or with company stays at ₹40,000" |
| D6 | §0.3 note | "a room rate of ₹8,700 ... falling to ₹7,500 for a season from 2030" | The Low row is at a flat ₹8,700 (0 / 11 / 24). Low with the allotment would be 7 / 21 / 36 | Say the Low row keeps ₹8,700 because low demand never fills a season |
| D7 | §4.2, reading 1 | "ties at high" | Own team 169 against thin 158 in 2032; own team in a kinder managed house 181 | "the own team leads by ₹11 lakh in 2032 at high demand, on about the same capital" |
| D8 | §4.2 table | "High, our own team in a managed house (owner 40%, least ₹15 lakh)" | The case also buys other rooms at ₹8,700, and applies the floor from the opening year | Add "other rooms at ₹8,700" |

Research quotes ([V], [S], [E]). Checked against files 09, 10 and 11: the villa terms, 30% of gross, 85 to 100% and 30 to 45%, 24%, 10% EBITDA, ₹3.4 lakh and ₹5.0 to 5.9 lakh, the 5% GST line, the central rates and ranges, 15 and 26 weeks, the 25% licence, 7 to 10%, the yoga sequence case, ₹70,000 to 1 lakh, ₹3,000 to 15,000, 40 to 50 forums, US$130 to 235, ₹25 or 50 lakh, ₹5 to 15 lakh, and the account table prices. All faithful, except:

- **R1, §2.3 table, owner-led company "5 companies, 10 to 12 stays".** File 11 gives 1 to 2 stays a company, and its book C has 5 × 2 = 10. The HIGH case uses 12. Write "about 10" and set `V_HIGH.acN` 2032 to 10 (see E).
- **R2, §0.5 "The mark would need about thirty company stays a year".** File 11 says thirty at ₹40,000, after a team of ₹50 to 80 lakh. Add "at ₹40,000".
- **R3, §2.1 "eight at ₹7,500 put about ₹50 lakh at risk".** Faithful to file 10, but it is 8 × 84 × 7,500 before GST at 2028 prices. With 18% GST it is about ₹60 lakh, and about ₹67 lakh at 2030 prices. Same in §7.6.
- **R4, §2.3 "A named supporter: yes, from about 2030".** `V_HIGH.sponsor` has ₹5 lakh in 2029. No effect after 2029; set it to 0.

## E. Inputs that are too kind or too harsh

Each tested alone on the central thin cases (rooms ₹8,700, then ₹7,500 from 2030). Owner's income 2032, MIDDLE / HIGH. Base 89 / 158.

Kind:

| # | Input | Why | Fairer value | 2032 MID / HIGH |
|---|---|---|---|---|
| E1 | No operations lead in the thin team | Someone must manage the partner, the house, the hosts, the valley's hosts and the ledger across 20 to 29 departures. Without one it is the founder, which undoes end 4 | ₹15 lakh a year from 2030 | 69 / 138 |
| E2 | The allotment at ₹7,500 with fewer than 20 weeks used, and no cost for unfilled guaranteed weeks (B1) | The research rate is for a full season | ₹8,100 where the season is not full | 75 / 139 |
| E3 | Every gathering full at 14 from 2031 (HIGH) and in 2032 (MIDDLE) | The house holds 14; a full house every week for two years is the top of the range | 13 a gathering | 77 / 144 |
| E4 | Second convener at ₹18 lakh | A convener whom guests paying US$3,000 accept is a senior person. ₹18 lakh is a junior wage in Mumbai | ₹25 to 30 lakh | 89 / 142 (at ₹30) |
| E5 | Twelve company stays in 2032 (HIGH) | File 11: 1 to 2 stays a company; five companies give 10 | 10 | 89 / 147 |
| E6 | Filling cost of company stays 4% | Each stay is a founder sale to a chief executive, with hosted visits and proposals. Gatherings carry 10% | 8 to 10% | 83 / 147 (at 10%) |
| E7 | No GST on the partner's fee (B2) | On the 5% route the 18% on its invoice is a cost | 18% on the fee | 82 / 147 |
| E8 | Named support of ₹15 lakh, rising 6% a year (HIGH) | ₹15 lakh is the top of file 11's range for a new series; with inflation it is ₹18.9 lakh in 2032, above the range | ₹8 lakh | 89 / 152 |

Together (E3 to E8, with the partner's fee at 17.7%, filling at 8%, the convener at ₹25 lakh): **MIDDLE 25 / 43 / 66 in 2030 to 2032, HIGH 71 / 75 / 101**. Add E1 at half time in 2030 and full from 2031: HIGH 62 / 57 / 81. E2 would lower both further. The mark is not reached by 2032 in either.

Tested and not kind:
- One host per departure (2 FTE at HIGH): 29 departures need about 174 host-days on site, inside 2 FTE. Tight with coordination. Half a host more costs about 5 lakh (83 / 153).
- Guest relations at 2 FTE for 196 guests from abroad (about four a week): enough. At MIDDLE, 0.5 FTE in 2030 for 79 guests from abroad is thin, but small in money.
- Founder's days: no money effect (B5). A company stay at 1 day is low; 3 days lifts HIGH 2032 from 111 to 135 days.
- Named support of ₹8 lakh at MIDDLE sits in the middle of file 11's range. Fair.

Harsh:
- **The partner's fee on rooms.** The business contracts the house itself (§3, §6), yet the 15% is charged on rooms, voices and transfers too. On the non-room costs only: 114 / 196. The truth is likely between: say so in §4.
- **Overheads of a thin company.** `admin` runs to ₹22 lakh and `mkt` to ₹10 lakh in 2032, revision B's figures for a team of seven. At ₹12 lakh of admin: 101 / 171.
- **Every guest in a room alone.** Couples pay 94% of the price, but every head is costed as a full head-night of rooms. Inherited from revision B; mildly harsh.

Net reading: the two harsh items roughly offset the kind ones at the top (the partner's fee on rooms is the largest single input either way), but the kind ones bear on the years when the company is youngest, and the harsh ones depend on terms nobody has quoted. The paper's own ask stands: the partner's fee, its base, and the room rate should come in writing in 2027.

## Fixes required before the paper is relied on

1. `13-the-direction.md` §4.3 reading: replace the ₹71 lakh sentence and the house sentence (D2, D3).
2. `13-the-direction.md` §0.3, §4.2, §4.4, §4.5: put MIDDLE 2030 on the allotment from 2031 (17, not 30), or state the waiver (D4). In `model-v42.js`, `T_MID` cases at the staged rate: `roomByYear: [11500, 8700, 8700, 8700, 7500, 7500]`.
3. `13-the-direction.md` §4.4 last reading "77 to 85" (D1); §0.6 add company stays at ₹40,000 (D5); §0.3 note on the Low row (D6); §4.2 reading 1 and table label (D7, D8); §2.3 "about 10" stays and §0.5 "at ₹40,000" (R1, R2); §2.1 and §7.6 the ₹50 lakh before GST (R3).
4. `model-v42.js`: cost the allotment's shortfall (B1); add GST on the partner's fee, or flag it for counsel (B2); tie `roomByYear` to the lagged year in the "year late" row (B3); limit `RESORT5` to rooms under the nominal ₹7,500 (B4); set `V_HIGH.sponsor[2]` to 0 and `V_HIGH.acN[5]` to 10 (R4, R1).
5. Add one row to table 4.4: "Fairer inputs together (E3 to E8)": 25 / 43 / 66 and 71 / 75 / 101, and an operations lead as its own row (E1).
