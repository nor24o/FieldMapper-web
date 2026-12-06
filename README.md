# FieldMapper – website

Map fields, plan planting layouts and stake them out with a GPS / RTK receiver – right in the browser.

**Open the app: https://nor24o.github.io/FieldMapper-web/**

Works on desktop and Android Chrome / Edge. Add it to the home screen to use it like an app; it keeps working offline once loaded.

## What it can do

- **Fields** – draw boundaries on the map or walk them with GPS, add zones, measure distances and areas
- **Planting** – generate planting layouts (rows, square, triangle / quincunx), paint rows by hand, mix varieties, track each point (planted, failed, blocked, replanted)
- **Stake-out** – walk to every planting point with distance and direction, record where each plant really went (as-planted accuracy)
- **Tractor guidance** – A–B lines, passes, headlands, lightbar, coverage map
- **GPS** – USB / serial (Web Serial, WebUSB), Bluetooth LE receivers, phone location, built-in simulator; accuracy, satellites and signal charts
- **Import / export** – KML, GPX, GeoJSON, CSV; full backup and restore

Your data stays in your browser (nothing is uploaded). Make backups from *More → Backup*.

## Good to know

- Receivers over USB or Bluetooth need Chrome or Edge and an https page (this site is https).
- **RTK corrections (NTRIP)**: browsers can't talk to NTRIP casters directly, so the website needs a small relay running on your own computer or server. Enter its address in *GPS → RTK corrections → Relay address*. Without a relay you can still feed corrections to the receiver by radio or another app.
- The website keeps the map north up. Heading-up rotation, 3D view and the raw NMEA tools are only in the Android app.

This repository contains only the built website; it is updated automatically.
Third-party licences: see [THIRD-PARTY-NOTICES.txt](THIRD-PARTY-NOTICES.txt).
