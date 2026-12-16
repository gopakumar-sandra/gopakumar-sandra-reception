/* ===== Gopa kumar & Sandra — Reception invitation ===== */

/* ---------- 1. SETTINGS — edit these ---------- */
const CONFIG = {
  // RSVP replies are emailed here through formsubmit.co (free). The first submission
  // triggers a one-time confirmation email to this address — click it once to activate.
  rsvpEmail: '',

  // Replies are also saved to a Google Sheet through a Google Form that guests never see.
  // The invitation page sends each RSVP to the form in the background.
  googleForm: {
    url: 'https://docs.google.com/forms/d/e/1FAIpQLSdCCVbbBOXF1SaElyYuYMt3i4xfbIWz7_7x9IfpApruMpMltg/formResponse',
    fields: { name: 'entry.1218122420', attendance: 'entry.1701405312', guests: 'entry.815024208', message: 'entry.2090722657', language: 'entry.1876540488' }
  },

  // Optional: add a "Reply on WhatsApp" button. Digits only, with country code, e.g. '919876543210'
  whatsapp: '918807249706',   // wishes go to Gopa kumar on WhatsApp (country code + number, no + or spaces)

  // Background music file. Put your mild track at assets/music.mp3 (or change the name).
  // If the file is missing, the music button simply stays hidden.
  musicSrc: 'assets/music.mp3',
  musicVolume: 0.3,

  // Event: Sunday 31 Jan 2027, 6:30 PM – 9:00 PM India time (UTC+5:30)
  start: '2027-01-31T18:30:00+05:30',
  end:   '2027-01-31T21:00:00+05:30',
  venueQuery: 'Sengappakonar Kalyana Mandapam, Madukkarai Main Road, Sundarapuram, Coimbatore'
};

