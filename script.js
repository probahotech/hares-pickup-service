/* ============================================================
   ✅ শুধু এই এক জায়গায় WhatsApp নম্বর বসান (দেশের কোডসহ, + বা ফাঁকা ছাড়া)
   উদাহরণ: বাংলাদেশের 01712345678 নম্বর হলে → "8801712345678"
   এই নম্বরটাই পুরো সাইটের সব WhatsApp বাটনে কাজ করবে।
   ============================================================ */
const WHATSAPP_NUMBER = "8801XXXXXXXXX";

const DRIVER = "হারেস ভাই";
const $ = (s, r = document) => r.querySelector(s);
const form = $('#tripForm');

const toast = (msg) => {
  const t = document.createElement('div');
  t.className = 'toast'; t.textContent = msg; t.setAttribute('role', 'status');
  document.body.appendChild(t); setTimeout(() => t.remove(), 3500);
};

const fmtDate = (v) => {
  if (!v) return '';
  const [y, m, d] = v.split('-');
  return `${d}/${m}/${y}`;
};

const openWhatsApp = (text) => {
  const num = String(WHATSAPP_NUMBER).replace(/\D/g, '');
  if (!num || /X/i.test(WHATSAPP_NUMBER)) {
    toast('script.js ফাইলে WHATSAPP_NUMBER সেট করুন');
    return;
  }
  window.open(`https://wa.me/${num}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
};

const values = () => ({
  from: $('#from').value.trim(),
  to: $('#to').value.trim(),
  date: $('#date').value,
  goods: $('#goods').value.trim()
});

const tripMessage = (v, extra = '') =>
  `আসসালামু আলাইকুম ${DRIVER}, আমি পিকআপ ভাড়া নিতে চাই।${extra}\n\n` +
  `📍 মাল তোলার জায়গা: ${v.from}\n` +
  `🏁 মাল নামানোর জায়গা: ${v.to}\n` +
  `📅 তারিখ: ${fmtDate(v.date)}\n` +
  `📦 কী মাল যাবে: ${v.goods}\n\n` +
  `ভাড়া কত হবে জানাবেন, ধন্যবাদ।`;

const generic = (extra = '') =>
  `আসসালামু আলাইকুম ${DRIVER}, আমি পিকআপ ভাড়া নিতে চাই।${extra} ভাড়া সম্পর্কে জানতে চাই।`;

// ফর্ম যাচাই
const validate = () => {
  const ids = ['from', 'to', 'date', 'goods'];
  let ok = true;
  ids.forEach(id => {
    const el = $('#' + id);
    const bad = !el.value.trim();
    el.closest('.field').classList.toggle('bad', bad);
    if (bad) ok = false;
  });
  const err = $('#formError');
  err.hidden = ok;
  if (!ok) err.textContent = 'সবগুলো ঘর পূরণ করুন, তারপর মেসেজ তৈরি করুন।';
  return ok;
};

form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!validate()) return;
  openWhatsApp(tripMessage(values()));
});
form.addEventListener('input', (e) => e.target.closest('.field')?.classList.remove('bad'));

// আজকের আগের তারিখ বন্ধ
const today = new Date(); today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
$('#date').min = today.toISOString().split('T')[0];

// সব WhatsApp বাটন
document.querySelectorAll('[data-wa]').forEach(btn => {
  btn.addEventListener('click', () => {
    const type = btn.dataset.wa;
    if (type === 'pickup') {
      const name = btn.dataset.name;
      const v = values();
      const filled = v.from && v.to && v.date && v.goods;
      openWhatsApp(filled
        ? tripMessage(v, ` আমি "${name}" নিতে আগ্রহী।`)
        : generic(` আমি "${name}" এর ভাড়া জানতে চাই।`));
    } else if (type === 'form') {
      const v = values();
      if (v.from && v.to && v.date && v.goods) openWhatsApp(tripMessage(v));
      else if (v.from || v.to || v.date || v.goods) {
        toast('ফর্মের সবগুলো ঘর পূরণ করুন'); $('#quote').scrollIntoView({ behavior: 'smooth' });
      } else openWhatsApp(generic());
    } else openWhatsApp(generic());
  });
});

// মেনুর সক্রিয় লিংক
const links = [...document.querySelectorAll('.nav a')];
const secs = links.map(a => $(a.getAttribute('href'))).filter(Boolean);
addEventListener('scroll', () => {
  const y = scrollY + 120; let cur = secs[0];
  secs.forEach(s => { if (s.offsetTop <= y) cur = s; });
  links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + cur.id));
}, { passive: true });
