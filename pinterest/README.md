# Pinterest workflow

Pins are ready but **not scheduled yet**. Start when the AdSense application goes in.

1. New recipes: `python3 scripts/make_pins.py` creates 3 pins per recipe in `public/pins/`.
2. Push to GitHub so the pin images are live on the site.
3. Make the schedule: `node scripts/make_pins_csv.mjs --start=YYYY-MM-DD --days=14 --per-day=5`
   (writes `pinterest/pins-<date>.csv` and records the pins in `scheduled.json` so they are never scheduled twice).
4. Pinterest (web, business account) > Settings > Bulk create Pins > upload the CSV.
5. Repeat every 2 weeks.
