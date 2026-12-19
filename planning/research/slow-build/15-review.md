# Slow build 15: independent review of 13-the-direction.md, revision 2 (19 December 2026)

Private working file. Never published. An independent review by a sceptical operator and investor. It changes no decision and no file but this one. Money in ₹ lakh unless stated. Model: `model-v42.js`, revision D; a fresh `--md` run is identical to `model-v42-outputs.md`.

## Verdict: fit after fixes

The arithmetic is sound and the paper is more honest than most. Almost every model figure matches. But three things matter.

1. **The central figures sit on cliff edges, and the circle's central case is kinder than its own test.** The room rule gives the better rate to every week once a threshold is crossed. High demand in 2032 has 20.5 week-equivalents against a threshold of 20; middle demand in 2031 has 12.5 against 12. One gathering fewer takes high 2032 from 83 to 54, and middle 2031 from 15 to −5. The circle's central case uses dues of ₹1.7 lakh while the 30 June test asks ₹1.2 lakh, a 50% cost to serve with chairs on 30%, and no operations lead. At ₹1.2 lakh and 60% it pays 9 / 39 / 43 in 2030 to 2032; add a lead at ₹15 lakh and it pays 0 / 21 / 23.
2. **The 30 June test is weaker than the strategist's and has gaps.** It counts written promises from friends, not money. It has no rule for five to nine. It drops the strategist's employer consent and stranger test without saying so. A pass supports ₹1.2 lakh, not the ₹1.7 lakh in the central case. Two gate marks (G3 at ₹10,000, G8 at 20%) pass terms on which middle demand loses money or pays ₹17 lakh.
3. **The summary leans in four sentences** (job 4), and the odds of the mark rise from round 1's 5% to 5 to 8% with no new evidence of demand.

## Job 1. Figures

**Method.** Every model figure in sections 0, 2, 3, 5 and 6 was checked against the fresh run, and some against `runModel` directly.

**What agrees.** Every cell of tables 5.1, 5.2, 5.4, 5.5 and 5.6. Table 5.3 except one cell. Section 0, point 4: every round 2 figure and capital. Section 2: 11.70 against 8.53; 0.68 and 1.36; ₹50 and ₹60 lakh (8 × 84 × 7,500, then × 1.18); two unfilled weeks ₹15 to 20 lakh (model −19 to −21 in 2031 to 2032); ₹8.6 and ₹5.8 lakh a licensee; 1.38 / 2.87 / 4.36; ₹48,000. Section 3: the partner's fee 48 (middle) and 56 to 68 (high) against a team gap of 55 and 66 to 69. Section 5: at risk 7; 18 to 22; 18 to 34; round 1's 7, 25, 54 to 64; days 28 / 78 / 119; 186 guests, 937 revenue, 123 nights, 7 staff, keep ₹43 lakh; keep ₹12 to 43 lakh across cases; 50 guests from abroad in the circle; 46 days; ₹115 lakh of unquoted room gains. Round 1's US$3,675 matches `05` §5.

**Mismatches (7).**

| # | Paper's line | Paper says | Model says |
|---|---|---|---|
| 1 | §5.3, Low row, capital column | "24 at risk by 2029" | Capital needed 64. It loses every year to 2032, about ₹54 lakh in all |
| 2 | §2.1, third caution | The 5% line is "worth about ₹1 to 2 lakh a gathering" | About ₹0.9 to 1.1 lakh (14.00 against 13.06 at ₹7,500; 96 head-nights × ₹8,700 × 13% = 1.09 at ₹8,700) |
| 3 | §0, point 9 | "About 45 to 80 days a year in the valley" | 28 (low) to 119 (high, 2032). Private stays still count zero days |
| 4 | §0, point 4, column "Round 1's structure, 2032" | −9 / −31 / 14 | These are round 1's structure on round 2's demand and terms. Round 1 itself printed −5 (stay small), −17 (middle), 45 (good) |
| 5 | §0, point 4, note under table | The circle's range is "rooms at list against rooms at a written week's rate" | The upper end also adds the tax on the partner's fee. Rooms alone would show a larger gap |
| 6 | §4, note under table | "The figures in this table are the strategist's own" | Capital "18 to 22" includes revision D's 18. The strategist gave 21.5 |
| 7 | §9 | "Revision D takes all of them" | B5 is partly done (private stays still count no founder days). B1 is done as one sensitivity row, not as an automatic shortfall charge |

