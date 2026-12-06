# Ziedi Ogre: content audit & site map

Step 2 of the rebuild. Based on everything pulled from ziediogre.lv on 2026-12-06 (see `content/source/`) and the client brief.

---

## 1. Critical findings (fix these or the new site fails its goal)

| # | Finding | Why it matters | Fix |
|---|---|---|---|
| 1 | **No online payment.** Checkout sends an email, then "all payment info is handled via WhatsApp". | The #1 goal is online orders. Every order needs a manual chat, and buyers abroad will drop off. | Real checkout with card + Latvian bank links (Swedbank, SEB, Citadele, Luminor) + Apple/Google Pay. Montonio or Stripe. |
| 2 | **Two different legal entities.** Kontakti: *Ziedi Ogre SIA, 40203428136*. Privacy policy: *SIA Daba Rada, 40203201017*. | An e-shop must show one correct seller (EU distance-selling rules). | Resolved: seller is SIA Ziedi Ogre. Update the privacy policy. |
| 3 | **No terms of sale / returns page.** | Legally required for an online shop in Latvia. Perishable goods are exempt from the 14-day return, but the terms must say so. | New "Lietošanas noteikumi" page. |
| 4 | **The best selling points are missing**: family business, mother & daughter, 15–20 years, the 24/7 flower vending machine (first in Ogre). | These are what make people choose them and remember them. Right now the site says none of it. | Dedicated story sections + vending machine page. |
| 5 | **Latvian only.** | Fine for now: the new site is Latvian-first (decided 2026-12-06). | Build with translation in mind so English can be added later without a rebuild. |
| 6 | **Gift cards and toppers are sold as separate products** and "add a card" is a link out of the cart. | Lost add-on revenue; clunky. | Card message, topper, balloon and chocolate become add-ons on the product page and in the cart. |

---

## 2. Page-by-page audit

| Page (old URL) | What's there | Verdict | Notes |
|---|---|---|---|
| Home `/` | One intro sentence + 12 category tiles | **Rewrite** | Keep the intro sentence's idea; build a real homepage (see §5). |
| Katalogs `/katalogs-2/` | Widget grid, no text | **Replace** | Becomes `/veikals` with filters. |
| Kontakti `/kontakti/` | 2 salons, phones, hours, legal data, 13 photos | **Keep + restructure** | Split into "Saloni" (with map + hours) and footer legal data. The interior photos (`telpas-*`) are 1024px only; fine for a gallery, too small for heroes. |
| Par piegādi `/par-piegadi/` | 11 delivery zones with prices, 7 days a week, same-day before 15:00 (Sun 13:00) | **Keep (core info)** | Good, clear content. Becomes the delivery page + checkout logic (zone → price, cutoff). |
| Par apmaksu `/par-apmaksu/` | "Payment via WhatsApp" | **Drop** | Replaced by real payment; becomes a short FAQ answer. |
| Instrukcija ziediem `/i/` | Flower care letter (cut stems, change water, oasis) | **Keep + polish** | Lovely warm tone. Short URL `/i/` suggests it's on a QR card in bouquets; **keep that URL working.** |
| Kāzām `/kazas/` | Widget page, no text | **Rewrite** | Becomes a wedding landing page with an inquiry form. |
| Izejmateriāli `/izejmateriali/` | Heading + empty list | **Drop** | Empty. Ask client if they sell floristry supplies; if not, remove. |
| Privātuma politika | Thin, wrong/old entity | **Rewrite** | Proper GDPR policy + cookie policy. |
| Cart / Checkout | WooCommerce defaults + WhatsApp note | **Rebuild** | Delivery date & time, recipient details, card message, pickup salon choice. |
| Blog: Rozes / Peonijas / Hortenzijas & Kāzas | Long, generic flower-symbolism articles | **Rewrite or merge** | Useful for SEO, but they read like generic filler. Merge into one "Wedding flower guide" with their own photos. |
| Blog: Baloni, Kartiņas, Konfekšu pušķi | Almost empty | **Drop** | Covered by shop categories. |

---

## 3. Product catalog audit (229 products)

