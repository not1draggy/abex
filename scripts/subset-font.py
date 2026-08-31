#!/usr/bin/env python3
"""
Generovanie fonts/SourceSerif4-Variable-subset.woff2.

Zdroj:  https://github.com/google/fonts/raw/main/ofl/sourceserif4/SourceSerif4[opsz,wght].ttf
Závisí: pip install fonttools brotli

Os wght je orezaná na 400–600 (§3.2 pripúšťa len tieto dve váhy).
Os opsz zostáva celá 8–60 (display používa optickú veľkosť 60).
Znaková sada: latin + latin-ext v rozsahu, ktorý potrebuje slovenčina.
"""
from fontTools.subset import Options, Subsetter
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

SRC = "SourceSerif4[opsz,wght].ttf"
OUT = "fonts/SourceSerif4-Variable-subset.woff2"

RANGES = [
    (0x0020, 0x007E),  # základná latinka
    (0x00A0, 0x00FF),  # latin-1 (á é í ó ú ý ô ä, nbsp, §, °)
    (0x0100, 0x017F),  # latin extended-A (č ď ľ ĺ ň ŕ š ť ž)
    (0x02C6, 0x02DD),  # mäkčeň, dĺžeň, krúžok
    (0x0300, 0x030F),  # kombinujúce znamienka (poistka pre NFD)
    (0x2010, 0x201F),  # pomlčky a slovenské úvodzovky „ “
    (0x2020, 0x2022),
]
SINGLES = [0x2026, 0x2030, 0x2039, 0x203A, 0x2044, 0x2009, 0x200B,
           0x2011, 0x20AC, 0x2122, 0x2212, 0xFEFF, 0xFFFD]


def main() -> None:
    unicodes = {cp for a, b in RANGES for cp in range(a, b + 1)} | set(SINGLES)

    options = Options()
    options.layout_features = ["ccmp", "locl", "kern", "liga", "clig", "calt",
                               "mark", "mkmk", "rlig", "frac", "numr", "dnom", "case"]
    options.name_IDs = [0, 1, 2, 3, 4, 5, 6, 13, 14]
    options.name_legacy = False
    options.notdef_outline = True
    options.recalc_bounds = True
    options.drop_tables = ["DSIG"]

    font = TTFont(SRC, lazy=False)
    # Poradie je dôležité: instancer odstráni z gvar glyfy bez variácií,
    # čo by subsetter spustený po ňom neprežil.
    subsetter = Subsetter(options=options)
    subsetter.populate(unicodes=unicodes)
    subsetter.subset(font)
    font = instancer.instantiateVariableFont(font, {"wght": (400, 600)},
                                             updateFontNames=False)
    font.flavor = "woff2"
    font.save(OUT)


if __name__ == "__main__":
    main()
