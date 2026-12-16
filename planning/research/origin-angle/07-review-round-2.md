# The rooted-origin angle: independent review, round 2 (16 December 2026)

Private working file. Never published. Checked: `05-evaluation.md` (revision 2) and `planning/model-v41.js` (revision B), against `06-review.md`, `00-brief.md`, `03-sahyadri-roots.md` (addendum) and the decision register. I wrote none of these files and changed none. Marks: [V] read at source today, [S] secondary, [E] my estimate. "Model" = a run of the unchanged model; "my run" = the same code with inputs I state (scripts in the session scratchpad, not kept).

## Summary in ten lines

1. The revision is faithful. Fourteen of the sixteen changes are done, two are partly done. One was declined (deposit), with a reason that only partly holds.
2. No arithmetic error. Every rupee figure in sections 0, 6 and 7 matches a model run. `model-v41-outputs.md` matches `--md` byte for byte.
3. The code is sound. GST on rooms, the keep's floor, refunds, the partner's share, the minimum rent, separate price and cost growth and the night count all do what the paper says.
4. The rented good case now loses ₹25 lakh in 2032. That is honest, and if anything slightly kind (whole-house purchase not costed, GST on overheads ignored).
5. The one paying case, the leased house (₹81 lakh), rests on four inputs nobody has checked: rent at 20% of room value, 70% of nights in the house, ₹40 lakh of staff, ₹2,200 a night for food. Each moves 2032 by ₹20–65 lakh.
6. Section 0 now tells the truth in its first two lines. But it still sells the Bhimashankar root while section 9 says do not host there.
7. The keep is much better. It still misses two legal points: the village body may need GST registration, and FCRA may treat the company itself as a foreign source.
8. The capacity claim (180–192 nights) is a judgement, not a finding. The author's own December (26 nights) implies more room. The real limit is weekends and seasons.
9. The recommendation is right. It needs a sharper pass and a parallel test of the house, which is free.
10. Scores average 2.7. The idea as a business model: NO (as an engine). The paper: NEEDS CHANGES (minor; eleven listed).

## A. The sixteen required changes

| # | Change | Status | Where, and comment |
|---|---|---|---|
| 1 | Cost private stays as sold | Partly | `roomPv` 11,500; ₹13,500 shown (§6.1, §6.2); margin line now "15–35%" (§4 row 10). But one group at a time means buying the whole house. The model pays only for occupied beds. At ₹13,000 / ₹15,000 a head-night the rented good case falls by 27 / 62 (my run). |
| 2 | GST route and price paid | Done | §6.1; model `gstRooms`; step-zero offers say "plus GST" / "plus tax" (§8). Gap: on the 5% route, GST on overheads and coaches cannot be reclaimed either (about ₹10 lakh in 2032 [E]). |
| 3 | Restore decided people | Done | Model `centre.teacher` full-time, `kitchen` from mid-2029, `partnerShare` 0.10; matches TEAM-04 [V register]. |
| 4 | "What must be true" in one year's money, 2032 prices, 3% case | Done | §6.1 (₹12.27 lakh; US$3,787), §6.5 items 6–7 in 2028 wages, SLOW cases in §6.4. |
| 5 | Delete or prove the two teaching sentences | Done | Withdrawn, §6.7. |
| 6 | Withdraw "capacity is not the limit"; calendar | Partly | Withdrawn (§6.5 item 8); calendar in §6.6. The cap of 180–192 nights is asserted, not shown (section C). |
| 7 | Rewrite the valley section | Done | §9: sanctuary, eco-sensitive zone, Scheduled Area and s.36A, s.29, Malin, groves that bar women, the temple month; the house chooses the valley. |
| 8 | Redesign the keep | Done, two gaps | §5: floor and share, bodies and who each leaves out, the company holds and pays within 30 days, foreign-gift line, three tax questions. Gaps in section C. |
| 9 | Harden step zero | Partly; one item declined | Thirty conversations, last price asked first, rooms alone, dry table, facilitator (§8). Declined: deposit. See below. |
| 10 | Remove the continuity sentence; Buddhist voices | Done | §0 no longer has it; §3 "Who tells the story". |
| 11 | Flag decisions broken | Done | §10: STRA-17, STRA-09, TEAM-04, TEAM-05, PROD-31, CAMP-07, STRA-22. |
| 12 | Correct the facts | Done | Levy "since about 1998–2000" (§2); "116 nominated, 28 answered, 4" (§4 row 7); "of six compared" (§1); Goa anchor as it is (§6.2); `03` addendum holds the date as a reading and the record-office line [V file]. |
| 13 | Cacao founders on staff pay; "sacred" not on the page | Done | §0, §1. |
| 14 | Missing risks | Done | §11 items 2, 3, 4, 13. |
| 15 | Small figures | Done | Superseded by the re-run; seller ₹45 lakh; `houseMin` 30; the Weekend "earns nothing … before its own advertising". |
| 16 | Patron; forts and Warkari | Done | §4 rows 5, 6, 13; patrons in §8. The patron is not in the model (acceptable). |

