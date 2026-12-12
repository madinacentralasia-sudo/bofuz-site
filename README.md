# bofuz.uz — Best of Uzbekistan

Static site in three languages (English at `/`, Russian at `/ru/`, Uzbek at `/uz/`), hosted on GitHub Pages.

- All texts live in `tools/content.py` and `tools/content2.py`; every text has `en`, `ru` and `uz`, so every change is made in all three languages at once.
- Excursion programmes and group services are read from `tools/data/` (copied from madinatour.uz; prices are kept the same).
- Build: `python3 tools/build.py` — regenerates every page, `sitemap.xml` and `llms.txt`. Commit the result and push.