**Revision D against 14-model-check.md, "Fixes required".**

| Fix | Status |
|---|---|
| 1. D2 and D3 (§4.3 reading on room gains and the house) | Done (§5.6 reading) |
| 2. D4 (middle 2030 off the season rate) | Done, by the room rule: middle 2030 is 2, at ₹8,700 |
| 3. D1, D5, D6, D8, R1, R2, R3 | Done. D5 is overtaken: ₹40,000 company stays no longer reach the mark |
| 3. D7 (own team leads at high demand) | Partly. §5.2 reading 2 says "about the same". The own team leads thin-on-everything by ₹13 lakh in 2032 and trails the handler reading by ₹8 lakh. Say both |
| 4. B1 (cost the allotment's shortfall) | Partly. The rate now follows weeks taken; a shortfall is charged only in one row ("two guaranteed weeks unfilled"), not in the central cases |
| 4. B2 (tax on the partner's fee) | Done (`gstGround` 0.18 in every round 2 case) |
| 4. B3 (lagged room rate in "a year late") | Done in effect: `roomAuto` reads lagged volumes. `roomByYear` is still calendar-indexed but used only in revision C comparison rows |
| 4. B4 (5% line in nominal rupees; 18% on Mumbai nights) | Done |
| 4. R4 and R1 in the model | Done (`sponsor[2]` 0; `acN[5]` 10) |
| 5. Fairer inputs row; operations lead row | Done: fairer inputs are now the central case; "No operations lead" is its own row |
| B5 (founder days) | Partly: company stays 2 days and licences 12 done; private stays still 0 |
| B6, B7 | Not done, and said so in §9. Fair: one comparison row each |
| B8 | Done (₹8.6 lakh) |

**Two hand checks (from the inputs, not the functions).**

1. Gathering of 13, rooms ₹8,700, partner 15% with 18% tax. Revenue 13 × 3,000 × 0.94 × 88 = ₹32.26 lakh. Head-nights 13 × 6 + 12 = 90; rooms 90 × 8,700 × 1.18 = 9.24. Staff rooms 2 × 6 × 5,000 × 1.05 = 0.63. Day teacher and guides 7 × 14,000 = 0.98. Table 78 × 600 = 0.47. Transfers 1.70; per head 13 × 5,000 = 0.65; voices 1.20. Sum 14.87; × (1 + 0.15 × 1.18) = 17.50. Revenue-linked 21.5% (keep 5, cards 3.5, refunds 3, filling 10) = 6.94. Cost 24.44. **Gross profit 7.83.** Agrees.
2. Company stay, 12 × 3 nights at ₹35,000, rooms ₹8,700, partner 15% with tax, 8% to sell. Revenue 12.60. Head-nights 36 + 4 = 40; rooms 40 × 8,700 × 1.18 = 4.11. Staff rooms 2 × 3 × 5,000 × 1.05 = 0.32. Day 4 × 14,000 = 0.56. Table 0.22; coach 0.35; per guest 0.30; voices 0.60. Sum 6.45; × 1.177 = 7.59. Revenue-linked 17% (keep 5, fees 1, refunds 3, selling 8) = 2.14. Cost 9.73. **Gross profit 2.87.** Agrees.

## Job 2. Fair use of the inputs

**The lanes.** Facts from 09, 10 and 11 are quoted faithfully. Four points are bent or missing.
- **Overstated.** §0 point 6: "Owner-led companies pay ₹30,000 to 40,000 a head a night to an unknown host [E]." Lane 11 lists this as its first "least sure of". Every price it found near that level carries a name; the one unnamed executive retreat was ₹12,500 a head-night. §8.7 says this; §0 does not.
- **Kinder than the lane.** §5.4's licence row (three houses by 2032, +₹21 lakh at middle demand). Lane 09 gives about 15% odds of any licence income by 2032. Label the row as above the lane.
- **Left out.** Lane 10's fourth "least sure of": whether an owner-run resort of this standard exists within 30 minutes of the chosen valley. The kept valley needs one named valley; the house search (Karjat or Maval, whoever quotes) could pull the week elsewhere.
- **Left out.** Lane 11: no yearly agreement or retainer with one host was found; companies buy per engagement. The table's "5 companies, about 10 stays" is a book of repeat sales, not accounts.

**The strategist (12).** The shape, the diagnosis, the ten shapes and the two desks are reported fairly and credited. Section 4's table copies the strategist's figures correctly (but see mismatch 6). What a reader deciding on this would miss:
- **The employer.** The strategist made "the employer's consent in writing" a proof of stage 0, and "whether the employer and status abroad allow dues" a point that "gates everything". The paper never mentions the employer.
- **Paid, not promised.** The strategist's test is ten people who pay ₹60,000. The paper's is ten who commit in writing.
- **The stranger test** (each member brings a guest to a paid evening; count who asks to join a second circle) is dropped without a word. It is the only cheap test of whether demand goes beyond the founder's address book, which decides whether there can be four circles.
- **The conditional odds.** Ten pay: the mark by 2032 about 15%, ₹40 lakh about 40%. Fewer than five: 2%. These show what the 30 June test is worth, and the paper omits them.
- **"Why it may fail" is short of three of the strategist's doubts:** renewal is unknown; members may come to the valley once, not every year; a good chair may not work for 30%.

**The three differences.**
- *Keep the gathering for guests abroad "not as an afterthought".* Misstated. The strategist kept the founding gathering ("Keep") and two or three open weeks a year in the central case. "It is where the price evidence is strongest" is asserted; the lanes say every price near US$3,000 carries a name. The real difference is weight, and it should be said that way.
- *Keep the paid test of words.* Reasoned only by the founder's wish. The strategist's reason (cold advertisements read words, not demand) is not answered on its merits. Acceptable, since it costs about ₹1.1 lakh, but say what it can read.
- *Keep two conversations with bodies abroad.* Reasoned, briefly: they cost nothing while people are in India. Fair.

## Job 3. Is the direction sound?

**Coherent, or stapled?** Coherent in principle, if the valley week is the circle's product and the open gatherings stay a test. The circle sells in Mumbai to peers; gatherings sell abroad to strangers. Those are two sales motions and two calendars, and the founder is the seller of both. The paper half-admits this: three of five rows in §0's table and all of §5.2 are gathering cases. Say plainly that the gathering line is kept to learn the price, and grows only if January 2028 fills at the standing price. Two joins are weak. The members' week is sold near cost (about 12%), so the valley adds identity, not income, to the circle. And the borrowed house may not be in the kept valley (job 2).

**Too kind.**
- **The room thresholds.** The better rate applies to every week once 12 or 20 are reached, and the central cases sit just over the line (see verdict). In practice an owner gives ₹8,100 for a committed twelve weeks, and the shortfall risk then sits with us. The ₹8,100 itself has no source; it is worth ₹11 to 14 lakh a year at middle demand in 2031 to 2032.
- **The dues.** ₹1.7 lakh is a blend that needs about half the members abroad at US$2,500, for a circle that meets on Mumbai afternoons. The test asks ₹1.2 lakh. Dues also rise 6% a year, to ₹2.14 lakh by 2032, for a convener with no name.
- **The cost to serve.** For a chaired circle: chair 30%, voices about 15% (ten at ₹30,000 on ₹20.4 lakh), keep 5%, cards 3%, a room and food for ten afternoons about 5%. That is near 58% before recruiting and renewals. Founder-chaired circles are near 30%. With two of four chaired, 50% is the floor, not the middle. Use 55 to 60%.
- **The circle's team.** One coordinator at ₹10 lakh, half a host and half a guest desk for 48 members, 40 afternoons, about 20 recruits a year and 8 departures. No one manages the partner, so the founder does. The paper insists on an operations lead for the thin gathering company; the same logic applies here.
- **The handler reading.** Plausible as an upside, not as half of a range. It makes the company the principal in the monsoon hills, with the liability, insurance and registration that brings, from 2030. Only ₹2 to 4 lakh a year of registration and training is added.
- **The operations lead at ₹15 lakh.** A person who holds a partner and an owner to STRA-16 for 27 departures is nearer ₹20 lakh. Small (high 2032: 83 to 77).
- **"The circle is what pays" (§5.3 reading 1).** The no-circle row keeps the members' weeks at the members' near-cost price. The reading shows the assumed dues margin, not evidence.

**Too harsh** (and the paper says so for most). Admin of ₹22 lakh in 2032 for a thin company (a smaller office adds ₹12 to 13 lakh). The partner's 15% charged on rooms (on everything but rooms: 64 middle, 125 high in 2032; these rows are in the model but not in §5.4). Every guest costed in a room alone. Filling at 10% on gatherings that members half fill (the circle case uses 5%; the gathering cases do not).

**The odds (§5.7).** The shape is right: most likely it stops early and cheaply. Two points do not hold. The top rose from round 1's "about 5%" to "5 to 8%", though the paper says "the odds of demand have barely moved". The new route to the mark is the circle's good case, which needs dues twice the test price and 72 members; I would hold the mark by 2032 at 3 to 6%. And the middle, "paying ₹35 to 65 lakh", starts too high: the thin middle on everything pays 34, the circle at the tested dues and fairer cost 43, with a lead 23. Say ₹20 to 65 lakh.

**Year one (§6).** It tests the three things the paper is least sure of: dues (the founding circle), the room rate (three house quotes) and the partner's pay at volume (two partner quotes at 1, 5 and 15 departures). The cost claim of about ₹7 lakh holds. The design of the 30 June test needs changes:
- **Count money, or a dated pledge.** Get counsel's answer on who may receive dues by 31 May. If money cannot be taken, ask for a signed pledge with a payment date, and count as the pass only those who pay within 30 days of the route opening.
- **Fill the gap.** Ten or more: go. Five to nine: run one circle at the founding price, do not plan a second, and retest at the February gate. Under five: drop the circle as the engine.
- **Say what a pass proves.** It supports ₹1.2 lakh in India. Ask the members abroad at US$2,500 and report the split, since the central case needs it.
- **Add the employer's written consent** and the stranger test, both from `12`.
- **Measure the cost to serve** of the first six months. It is the second hinge of the circle's figures.
- **Note the 2027 circle runs online, convened from abroad.** A pass may read the founder's friendships more than a forum's worth. Say so.
- **The gate.** G3 passes at ₹10,000; at ₹9,700 middle demand pays −1 in 2032. G8 passes at 20% on everything; there middle pays 17. Either tighten them (₹9,000; 15% on everything or 25% on what it handles) or state that passing at the looser mark keeps the gathering line only as the circle's week. G9 (eight of ten renew) should be a gate for the circle as engine, not a signal.
- **A gap in cash.** "From July the afternoon is closed and paid", but if payment waits for counsel or a company, who pays the voices from July? Say the founder does, within FINA-15.

**Does it answer the request?** Yes. §0 point 6 gives the three directions plainly with a verdict each, and §1 reads intent as asked. The lines crossed (STRA-28, TEAM-06, abroad first) are named and put to the founder rather than decided.

## Job 4. Honesty and tone

The summary mostly matches the body, and the bad news is plain: §0 point 9 ("The venture cannot be asked for this income in this time"), §7 question 1, and §5.6's "Read this table before trusting any headline" are good. Sentences stronger than their evidence:
- §0.6: "Owner-led companies pay ₹30,000 to 40,000 a head a night to an unknown host [E]." Should be "may pay"; it is a guess.
- §0.5: "It ... turns round 1's losing middle into a small earner." Only if a written rate near ₹8,700 can be had: at ₹9,700 the middle still loses (−1 in 2032).
- §0.10: "It costs nothing and it is the first real answer anyone will have given." A written promise from friends is not a payment, and the paid afternoons cost the voices.
- §0.7: "The strategist, working alone, reached the same odds." Close (2% and 8%), but the strategist made them conditional on the test, which matters more than the agreement.
- §0.4: the circle's central row headlines 23 / 60 / 65, labelled "corrected". The correction raised it, from 42, by a room rate nobody has quoted. A reader takes "corrected" to mean "made stricter".

The founder in the room is stated plainly. The income not reached in the founder's time is stated plainly, but §0's table puts 140 in the same column as the central rows; add the tested-dues figure (43 in 2032) beside the central row so the eye lands on it.

## Job 5. Scores

| Measure | Score | Reason |
|---|---|---|
| Honesty of the figures | 4 / 5 | Arithmetic exact and almost every figure matches; marks off for the threshold cliffs left unsaid and the "corrected" circle that is kinder than its test |
| Soundness of the direction | 3 / 5 | The right engine (owned, recurring demand), but its central inputs are untested and kind, and the valley and circle are joined more by story than by money |
| Quality of the year-one tests | 3 / 5 | It tests the right three unknowns cheaply, but the dues test counts promises, has no middle rule, and two gate marks pass losing terms |
| Usefulness to the founder | 4 / 5 | Clear answer to the request, plain on the two hard truths, and it ends the modelling; needs the fixes below before the founder relies on §0 |

**Overall: fit after fixes.**

## Fixes required

1. **§0 point 4, §5.2, §5.4.** State that high 2032 (20.5 weeks) and middle 2031 (12.5 weeks) sit just over the room thresholds, and add a §5.4 row "one gathering fewer" (high 2032: 54; middle 2031: −5). In `model-v42.js`, apply the better rate only to committed weeks, with the shortfall charged, or blend by weeks.
2. **§0 point 4 and §5.3.** Add a circle row on the tested terms: dues ₹1.2 lakh, cost to serve 60% (9 / 39 / 43), and with an operations lead at ₹15 lakh from mid-2030 (0 / 21 / 23). Show it beside 23 / 60 / 65 in §0. Rename "corrected terms" to "revision D's terms (rooms at ₹8,700)".
3. **§6, the founding circle.** Count paid dues or dated pledges (counsel's answer by 31 May); add a rule for five to nine; add the employer's written consent; add the stranger test; say a pass supports ₹1.2 lakh, not ₹1.7 lakh; measure the first circle's cost to serve; say who pays the afternoons if money must wait.
4. **§6, the gate.** Tighten G3 to about ₹9,000 and G8 to 15% on everything or 25% on what the partner handles, or state what passing at ₹10,000 or 20% means (middle −1 or 17 in 2032). Make G9 a gate for the circle as engine.
5. **§0 points 5, 6 and 10.** Rewrite the four sentences quoted in job 4 ("may pay"; "if a written rate near ₹8,700 can be had"; "costs little beyond what dues pay for"; "a real answer if paid").
6. **§0 point 9.** "About 30 to 120 days a year in the valley, by demand", and note private stays are not yet counted.
7. **§5.7 and §0 point 7.** Hold the mark by 2032 at about 3 to 6%, or explain why it rose with no new demand evidence; make the middle "₹20 to 65 lakh".
8. **§4.** Restate difference 1 (the strategist kept the founding gathering and open weeks); give the strategist's conditional odds; add to "why it may fail" renewal, members' yearly return to the valley, and the chair's 30%; mark the capital 18 as revision D's.
9. **§5.3.** Low row: capital 64, and reading 4: "about ₹8 to 11 lakh a year, about ₹54 lakh if run to 2032". Reading 1: say the gap is the assumed dues margin.
10. **§2.1.** The 5% line is worth about ₹1 lakh a gathering, not ₹1 to 2.
11. **§0 point 4.** Head the column "Round 1's structure on round 2's demand and terms"; fix the note on the circle's range (it adds the tax on the fee too).
12. **§9.** Say B5 is partly done and B1 is a sensitivity row only. In the model, give `privateStay` two founder days.
13. **§2.1 and §6.** Ask houses only within about 30 minutes of the chosen valley, or say the valley follows the house (lane 10, least sure 4).
14. **§0 point 6 and §2.3.** Say that no Indian company was found buying from one host by yearly agreement; the ten stays are repeat sales.

## Worth doing, not required

- Add to §5.4 the two harsh-side rows already in the model: the partner's 15% on everything but rooms (64 / 125 in 2032) and a smaller office (46 / 96).
- An operations lead at ₹20 lakh as a sensitivity (high 2032: 77).
- Label §5.4's licence row as above lane 09's odds.
- Clarify that the combined row (thin middle with a circle, 72 in 2032) adds two demands, each unproven.
- Say what 18% GST on dues does to the member's price, once counsel answers.
- Treat the handler reading as an upside named in §8, not as the top of each §0 range.