/* ---------- 2. TEXT in three languages ---------- */
const T = {
en: {
  gateHello: "You are invited",
  open: "Open the invitation",
  blessing: "With the blessings of Lord Krishna",
  reception: "Wedding Reception",
  heroLine: "An evening of love and joy",
  groom: "Gopa kumar G",
  bride: "Sandra S",
  weekday: "Sunday",
  month: "January",
  date: "Sunday, 31 January 2027",
  time: "6:30 PM – 9:00 PM",
  scroll: "Scroll",
  inviteEyebrow: "The invitation",
  hosts: "Mr. K. Gopal & Mrs. Panjali G",
  hostAddr: "121/1A, MGR Nagar, SIDCO, Coimbatore",
  inviteText: "invite you and your family to the wedding reception of our son",
  brideParents: "D/o Swaminathan & Parvathy",
  brideHome: "Sree Kailas Poolaparambu Ethanur",
  inviteNote: "Your presence and blessings will make our day special.",
  cardTitle: "Our invitation card",
  cardView: "View full size",
  cardSave: "Save card",
  coupleEyebrow: "Two families, one celebration",
  coupleTitle: "Two hearts, one new beginning",
  coupleText: "With love and thanks, we invite you to share this happy evening with us.",
  countEyebrow: "Save the date",
  countTitle: "Counting down to the big day",
  countDone: "Today is the day!",
  units: ["Days", "Hours", "Minutes", "Seconds"],
  venueEyebrow: "Where and when",
  eventTitle: "Wedding Reception",
  whenLabel: "Date",
  timeLabel: "Time",
  whereLabel: "Venue",
  ist: "Indian Standard Time",
  venue: "Sengappakonar Kalyana Mandapam",
  address: "Madukkarai Main Road, Sundarapuram, Coimbatore",
  directions: "Get directions",
  gcal: "Add to Google Calendar",
  ics: "Save to calendar",
  rsvp: "Kindly RSVP",
  rsvpIntro: "Will you join us? Please let us know.",
  name: "Your name",
  yes: "Yes, I'll be there",
  no: "Sorry, I can't come",
  guests: "How many guests? (including you)",
  wish: "A message for the couple (optional)",
  whatsapp: "Send wishes to Gopa kumar on WhatsApp",
  musicOn: "Music on",
  musicOff: "Music off",
  thankTitle: "Thank you",
  closing: "With love and blessings",
  thanks: "We can't wait to celebrate with you.",
  families: "The families of Gopa kumar & Sandra",
  share: "Share this invitation",
  copied: "Invitation message copied. Paste it into WhatsApp.",
  m: ["Sending…", "Thank you! We got your reply.", "Something went wrong. Please check your internet and try again.", "RSVP is not connected yet. The hosts need to add their email in js/app.js.", "Please enter your name.", "Thank you for letting us know."]
},
ta: {
  gateHello: "உங்களை அழைக்கிறோம்",
  open: "அழைப்பிதழைத் திறக்கவும்",
  blessing: "ஸ்ரீ கிருஷ்ணரின் ஆசியுடன்",
  reception: "திருமண வரவேற்பு",
  heroLine: "அன்பும் மகிழ்ச்சியும் நிறைந்த ஒரு மாலை",
  groom: "கோப குமார் ஜி",
  bride: "சாண்ட்ரா எஸ்",
  weekday: "ஞாயிறு",
  month: "ஜனவரி",
  date: "ஞாயிற்றுக்கிழமை, 31 ஜனவரி 2027",
  time: "மாலை 6:30 – இரவு 9:00",
  scroll: "கீழே",
  inviteEyebrow: "அழைப்பிதழ்",
  hosts: "திரு. கே. கோபால் & திருமதி. பாஞ்சாலி ஜி",
  hostAddr: "121/1A, எம்ஜிஆர் நகர், சிட்கோ, கோயம்புத்தூர்",
  inviteText: "எங்கள் மகனின் திருமண வரவேற்புக்கு உங்களையும் உங்கள் குடும்பத்தையும் அன்புடன் அழைக்கிறோம்",
  brideParents: "சுவாமிநாதன் & பார்வதி அவர்களின் மகள்",
  brideHome: "Sree Kailas Poolaparambu Ethanur",
  inviteNote: "உங்கள் வருகையும் ஆசியும் எங்கள் நாளைச் சிறப்பாக்கும்.",
  cardTitle: "எங்கள் அழைப்பிதழ்",
  cardView: "முழுமையாகக் காண",
  cardSave: "அழைப்பிதழைச் சேமிக்க",
  coupleEyebrow: "இரு குடும்பங்கள், ஒரு கொண்டாட்டம்",
  coupleTitle: "இரு இதயங்கள், ஒரு புதிய தொடக்கம்",
  coupleText: "அன்புடனும் நன்றியுடனும், இந்த மகிழ்ச்சியான மாலையை எங்களுடன் கொண்டாட அழைக்கிறோம்.",
  countEyebrow: "நாளைக் குறித்துக் கொள்ளுங்கள்",
  countTitle: "முக்கிய நாளுக்கு இன்னும்",
  countDone: "இன்றுதான் அந்த நாள்!",
  units: ["நாட்கள்", "மணி", "நிமிடம்", "விநாடி"],
  venueEyebrow: "எங்கே, எப்போது",
  eventTitle: "திருமண வரவேற்பு",
  whenLabel: "தேதி",
  timeLabel: "நேரம்",
  whereLabel: "இடம்",
  ist: "இந்திய நேரம்",
  venue: "செங்கப்பக்கோனார் கல்யாண மண்டபம்",
  address: "மதுக்கரை மெயின் ரோடு, சுந்தராபுரம், கோயம்புத்தூர்",
  directions: "வழி அறிய",
  gcal: "Google Calendar-ல் சேர்க்க",
  ics: "நாள்காட்டியில் சேமிக்க",
  rsvp: "தயவுசெய்து பதில் தெரிவிக்கவும்",
  rsvpIntro: "எங்களுடன் வருவீர்களா? தெரிவியுங்கள்.",
  name: "உங்கள் பெயர்",
  yes: "ஆம், வருகிறேன்",
  no: "மன்னிக்கவும், வர இயலாது",
  guests: "எத்தனை பேர்? (உங்களையும் சேர்த்து)",
  wish: "மணமக்களுக்கு ஒரு வாழ்த்து (விருப்பம்)",
  whatsapp: "கோப குமாருக்கு வாட்ஸ்அப்பில் வாழ்த்து அனுப்புங்கள்",
  musicOn: "இசை ஆன்",
  musicOff: "இசை ஆஃப்",
  thankTitle: "நன்றி",
  closing: "அன்புடனும் ஆசிகளுடனும்",
  thanks: "உங்களுடன் கொண்டாட ஆவலுடன் காத்திருக்கிறோம்.",
  families: "கோப குமார் & சாண்ட்ரா குடும்பத்தினர்",
  share: "அழைப்பிதழைப் பகிரவும்",
  copied: "அழைப்புச் செய்தி நகலெடுக்கப்பட்டது. WhatsApp-ல் ஒட்டவும்.",
  m: ["அனுப்பப்படுகிறது…", "நன்றி! உங்கள் பதில் கிடைத்தது.", "ஏதோ தவறு நடந்தது. இணைய இணைப்பைப் பார்த்து மீண்டும் முயற்சிக்கவும்.", "RSVP இன்னும் இணைக்கப்படவில்லை. js/app.js-ல் மின்னஞ்சலைச் சேர்க்க வேண்டும்.", "உங்கள் பெயரை உள்ளிடவும்.", "தெரிவித்ததற்கு நன்றி."]
},
ml: {
  gateHello: "നിങ്ങളെ ക്ഷണിക്കുന്നു",
  open: "ക്ഷണക്കത്ത് തുറക്കാം",
  blessing: "ശ്രീകൃഷ്ണന്റെ അനുഗ്രഹത്തോടെ",
  reception: "വിവാഹ സൽക്കാരം",
  heroLine: "സ്നേഹവും സന്തോഷവും നിറഞ്ഞ ഒരു സായാഹ്നം",
  groom: "ഗോപ കുമാർ ജി",
  bride: "സാന്ദ്ര എസ്",
  weekday: "ഞായർ",
  month: "ജനുവരി",
  date: "2027 ജനുവരി 31, ഞായറാഴ്ച",
  time: "വൈകിട്ട് 6:30 – രാത്രി 9:00",
  scroll: "താഴേക്ക്",
  inviteEyebrow: "ക്ഷണക്കത്ത്",
  hosts: "ശ്രീ കെ. ഗോപാൽ & ശ്രീമതി പാഞ്ചാലി ജി",
  hostAddr: "121/1A, എംജിആർ നഗർ, സിഡ്കോ, കോയമ്പത്തൂർ",
  inviteText: "ഞങ്ങളുടെ മകന്റെ വിവാഹ സൽക്കാരത്തിന് നിങ്ങളെയും കുടുംബത്തെയും സ്നേഹത്തോടെ ക്ഷണിക്കുന്നു",
  brideParents: "സ്വാമിനാഥൻ & പാർവതി ദമ്പതികളുടെ മകൾ",
  brideHome: "Sree Kailas Poolaparambu Ethanur",
  inviteNote: "നിങ്ങളുടെ സാന്നിധ്യവും അനുഗ്രഹവും ഞങ്ങളുടെ ദിവസം മനോഹരമാക്കും.",
  cardTitle: "ഞങ്ങളുടെ ക്ഷണക്കത്ത്",
  cardView: "പൂർണ്ണമായി കാണുക",
  cardSave: "ക്ഷണക്കത്ത് സേവ് ചെയ്യുക",
  coupleEyebrow: "രണ്ടു കുടുംബങ്ങൾ, ഒരു ആഘോഷം",
  coupleTitle: "രണ്ടു ഹൃദയങ്ങൾ, ഒരു പുതിയ തുടക്കം",
  coupleText: "സ്നേഹത്തോടെയും നന്ദിയോടെയും, ഈ സന്തോഷ സായാഹ്നം ഞങ്ങളോടൊപ്പം ആഘോഷിക്കാൻ ക്ഷണിക്കുന്നു.",
  countEyebrow: "ഈ സായാഹ്നം ഓർത്തുവെക്കൂ",
  countTitle: "വലിയ ദിവസത്തിന് ഇനി",
  countDone: "ഇന്നാണ് ആ ദിവസം!",
  units: ["ദിവസം", "മണിക്കൂർ", "മിനിറ്റ്", "സെക്കൻഡ്"],
  venueEyebrow: "എവിടെ, എപ്പോൾ",
  eventTitle: "വിവാഹ സൽക്കാരം",
  whenLabel: "തീയതി",
  timeLabel: "സമയം",
  whereLabel: "സ്ഥലം",
  ist: "ഇന്ത്യൻ സമയം",
  venue: "സെങ്കപ്പക്കോനാർ കല്യാണ മണ്ഡപം",
  address: "മധുക്കര മെയിൻ റോഡ്, സുന്ദരാപുരം, കോയമ്പത്തൂർ",
  directions: "വഴി കാണുക",
  gcal: "ഗൂഗിൾ കലണ്ടറിൽ ചേർക്കുക",
  ics: "കലണ്ടറിൽ സൂക്ഷിക്കുക",
  rsvp: "ദയവായി മറുപടി അറിയിക്കൂ",
  rsvpIntro: "ഞങ്ങളോടൊപ്പം വരുമോ? അറിയിക്കൂ.",
  name: "നിങ്ങളുടെ പേര്",
  yes: "ഉവ്വ്, വരും",
  no: "ക്ഷമിക്കണം, വരാൻ കഴിയില്ല",
  guests: "എത്ര പേർ? (നിങ്ങൾ ഉൾപ്പെടെ)",
  wish: "വധൂവരന്മാർക്ക് ഒരു ആശംസ (ഐച്ഛികം)",
  whatsapp: "ഗോപ കുമാറിന് വാട്സ്ആപ്പിൽ ആശംസ അയയ്ക്കൂ",
  musicOn: "സംഗീതം ഓൺ",
  musicOff: "സംഗീതം ഓഫ്",
  thankTitle: "നന്ദി",
  closing: "സ്നേഹത്തോടെയും അനുഗ്രഹങ്ങളോടെയും",
  thanks: "നിങ്ങളോടൊപ്പം ആഘോഷിക്കാൻ കാത്തിരിക്കുന്നു.",
  families: "ഗോപ കുമാർ & സാന്ദ്ര കുടുംബാംഗങ്ങൾ",
  share: "ക്ഷണക്കത്ത് പങ്കിടുക",
  copied: "ക്ഷണ സന്ദേശം പകർത്തി. WhatsApp-ൽ പതിപ്പിക്കുക.",
  m: ["അയയ്ക്കുന്നു…", "നന്ദി! നിങ്ങളുടെ മറുപടി ലഭിച്ചു.", "എന്തോ പിശക് സംഭവിച്ചു. ഇന്റർനെറ്റ് നോക്കി വീണ്ടും ശ്രമിക്കുക.", "RSVP ഇതുവരെ ബന്ധിപ്പിച്ചിട്ടില്ല. js/app.js-ൽ ഇമെയിൽ ചേർക്കണം.", "നിങ്ങളുടെ പേര് നൽകുക.", "അറിയിച്ചതിന് നന്ദി."]
}
};

