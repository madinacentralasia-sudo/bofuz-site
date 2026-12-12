/* bofuz.uz: booking form -> WhatsApp, catalog filters, menu close */
{
  // booking forms build a WhatsApp message
  for (const f of document.querySelectorAll('form.book')) {
    const d = f.querySelector('input[type=date]');
    if (d) { const t = new Date(); t.setDate(t.getDate() + 1); d.min = t.toLocaleDateString('sv'); }
    f.addEventListener('submit', ev => {
      ev.preventDefault();
      const v = n => (f.elements[n] && f.elements[n].value || '').trim();
      const err = f.querySelector('.f-err');
      if (!v('date') || !v('people') || !v('name')) { err.textContent = f.dataset.need; err.hidden = false; return; }
      err.hidden = true;
      const trip = f.dataset.trip || v('trip');
      const L = k => f.dataset['l' + k];
      const lines = [f.dataset.msg];
      if (trip) lines.push(L('Trip') + ': ' + trip);
      lines.push(L('Date') + ': ' + v('date'), L('People') + ': ' + v('people'), L('Name') + ': ' + v('name'), L('Lang') + ': ' + v('lang'));
      if (v('note')) lines.push(L('Note') + ': ' + v('note'));
      lines.push(location.href.split('#')[0]);
      window.location.href = 'https://wa.me/' + f.dataset.wa + '?text=' + encodeURIComponent(lines.join('\n'));
    });
  }
  // catalog filters
  const cat = document.querySelector('[data-catalog]');
  if (cat) {
    const state = { city: '', type: '' };
    const cards = [...cat.querySelectorAll('.card')];
    const count = cat.querySelector('[data-count]');
    const apply = () => {
      let n = 0;
      for (const c of cards) {
        const ok = (!state.city || c.dataset.city.split(' ').includes(state.city)) && (!state.type || c.dataset.type === state.type);
        c.hidden = !ok; if (ok) n++;
      }
      count.textContent = n;
    };
    cat.addEventListener('click', ev => {
      const b = ev.target.closest('.chip'); if (!b) return;
      state[b.dataset.f] = b.dataset.v;
      for (const x of cat.querySelectorAll('.chip[data-f="' + b.dataset.f + '"]')) x.setAttribute('aria-pressed', x === b ? 'true' : 'false');
      apply();
    });
    const h = location.hash.slice(1);
    if (h) { const b = cat.querySelector('.chip[data-f="city"][data-v="' + h + '"]'); if (b) b.click(); }
  }
  // close mobile menu on outside click
  const m = document.querySelector('.mnav');
  if (m) document.addEventListener('click', ev => { if (m.open && !m.contains(ev.target)) m.open = false; });
}
