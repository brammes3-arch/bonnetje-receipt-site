# Bonnetje Pro - Receipt Site

Een moderne, responsive website voor het verkopen van je Pro upgrade.

## 🚀 Snelle Setup

1. **Upload bestanden** naar je webhosting
2. **Vervang payment link** in `script.js`
3. **Test de site** lokaal of online
4. **Publiceer!**

## 🔧 Aanpassingen Maken

### Payment Link Instellen

Open `script.js` en vervang de placeholder link:

```javascript
// Zoek deze regel:
const purchaseUrl = 'https://gumroad.com/l/YOUR_PRODUCT_ID';

// Vervang met jouw echte link:
const purchaseUrl = 'https://gumroad.com/l/bonnetje-pro';
// OF voor Payhip:
const purchaseUrl = 'https://payhip.com/b/jouw-product-id';
```

### Prijs Aanpassen

In `index.html`, zoek naar:
```html
<span class="amount">9</span>
```

En in de button tekst:
```html
<span class="button-text">Koop Pro - €9</span>
```

### Features Aanpassen

Bewerk de features lijst in `index.html` onder de `<ul class="features-list">` sectie.

### Kleuren Aanpassen

In `styles.css`, zoek naar:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

Vervang met jouw merkkleuren.

## 📱 Responsive Design

De site is volledig responsive en werkt op:
- Desktop computers
- Tablets
- Smartphones

## 🎨 Features

- ✨ Moderne gradient achtergrond
- 🎯 Hover effecten en animaties
- 📱 Volledig responsive
- ⚡ Snelle laadtijd
- 🔒 Veilige payment integratie
- 📊 Analytics ready (Google Analytics)

## 🛠 Technische Details

- **HTML5** semantische markup
- **CSS3** met moderne features
- **Vanilla JavaScript** (geen frameworks)
- **Mobile-first** responsive design
- **SEO-vriendelijk**

## 📈 Analytics Integratie

De site is voorbereid voor Google Analytics. Voeg je tracking code toe aan `index.html`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

## 🚀 Deployment

### Statische Hosting (Aanbevolen)
- Netlify
- Vercel  
- GitHub Pages
- Firebase Hosting

### Traditionele Hosting
Upload alle bestanden naar je `public_html` of `www` folder.

## 🔍 Testing

Test deze functionaliteiten:
- [ ] Payment button werkt
- [ ] Responsive design op mobiel
- [ ] Alle animaties werken smooth
- [ ] Links in footer werken
- [ ] Loading states werken

## 💡 Tips

1. **Test altijd** je payment flow volledig
2. **Gebruik HTTPS** voor veilige payments
3. **Optimaliseer afbeeldingen** voor snellere laadtijd
4. **Monitor conversies** met analytics
5. **A/B test** verschillende prijzen/teksten

## 🆘 Support

Voor vragen over aanpassingen, check de comments in de code bestanden.