/* ---------- 3. helpers ---------- */
const $ = id => document.getElementById(id);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const startMs = new Date(CONFIG.start).getTime();
let lang = 'en';

/* ---------- 4. language ---------- */
function setLang(l, persist = true) {
  if (!T[l]) l = 'en';
  lang = l;
  document.documentElement.lang = l;
  $$('[data-t]').forEach(el => { const v = T[l][el.dataset.t]; if (typeof v === 'string') el.textContent = v; });
  $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === l)));
  document.title = `${T[l].groom} & ${T[l].bride} | ${T[l].reception}`;
  $$('#count .cd span').forEach((s, i) => s.textContent = T[l].units[i]);
  if (persist) {
    try { localStorage.setItem('inv-lang', l); } catch (e) {}
    try { const u = new URL(location.href); u.searchParams.set('lang', l); history.replaceState(null, '', u); } catch (e) {}
  }
  if (!$('status').dataset.state) $('status').textContent = '';
  fitHosts();
}
/* hosts' names stay on ONE line: start at the normal size, shrink only if the line is wider than the screen.
   Tamil/Malayalam names are much longer: they go on one line only if that stays readable (18px+), else they wrap as usual. */
function fitHosts() {
  const el = document.querySelector('.hosts'); if (!el) return;
  el.style.whiteSpace = 'nowrap'; el.style.fontSize = '';
  const avail = el.clientWidth, need = el.scrollWidth;
  if (!avail || need <= avail) return;
  const size = parseFloat(getComputedStyle(el).fontSize) * (avail / need) * 0.97;
  if (size >= (lang === 'en' ? 13 : 18)) el.style.fontSize = size + 'px';
  else el.style.whiteSpace = '';   // too long for one readable line: normal wrapping
}
addEventListener('resize', fitHosts);
addEventListener('load', fitHosts);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitHosts);
$$('[data-lang]').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
(function initLang() {
  let l = new URLSearchParams(location.search).get('lang');
  if (!T[l]) { try { l = localStorage.getItem('inv-lang'); } catch (e) {} }
  if (!T[l]) { const n = (navigator.language || '').slice(0, 2); l = T[n] ? n : 'en'; }
  setLang(l, false);
})();

