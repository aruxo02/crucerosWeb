import { mar } from './es.mjs';

export default {
  marca: 'Cruises', ayuda: 'Help', saltar: 'Skip to content', descargar: 'Download on', pronto: 'Coming soon', actualizado: 'Last updated:',
  pie: 'Cruises is an independent app. It is not a cruise line or a travel agency, and it is not affiliated with the companies shown in it. Trademarks belong to their owners.',
  paginas: {
    inicio: {
      archivo: 'index.html', titulo: 'Cruises: track the price of your cruise', resumen: 'Search thousands of sailings, follow the cabin you like and find out when its price changes. For iPhone and Android.',
      html: c => `<div class="portada"><div class="dentro"><div class="izq">
<h1>Track the price of your cruise</h1>
<p class="lema">Pick a cruise and a cabin. When the price goes up or down, we tell you.</p>
${c.tiendas}
<div class="barco">${c.barco}</div></div>
<div class="movil"><img src="${c.raiz}img/en-2.webp" width="600" height="1304" alt="Following screen: three cruises with their current price and how much they have dropped"></div></div>${mar}</div>

<section class="bloque"><h2>Over 35,000 sailings from 20 cruise lines</h2>
<div class="fila"><div><h3>Search your way</h3><p>Filter by destination, dates, cruise line and number of guests. Prices come from the cruise lines’ websites, and each cruise links to theirs so you can book.</p></div><div class="toma"><img loading="lazy" src="${c.raiz}img/en-1.webp" width="600" height="1304" alt="Search form with destination, dates, passengers and cruise line"></div></div>
<div class="fila"><div><h3>Every cabin, with its own price</h3><p>Compare inside, ocean view, balcony and suite. Put several cabins in one trip, and follow several options on the same ship.</p></div><div class="toma abajo"><img loading="lazy" src="${c.raiz}img/en-4.webp" width="600" height="1304" alt="Cabin and guest picker with the trip total"></div></div>
<div class="fila"><div><h3>See how the price moves</h3><p>The chart shows how the total for your trip has changed, with your cabins and your travel companions. It also tells you whether taxes are included.</p></div><div class="toma abajo"><img loading="lazy" src="${c.raiz}img/en-3.webp" width="600" height="1304" alt="Cruise page with the price history chart"></div></div>
</section>

<section class="bloque"><h2>Free, or Premium for $3 a month</h2>
<div class="tabla"><table><thead><tr><td></td><th scope="col">Free</th><th scope="col">Premium</th></tr></thead><tbody>
<tr><th scope="row">Search and see prices</th><td>Yes</td><td>Yes</td></tr>
<tr><th scope="row">Options you can follow</th><td>1</td><td>Unlimited</td></tr>
<tr><th scope="row">Price change alerts</th><td>Inside the app</td><td>Push notification</td></tr>
<tr><th scope="row">Price chart</th><td>1 month</td><td>Up to 6 months</td></tr>
<tr><th scope="row">“Book now or wait?” advice</th><td>No</td><td>Yes</td></tr>
<tr><th scope="row">Compare up to 3 cruises</th><td>No</td><td>Yes</td></tr>
</tbody></table></div>
<p class="nota">Premium renews every month until you cancel it in your app store. You see the exact price in your currency before you pay.</p></section>

<section class="bloque"><h2>Frequently asked questions</h2>
<details><summary>Can I book in the app?</summary><p>No. The app takes you to the cruise line’s website and you book there. The price that counts is the one the cruise line shows you when you book.</p></details>
<details><summary>Do I need an account?</summary><p>No. We don’t ask for a name, an email or a password.</p></details>
<details><summary>Do prices include taxes?</summary><p>When the cruise line publishes them, we add them to the total. If it doesn’t, the app says “Taxes not included”.</p></details>
<details><summary>Which languages does it support?</summary><p>26, including Spanish, English, French, German, Italian, Portuguese, Polish, Dutch, Arabic, Chinese and Japanese. The app uses your phone’s language.</p></details>
</section>
<div class="cierre"><h2>Your next trip, at the price you were waiting for</h2>${c.tiendas}</div>`,
    },
    privacidad: {
      archivo: 'privacy.html', titulo: 'Privacy policy', corto: 'Privacy', fecha: true, resumen: 'What data the Cruises app uses, why, who it is shared with and how to delete it.',
      html: c => `<p>This policy explains what data is handled by the Cruises app (called “Cruceros” in Spanish) for iPhone and Android, and by this website.</p>
<div class="caja"><p><strong>In short:</strong> we don’t ask for your name, email or phone number. There are no ads or analytics tools, and we don’t sell data. We keep what we need to follow your cruises, send you alerts and check your subscription.</p></div>
<h2>Who is responsible</h2>
<p>${c.quien}. For any privacy matter: ${c.correo}.</p>
<h2>What data we use and why</h2>
<div class="tabla"><table><thead><tr><th>Data</th><th>Purpose</th><th>Legal basis</th></tr></thead><tbody>
<tr><td>Random identifier the app creates when first opened, and whether your phone is an iPhone or Android</td><td>Recognise your installation without asking for an account</td><td>Providing the service</td></tr>
<tr><td>Cruises, cabins and number of guests you follow, and the alerts generated</td><td>Watch prices and show you changes</td><td>Providing the service</td></tr>
<tr><td>Phone’s push notification token and language</td><td>Send you alerts in your language</td><td>Your permission, which you can withdraw in your phone’s settings</td></tr>
<tr><td>Premium subscription status and history</td><td>Activate Premium and restore your purchase</td><td>Performing the contract</td></tr>
<tr><td>IP address and technical connection data</td><td>Respond to the app and protect the server</td><td>Legitimate interest in security</td></tr>
<tr><td>What you write to us by email</td><td>Reply to you</td><td>Legitimate interest in handling your query</td></tr>
</tbody></table></div>
<p>We don’t access your location, contacts, photos, camera or microphone. We don’t see your card details: Apple or Google handle the payment. We make no automated decisions that affect you legally.</p>
<h2>Who it is shared with</h2>
<ul><li><strong>Apple and Google:</strong> charge the subscription and deliver notifications.</li>
<li><strong>RevenueCat:</strong> checks whether your subscription is active. It receives your random identifier and the purchase data.</li>
<li><strong>Expo:</strong> sends the notifications. It receives the push token and the text of the alert.</li>
<li><strong>${c.v('alojamiento')}:</strong> hosts our server.</li>
<li><strong>Cruise lines:</strong> cruise photos load from their servers, which receive your IP address. If you tap “Go to cruise line”, their website opens and their policy applies.</li></ul>
<p>We may also hand over data when the law requires it.</p>
<h2>Data outside your country</h2>
<p>Some of these companies are in the United States. When data is sent outside the European Economic Area, we rely on the safeguards the law provides, such as the European Commission’s standard contractual clauses or adequacy decisions.</p>
<h2>How long we keep it</h2>
<p>What you follow and your identifier are kept while you use the app or until you ask us to delete them. Uninstalling the app deletes what is on your phone, but not what is on the server: for that, follow the steps in <a href="${c.eliminar}">Delete my data</a>. We may keep purchase data that tax rules require.</p>
<h2>How we protect it</h2>
<p>The app and the server communicate over an encrypted connection (HTTPS). Your installation’s key is kept in the phone’s secure storage, and the server only holds a hash from which it can’t be recovered.</p>
<h2>Your rights</h2>
<p>You can ask to access your data, correct it, delete it, take it with you, restrict its use or object to it. Write to ${c.correo}; we reply within one month at most. If you think we haven’t handled it properly, you can complain to your country’s data protection authority (in Spain, the <a href="https://www.aepd.es">AEPD</a>).</p>
<h2>Children</h2><p>The app is not aimed at children under 16 and we don’t knowingly collect their data. If you believe we hold a child’s data, write to us and we will delete it.</p>
<h2>This website</h2><p>This website uses no cookies or analytics tools. The company that hosts it may log your IP address for security.</p>
<h2>Changes</h2><p>If we change this policy, we will publish the new version here with its date. If the change is significant, we will tell you in the app.</p>`,
    },
    terminos: {
      archivo: 'terms.html', titulo: 'Terms of use', corto: 'Terms', fecha: true, resumen: 'Terms for using the Cruises app and the Premium subscription.',
      html: c => `<p>These terms are an agreement between you and ${c.v('titular')} (${c.v('pais')}) on the use of the Cruises app (called “Cruceros” in Spanish). By using it, you accept them.</p>
<h2>What the app does</h2><p>Cruises gathers prices published by cruise lines, lets you follow them and tells you when they change. It is not a cruise line or a travel agency, it doesn’t sell cruises and it takes no commission on them. You book with the cruise line, on its terms.</p>
<h2>Prices are for guidance</h2>
<ul><li>They can change or sell out between one check and the next. The price that counts is the one the cruise line shows you when you book.</li>
<li>They are shown per person in a cabin for two. The total for one person, or for three or more, is an estimate.</li>
<li>The app says whether taxes are included. Tips, extras and transport are not.</li>
<li>The “Book now or wait?” advice is based on past prices and doesn’t guarantee what will happen.</li>
<li>Alerts may be delayed or not arrive for reasons beyond our control, such as your connection or phone settings.</li></ul>
<h2>Premium subscription</h2>
<ul><li><strong>What it is:</strong> Cruises Premium, a one-month subscription that renews automatically.</li>
<li><strong>What it includes:</strong> unlimited followed options, push notifications, up to 6 months of price chart, booking advice and a comparison of up to 3 cruises.</li>
<li><strong>Price:</strong> $3 a month or the equivalent. You see the exact amount in your currency before confirming.</li>
<li><strong>Payment:</strong> charged to your Apple or Google account when you confirm the purchase.</li>
<li><strong>Renewal:</strong> it renews every month at the same price unless you cancel at least 24 hours before the period ends.</li>
<li><strong>Cancelling:</strong> in the subscription settings of the <a href="https://apps.apple.com/account/subscriptions">App Store</a> or <a href="https://play.google.com/store/account/subscriptions">Google Play</a>. You keep Premium until the end of the period you paid for. Uninstalling the app doesn’t cancel the subscription.</li>
<li><strong>Refunds:</strong> handled by the store where you bought it. This doesn’t limit your right of withdrawal or any other right the law gives you.</li></ul>
<h2>Fair use</h2><p>You may use the app for personal purposes. You may not extract its data in bulk, try to access the server without permission, get around plan limits or use the app for anything illegal.</p>
<h2>Intellectual property</h2><p>The app, its texts and its drawings are ours or used under licence. The cruise lines’ names, trademarks and photos belong to their owners and are used to identify each cruise.</p>
<h2>Liability</h2><p>We work to keep the app running well, but we can’t guarantee that it will always be available or that all data will be accurate. We are not responsible for bookings you make with third parties. None of this limits the rights the law gives you as a consumer, or our liability where the law doesn’t allow it to be limited.</p>
<h2>If you download the app from the App Store</h2><p>This agreement is between you and us, not with Apple. Apple has no obligation to provide maintenance or support, and is not responsible for claims about the app. You have a non-transferable licence to use it on Apple devices you own or control, as the App Store rules allow. If the app fails to meet an applicable warranty, you can notify Apple to have the purchase price refunded. Apple and its subsidiaries are third-party beneficiaries of this agreement and may enforce it. You declare that you are not in a country embargoed by the United States or on its lists of restricted parties.</p>
<h2>Changes and end of service</h2><p>We may update these terms; we will publish the new version here and tell you in the app if the change is significant. You can stop using the app whenever you like. If we close the service, we will announce it in advance.</p>
<h2>Applicable law</h2><p>The law of ${c.v('pais')} applies. If you are a consumer, you keep the protection of the mandatory rules of the country where you live and can go to its courts.</p>
<h2>Contact</h2><p>${c.quien}. ${c.correo}.</p>`,
    },
    aviso: {
      archivo: 'legal.html', titulo: 'Legal notice', resumen: 'Details of the owner of the Cruises app and this website.',
      html: c => `<ul><li><strong>Owner:</strong> ${c.v('titular')}</li>${c.d.nif ? `<li><strong>Tax ID:</strong> ${c.esc(c.d.nif)}</li>` : ''}<li><strong>Country:</strong> ${c.v('pais')}</li>${c.d.direccion ? `<li><strong>Address:</strong> ${c.esc(c.d.direccion)}</li>` : ''}<li><strong>Email:</strong> ${c.correo}</li></ul>
<p>This website presents the Cruises app and publishes its legal documents. The prices in the screenshots were real on the day they were taken and may have changed.</p>
<p>App Store and iPhone are trademarks of Apple Inc. Google Play and Android are trademarks of Google LLC. Cruise line trademarks belong to their owners. None of these companies sponsors the app.</p>`,
    },
    soporte: {
      archivo: 'support.html', titulo: 'Help and contact', corto: 'Help', resumen: 'Help with alerts, the Premium subscription and prices in the Cruises app.',
      html: c => `<p>Write to ${c.correo}. Tell us which phone you have and which screen you were on; a screenshot helps a lot.</p>
<h2>I’m not getting alerts</h2><p>Push notifications are part of Premium. Check in Profile that they are turned on and, in your phone’s settings, that Cruises is allowed to send them. On Android, exclude the app from battery saving.</p>
<h2>The price doesn’t match the cruise line’s</h2><p>The price can change between two checks. Also see whether the app says “Taxes not included” and whether the cruise line’s website uses the same currency. The cruise line’s price is the one that counts.</p>
<h2>I paid and don’t have Premium</h2><p>Open Premium and tap “Restore purchase”, using the same Apple or Google account you paid with. If nothing changes, write to us.</p>
<h2>I want to cancel Premium</h2><p>You cancel in the store: <a href="https://apps.apple.com/account/subscriptions">App Store subscriptions</a> or <a href="https://play.google.com/store/account/subscriptions">Google Play subscriptions</a>. Uninstalling the app doesn’t cancel it.</p>
<h2>I want a refund</h2><p>The store handles it: <a href="https://reportaproblem.apple.com">Apple</a> or <a href="https://support.google.com/googleplay/answer/2479637">Google Play</a>.</p>
<h2>I want to delete my data</h2><p>Follow the steps in <a href="${c.eliminar}">Delete my data</a>.</p>`,
    },
    eliminar: {
      archivo: 'delete-data.html', titulo: 'Delete my data', resumen: 'How to delete your anonymous account and data from the Cruises app.',
      html: c => `<p>Cruises (“Cruceros” in Spanish) creates an anonymous account on your phone, with no name or email. You can delete it, with all its data, in two ways.</p>
<h2>In the app</h2><ol><li>Open Cruises and go to <strong>Profile</strong>.</li><li>Tap <strong>Delete my data</strong>.</li><li>Confirm. Deletion is immediate and can’t be undone.</li></ol>
<h2>By email</h2><p>Write to ${c.correo} with the subject “Delete my data” and include the <strong>user code</strong> shown in Profile. We need it to know which data is yours, because we don’t store your name. We will do it within 30 days and confirm it to you.</p>
<h2>What is deleted</h2><ul><li>Your identifier and the installation’s key.</li><li>The cruises you follow and your alerts.</li><li>The push token and language.</li></ul>
<h2>What may be kept</h2><p>Purchase records held by Apple, Google or RevenueCat, and those tax rules require us to keep, for as long as the law says.</p>
<h2>If you have Premium</h2><p>Deleting your data <strong>doesn’t cancel the subscription</strong>. Cancel it first in the <a href="https://apps.apple.com/account/subscriptions">App Store</a> or <a href="https://play.google.com/store/account/subscriptions">Google Play</a>.</p>`,
    },
  },
};
