(function () {
  const S = window.SITE, I = window.I18N;
  const langs = S.languages.filter(l => I[l]);
  const limits = S.taxLimits[S.currentTaxYear];
  const donateUrl = S.familyPageUrl || S.donateUrl;
  const money = n => '$' + Number(n).toLocaleString('en-US');
  let lang = S.defaultLanguage;

  // ---- anonymous click counting (only if configured) ----
  if (S.analytics && S.analytics.goatcounter) {
    const g = document.createElement('script');
    g.async = true; g.src = '//gc.zgo.at/count.js';
    g.dataset.goatcounter = 'https://' + S.analytics.goatcounter + '.goatcounter.com/count';
    document.head.appendChild(g);
  }
  function track(name) {
    try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: name, title: name, event: true }); } catch (e) {}
  }

  const tokens = () => ({
    taxYear: S.currentTaxYear, deadline: limits.deadline, grad: S.student.gradYear,
    phone: S.acstoPhone, url: shareUrl(), name: S.student.name, school: S.student.school,
    single: limits.single.toLocaleString('en-US'), joint: limits.joint.toLocaleString('en-US'),
  });
  const fill = str => String(str).replace(/\{(\w+)\}/g, (m, k) => (k in tokens() ? tokens()[k] : m));
  const t = k => fill((I[lang] && I[lang][k] != null) ? I[lang][k] : (I.en[k] != null ? I.en[k] : ''));
  function shareUrl() { return lang === S.defaultLanguage ? S.url + '/' : S.url + '/?lang=' + lang; }
  const esc = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

  // ---- static fills ----
  document.querySelectorAll('[data-money]').forEach(el => el.textContent = money(limits[el.dataset.money]));
  document.querySelectorAll('[data-cfg]').forEach(el => el.textContent = S.student[el.dataset.cfg]);
  document.querySelectorAll('[data-photo]').forEach(el => {
    const src = S.photos[el.dataset.photo];
    if (src) el.src = src; else el.hidden = true;
  });
  document.querySelectorAll('[data-donate]').forEach(el => {
    el.href = donateUrl; el.target = '_blank'; el.rel = 'noopener';
    el.addEventListener('click', () => track('donate-click'));
  });
  document.querySelectorAll('[data-track]').forEach(el => el.addEventListener('click', () => track(el.dataset.track)));

  // language switcher
  const sw = document.getElementById('langSwitch');
  if (langs.length < 2) sw.hidden = true;
  langs.forEach(l => {
    const b = document.createElement('button');
    b.type = 'button'; b.dataset.lang = l; b.textContent = I[l].langName;
    b.addEventListener('click', () => { setLang(l); track('lang-' + l); });
    sw.appendChild(b);
  });

  function toast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg; el.classList.add('show');
    clearTimeout(toast._t); toast._t = setTimeout(() => el.classList.remove('show'), 1800);
  }
  async function copy(text) {
    try { await navigator.clipboard.writeText(text); }
    catch (e) { const ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); }
    toast(t('copied'));
  }

  function setLang(l) {
    lang = langs.includes(l) ? l : S.defaultLanguage;
    const html = document.documentElement;
    html.lang = lang; html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = t('_title');
    document.querySelectorAll('[data-i18n]').forEach(el => el.textContent = t(el.dataset.i18n));
    document.querySelectorAll('[data-i18n-alt]').forEach(el => el.alt = t(el.dataset.i18nAlt));
    sw.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));

    // FAQ
    let faq = '';
    for (let i = 1; I.en['q' + i]; i++) faq += '<details><summary>' + esc(t('q' + i)) + '</summary><p>' + esc(t('a' + i)) + '</p></details>';
    document.getElementById('faqList').innerHTML = faq;

    // share links
    const url = shareUrl(), text = t('share_msg') + ' ' + url;
    document.getElementById('shSms').href = 'sms:?&body=' + encodeURIComponent(text);
    document.getElementById('shWa').href = 'https://wa.me/?text=' + encodeURIComponent(text);
    document.getElementById('shFb').href = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url);
    document.getElementById('shLi').href = 'https://www.linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(url);
    document.getElementById('shMail').href = 'mailto:?subject=' + encodeURIComponent(t('share_subject')) + '&body=' + encodeURIComponent(text);

    try { localStorage.setItem('lang', lang); } catch (e) {}
    const u = new URL(location.href);
    if (lang === S.defaultLanguage) u.searchParams.delete('lang'); else u.searchParams.set('lang', lang);
    history.replaceState(null, '', u);
  }

  // copy buttons, share buttons, email templates
  document.querySelectorAll('[data-copy]').forEach(b => b.addEventListener('click', () => copy(S.student[b.dataset.copy])));
  document.getElementById('shCopy').addEventListener('click', () => { copy(shareUrl()); track('share-copy'); });
  document.getElementById('shNative').addEventListener('click', async () => {
    track('share-native');
    if (navigator.share) { try { await navigator.share({ title: t('_title'), text: t('share_msg'), url: shareUrl() }); } catch (e) {} }
    else copy(t('share_msg') + ' ' + shareUrl());
  });
  document.querySelectorAll('[data-mail]').forEach(b => b.addEventListener('click', () => {
    const k = b.dataset.mail === 'cpa' ? 'cpa' : 'emp';
    track('mail-' + b.dataset.mail);
    location.href = 'mailto:?subject=' + encodeURIComponent(t(k + '_subject')) + '&body=' + encodeURIComponent(t(k + '_body'));
  }));

  // reveal on scroll
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 }) : null;
  document.querySelectorAll('.reveal').forEach(el => io ? io.observe(el) : el.classList.add('in'));

  // start language: ?lang= → saved → browser → default
  let start = new URLSearchParams(location.search).get('lang');
  if (!start) { try { start = localStorage.getItem('lang'); } catch (e) {} }
  if (!start && (navigator.language || '').slice(0, 2) === 'es') start = 'es';
  setLang(start || S.defaultLanguage);
})();