**The declined deposit.** The reason ("no company and no licensed partner exists before mid-2027, so nobody can lawfully take one") holds for money. It does not hold for commitment. A signed letter of intent can name the price with tax, the dates, the deposit and the day it falls due, signed by the person who holds the budget. That costs the buyer something (a signature with authority) and is lawful today. A "written date" is a courtesy, as the first review said of "two name a month". Two more faults: (a) the pass is 3 of 10 forums, but the stop rule fires only if *no* forum names a date and *no* organiser returns names. One or two dates is neither pass nor stop. (b) Answers from the founder's own circle and from strangers are not kept apart.

## B. The model, revision B

**(1) Code.** No error found.
- GST on rooms: `rooms × (1 + 0.18)` on partner rooms; staff rooms at 5%; house rent at 18%. ROUTE18 sets all three to 0. Correct for the stated routes.
- Keep floor: one floor across all valleys (`keep < floor`), not per valley. Harmless with one valley; kind in the three-valley cases.
- Refunds: 3% of revenue, no cost saved. Slightly harsh. The keep is also charged on refunded revenue (tiny).
- Partner's share: 10% of operating profit in any year it is positive, before capex and tax. A cash proxy for equity; fair.
- Minimum rent: `houseDue` vs `houseRentPaid` (rent before GST), top-up with 18%. Binds in 2030 (₹4.9 lakh) and 2031 (₹8.1 lakh); not in 2032 (rent ₹40.5 lakh vs minimum ₹37.9 lakh).
- Prices (`priceUp`) and costs (`costUp`, `wageUp`) are separate; dollar prices follow `priceUp`. SLOW changes prices only. Correct.
- Nights: `n × nights` over every line in the first valley. It counts valley nights, labelled "house". With `houseShare` 0.7, 30% of guest-nights sit outside the house, so a group is split across two properties. That contradicts "the house to themselves".

**(2) Hand checks (2028 prices unless stated).**
- *Private stay, ₹9.72 lakh.* Rooms 33 × 11,500 × 1.18 = 4,47,810. Staff rooms 2 × 3 × 5,000 × 1.05 = 31,500. Teacher and guides 4 × 14,000 = 56,000. Table 19,800. Coach 35,000. Per guest 27,500. Keep, fees, refunds 9% = 87,480. Cost 7,05,090. Profit 2,66,910 (27.5%). Rooms 46%. **Matches** (2.67, 27%, 46%).
- *Week from abroad.* Price 3,000 × 88 × 0.89 × 16 = 37,59,360. Rooms 96 × 11,500 × 1.18 = 13,02,720. Staff rooms 63,000. Teacher and guides 7 × 14,000 = 98,000. Table 57,600. Travel 2,50,000. Per head 1,28,000. Voices 60,000. Keep, fees, refunds 11.5% = 4,32,326. Cost 23,91,646. Profit 13,67,714 (36.4%). **Matches** (13.68, 36%). The yield 0.89 = (0.6 + 0.4 × 0.85) × 0.95; checks.
- *2032, good case with a leased house* (prices ×1.2625, wages ×1.3108, share in house 0.7). Revenue: private 36 × 9.72 = 349.9; abroad 6 × 37.59 = 225.6; rains 4 × 10.8 = 43.2; Weekends 6 × 3.6 = 21.6; total 640.3 × 1.2625 = **808.3**. Direct per departure: private 3,95,606 (house nights at 0.2 × 11,500 × 1.18 + 2,200 = 4,914); abroad 13,33,537; rains 5,23,364; Weekend 2,34,172; all departures 324.98. Percent costs 80.69 (private 9%, abroad 11.5%, open 10%). Direct 405.67. **Gross profit 402.7**. People: centre 81 + valley team 30 + house 40 = 151 × 1.3108 = **197.9**. Overheads: fixed 63 × 1.2625 = 79.5; open media 6.5; selling 4% of 726.5 = 29.1; **115.1**. Operating 89.6; **partner's share 9.0**; before founder pay **80.6**. All **match** §6.3.