**Data quality**
- 187 of 229 products (82%) have **no real description**.
- Many names are just numbers ("Vainags nr. 17", "Štrauss nr. 5"). Typos: "Vinags nr.17", "Līgavas puškis".
- **Duplicates**: "Štrauss nr.12" ×2, "Līgavas pušķis Maigais" ×2 (€40 and €50), "Aproce vedējmātei" ×2 (€10 and €15), "Folija balons Happy Birthday" ×2.
- 2 products priced **€0** ("Kāzu komplekts Boho stilā", "Līgavas pušķis"), 4 with **no image**, 8 out of stock.
- 10 foil number balloons (0–9) are separate products. Should be **one product with a digit choice**.
- 128 products sit in several categories at once. Seasonal (Valentīndienai) and size (XXL) are mixed in with product types.
- "ziediogre.lv piedāvā" (62 products) means "available in the salons". That's useful info, but it shouldn't be a category.

**Price range**: €1 (cards) to €450 (101 roses); typical bouquet €30–55.

### Proposed category structure: 27 categories become 7

| New category | Takes in (old) | Approx. count |
|---|---|---|
| **Ziedu pušķi** / Bouquets | Ziedu pušķi, Rozes, Tulpju pušķi, XXL | ~70 |
| **Ziedi kastītē & grozi** / Boxes & baskets | Ziedi kastītē, Ziedu grozi, Dekoratīvās kompozīcijas, ziedu somiņas/konverti, krūzes | ~40 |
| **Saldās dāvanas** / Sweet gifts | Konfekšu pušķi, Konfektes, makarūnu boxes, *flowers in bottles* (new) | ~10+ |
| **Baloni** / Balloons | Baloni, Kompozīcijas ar baloniem, *name balloons, feather balloons* (new) | ~25 |
| **Kāzām** / Weddings | Līgavu pušķi, Kāzu dekori, Kāzu komplekti | ~35 |
| **Sēru floristika** / Sympathy | Vainagi, Štrausi, Bēru pušķi | ~40 |
| **Dāvanas & papildinājumi** / Gifts & add-ons | Topperi, Kartiņas, toys, Dāvanu kartes | ~30 |

**These become filters and tags instead of categories:**
- **Occasion collections** that switch on by season: Valentīndiena, Māmiņdiena, 1. septembris, Izlaidumi, Dzimšanas diena, Mazuļa sagaidīšana.
- **Filters**: flower type (rozes, tulpes, hortenzijas, peonijas…), colour, size (incl. XXL), price.
- **Badge**: "Pieejams salonā šodien" (available in salon today), replacing "ziediogre.lv piedāvā".

---

## 4. Site map

Latvian first at `/`. English may come later at `/en/` (no Russian).

```
Sākums (Home)
│
├── Veikals (Shop)
│   ├── Ziedu pušķi
│   ├── Ziedi kastītē & grozi
│   ├── Saldās dāvanas
│   ├── Baloni
│   ├── Dāvanas & papildinājumi
│   ├── [Sezonas kolekcija]     ← e.g. Valentīndiena, shown only in season
│   └── Produkts (product page)
│
├── Kāzām (Weddings)            ← landing page + inquiry form + bridal shop
├── Sēru floristika (Sympathy)  ← calm, respectful page + shop + "call now"
├── Ziedu automāts 24/7         ← the vending machine: where, how, what's inside
├── Par mums (Our story)        ← mother & daughter, 15–20 years, the team
├── Saloni & kontakti           ← Ogre (Skolas 4) + Ikšķile (Rimi Super): map, hours, phone, WhatsApp
├── Piegāde (Delivery)          ← zones & prices map, same-day cutoff, pickup
│   └── Ziedi uz ārzemēm        ← send flowers abroad: how it works + request/order form
├── Ziedu kopšana (Flower care) ← old /i/ page, QR-friendly
├── Iedvesma (Journal)          ← optional: wedding flower guide, seasonal posts
│
├── Grozs → Pasūtījums → Paldies (Cart → Checkout → Thank you)
│
└── Footer / legal
    ├── Lietošanas noteikumi (Terms of sale)  ← new, required
    ├── Privātuma politika
    ├── Sīkdatņu politika (Cookies)
    └── BUJ (FAQ)
```

