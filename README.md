# Kesh-Joʻja — buyurtma tizimi

Mijoz mahsulotni tanlaydi, kg va narxni koʻradi, ism/telefon/manzil bilan buyurtma beradi. Buyurtma matni nusxalanadi va Instagram chat ochiladi.

Oddiy HTML/CSS/JS, build shart emas.

## Fayllar
- `index.html`, `style.css`, `app.js` — sahifa, dizayn, kod
- `config.js` — nom, ish vaqti, Instagram, Telegram, telefon, narxlar, Bor/Yoʻq (`on: true/false`), eslatmalar
- `images/` — mahsulot rasmlari

## GitHub Pages orqali internetga chiqarish
1. GitHub’da yangi repository oching (masalan, `kesh-joja`).
2. **Add file → Upload files** orqali shu papkadagi hamma fayllarni (`images` papkasi bilan) yuklang va **Commit** qiling.
3. **Settings → Pages → Build and deployment**: Source — *Deploy from a branch*, Branch — `main`, papka — `/ (root)`, **Save**.
4. 1–2 daqiqadan keyin sayt `https://<username>.github.io/kesh-joja/` manzilida ochiladi.

## Narx yoki Bor/Yoʻq oʻzgartirish
`config.js` ni oching, kerakli qiymatni oʻzgartiring (`p` — 1 kg narxi, `on: false` — “Yoʻq, qolmadi”) va commit qiling. Sayt oʻzi yangilanadi.
