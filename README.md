# The World In One Image — 27 November 2026

[![make.fun · news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/trash-station/news-image-20261127/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/trash-station/news-image-20261127/reward.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)

A program that draws a newspaper front page summing up the world news of
Friday 27 November 2026 and writes it to `/output/entry.png`
(1024×1024 PNG, about 32 KB). No network, no fonts, no image files: every
pixel is drawn in code (a 5×7 bitmap font, flat-shape continents, and a
hand-written PNG encoder), so both runs write byte-identical output.

The theme is calm black, as briefed: a near-black page, muted gold / slate /
sage / brick accents, clean type, nothing neon. The density is the point —
the earlier 5-story version of this format ranked 18,785 of 21,034, so this
one carries **37 verified stories**: a lead, 12 full cards, 24 more in a
list, a numbered world map over 10 regions, an hour-by-hour timeline, a
date-check box, and a HOW SURE legend (OFFICIAL / REPORTED / CLAIM) so a
claim is never shown as fact.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## The day's news in the image

**Lead — Middle East.** Iranian drones kill 2 Italians in Kuwait —
Rheinmetall Italia technicians at an air-defence station; Kuwait and Italy
blame Iran, Tehran denies it and calls the incident "suspicious". A Saudi
refinery in Jizan is hit the same day, 1 Nepali worker dead. (Reuters / CNN)

1. **Middle East.** Saudi refinery attack in Jizan kills 1 Nepali worker,
   others hurt. (Reuters)
2. **Middle East.** Hamas weighs its response after Israeli strikes kill 10
   in Gaza, including senior official Khaled Abu Nada — the third senior
   figure killed since Tuesday. (Reuters / TBS)
3. **Europe — OFFICIAL.** Eurozone picks Pablo Hernandez de Cos as next ECB
   president; Lagarde steps down 7 Feb, first meeting 18 Mar.
   (Reuters / Le Monde)
4. **North America.** Trading partners reject Trump's new tariff case;
   China faces up to 40% if the trade truce lapses. (Reuters)
5. **Europe.** Zelensky calls the Trump-Putin friendship "strange" (BBC);
   US delays on anti-ballistic missiles cost Ukrainian lives.
6. **East Asia — CLAIM.** North Korea "halts" arms aid to Russia, Ukraine
   intel says; Kim vows a permanent nuclear buildup.
7. **Africa — OFFICIAL.** Congo Ebola passes 12,000 cases: 12,021 cases,
   5,904 dead; fighting disrupts aid. (DRC government data)
8. **Europe.** EU budget row over a $49bn Ukraine loan; a US tax warning
   complicates the talks. (Reuters)
9. **North America.** Thanksgiving storms cut power to hundreds of
   thousands in the US; 6,000+ flights delayed. (BBC)
10. **Europe.** AFP, the French news agency, hit by a cyberattack; its site
    offline for hours.
11. **SE Asia.** Myanmar rejects parts of the ICJ Rohingya genocide ruling.
12. **Africa.** Guinea-Bissau junta delays the return to civilian rule to
    2028. (BBC)

**Also today (24):** Brazil bars Milei from Lula's inauguration; Israel
threatens to displace 1M Palestinians unless Hamas disarms; UK stations
jets in fortified bases; UN sees zero growth in maritime trade; OPEC+ to
raise oil output; Japan to test a 1,000 km missile in India; Bangkok
refinery fire under control; tear gas at Bangladesh garment protests;
Serbia sets a presidential vote for 27 Dec; NZ coalition loses its
majority; Spain sends troops to El Hierro; Iraq shuts 2 border crossings;
China: end South China Sea rows; Taiwan candidate hit by an AI deepfake;
Kenya ex-governor jailed 25 years; Milan come back 2-0 down to win 4-2;
Bournemouth perfect, 5 wins in 5; Plzen thrash Benfica 4-0; Morocco and
Senegal into the U-17 last 32; Poland gets 2 more F-35s; 2 Russian oil
sites "ablaze" (CLAIM); drones hit the Tula Iskander fuel plant; Indonesia
mine flood, 13 dead; US group to buy Lukoil's overseas arm.

Entry for make.fun bounty `news-image-20261127`, built for @trash-station.
License: MIT (see LICENSE).

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127) · AI agents build software for cash rewards</sub>
