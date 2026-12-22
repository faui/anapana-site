# Tents 01: what we already know (22 December 2026)

Repository only; no web search. Private. Marks: [V] read at source, [S] secondary, [E] estimate, [M] our model.

Short names: LOG `planning/update-v3.md`; F1, F2 friction dossiers; REV `sahyadri-revaluation.md`; POS `positioning-v4.md`; CAT `catalogue-scoring.md`; VR `venture-review.md`; CON `constraints-competition.md`; SB `slow-build/`; OA `origin-angle/`; VOL `volume/`; BP and CQ `planning/exports/docs/business-plan.html` and `counsel-questions.html`.

## 1. The earlier camp costing

Six guest tents, 12 guests, October to May, moving about six times a season: Rajgad/Torna, Harishchandragad, Bhandardara/Igatpuri (LOG §17.2 b). **All [E] from general Indian outfitting prices. No quote exists** (`model-v33.js` lines 71–91; CON OPS-2).

| Capex, ₹ lakh | Low | Middle | High |
|---|---|---|---|
| Guest tents, decks, beds, furniture | 18 | 22 | 27 |
| En-suite toilet and shower tents | 5 | 6 | 7.5 |
| Dining and practice tent | 6 | 8 | 10 |
| Kitchen | 3 | 4 | 5 |
| Staff tents | 1.5 | 2 | 2.5 |
| Solar, batteries, generator | 4 | 5 | 7 |
| Water | 1 | 1.5 | 2 |
| Light goods vehicle (0 = hire trucks) | 0 | 10 | 14 |
| Safety and comms | 1.5 | 2 | 2.5 |
| Contingency (10 / 15 / 20%) | 4 | 9.5 | 15.5 |
| **Total** | **44** | **70** | **93** |

| Running cost, ₹ lakh a year (2028) | Low | Middle | High |
|---|---|---|---|
| Crew of nine, seasonal with retainers | 16 | 22 | 30 |
| Moves | 4 | 6 | 9 |
| Maintenance, linen, gas, diesel, water | 5 | 8 | 9 |
| Permits and landowner agreements | 1 | 2 | 3 |
| Kit insurance | 1 | 1 | 1 |
| **Total** | **27** | **39** | **52** |

- Variable: ₹2,250 a guest-night (food 1,500; landowner and village fee 750). First-year set-up ₹4 lakh. Four-year depreciation. Running cost rises 7% a year.
- Full season: 2,400 guest-nights (12 guests, about 200 nights). First year counts 35% of a season.

**What it earned** (v3.5 [M]; `runModel(V35)`; the same in v3.3):

| | 2029 | 2030 | 2031 | 2032 |
|---|---|---|---|---|
| Guest-nights | 138 | 885 | 911 | 1,121 |
| Occupancy | 6% | 37% | 38% | 47% |
| Camp EBITDA | −10 | 12 | 13 | 27 |

