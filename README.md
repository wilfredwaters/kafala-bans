# Kafala Migration Bans

Animated map, 1998–2024, of bans on migrant domestic workers between their
home countries and the Kafala states (Bahrain, Iraq, Jordan, Kuwait, Lebanon,
Oman, Qatar, Saudi Arabia, UAE). Rebuilds Wil's 2014–2016 CartoDB map
("Where citizens are banned from working as maids in the Kafala States"),
whose data was lost when CARTO retired its old platform:
https://web.archive.org/web/20160506071057/https://ndthl.cartodb.com/viz/e09e337a-7f90-11e4-9dfa-0e9d821ea90d/public_map

Open `index.html`; `index.html#2015` opens at December 2015.

## Data

`data/bans.csv`: one row per ban, with start and end month, scope,
evidence (confirmed / reported / unconfirmed) and a news source.
`kafala_state` may be a group: GULF6 (GCC states) or KAFALA9 (GCC plus
Lebanon, Jordan, Iraq). Built from the bans listed in Wil's Dec 2015 Pluma
Blogs article and the 2016 map, dated from news reports, and carried
forward to 2024. Not exhaustive.

`data/carto-map-2024-screenshot.jpg`: the original map, from the Tooth drive.

## Build

    python3 tools/build.py      # data/bans.csv -> data.js
