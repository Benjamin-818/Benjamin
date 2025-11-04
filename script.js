// Sample beats data. Replace preview URLs and PayPal links with your actual files/links.
const beats = [
  {
    id: 'beat-001',
    title: 'Midnight Drive',
    bpm: 92,
    preview: 'https://cdn.simpleplaceholder.net/audio/short-loop-1.mp3',
    price: '29.99',
    paypal: 'https://www.paypal.com/paypalme/your-paypal-username/29.99'
  },
  {
    id: 'beat-002',
    title: 'Neon Skyline',
    bpm: 85,
    preview: 'https://cdn.simpleplaceholder.net/audio/short-loop-2.mp3',
    price: '39.99',
    paypal: 'https://www.paypal.com/paypalme/your-paypal-username/39.99'
  },
  {
    id: 'beat-003',
    title: 'Hologram',
    bpm: 100,
    preview: 'https://cdn.simpleplaceholder.net/audio/short-loop-3.mp3',
    price: '49.99',
    paypal: 'https://www.paypal.com/paypalme/your-paypal-username/49.99'
  }
];

function createBeatCard(b){
  const el = document.createElement('div');
  el.className = 'beat';
  el.innerHTML = `
    <div class="meta">
      <div>
        <div class="title">${b.title}</div>
        <div class="muted">BPM: ${b.bpm}</div>
      </div>
      <div class="price">$${b.price}</div>
    </div>
    <audio controls preload="none">
      <source src="${b.preview}" type="audio/mpeg">
      Your browser does not support audio playback.
    </audio>
    <div class="buy-row">
      <a class="btn btn-paypal" href="${b.paypal}" target="_blank" rel="noopener">Buy (PayPal)</a>
      <button class="btn btn-apple" onclick="applePayDemo(${b.price})">Buy (Apple Pay)</button>
    </div>
  `;
  return el;
}

function renderBeats(){
  const grid = document.getElementById('beatGrid');
  beats.forEach(b => grid.appendChild(createBeatCard(b)));
}

function applePayDemo(price){
  alert('Apple Pay button is a placeholder. To accept Apple Pay on the web you must configure a payment processor (Stripe, Adyen, etc.) and register a merchant domain.');
}

document.getElementById('contactForm').addEventListener('submit', (e)=>{
  e.preventDefault();
  alert('Thanks! Message sent (demo). Replace with your form backend or email link.');
});

renderBeats();