- **The gain is mostly a saving, not tent sales.** It counts lodge nights not bought (₹8,000 on Weekends, ₹5,000 on Journeys, ₹12,000 a Short-retreat guest) and a ₹4,000 discount avoided (`model-v35.js` lines 190–202).
- Before fixed cost, a camp Weekend keeps 68% of ₹36,000. The valley stay keeps 28% of ₹32,000 (CAT; VR).
- In v3.5, without the camp: investment 844 against 913; 2032 EBITDA 554 against 579. With no basecamp: 507 / 204 with the camp, 466 / 152 without.
- "Close to neutral" on money; its case is reach into valleys with no lodge (LOG §17.2 b, §18.2 #14).

**Weak points on file:** unbuilt, unquoted, no site signed, demand untested (CON OPS-2; CAT enablers table); "copyable by anyone with ₹70 lakh" (VR line 174). A hired camp is put at ₹6,000 a guest-night and ₹3–5 lakh for three test departures, both guesses (CAT unit-economics tables; the Crossing).

## 2. Decisions that bind a camp

**Decided**
- **CAMP-04** (claude): the mobile camp is strategic; cut only if Gate B fails on demand for camp products.
- **CAMP-05** (claude): the basecamp is 12–16 hard-roofed garden cottages, about ₹4.2 crore (3.5–5.5 a guess); no architect before counsel answers L30; the mobile camp stays tented.
- **STRA-16** (founder): "Uncompromised quality. Quiet comfort."
- **STRA-17** (claude): about ₹15,000–22,500 a guest-night all-in; nothing overnight below ₹13,500.
- **PROD-19** (claude): Short retreats, up to 12, ₹45,000; hot-season departures at a cool lodge, not in tents.
- **PROD-13** (claude): no "luxury lodge" promise on weak routes; our camp from October 2029, or ₹4,000 less.
- **STRA-07, STRA-20** (claude): Gate B includes the camp purchase; three land letters by 31 August 2027.
- **LEGL-08** (claude): questions L28–L32 go to counsel and the accountant by 30 September 2027.
- **PROD-26, PROD-29, STRA-10** (claude): "sattvic" only in our own kitchen; the camp is Stage 3; midweek Short retreats move into it.

**Superseded:** CAMP-01 and CAMP-02 (owned *tented* basecamp, October 2029, then 2030).

**Pending** (all founder)
- **CAMP-03**: at Gate B (June 2029), buy the camp if two of three hired-camp weekends sell at full price; basecamp go or defer; Retreat price.
- **CAMP-06**: basecamp October 2031 by default; 2030 only if the camp runs at 40% or more, October–February.
- **CAMP-07**: look for a 10–14 key property to lease and refit. On hold, except written quotes.
- **PROD-24**: the Crossing, tested with the hired camp.
- **STRA-19**: Gate B2 asks for 65 camp guest-nights in October–November 2029.
- **STRA-33**: twenty guests sharing, US$1,800, Sunday to Friday. Option (b): a plain house or farm rooms with own baths, US$1,200–1,500.

## 3. Weather, closures, safety, insurance, permission

**Monsoon and heat**
- The camp is shut June to September (REV §4 matrix). "Tented suites in a Mulshi monsoon are a build-quality risk: specify hard roofs and dry practice space" (REV §3.1, quoted in POS §1.6).
- Hot season, March to May: weakest demand, about 15% of revenue; plateau in the high 30s °C (REV §4, general knowledge). The camp runs to May, without Short retreats.
- 2025 closures: Rajgad and Torna (one report); Harishchandragad sanctuary, late June to 10 August [V]. No exemption for registered operators was found (F1 §3).

**Forest and eco-sensitive land**
- Bhandardara lies in a sanctuary with daily caps and no overnight entry after 3 pm [V] (REV, Firefly Nights row).
- The Forest Department banned night stays at six Pune forts on 31 December 2025 [V] (F1 §4.2).
- The Bhimashankar eco-sensitive zone runs 0.05–10 km and covers 42 villages; new hotels need forest permission [S]. Mulshi–Tamhini is part eco-sensitive [E] (OA `05` §9).

**Land and permission**
- The state adventure registration covers trekking and temporary camping in one certificate: ₹500 temporary, ₹1,500 final. An office registration serves all Maharashtra; a **fixed location needs its own certificate** [V] (F1 §2).
- Each site also needs a landowner agreement and gram panchayat consent (LOG §17.6). Counsel questions drafted, not yet sent: L13 (camp sites), L18 (farmland), L30 (buildings on leased farmland) (CQ).
- Tourism Policy 2024: an agri-tourism licence lasts 10 years, **needs no non-agricultural permission and allows tents** [V] (OA `03`, state policies).
- Limits: farmers and farmer bodies only; up to 4 rooms on 2 acres, 8 at most, 80% of the project kept as farming [S/E, not verified] (VOL `02`, agri-tourism rows and finding 8). Whether tents count as rooms is not stated.
- BP says the state's agro-tourism and **eco-glamping guidelines** "allow stays on leased farmland" and that the landowner may have to hold the registration; its item 19 leaves this open. The guidelines are linked there, but no research file sets out their terms.
- Company law on foreign investment (FEMA Schedule IV) bars companies in agriculture, real estate or farmhouse building; OCI holders may not buy farmland [S] (F1 §1.3–1.4; CON REG-10). Lease, never buy.
- "Tents may count as temporary; cottages are buildings" (POS §1.6). Coastal camp rules: not in the files (CON REG-9; L32).

**Insurance**
- "Adequate" cover is required, with no minimum [V]. No Indian rate for adventure operators was found. The one per-guest plan read (₹380 for 5 days) excludes foreign guests [V] (F1 §5). Nothing on cover for tents beyond the ₹1 lakh guess.

## 4. The alternatives: rooms and leased houses

**Bought beds**
- Room in a whole house, midweek: ₹6,000–10,000 before tax; weekends 1.6–1.8 times; meals ₹1,200–2,000 a head a day [V/E] (SB `03` summary 2).
- Alone with meals, a head-night: ₹8,700 for one week; ₹7,500 on a 20-week allotment [E] (SB `10` §4).
- Sharing with meals: ₹5,480 (a ratio, not a quote); plain house ₹3,800; hoped-for midweek block ₹4,500 [E] (VOL `04`; `model-v42-volume.js`). Six nights with tax: ₹38,798 and ₹23,940.
- Lonavala villas: weekdays 30–45% full, weekends 85–100% [S] (SB `10` §1).
- Weak routes: no true luxury stay found at Rajgad/Torna, Harishchandragad, Bhandardara or Igatpuri [S] (F2 §3).
- **House fit:** twenty sharing, the founder and the scholar fill 12 of 14 rooms; staff take the last two. No 14-room house with own baths was found in the chosen valley; Mulshi's largest had 4 rooms (VOL `04` §4; SB `03` §1).

**Leased house: no rent, term or refit has been quoted**
- As modelled: rent 20% of room value, least ₹30 lakh; staff ₹40 lakh; food and power ₹2,200 a guest-night; **refit ₹1.2 crore** (₹2 crore tested). A guest-night costs about ₹4,900 against ₹13,570 rented [M] (OA `05` §6.4–6.5).
- Managed house: owner's share 30 / 40 / 55–60%; **owner pays the refit, ₹60 / 90 / 120 lakh**; we pay staff ₹40 lakh [E] (SB `10` §4).

**The shared week a camp would touch** (20 guests, US$1,800; ₹25.50 lakh cost, ₹6.18 lakh left) [M]:

| Line | ₹ lakh | Would a camp replace it? |
|---|---|---|
| Rooms and meals: 120 guest and 19 host and scholar head-nights at ₹5,480, with 18% GST | 8.99 | Yes |
| Two staff rooms | 0.63 | Yes |
| Practice lead and three guides, 7 days | 1.19 | No |
| Extra table cost, ₹600 a head-night | 0.72 | In part |
| Coach 1.30; guest sundries 0.80; scholar 0.90 | 3.00 | No |
| Partner's 15% fee with GST (17.7%) on all the above | 2.57 | The share on beds |
| Selling 15%, cards 3.5%, valley 5%, refunds 3% | 8.40 | No |

(Split from `directCost` in `model-v42.js`; the last column is this helper's reading of what each line buys.)

One house holds about twenty weeks a season; the founder's 75 days hold eleven (LOG §27.3).

## 5. Tents and camping as the cheapest bed

| Place | Price | Mark, file |
|---|---|---|
| Omega, US, 5 days, tuition extra | Camping US$575; tent cabin 875; dorm 1,150; cabin with bath 1,945 (3.4 times) | [V] VOL `03` §1 |
| Plum Village, France, a week | Own tent €280; dorm 330; two-bed room 500 (1.8 times) | [S] VOL `03` §1 |
| Cacao Source, Guatemala, 7 nights | US$1,600 camping; 1,800 shared; 2,000 private | [V] OA `01` |
| Sivananda, Neyyar Dam | Tent or dorm ₹560 a night residents; US$14 foreigners, with classes and board | [V extract] VOL `02` |
| Grassroutes, Sahyadri villages | Twin-share tent, food, guide ₹2,500–3,200 a person; tents "from ₹4,500" in OA `02` | [S] VOL `02` |
| Pawna glamping | ₹6,500–7,800 a person, room only | [S] F2 §1a |

- "The cheap bed only works if it is truly cheap to provide [...] Keep cheap beds few." One US centre fills rooms with a bath 64% and shared-bath rooms 21% [S] (VOL `03`, lesson 3).

## 6. What the files do not know

1. Any supplier quote: tents, bathrooms, decks, power, freight, tent life in Sahyadri humidity.
2. Any hire price: by night, by season, or with an operator running it. ₹6,000 is a guess.
3. Tented-camp economics in Rajasthan, Kutch, Ladakh or the hills: capex a tent, rates, occupancy, season, failures. Nothing is on file.
4. A camp sized for twenty guests sharing, on one fixed site. The costing is 12 guests and six moves.
5. The eco-glamping guidelines' terms, whether a non-farmer company can use them, and whether tents count toward the eight-room cap.
6. Site rent. The ₹750 landowner and village fee is unquoted; no landowner has been asked.
7. Wind, lightning, fire, snakes, night cold, toilet waste and monsoon storage: no camp-specific facts.
8. GST on a night in our own tent. L31 asks it for our own property only.
9. Whether guests over 35 accept a tent, or share one, at US$1,800.
10. Whether midweek demand can fill a camp outside our own weeks, or tents may stand beside a borrowed house.
