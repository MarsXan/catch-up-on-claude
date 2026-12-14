{
  // Copy buttons on code blocks and on the lines that add a skill or agent
  document.querySelectorAll('.code, .cmd').forEach(box => {
    const pre = box.querySelector('pre');
    if (!pre) return;
    const b = document.createElement('button');
    b.className = 'copy'; b.type = 'button'; b.textContent = 'Copy';
    b.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(pre.innerText); b.textContent = 'Copied'; }
      catch (e) { b.textContent = 'Select and copy'; }
      setTimeout(() => { b.textContent = 'Copy'; }, 1600);
    });
    box.appendChild(b);
  });
  // Skills and agents pages: show one group, or search
  const q = document.getElementById('kq');
  if (q) {
    const chips = document.getElementById('chips'), none = document.getElementById('none');
    const groups = [...document.querySelectorAll('.group')];
    let pick = 'all';
    const show = () => {
      const words = q.value.toLowerCase().split(/\s+/).filter(Boolean);
      let total = 0;
      groups.forEach(g => {
        const title = g.querySelector('h2').textContent;
        let n = 0;
        g.querySelectorAll('.kit > li').forEach(li => {
          const text = (title + ' ' + li.textContent).toLowerCase();
          li.hidden = !((pick === 'all' || g.id === pick) && words.every(w => text.includes(w)));
          if (!li.hidden) n++;
        });
        g.hidden = !n;
        total += n;
      });
      none.hidden = total > 0;
    };
    const set = k => {
      pick = k;
      chips.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.k === k)));
      show();
    };
    chips.addEventListener('click', ev => { const b = ev.target.closest('button'); if (b) set(b.dataset.k); });
    q.addEventListener('input', show);
    // A link to a hidden group shows the whole list again first
    document.addEventListener('click', ev => {
      const a = ev.target.closest('a[href^="#"]');
      if (a && groups.some(g => g.hidden && '#' + g.id === a.hash)) { q.value = ''; set('all'); }
    });
  }
  // Remember that this note was opened (shown as a tick on the index)
  const slug = document.body.dataset.slug;
  if (slug) { try { localStorage.setItem('read:' + slug, '1'); } catch (e) {} }
}
