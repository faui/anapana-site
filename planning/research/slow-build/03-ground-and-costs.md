# Slow build 03: the ground and its costs (19 December 2026)

Private working file. A research helper (Claude) wrote it for lane 3 of `00-brief.md`. It changes no decision. Marks: [V] read at source today (URL); [S] secondary or search summary (URL); [E] estimate, with the reason. ₹88 = US$1. Prices are 2026 prices, before GST unless the row says otherwise.

## Summary (stands alone)

1. **Houses large enough are scarce, and none was found in Mulshi.** "Twelve guests in rooms alone" needs 13–14 rooms with their own bathrooms, counting the practice lead and the host. Managed villas with 8–14 such rooms exist in Karjat, Lonavala–Pawna, Panchgani and Alibaug. In Mulshi–Tamhini the largest managed villas found have 4 bedrooms. There the choice is a small resort taken whole: one of about 20 rooms, or one of 12 cottages. This weakens the "good houses" claim for Mulshi in `origin-angle/05` §9.
2. **The going rate.** A room at the "very comfortable, not opulent" tier, taken as part of a whole house, is listed at ₹6,000–10,000 a night midweek before tax. The weekend rate is 1.6–1.8 times that (two houses publish both rates [V]). House meals cost ₹1,200–2,000 a head a day, plus tax [V]. One guest in a room alone with all meals therefore costs about ₹9,000–14,000 a night midweek and ₹13,500–22,000 at weekends, with 18% GST. The model's ₹11,500 a night before GST (`model-v41.js`, `roomPv`) sits inside the midweek band. A ten-night block could likely be had for about the midweek rate every night, 15–25% under the blended list price [E].
3. **House rules can stop the kitchen.** Managed villas often say "outside meals are not allowed" and "no access to the kitchen" [V]. A house table cooked by our own cook or a village group needs a written exception. Some houses are vegetarian-only, which fits PROD-26.
4. **Villa managers run most of these houses for their owners** (StayVista, Lohono, Jalanta, SaffronStays). Their commission is reported at about 30% [S, old secondary source]. No minimum guarantee and no lease terms are published.
5. **A licensed partner can run the ground and take deposits before a company exists**, as the seller in its own name. Four named Maharashtra firms are listed below. Inbound handlers usually add 15–30% to the net cost [S]. Use 15% for a simple programme [E].
6. **Safety at the international standard** costs little in money and a lot in preparation: transfers, a doctor on call, a hospital plan, each guest's own medical and evacuation cover (about US$30–80 a week [S]), water and food rules, vetted drivers, and no ghat driving after dark.
7. **Visa.** The e-Tourist visa lists recreation and "short-term yoga programmes" [V]. A stay with walks, a sit and conversations fits it [E]. A paid foreign speaker does not.
8. **Money from abroad.** Once a company exists, a gateway takes cards from abroad at up to 3% plus GST on the fee, and bank transfers at 1% [V]. PayPal costs 4.4% plus about 3% on conversion [V]. GST stays 5% on the tour route. A firm on that route may claim credit for the 5% charged by another tour operator [E: notification text to be read].
9. **Prototype costs** (licensed partner, house taken whole, rooms alone, 5% GST route). Twelve guests for seven nights cost ₹17.8 lakh. Break-even is US$1,880 a head before GST. A 35% margin needs US$3,090 a head (US$3,250 with GST). Sixteen guests for ten nights cost ₹31.6 lakh: break-even US$2,510, and US$4,120 for 35%. The house is half the cost.
10. **Year one, exploring only:** about ₹70,000–1,10,000 (US$800–1,250) on free tiers, most of it a small advertising test.
11. **Least sure:** the block rate for a 14-room house, weekend and rains rates, whether 14 rooms with their own bathrooms can be had in one house in the chosen valley, and the partner's fee.

## 1. Houses at this tier, taken whole

**Already on file.** `origin-angle/05` §6.1 costs rooms alone at ₹11,500–13,500 a guest-night with meals, and §6.5 sets out why a leased house matters. §9 orders the search: a lawful house first, then a valley within 30 minutes. `update-v3.md` §17.1 #11–12 and `friction-1` record the luxury lodges (₹9,000–11,500 a guest-night with tax) and where they sit. Lonavala villa sale prices are in `model-search/16` (c). None of these is repeated here.