**(3) Figures in sections 0, 6 and 7.** I re-ran every case the paper names that `model-v41-outputs.md` does not show (the house case by year; house at 3%, with no weeks from abroad, at a ₹50 lakh minimum, with half the weeks, at US$2,500; the ±10% and lag deltas; the 36 / 52 / 75 and 51 groups; ₹11.9 lakh). **No mismatch.** Two wording points only: §6.5 item 7 "or 36 groups at ₹11.9 lakh" is with the leased house, and should say so. §7 "about 42 sales" counts a week from abroad as one sale; §5 says it is sixteen through an organiser.

**(4) Inputs still kind, now harsh, or double-counted (effect on 2032, good case with a leased house, ₹ lakh, my runs).**

| Input | Direction | 2032 |
|---|---|---|
| Day teacher paid on every departure *and* a full-time head teacher | Double count; "small" is wrong: ₹23 lakh of day-teacher pay in 2032 | +10 to +21 |
| Selling at 4% also on weeks from abroad, whose organiser's 10% is already in `abYield` | Partly double | about +11 |
| Only 70% of guest-nights in the house (`houseShare`) | Harsh, and unexplained in the paper | +64 at 100% |
| The 5% GST route as base | Fair as a base. But the 18% route is not a free +21: buyers who cannot claim credit (forums, families, most staff-leisure spend [E]) pay 12% more | +21, really a price rise |
| House staff ₹40 lakh / food and power ₹2,200 a night / rent 20% of room value | Unchecked; lean | −24 at 60 / −22 at 3,500 / −22 at 30% |
| No upkeep fund on a ₹1.2 crore refit; no lease term stated | Kind | −5 to −10 [E] |
| GST on overheads and coaches not reclaimable on the 5% route | Kind | about −10 [E] |
| Whole house bought for one group (rented cases) | Kind | −27 to −62 in the rented good case |
| Cost of capital; founder's unpaid years | Stated as "not in" (§6.1) | — |

Net: the rented case is about right, perhaps ₹20–40 lakh kind. The house case could read anywhere from about ₹30 lakh to ₹1.4 crore on the same volume [E]. The paper presents ₹81 lakh as if it were firm.

## C. New claims in revision 2

- **"Three searches now reach the same wall."** Overreach in two ways. v3.5 has beds of its own (the basecamp) and earns ₹5.79 crore EBITDA on paper; it fails the founder's test on daily operations, not on income. And the three models share cost bases (rooms, wages from v3.5) and untested volumes. They are one set of guesses run three times, not three findings. Say: "On shared, untested inputs, none of the three passes."
- **"The model that earns most on paper is the one with its own beds."** True on paper, and lesson 4 again. But within v4.1 it follows mechanically from `houseRent` 0.2: a house guest-night costs ₹4,914 against ₹13,570 rented. No rent has been quoted. It is a hypothesis to test (CAMP-07), not a result.
- **The calendar (§6.6).** Every column sums: 36, 6, 4, 6, 180 nights [checked]. But "180–192 is what one house holds" is a judgement. December at 26 nights and January at 24 show the house can run hotter; six months at that rate plus a modest rains season gives about 225. Two firmer limits are missing: weekends (October–March has about 26; 36 private stays and 6 Weekends cannot all fall on them, and forums like weekends [E]), and changeover days. Weeks from abroad in July and August sit in the heaviest rain, and §11 item 8 says the diaspora comes in December and January for family and weddings.
- **The keep (§5).** "The company pays the body" solves the guest-to-body foreign-gift problem. It does not settle FCRA if more than half the company's shares are held by a foreign citizen or a foreign company: the company may then itself be a "foreign source" [E; ask counsel]. If the keep is paid under contract for access and services, it is not a gift, but then a body receiving ₹40 lakh a year may cross the ₹20 lakh GST threshold and charge 18%, which on the 5% route is another cost (about ₹7 lakh in 2032) [E; ask counsel]. The floor (₹3 lakh, rising with costs, promised for a term in §11 item 11) is sensible. The "set yearly sum" above which money goes to a lasting fund is not set.
- **The cost of the pattern.** The keep is ₹40 lakh of the ₹81 lakh in 2032. Printed on top, as at the Moroccan house, the house case reads ₹1.17 crore (my run). "Keep the pattern" is the right call, but the paper should give its price.
- **The valley (§9).** Honest and good. But section 0 still describes the root as "a forest valley … with sacred groves, a river's source, an old paved pass and a monsoon table cooked by named women's groups". That is Bhimashankar. In Mulshi or Maval, the documented women's groups, the NGO record and the titles are not there. The differentiation claimed in §0 weakens exactly where a lawful house exists.
- **Who tells the caves' story (§3).** The right line: a historian reads, Buddhist scholars are invited and paid, no rains retreat is sold to companies, the practice claims no link. One gap: nobody from that community is among the step-zero conversations. Ask before designing their evening.