/* ---------- 5. starry sky ---------- */
(function sky() {
  const s = $('sky'), n = innerWidth < 600 ? 40 : 80, f = document.createDocumentFragment();
  for (let i = 0; i < n; i++) {
    const e = document.createElement('i'), z = Math.random() * 2.4 + 1;
    e.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 100}%;width:${z}px;height:${z}px;--t:${3 + Math.random() * 5}s;--dl:${-Math.random() * 6}s`;
    f.appendChild(e);
  }
  s.appendChild(f);
})();

/* ---------- 6. drifting petals (canvas) ---------- */
const petals = (() => {
  const cv = $('petals'), ctx = cv.getContext('2d');
  const colors = ['#f5a3bf', '#fbd0de', '#e3c07d', '#ffffff', '#ef86ab'];
  let w, h, dpr, list = [], running = false;
  const small = () => innerWidth < 600;
  const ambient = () => small() ? 6 : 14;
  function size() { dpr = Math.min(devicePixelRatio || 1, 2); w = innerWidth; h = innerHeight; cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
  function make(burst) {
    const s = (small() ? 4.5 : 6) + Math.random() * (small() ? 6 : 9);
    return { x: burst ? w * (.15 + Math.random() * .7) : Math.random() * w, y: burst ? -20 - Math.random() * h * .5 : -30 - Math.random() * h,
      s, vy: (burst ? 1.6 : .55) + Math.random() * (burst ? 2.2 : .9), sway: Math.random() * 40 + 10, ph: Math.random() * 6.28, sp: .006 + Math.random() * .012,
      r: Math.random() * 6.28, vr: (Math.random() - .5) * .04, c: colors[(Math.random() * colors.length) | 0], a: .3 + Math.random() * .4, flip: Math.random() * 6.28, life: burst ? 1 : 0 };
  }
  function draw(p) {
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.scale(1, .55 + .45 * Math.abs(Math.cos(p.flip)));
    ctx.globalAlpha = p.a; ctx.fillStyle = p.c; const s = p.s;
    ctx.beginPath(); ctx.moveTo(0, -s); ctx.bezierCurveTo(s * .95, -s * .5, s * .7, s * .7, 0, s); ctx.bezierCurveTo(-s * .7, s * .7, -s * .95, -s * .5, 0, -s); ctx.fill(); ctx.restore();
  }
  function frame() {
    ctx.clearRect(0, 0, w, h);
    for (let i = list.length - 1; i >= 0; i--) {
      const p = list[i]; p.y += p.vy; p.ph += p.sp; p.x += Math.sin(p.ph) * .6 + (p.life ? 0 : .12); p.r += p.vr; p.flip += .04;
      draw(p);
      if (p.y > h + 30) { if (p.life) list.splice(i, 1); else Object.assign(p, make(false), { y: -20 }); }
    }
    requestAnimationFrame(frame);
  }
  return {
    start() { if (reduceMotion || running) return; running = true; size(); addEventListener('resize', size);
      for (let i = 0; i < ambient(); i++) list.push(make(false)); frame(); },
    burst(n = small() ? 18 : 34) { if (reduceMotion) return; if (!running) this.start(); for (let i = 0; i < n; i++) list.push(make(true)); }
  };
})();

/* ---------- 7. music (optional file) ---------- */
const music = (() => {
  const btn = $('music'); let audio = null, userPaused = false, fadeT;
  function fadeTo(v, ms = 2200) { clearInterval(fadeT); const step = (v - audio.volume) / (ms / 60); fadeT = setInterval(() => { const n = audio.volume + step; if ((step > 0 && n >= v) || (step < 0 && n <= v)) { audio.volume = Math.max(0, Math.min(1, v)); clearInterval(fadeT); } else audio.volume = Math.max(0, Math.min(1, n)); }, 60); }
  function label(playing) { btn.classList.toggle('paused', !playing); btn.setAttribute('aria-label', playing ? 'Pause music' : 'Play music'); }
  return {
    start() {
      if (!CONFIG.musicSrc) return;
      audio = new Audio(); audio.loop = false; audio.preload = 'auto'; let ending = false; audio.volume = 0; audio.src = CONFIG.musicSrc;
      audio.addEventListener('error', () => { btn.hidden = true; });
      audio.addEventListener('play', () => { btn.hidden = false; label(true); });
      audio.addEventListener('pause', () => label(false));
      // short track: fade out near the end and fade back in on restart, so the loop feels smooth
      audio.addEventListener('timeupdate', () => { if (!userPaused && !ending && audio.duration && audio.duration - audio.currentTime < 1.6) { ending = true; fadeTo(0, 1400); } });
      audio.addEventListener('ended', () => { ending = false; if (userPaused) return; audio.currentTime = 0; audio.volume = 0; audio.play().then(() => fadeTo(CONFIG.musicVolume, 1500)).catch(() => {}); });
      const p = audio.play();
      if (p) p.then(() => fadeTo(CONFIG.musicVolume)).catch(e => { if (e && e.name === 'NotAllowedError') { btn.hidden = false; label(false); } else btn.hidden = true; });
      btn.addEventListener('click', () => {
        if (!audio) return;
        if (audio.paused) { userPaused = false; audio.volume = 0; audio.play().then(() => fadeTo(CONFIG.musicVolume, 1200)).catch(() => {}); }
        else { userPaused = true; fadeTo(0, 500); setTimeout(() => audio.pause(), 520); }
      });
      document.addEventListener('visibilitychange', () => { if (!audio) return; if (document.hidden) audio.pause(); else if (!userPaused) audio.play().catch(() => {}); });
    }
  };
})();

/* ---------- 8. gate → open ---------- */
let opened = false;
$('open').addEventListener('click', () => {
  if (opened) return; opened = true;
  const gate = $('gate'); gate.classList.add('opening');
  music.start(); petals.burst(40);
  const done = () => { gate.remove(); document.body.classList.remove('locked'); };
  setTimeout(() => document.body.classList.add('ready'), reduceMotion ? 0 : 900);
  setTimeout(() => { done(); petals.start(); }, reduceMotion ? 50 : 2000);
});
// If the page is reloaded part-way down, don't trap the visitor behind the gate for keyboard users
$('open').focus({ preventScroll: true });

/* ---------- 9. scroll: progress, top bar, parallax, reveals ---------- */
(function scrollFx() {
  const bar = $('progress'), top = $('topbar'); let tick = false;
  function update() {
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    document.documentElement.style.setProperty('--sy', y);
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
    top.classList.toggle('solid', y > 40);
    tick = false;
  }
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(update); } }, { passive: true });
  update();
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15, rootMargin: '0px 0px -6% 0px' });
  $$('[data-reveal]').forEach((el, i) => { el.style.transitionDelay = `${(i % 4) * 0.08}s`; io.observe(el); });
})();
// hero parallax container (kept off animated children)
document.querySelector('.hero-inner').style.transform = 'translateY(calc(var(--sy) * -0.06px))';

/* ---------- 10. countdown ---------- */
(function countdown() {
  const box = $('count');
  box.innerHTML = [0, 1, 2, 3].map(() => '<div class="cd"><b>00</b><span></span></div>').join('');
  const nums = $$('.cd b', box), labels = $$('.cd span', box); labels.forEach((s, i) => s.textContent = T[lang].units[i]);
  let prev = [];
  function tick() {
    const s = Math.max(0, Math.floor((startMs - Date.now()) / 1000));
    if (s === 0 && Date.now() >= startMs) {
      box.classList.add('done'); box.innerHTML = `<div class="cd"><b data-t="countDone" style="font-size:clamp(24px,6vw,34px)">${T[lang].countDone}</b></div>`;
      clearInterval(id); return;
    }
    const v = [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60];
    v.forEach((n, i) => { if (prev[i] !== n) { nums[i].textContent = String(n).padStart(2, '0'); if (prev[i] !== undefined && !reduceMotion) { nums[i].classList.remove('flip'); void nums[i].offsetWidth; nums[i].classList.add('flip'); } } });
    prev = v;
  }
  tick(); const id = setInterval(tick, 1000);
})();

/* ---------- 11. calendar links ---------- */
(function calendar() {
  const fmt = d => new Date(d).toISOString().replace(/[-:]|\.\d{3}/g, '');
  const text = 'Wedding Reception – Gopa kumar G & Sandra S';
  const details = 'Reception of Gopa kumar G & Sandra S, hosted by Mr. K. Gopal & Mrs. Panjali G.';
  $('gcalBtn').href = 'https://calendar.google.com/calendar/render?action=TEMPLATE'
    + '&text=' + encodeURIComponent(text) + '&dates=' + fmt(CONFIG.start) + '/' + fmt(CONFIG.end)
    + '&details=' + encodeURIComponent(details) + '&location=' + encodeURIComponent(CONFIG.venueQuery) + '&ctz=Asia/Kolkata';
})();

/* ---------- 12. 3D tilt on the invitation card ---------- */
(function tilt() {
  const el = $('card3d').querySelector('.card-btn'), glare = el.querySelector('.glare');
  if (reduceMotion || !matchMedia('(hover:hover)').matches) return;
  el.addEventListener('pointermove', e => {
    const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.setProperty('--ry', ((x - .5) * 14).toFixed(2) + 'deg'); el.style.setProperty('--rx', ((.5 - y) * 14).toFixed(2) + 'deg');
    glare.style.setProperty('--gx', (x * 100) + '%'); glare.style.setProperty('--gy', (y * 100) + '%');
  });
  el.addEventListener('pointerleave', () => { el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); });
})();

/* ---------- 13. lightbox (invitation card) ---------- */
(function lightbox() {
  const items = $$('[data-lightbox]'), lb = $('lb'), img = $('lbImg'); let idx = 0, lastFocus = null;
  function show(i) { idx = (i + items.length) % items.length; img.src = items[idx].dataset.src; img.alt = items[idx].dataset.alt || ''; img.style.animation = 'none'; void img.offsetWidth; img.style.animation = ''; }
  function open(i) { lastFocus = document.activeElement; lb.hidden = false; document.body.style.overflow = 'hidden'; show(i); $('lbClose').focus(); }
  function close() { lb.hidden = true; document.body.style.overflow = document.body.classList.contains('locked') ? 'hidden' : ''; if (lastFocus) lastFocus.focus(); }
  items.forEach((el, i) => el.addEventListener('click', () => open(i)));
  if (items.length < 2) { $('lbPrev').hidden = true; $('lbNext').hidden = true; }
  $('viewCard').addEventListener('click', () => open(0));
  $('lbClose').onclick = close; $('lbPrev').onclick = () => show(idx - 1); $('lbNext').onclick = () => show(idx + 1);
  lb.addEventListener('click', e => { if (e.target === lb) close(); });
  document.addEventListener('keydown', e => { if (lb.hidden) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') show(idx - 1); if (e.key === 'ArrowRight') show(idx + 1); });
  let sx = null; lb.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1)); sx = null; });
})();

/* ---------- 14. RSVP ---------- */
(function rsvp() {
  const form = $('form'), att = $('f-att'), status = $('status'), buttons = $$('.choice .btn'); let sending = false, reply = 'Yes', answered = false;
  const say = (t, cls = '') => { status.textContent = t; status.className = cls; status.dataset.state = t ? '1' : ''; };
  buttons.forEach(b => b.addEventListener('click', () => { reply = b.dataset.reply; att.value = reply; answered = true; }));
  const MAX_GUESTS = 9, g = $('f-guests'), minus = $('gMinus'), plus = $('gPlus');
  const setGuests = n => { n = Math.max(1, Math.min(MAX_GUESTS, n)); g.value = n; minus.disabled = n <= 1; plus.disabled = n >= MAX_GUESTS; };
  minus.addEventListener('click', () => setGuests(+g.value - 1));
  plus.addEventListener('click', () => setGuests(+g.value + 1));
  setGuests(1);
  if (CONFIG.whatsapp) {
    const wa = $('waBtn'); wa.hidden = false;
    wa.addEventListener('click', ev => {   // works on its own: nothing in the form is required
      ev.preventDefault();
      const who = $('f-name').value.trim(), n = +$('f-guests').value;
      const typed = $('f-wish').value.trim();
      let msg = (who ? `Hi Gopa kumar \u{1F44B}, this is ${who}.` : 'Hi Gopa kumar \u{1F44B}') + `\n\n${typed || 'Congratulations to you and Sandra! \u{1F490}\u{1F389}'}`;
      if (answered && reply === 'No') msg += "\n\nSorry, we can't make it on 31 Jan 2027 \u{1F614} but we are sending you lots of love ❤️";
      else if (answered || !typed) msg += `\n\nWe will be there on 31 Jan 2027${answered ? ` (${n} ${n === 1 ? 'guest' : 'guests'})` : ''} \u{1F973}✨`;
      window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
    });
  }
  form.addEventListener('submit', async e => {
    e.preventDefault(); if (sending) return;
    if (e.submitter && e.submitter.dataset.reply) { reply = e.submitter.dataset.reply; att.value = reply; }
    if (!$('f-name').value.trim()) { say(T[lang].m[4], 'err'); $('f-name').focus(); return; }
    if (!CONFIG.rsvpEmail && !CONFIG.googleForm) { say(T[lang].m[3], 'err'); return; }
    sending = true; buttons.forEach(b => b.disabled = true); say(T[lang].m[0]);
    const ctl = new AbortController(), to = setTimeout(() => ctl.abort(), 25000);
    try {
      const data = new FormData(form), who = $('f-name').value.trim(), n = +g.value;
      data.set('Attendance', reply === 'No' ? "Sorry, can't come" : 'Yes, will be there');
      data.set('Number of guests', reply === 'No' ? '0' : String(n));
      data.set('Language', ({ en: 'English', ta: 'Tamil', ml: 'Malayalam' })[lang]);
      data.set('_subject', reply === 'No' ? `RSVP: ${who} can't come` : `RSVP: ${who} is coming (${n} ${n === 1 ? 'guest' : 'guests'})`);
      const jobs = [];
      if (CONFIG.rsvpEmail) jobs.push((async () => {
        const res = await fetch('https://formsubmit.co/ajax/' + encodeURIComponent(CONFIG.rsvpEmail), { method: 'POST', headers: { Accept: 'application/json' }, body: data, signal: ctl.signal });
        const out = await res.json();
        if (!res.ok || !(out.success === true || out.success === 'true')) throw Error('unconfirmed');
      })());
      if (CONFIG.googleForm) {   // Google Sheet row via the hidden form (the browser hides its reply, so a sent request counts as done)
        const f = CONFIG.googleForm.fields, body = new URLSearchParams();
        body.set(f.name, who); body.set(f.attendance, data.get('Attendance')); body.set(f.guests, data.get('Number of guests'));
        body.set(f.message, data.get('Message for the couple') || ''); body.set(f.language, data.get('Language'));
        if (!data.get('_honey')) jobs.push(fetch(CONFIG.googleForm.url, { method: 'POST', mode: 'no-cors', signal: ctl.signal, body }));
      }
      // the reply counts as received if at least one place got it
      if (!(await Promise.allSettled(jobs)).some(r => r.status === 'fulfilled')) throw Error('unconfirmed');
      say(T[lang].m[reply === 'No' ? 5 : 1], 'ok'); if (reply === 'Yes') petals.burst(26);
      form.reset(); att.value = 'Yes'; reply = 'Yes'; setGuests(1);
    } catch (err) { say(T[lang].m[2], 'err'); }
    finally { clearTimeout(to); sending = false; buttons.forEach(b => b.disabled = false); }
  });
})();