Listed prices were read on 19 December 2026. On StayVista's town pages the price column is headed "price per night stay". The page does not say whether the price includes tax or which dates it covers, so treat it as a starting price. Room and bathroom counts, generators and distances come from each house's own page [V].

| House (manager), place | Rooms / own baths | Listed price a night | ₹ a room-night | Notes [V unless marked] |
|---|---|---|---|---|
| Grotaria Enclave (StayVista), Karjat | 10 / 10 | ₹99,395 | 9,940 | Generator (all but jacuzzi); meals extra; kitchen for reheating only; 70 km to Mumbai airport |
| Solvine Estate (StayVista), Karjat | 9 / 9 | ₹46,755 | 5,200 | All meals ₹2,000 + tax a head a night; no kitchen access; generator 12 h; 58 km Navi Mumbai airport, 88 km Mumbai, 118 km Pune |
| Ever Falls (StayVista), Karjat | 9 / 9 | not shown | – | Caretaker lives on site; owner's villa on the plot; "outside meals are not allowed"; generator; 77 km Mumbai airport |
| Nivaant Farms (StayVista), Karjat | 9 / 9 | not shown | – | Generator and inverter; 83 km Mumbai airport |
| Meluha (StayVista), Karjat side | 8 / 8 | ₹1,26,603 | 15,800 | Generator; no kitchen access; 75–85 km Mumbai airport |
| Hillstone Villa (StayVista), Lonavala | 8 / 8 | ₹81,321 | 10,200 | Vegetarian-only meals, extra; no kitchen access; inverter only; 70 km Pune airport |
| Westland Leisure (StayVista), Lonavala | 12 / 10 | ₹75,114 | 6,300 | Vegetarian-only; no kitchen access; inverter; 2 rooms share baths |
| Vaana by the Fort (StayVista), Maval | 12 / 12 | ₹10,575 | ~10,600 [E: likely a room price] | Meals included in its restaurant; generator; 60 km Pune airport |
| Breezy Blush (StayVista), Panchgani | 8 / 8 | ₹31,364 | 3,900 | Quiet after 10 pm; inverters; 111 km Pune airport |
| Villa Terra (StayVista), Panchgani–Wai | 4 / 4 | ₹35,212 | 8,800 | 30 kW generator; 120 km Pune airport |
| Shanti Villa (StayVista), Mulshi | 4 / 4 | ₹23,773 | 5,900 | Largest kind found in Mulshi; generator; 31 km Pune airport; no staff rooms |
| Jalanta 14BHK (Jalanta), Pawna | 14 / not stated | ₹2,00,000 | 14,300 | Up to 26 guests; chef on request. https://www.jalantastays.com/villas/pawna/jalanta-14bhk |
| Mansion 12BHK (Jalanta), Lonavala | 12 / not stated | ₹88,000 + tax | 7,300 | Up to 24 guests (same page) |
| Arowana Lake Oasis (owner-run), Lonavala | 6 / not stated | ₹38,000 weekday, ₹70,000 weekend, + 18% GST | 6,300 / 11,700 | Two-night weekend minimum; breakfast and chef; inverter. https://thearowanavilla.com/view-more/The-Arowana-Lake-Oasis-6-BHK- |
| Arowana Mansion (owner-run), Lonavala | 6 / not stated | ₹28,000 weekday, ₹45,000 weekend, + 18% GST | 4,700 / 7,500 | Groceries billed at cost; "rainy season rates differ" |
| Rigveda Villa (Lohono), Lonavala | 5 / 5 | ₹64,800 before tax (₹76,464 with tax) | 13,000 | https://www.lohono.com/villas/india/lonavala ; Villa Sorrento 7 bedrooms / 8 baths, up to 16, from ₹24,750 (price for fewer rooms) |
| Malhar Machi, Mulshi (small resort) | about 20 rooms | ₹10,500–12,000 a room | 10,500–12,000 | [S, undated] https://curlytales.com/malhar-machi-retreat-mulshi |
| Encore / Residency, Tamhini road (small resorts) | 12 cottages each | ₹3,950–9,860 a room | – | [S] https://housing.com/news/best-mulshi-resorts-for-a-relaxing-vacation ; https://www.thrillophilia.com/tours/residency-resort-mulshi |

