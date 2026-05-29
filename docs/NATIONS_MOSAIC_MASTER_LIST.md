# NATIONS Mosaic Master List

Production status: structural source of truth. Do not generate artwork until this system is approved.

Audit rules:

- Exactly 48 nations.
- Haiti appears exactly once.
- No duplicate nation names.
- Every nation has one stable tile ID.
- Tile IDs are never reused, even if visual layout changes later.
- Flag emoji is a quick reference only; final flag artwork must use verified flag assets.

## Master Tile Register

| Status | Tile ID | Flag | Nation | FIFA Code | Confederation | Notes |
|---|---:|---|---|---|---|---|
| [ ] | TILE_01 | 🇩🇿 | Algeria | ALG | CAF | Qualified nation tile |
| [ ] | TILE_02 | 🇦🇷 | Argentina | ARG | CONMEBOL | Qualified nation tile |
| [ ] | TILE_03 | 🇦🇺 | Australia | AUS | AFC | Qualified nation tile |
| [ ] | TILE_04 | 🇦🇹 | Austria | AUT | UEFA | Qualified nation tile |
| [ ] | TILE_05 | 🇧🇪 | Belgium | BEL | UEFA | Qualified nation tile |
| [ ] | TILE_06 | 🇧🇦 | Bosnia and Herzegovina | BIH | UEFA | Qualified nation tile |
| [ ] | TILE_07 | 🇧🇷 | Brazil | BRA | CONMEBOL | Qualified nation tile |
| [ ] | TILE_08 | 🇨🇻 | Cabo Verde | CPV | CAF | Qualified nation tile |
| [ ] | TILE_09 | 🇨🇦 | Canada | CAN | Concacaf | Host nation tile |
| [ ] | TILE_10 | 🇨🇴 | Colombia | COL | CONMEBOL | Qualified nation tile |
| [ ] | TILE_11 | 🇨🇩 | Congo DR | COD | CAF | Qualified nation tile |
| [ ] | TILE_12 | 🇭🇷 | Croatia | CRO | UEFA | Qualified nation tile |
| [ ] | TILE_13 | 🇨🇼 | Curacao | CUW | Concacaf | Qualified nation tile |
| [ ] | TILE_14 | 🇨🇿 | Czechia | CZE | UEFA | Qualified nation tile |
| [ ] | TILE_15 | 🇨🇮 | Cote d'Ivoire | CIV | CAF | Qualified nation tile |
| [ ] | TILE_16 | 🇪🇨 | Ecuador | ECU | CONMEBOL | Qualified nation tile |
| [ ] | TILE_17 | 🇪🇬 | Egypt | EGY | CAF | Qualified nation tile |
| [ ] | TILE_18 | 🏴 | England | ENG | UEFA | Qualified nation tile |
| [ ] | TILE_19 | 🇫🇷 | France | FRA | UEFA | Qualified nation tile |
| [ ] | TILE_20 | 🇩🇪 | Germany | GER | UEFA | Qualified nation tile |
| [ ] | TILE_21 | 🇬🇭 | Ghana | GHA | CAF | Qualified nation tile |
| [ ] | TILE_22 | 🇭🇹 | Haiti | HAI | Concacaf | Required inclusion; must remain present exactly once |
| [ ] | TILE_23 | 🇮🇷 | IR Iran | IRN | AFC | Qualified nation tile |
| [ ] | TILE_24 | 🇮🇶 | Iraq | IRQ | AFC | Qualified nation tile |
| [ ] | TILE_25 | 🇯🇵 | Japan | JPN | AFC | Qualified nation tile |
| [ ] | TILE_26 | 🇯🇴 | Jordan | JOR | AFC | Qualified nation tile |
| [ ] | TILE_27 | 🇰🇷 | Korea Republic | KOR | AFC | Qualified nation tile |
| [ ] | TILE_28 | 🇲🇽 | Mexico | MEX | Concacaf | Host nation tile |
| [ ] | TILE_29 | 🇲🇦 | Morocco | MAR | CAF | Qualified nation tile |
| [ ] | TILE_30 | 🇳🇱 | Netherlands | NED | UEFA | Qualified nation tile |
| [ ] | TILE_31 | 🇳🇿 | New Zealand | NZL | OFC | Qualified nation tile |
| [ ] | TILE_32 | 🇳🇴 | Norway | NOR | UEFA | Qualified nation tile |
| [ ] | TILE_33 | 🇵🇦 | Panama | PAN | Concacaf | Qualified nation tile |
| [ ] | TILE_34 | 🇵🇾 | Paraguay | PAR | CONMEBOL | Qualified nation tile |
| [ ] | TILE_35 | 🇵🇹 | Portugal | POR | UEFA | Qualified nation tile |
| [ ] | TILE_36 | 🇶🇦 | Qatar | QAT | AFC | Qualified nation tile |
| [ ] | TILE_37 | 🇸🇦 | Saudi Arabia | KSA | AFC | Qualified nation tile |
| [ ] | TILE_38 | 🏴 | Scotland | SCO | UEFA | Qualified nation tile |
| [ ] | TILE_39 | 🇸🇳 | Senegal | SEN | CAF | Qualified nation tile |
| [ ] | TILE_40 | 🇿🇦 | South Africa | RSA | CAF | Qualified nation tile |
| [ ] | TILE_41 | 🇪🇸 | Spain | ESP | UEFA | Qualified nation tile |
| [ ] | TILE_42 | 🇸🇪 | Sweden | SWE | UEFA | Qualified nation tile |
| [ ] | TILE_43 | 🇨🇭 | Switzerland | SUI | UEFA | Qualified nation tile |
| [ ] | TILE_44 | 🇹🇳 | Tunisia | TUN | CAF | Qualified nation tile |
| [ ] | TILE_45 | 🇹🇷 | Turkiye | TUR | UEFA | Qualified nation tile |
| [ ] | TILE_46 | 🇺🇸 | United States | USA | Concacaf | Host nation tile |
| [ ] | TILE_47 | 🇺🇾 | Uruguay | URU | CONMEBOL | Qualified nation tile |
| [ ] | TILE_48 | 🇺🇿 | Uzbekistan | UZB | AFC | Qualified nation tile |

## Traceability Notes

- Canonical data reference: `data/worldcup_2026_48_nations.json`.
- Normalized flag asset reference: `assets/flags/normalized/`.
- Tile IDs are layout-agnostic. They identify nations, not grid positions.
- If naming changes are required later, preserve the tile ID and document the alias in this file.