/* ---------- 15. share ---------- */
function inviteMessage() {   // the message guests forward; the link sits inside it so WhatsApp shows the card preview
  const link = location.origin + location.pathname;   // no ?lang= or #section tails
  return [
    'With the divine blessings of Lord Krishna, we warmly invite you and your family to celebrate the wedding reception of *Gopa Kumar G & Sandra S* 🦚💙',
    '🗓️ Sunday, 31st January 2027\n🕡 6:30 PM – 9:00 PM\n📍 Sengappakonar Kalyana Mandapam, Madukkarai Main Road, Sundarapuram, Coimbatore',
    'Your presence and blessings will make our special day even more memorable.',
    `💌 Open our reception invitation:\n${link}`,
    'With love,\nMr. K. Gopal & Mrs. Panjali G\nGopa Kumar & Sandra 🪷'
  ].join('\n\n');
}
$('share').addEventListener('click', async () => {
  const s = $('shareStatus'), text = inviteMessage();
  s.textContent = '';
  try {
    if (navigator.share) { await navigator.share({ text }); return; }
  } catch (e) { if (e && e.name === 'AbortError') return; }   // closed the share sheet: do nothing
  try { await navigator.clipboard.writeText(text); s.textContent = T[lang].copied; }
  catch (e) { s.textContent = text; }   // clipboard blocked: show the message so it can be copied by hand
});