## D. Honesty and tone

Section 0 now opens "Yes" and then "No". The founder's example is shown to fail the founder's test. The table leads with losses. That is the truth, told early.

Still dressed up: "cheap, true and hard for an estate to say" (an estate can print a levy too; and it is not cheap: ₹40 lakh a year). The §0 root paragraph (above). "The best case here is small" without saying the house inputs are unchecked.

Too gloomy? I tested whether the losses come from a team sized for scale. They do not. A lean team (the operating partner, a part-time accountant, one coordinator, one lead, ₹21 lakh of overheads) at likely demand and the price to test still loses about ₹43 lakh in 2032 (my run). The unit margin of 27% is the problem, not the team. The paper is not too gloomy.

On the founder's test: pay, no; daily operations, yes on paper with one person as the single point of failure; strategy, no: the founder's work is selling 36 groups and six organisers a year. §7 says this plainly.

## E. The recommendation

Right in substance. Keep the job: yes. No more modelling until buyers speak: yes. Keep the pattern: yes, with its price stated. Four changes:

1. **Test the house in parallel, for free.** The only paying case is the house. Three written lease or whole-house quotes (rent, term, minimum, upkeep, rooms) by 28 February, outside sanctuaries and eco-sensitive zones, on leasable land. This is CAMP-07; its "on hold" should lift for quotes alone.
2. **A pass that costs the buyer something.** A signed letter of intent at ₹9.72 lakh plus GST, with dates and a deposit due on contract, from someone who holds the budget. Count strangers and the founder's circle separately. Define the middle: 1–2 letters means one more month, not a pass.
3. **Lead with the patron.** It is the only answer to the missing re-order. Six conversations, not three.
4. **Write down now what each answer means for STRA-27.** Going rate near Lonavala prices: choose (e). Letters at the price plus a lease that keeps the house margin above 45%: (b) with (d). Letters but no house: neither; stop group-led models.

## F. Scores

| | Criterion | Round 1 | Round 2 | Why |
|---|---|---|---|---|
| A | Differentiation | 3 | 3 | True; but the strongest root is in the valley that cannot be used, and nothing stops a copy. |
| B | Fit with what the founder wants | 3 | 3 | Travel, not school or farm; but the founder becomes a full-time seller. |
| C | Honesty of the paper | 4 | 4 | Now leads with the truth; loses a point for the §0 root and an unexamined house case. |
| D | Unit economics | 2 | 2 | 27% on the engine in rented rooms; 50% only in a house no one has quoted. |
| E | The founder's test | 2 | 2 | Pays ₹62 lakh (2028 wages) only with a house, 36 groups and six dollar weeks; likely demand loses even lean. |
| F | Proof today | 1 | 1 | Nothing new: no buyer, village, officer or owner asked. |
| G | Downside | 4 | 4 | Step zero is free and has a stop rule; the stop rule is loose. |
| | **Average** | 2.7 | **2.7** | |

**Verdict on the idea as a business model: NO** as an income engine, on this evidence (the paper agrees). The pattern stays a candidate feature of whichever model is adopted, NOT YET until a buyer signs and a house is quoted.

**Verdict on the paper: NEEDS CHANGES** (minor; none changes the conclusion).

1. Show the house case's sensitivity to rent, `houseShare`, staff, food and upkeep, and say its ₹81 lakh is a hypothesis resting on unquoted inputs.
2. Rewrite the §0 root paragraph so it does not sell Bhimashankar while §9 rules it out; say what survives in Mulshi or Maval.
3. Fix the step-zero pass: a signed letter of intent with price, dates and deposit terms; strangers counted apart; the 1–2 case defined; the stop rule aligned with the pass.
4. Add to the keep: GST registration of the body; FCRA if the company is foreign-held; the "set sum" for the lasting fund; and the pattern's cost (₹40 lakh of ₹81 lakh; ₹1.17 crore if printed on top).
5. Rephrase "three searches reach the same wall" and "the model with beds earns most" as findings on shared, untested inputs.
6. State that the 18% route raises the price by 12% for buyers who cannot claim credit.
7. Call the capacity figure a judgement; add the weekend and changeover limits; move the July and August weeks from abroad or justify them.
8. Correct the teacher double count to "up to ₹21 lakh in 2032" and note the selling double count on weeks from abroad (about ₹11 lakh).
9. Note the uncosted items: whole-house purchase in rented cases, GST on overheads, house upkeep.
10. Add one conversation with a Buddhist scholar or body to step zero.
11. Small: "36 groups at ₹11.9 lakh" is with the house; "42 sales" is 36 groups and six organisers of about sixteen sales each.