StayVista pages: `https://www.stayvista.com/villa/<name>` (grotaria-enclave, solvine-estate, ever-falls, meluha, hillstone-villa, westland-leisure, vaana-by-the-fort-v1-hotel-4478, breezy-blush, villa-terra, shanti-villa). Town price lists: `https://www.stayvista.com/villas/<town>`. Alibaug has larger places, for example Evara by Vaana with 24 rooms and baths, 3.6 km from the Mandwa ferry [V]. Alibaug is a coast, not a hill valley.

**What the table says.**
- *Size.* A house with 12–14 rooms that each have their own bathroom is the rare top of the market. Most "8–12 BHK" houses sleep two or three to a room and are sold for parties. Fourteen rooms alone in one house were found only at Jalanta 14BHK (bathrooms not stated) and in small resorts.
- *Mulshi.* StayVista's largest Mulshi house has 4 rooms [V], and searches found none larger [S]. The valley ranked first in `05` §9 has resorts, not big houses. Karjat (near the new Navi Mumbai airport and the Bor ghat) and Maval have the houses.
- *Rules that bite.* "Quiet after 10 pm" suits us. "Outside meals not allowed", "no kitchen access" and "no staff rooms" conflict with a table cooked by our own cook or a village group, and with a resident practice lead. Each needs a written exception.
- *Power and water.* Generators are common in Karjat. Some Lonavala houses have inverters only, which matters in a monsoon power cut. Water sources and tests are not published anywhere: ask for them in writing.
- *Distance.* Karjat and Lonavala are 70–90 km from Mumbai airport, about 2–2.5 hours [E]. Mulshi is 31–60 km from Pune airport and 3.5–4 hours from Mumbai [E]. Navi Mumbai airport began international flights in July 2026 with one Abu Dhabi route [S, https://www.outlooktraveller.com/News/navi-mumbai-international-airport-to-take-off-internationally-from-july-15]. Guests from abroad will still mostly land at Mumbai.

**Cost a guest-night, one guest to a room** (a 12–14 room house; ₹ before GST, then with 18% GST [E: a whole house let above ₹7,500 a unit carries 18%; meals served by the same supplier taken at 18%]):

| Season and night | Room only | Room and all meals (₹1,500–2,000) | With GST, room and meals |
|---|---|---|---|
| Midweek, October–May | 6,000–10,000 | 7,500–12,000 | 8,900–14,200 |
| Weekend (×1.6–1.8) | 10,000–17,000 | 11,500–19,000 | 13,600–22,400 |
| Christmas–New Year week | at or above the weekend rate every night [E] | | |
| Rains, midweek | likely the lowest; not published [E] | | |
| Rains, weekend (Lonavala, Karjat) | in demand; "rates differ", none published [V Arowana] | | |

**Ten-night block [E].** Pay about the midweek rate on every night, 15–25% under the blended list price, with a 25–30% deposit. A manager takes about 30% [S below], so an owner dealing direct has room to cut more, but managers hold the calendars. Avoid 20 December–5 January and the long weekends.

**Who runs them.** StayVista, Lohono (Isprava), Jalanta and SaffronStays manage houses for their owners. StayVista's commission is reported at "about 30% of the ticket size" [S, a 2020-era article and an aggregator, via https://www.airroi.com/airbnb-data/management-companies/stayvista]. Lohono's terms are reported to run "from revenue-share to lease & licence, as also management contracts", with no figures [S, https://www.indianstartuptimes.com/startup-deep-dive/lohono-stays-deep-dive/]. StayVista's FY25 revenue was ₹181 crore [S, https://www.indianstartuptimes.com/startup-deep-dive/stayvista-deep-dive/]. Minimum guarantees: not found. Arowana appears to be run by its owner.

## 2. Who can run the ground lawfully before a company exists

**Already on file:** the state's adventure registration (₹500 temporary, ₹1,500 final; land activities on one certificate; penalties) in `friction-1` and `update-v3.md` §17.7. Ministry of Tourism approval of tour operators is "purely a voluntary scheme" [S, https://tourism.gov.in/sites/default/files/2026-02/Measures%20to%20Curb%20the%20Fraudulent%20Practices%20in%20Tourism%20Sector.pdf].

| Firm | What it is | What it carries, by its own account | Source |
|---|---|---|---|
| Treks and Trails India, Mumbai (Mazgaon; Pune contact) | Treks, camps and corporate outings in the Sahyadris | "Registered with Maharashtra Tourism"; transport, meals, permits, guides; adventure insurance "in many packages"; written emergency procedures. Public treks cost ₹899–2,999. | [V] https://www.treksandtrails.org/collections/corporate-trek |
| Mumbai Magic, Mumbai (since 2006) | Private tours for visitors; custom Maharashtra trips | "Approved by Ministry of Tourism"; prices on request | [V] https://www.mumbaimagic.com/ |
| The Western Routes, Pune (since 2011) | Culture-led trips that began in the Western Ghats; Wai day trips; India-wide itineraries | Registration not seen | [S] https://lbb.in/pune/western-routes-travel-companies-in-pune (its own site did not resolve today) |
| Trekup India | Corporate "tailored" trips | Lists ATOAI, IMF and "State Tourism Department" approvals; mostly Himalayan | [S] https://trekupindia.com/tailored |

**What they charge.** No firm publishes a fee for a private programme. Inbound handlers commonly add "15–30%, depending on market and product" to the net cost [S, https://travel-dmc.com/?p=25389, an Asian handler, not Indian]. For a simple programme where the host supplies the content: **15% on the ground cost, or ₹2,500–4,000 a head a day** [E]. That pays for the partner's registration, insurance, a lead on site and its liability.

**How to contract [E; counsel to confirm].** The partner sells to the guest as principal. It issues the invoice, carries the GST, takes the deposit into its own account, and names its registration and insurance on the booking terms. The host signs a services agreement with the partner. The host designs the programme, names the house, guides, practice lead and voices, approves every supplier, and is paid a curator's fee or the margin above the partner's price. A model is a written quote for "ground cost plus X%", with the host's price to the guest fixed separately.

| The host keeps | The host does not keep |
|---|---|
| The guest list, the content, the standard, the choice of house and people, the name on the page, the price | The contract with the guest, the money while it is held, the legal duty of care, the insurance policy, the final word on safety (the partner can cancel a walk) |

Two risks. The partner can take the guests direct next year, so put a non-solicitation clause and data ownership in the agreement. And the partner's insurance may exclude foreign guests (`friction-1` §5).

## 3. Safety and care at the international standard

**Already on file:** hospitals seen in accident reports (Paud rural hospital; Pawana Hospital at Somatne), the free 108 ambulance, no helicopter rescue, WFR courses at ₹26,100 (`friction-1` §6); transport rules (`update-v3.md` §17.1 #9); ISO 21101 (`friction-1` §2.3).

| Item | Standard to publish | Rough cost |
|---|---|---|
| Airport transfers | Named driver, meet at arrivals, AC SUV for 1–3 guests or a 12-seat van; no ghat driving after dark; seat belts in every row | One-way Innova from Mumbai ₹1,800–2,200, 12-seat van ₹3,500–5,400; an airport day trip ₹8,190 (Innova) or ₹12,180 (van) [S, https://www.clearcarrental.com/mumbai-airport-to-lonavala ; https://cabbazar.com/taxi/mumbai-to-lonavala]. Budget ₹5,000–7,000 a car one way with tolls and waiting [E] |
| Hospitals | Written plan per house: route, drive time, phone numbers | Mulshi to west Pune hospitals (Baner, Hinjewadi, Bavdhan) about 45–75 min; Tamhini about 1.5–2 h; Lonavala to Pune or Navi Mumbai about 1.25 h; Karjat to Navi Mumbai about 1–1.25 h [E, distances]. Pune's first JCI-accredited tertiary hospital is Noble, Hadapsar [S, https://www.punekarnews.in/?p=160853]. Others' accreditation not checked |
| Medical and evacuation cover | Required at booking from foreign guests, with proof; at least US$100,000 medical and evacuation | US$30–60 a week from the US; average US$12.25 a day [S, https://hellosafe.com/travel-insurance/to-india ; https://www.squaremouth.com/resources/destinations/india]. Indian residents: ₹380–950 (ASC360, `friction-1`). Paid by the guest |
| Doctor on call | A named GP within 30 min, retained for the week | ₹2,000–5,000 a day [E] |
| Water and food | Sealed or RO-and-UV water; a lab test of the house supply before booking; hot cooked food; no raw salad washed in untreated water; an FSSAI-registered kitchen | Water test ₹1,500–3,000 [E] |
| Women travellers | Rooms alone with locks; a woman on the host team on site; drivers police-verified; no one walks alone after dark; 112 on every card | Mostly rules; ₹0–10,000 [E] |
| Vehicles | Contract-carriage permit, commercial insurance, driver's rest, speed governor | In the transport price |
| Night | Quiet after 10 pm (the houses' own rule); gates shut; a staff member awake | ₹0 |
| Leads | A partner lead with a WFR; a first-aid kit, AED optional; a route file for each walk | In the partner's fee; an AED ₹60,000–1,00,000 [E] |
| Monsoon | Slope check of the house; snakebite plan (antivenom at the hospital); walks only on paths that are open | Survey cost not found |

**What the best operators publish.** A written safety system to ISO 21101 or the ATOAI guidelines, leader ratios, first-aid qualifications, an emergency plan, and insurance named on the booking terms (`friction-1` §2.3). Treks and Trails publishes procedures for areas with no phone network [V above]. No Sahyadri operator was found publishing a full safety document.

## 4. Visas and money from abroad

**Visa [V, https://indianvisaonline.gov.in/evisa/tvoa.html].** The e-Tourist visa covers "recreation, sightseeing" and "short-term yoga programme". It is available for 30 days, 1 year or 5 years, with a stay cap of 180 days a year. It cannot be extended and is not valid for protected areas. A paying guest at a stay with walks, a morning sit and conversations fits it [E]. A foreign voice who is paid needs a business or conference visa [E]. Unpaid voices who come as guests are safer [E].

**Taking payment, once a company exists.**

| Route | Fee | Source |
|---|---|---|
| Gateway, foreign cards | up to 3%, plus 18% GST on the fee; e-FIRC issued automatically | [V] https://razorpay.com/pricing/ |
| Gateway, bank transfer through virtual foreign-currency accounts | 1% (flat ₹1,000 under ₹1 lakh); no markup on exchange | same |
| PayPal | 4.4% plus ₹3, plus 3% conversion spread | [V] https://www.paypal.com/in/webapps/mpp/merchant-fees |
| Direct SWIFT to a current account | bank charges; the bank's exchange margin | [E] |

Documents [E]: incorporation papers, the company's PAN, GST registration, a current account, the directors' KYC, a website with terms, a refund policy and a privacy policy, and the purpose code for tourism receipts (ask the bank).

**A deposit before the company exists:** yes, through the licensed partner as seller (section 2) [E]. A deposit paid into the founder's personal account is not advised [E].

**GST: extending `05` §6.1.**
- The tour-operator rate stayed at 5% without input credit after the September 2025 changes [S, https://taxclue.in/guide/gst-on-tour-package]. Rooms above ₹7,500 a night stay at 18% [S].
- The 5% route allows no input credit except, as commonly read, credit for tour-operator services bought from another tour operator. The bill must state that it includes accommodation and transport [E, from memory of the 2017 rate notification, item 23; read it]. If so, a future company that buys the whole ground package from a licensed partner at 5% can resell at 5% and claim the partner's 5%. The chain then costs the guest 5% once, and the partner bears the 18% on rooms.
- A stay in India sold to a foreign resident is not an export (`model-search/12` §(b)). GST is due in rupees even when the price is in dollars.

**Questions for counsel** (to add to the counsel brief):
- C1. May a licensed partner sell as principal while the host's name leads the page, and who then is the "organiser" under the 2021 GR?
- C2. Credit on the 5% route for a partner's 5% charge: the exact notification text.
- C3. Do fees paid by the partner to a host abroad attract withholding tax?
- C4. Visa for paid foreign voices.
- C5. Do US seller-of-travel laws reach a page that markets to Americans (`model-search/12` §(c))?
- C6. Is a whole villa above ₹7,500 a night one "unit" for the 18% rate?

## 5. What may be done in year one without a company and without money changing hands

| Action | May it be done? | Care needed [E unless marked] |
|---|---|---|
| Collect emails and applications | Yes | India's DPDP Rules: core notice and consent duties from about 13 May 2027 [S, https://yourstory.com/2025/11/digital-personal-data-protection-dpdp-rules-2025-rollout-over-18-months]. Use them now: a clear notice, a stated purpose, double opt-in, deletion on request. EU and UK residents bring the GDPR. Collect no passport or health data before a booking |
| Publish provisional dates and a price | Yes, as an "intention, not an offer" | No "book now"; no payment link; say who will operate it once licensed. Avoid naming activities that need the state registration as if they were already on sale |
| Free online sits and conversations | Yes | Free and open; no lineage named (BRND-12). Zoom's free plan stops at 40 minutes [V] |
| Signed letters of intent | Yes (`05` §8) | No deposit until a partner or company can take it |
| Visit villages with an NGO | Yes | Be clear that nothing is promised. Gifts or donations from a foreign source to an Indian NGO can bring the foreign contribution law into play: ask first |
| Ask houses and partners for written quotes | Yes (CAMP-07 allows quotes alone) | Quotes only, by email; no enquiry forms filled by Claude |
| Advertise a test page | Yes, to measure interest | Not as a sale. Consumer law covers misleading claims; publish no fabricated proof (site rules) |

Founder status is not known here. A founder who is not an Indian citizen should ask counsel what they may do personally in India before any money moves (`update-v3.md` §17.1 #3–4 covers OCI).

## 6. One prototype gathering, costed

Assumptions [E unless marked]. The licensed partner sells on the 5% route, so the 18% on rooms and meals is a cost. Fourteen rooms for twelve guests: the extra two are for the practice lead and the host or partner lead. Rooms at ₹7,500 midweek list price, 1.7 times that for two weekend nights, 15% off as a block, which averages ₹7,670. Meals ₹1,800 a head a day. Village guides ₹3,000 a day (the model's `guide`). Practice lead ₹8,000 a day (the model's `teacher`). Three voices at ₹20,000 each, honorarium and travel. Valley share 5% with a ₹50,000 floor for one gathering. Payment fees 2.5%, refund reserve 3%. Founder's flight ₹1.2 lakh, with no markup on it.

| ₹ lakh, 2026 | A: 12 guests, 7 nights | B: 16 guests, 10 nights (18 rooms at ₹8,500, a small resort taken whole) |
|---|---|---|
| Rooms, block rate | 7.50 | 15.30 |
| GST 18% on rooms | 1.35 | 2.75 |
| Meals for all who stay, with 18% GST | 2.08 | 3.82 |
| Village table, three meals | 0.22 | 0.29 |
| Village guides, two, by the day | 0.36 (6 days) | 0.48 (8 days) |
| Practice lead | 0.64 (8 days) | 0.88 (11 days) |
| Three evening voices | 0.60 | 0.60 |
| Airport transfers, both ways | 0.72 | 0.96 |
| Van on call with driver | 0.46 | 0.65 |
| Doctor on call | 0.21 | 0.30 |
| Sundries (entries, kit, one made thing) | 0.30 | 0.40 |
| Founder's travel | 1.20 | 1.20 |
| Partner's fee, 15% on ground cost | 2.16 | 3.97 |
| **Cost before the revenue-linked lines** | **17.79** (₹1.48 lakh a head) | **31.60** (₹1.98 lakh a head) |
| Revenue-linked: valley 5%, fees 2.5%, refunds 3% | 10.5% of price | 10.5% of price |
| **Break-even a head, before GST** | **₹1.66 lakh = US$1,883** (US$1,977 with 5% GST) | **₹2.21 lakh = US$2,508** (US$2,633) |
| **For a 35% margin, a head** | **₹2.72 lakh = US$3,092** (US$3,246 with GST; US$442 a night) | **₹3.62 lakh = US$4,118** (US$4,324; US$412 a night) |
| At that price: margin / valley's share | ₹11.4 lakh / ₹1.6 lakh | ₹20.3 lakh / ₹2.9 lakh |

**Range for A.** At the weekend rate on every night (₹12,750 a room, meals ₹2,000): break-even US$2,628, and US$4,316 for 35%. At midweek list less 20% (₹6,000, meals ₹1,500): US$1,608 and US$2,641. The pass mark in `05` §6.2 (US$3,000 a head for six nights) lands near the 35% line of case A, but only if the house is bought at midweek terms.

**Least sure, in order:** (1) the block rate for a 14–18 room house; no written quote exists; (2) whether one house in the chosen valley has 14 rooms with their own bathrooms at all (section 1); (3) the partner's fee (15% assumed; 30% adds ₹2.2 lakh to A); (4) the meal price under a kitchen exception; (5) voices' fees. Not counted: the founder's time, scouting visits before the gathering, the partner's insurance surcharge for foreign guests, advertising.

## 7. A leased or managed house later

**Known [S]:**
- A furnished 6-bedroom farmhouse at Karla, Lonavala, let for ₹1.5 lakh a month with a ₹3 lakh deposit (Housing.com listing, updated November 2025). A 3-bedroom villa at Tungarli let for ₹1.05 lakh a month. Both are residential lets, not hospitality leases [S, https://housing.com/rent/18931090-3000-sqft-6-bhk-farm-house-on-rent-in-karla-lonavala ; the page refused a direct read today].
- Owners accept revenue share with no fixed rent. That is how the villa managers mostly work: the owner keeps about 70% of what the manager sells [S, section 1]. Lohono also uses lease-and-licence and management contracts [S].
- Agri-tourism under the state policy is open to farmers and their bodies only. It allows at most 4 rooms on up to 2 acres [S, https://rural.tourism.gov.in/images/pdf/homestay-guideline/Agri%20Tourism%20Policy%20Maharashtra.pdf]. One secondary source says more than 8 rooms counts as commercial [S, unverified].

**Not found:** a long lease or management contract on a house of 10 or more rooms in this belt; rent levels for one; who pays for a refit; any minimum guarantee. The model's terms (`model-v41.js`: rent 20% of the room value, ₹30 lakh minimum, ₹1.2 crore refit) remain unquoted.

**Limits to recall** (`05` §9): no house inside a sanctuary or its eco-sensitive zone; a lease of tribal land in a Scheduled Area needs the Collector's sanction (MLRC s.36A); the FEMA bar on farmland (`update-v3.md` §17.1 #19); and a residential house used for paying guests may need change-of-use and panchayat permission [E].

## 8. The cost of a year spent exploring

| Item | Free option | Realistic spend in 2027 |
|---|---|---|
| Site | Live on Vercel Hobby, ₹0 | Vercel's terms have limited Hobby to non-commercial use [S, not read today]. Pro is US$20 a month per seat [V, https://vercel.com/docs/plans/hobby]: ₹0 while only interest is gathered, ₹21,000 once it sells |
| Email | Brevo free (about 300 a day [E]) or MailerLite free: 250 subscribers, 2,500 emails a month [V, https://www.mailerlite.com/pricing] | MailerLite Comfort from US$12 a month once past 250: about ₹10,000 |
| Form | The site's own form, or Tally free | ₹0 |
| Community | WhatsApp Community or a Discord, free | ₹0 |
| Video | Google Meet free (60-minute group cap [E]); Zoom free (40 minutes) | Zoom Pro US$14.16 a month billed yearly [V, https://zoom.us/pricing]: ₹15,000 |
| Small advertising test | – | Two tests of about US$250 each, aimed at curious readers abroad: ₹44,000 [E] |
| Domain | Subdomain of a domain already held | ₹0–1,500 |
| **Year** | **₹0** | **About ₹70,000–1,10,000 (US$800–1,250)**, before any travel |

## What could not be found

- Weekend, midweek, rains and peak rates for the larger houses (only two houses publish both).
- Any written block-booking rate, management-contract terms or minimum guarantee.
- A house of 12 or more rooms with their own bathrooms in Mulshi or Tamhini.
- Published fees of any Maharashtra handler for a private foreign group.
- Accreditation of Pune hospitals other than Noble, and rural response times.
- The exact text of the 5% tour-operator condition on input credit.