**Main navigation (6 items + cart):** Veikals · Kāzām · Sēru floristika · Ziedu automāts 24/7 · Par mums · Kontakti · 🛒 (LV/EN switch only once English exists)

---

## 5. Homepage outline

1. **Hero**: a strong seasonal bouquet photo, one line of copy, "Pasūtīt ziedus" button. Same-day delivery note ("Pasūti līdz 15:00, piegādājam šodien").
2. **Shop by category**: 5–6 large visual tiles.
3. **Bestsellers / available today**: a product carousel.
4. **Why us**: 3–4 points: 15–20 years · family florists · 7 days a week · two salons + 24/7 machine.
5. **24/7 vending machine feature**: photo + "first in Ogre", location, link.
6. **Weddings & Sympathy**: two side-by-side panels into those landing pages.
7. **Our story teaser**: mother & daughter photo, two sentences, link.
8. **Reviews**: Google reviews.
9. **Salons strip**: both locations, today's hours, map links.
10. **Instagram feed / footer**.

---

## 6. Checkout must support

- **Delivery or pickup.** Pickup lets the customer choose Ogre or Ikšķile.
- **Delivery date and time window.** Same-day disables itself after 15:00 (13:00 on Sundays).
- **Delivery zone and price**, from the 11 zones on the current site (Ogre €5 … Suntaži €25).
- **Recipient** name, phone and address, separate from the buyer's details.
- **Card message** (free text), plus optional topper, balloon and chocolate add-ons.
- **Online payment.** The order is confirmed by email; WhatsApp stays as a help channel.
- **Payment for buyers abroad:** Latvian bank links won't work for them, so offer card, Apple Pay and Google Pay.
- **Delivery outside Latvia.** Florists normally fulfil these through a partner network, so the product the recipient gets is similar, not identical. Plan this as a separate "Send flowers abroad" flow: country, date, budget, message, and a quoted or fixed price. Don't put it in the normal zone list.

---

## 7. SEO: don't lose existing rankings

- 301 redirects from every old URL (`/katalogs-kategorija/…`, `/katalogs/…`, `/kontakti/`, `/par-piegadi/` …) to its new equivalent.
- **Keep `/i/` live** (probably printed on QR cards).
- Target local search terms the current site already aims at: *ziedu piegāde Ogrē*, *ziedi Ogre*, *ziedu automāts Ogre*, *sēru vainagi Ogre*, *līgavas pušķis*. English terms later, if the English version is added.
- Google Business Profile for both salons, linked from the site.

---

## 8. Content we need from the client

- [ ] Brand colours (Rihards to supply), and **vector logo** (SVG/AI/PDF). Current file is a 960px JPG.
- [x] ~~Which legal entity is the seller?~~ **SIA Ziedi Ogre, reg. no. 40203428136** (confirmed 2026-12-06). "Daba Rada" in the old privacy policy is outdated.
- [x] ~~Send flowers abroad?~~ **Both**: people abroad order for delivery in Latvia, *and* they send flowers outside Latvia (confirmed by Rihards, likely; verify with client).
- [ ] **How do international orders work today?** Through a florist network (Fleurop-Interflora, Florajet, Teleflora…) or their own partner florists? Which countries, what lead time, what price? This decides whether abroad orders are a normal checkout or an "International order" request form.
- [x] Vending machine location: **outside the entrance of Rimi Hypermarket, Ogre** (confirmed 2026-12-06).
- [ ] Vending machine: photos, what it stocks, how payment works (nice-to-have; placeholders until then).
- [ ] Story: names, how they started, years in business, a photo of mother & daughter.
- [ ] Photoshoot: new hero images, salon interiors, the machine, the team. ~110 of the current photos are under 600px.
- [ ] Do they still sell floristry supplies (old "Izejmateriāli" page)?
- [ ] Which products to keep, rename or retire (I'll prepare a spreadsheet for them to mark up).
- [ ] Google reviews and Instagram handle.
- [ ] Do they want corporate customers (offices, events, regular deliveries)? This could become its own page later.
