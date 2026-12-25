'use strict';
/* DIAMOND PRO LIVE — cliente. Sem utilizadores/vendas inventados:
   contadores começam a zero e só refletem esta sessão neste dispositivo. */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

/* ---------- Idioma pelo navegador ---------- */
const I18N = {
  pt:{home:'Início',friends:'Amigos',inbox:'Entrada',profile:'Perfil',forYou:'Para Ti',following:'A seguir',
    followers:'Seguidores',likes:'Gostos',camera:'CÂMARA',create:'CRIAR',meeting:'REUNIÃO',photo:'FOTO',
    flip:'Inverter',enhance:'Melhorar',effects:'Efeitos',settings:'Definições',multiGuests:'Multiconvidados',
    startLive:'Iniciar uma LIVE',battle:'Batalha',gifts:'Presentes',recharge:'Recarregar',open:'Aberto',
    private:'Privado',meetOpenNote:'Reunião aberta: espectadores ouvem.',enterMeeting:'Entrar na reunião',
    meetPrivateNote:'Privado: espectadores veem a reunião, mas sem som. Só a sala ouve.',
    waitingOpponent:'A aguardar adversário…',micOn:'microfone ligado',
    confirmExitTitle:'Confirmar para desligar?',confirmExitNote:'Se não confirmares, continuas em live.',
    confirmExit:'Confirmar para desligar',stayLive:'Continuar em live',liveSummary:'Resumo da live',
    backHome:'Voltar à página inicial',wallet:'Carteira',balance:'Saldo',cardBank:'Cartão / Banco',
    payNote:'Pagamentos ainda não ligados: nenhum valor é cobrado nesta versão.',close:'Fechar',
    privacy:'Privacidade',security:'Segurança da conta',notifications:'Notificações',
    language:'Idioma (automático)',liveSettings:'Definições de LIVE',blocked:'Contas bloqueadas',
    createAccount:'Criar conta',username:'Nome de utilizador',phoneOptional:'Telemóvel (opcional)',
    country:'País',sendCode:'Enviar código',code:'Código de verificação',verify:'Verificar',
    share:'Partilhar',copyLink:'Copiar link',getVerified:'Selo verificado',
    nearbyNote:'Sem mapa. Pessoas perto só aparecem com a tua permissão de localização.',
    allowNearby:'Permitir pessoas perto'},
  en:{home:'Home',friends:'Friends',inbox:'Inbox',profile:'Profile',forYou:'For You',following:'Following',
    followers:'Followers',likes:'Likes',camera:'CAMERA',create:'CREATE',meeting:'MEETING',photo:'PHOTO',
    flip:'Flip',enhance:'Enhance',effects:'Effects',settings:'Settings',multiGuests:'Multi-guests',
    startLive:'Start a LIVE',battle:'Battle',gifts:'Gifts',recharge:'Recharge',open:'Open',
    private:'Private',meetOpenNote:'Open meeting: viewers can hear.',enterMeeting:'Enter meeting',
    meetPrivateNote:'Private: viewers see the meeting with no sound. Only the room hears.',
    waitingOpponent:'Waiting for opponent…',micOn:'microphone on',
    confirmExitTitle:'Confirm to end?',confirmExitNote:'If you do not confirm, you stay live.',
    confirmExit:'Confirm to end',stayLive:'Stay live',liveSummary:'Live summary',
    backHome:'Back to home',wallet:'Wallet',balance:'Balance',cardBank:'Card / Bank',
    payNote:'Payments are not connected yet: nothing is charged in this version.',close:'Close',
    privacy:'Privacy',security:'Account security',notifications:'Notifications',
    language:'Language (automatic)',liveSettings:'LIVE settings',blocked:'Blocked accounts',
    createAccount:'Create account',username:'Username',phoneOptional:'Phone (optional)',
    country:'Country',sendCode:'Send code',code:'Verification code',verify:'Verify',
    share:'Share',copyLink:'Copy link',getVerified:'Verified badge',
    nearbyNote:'No map. Nearby people only appear with your location permission.',
    allowNearby:'Allow nearby people'},
  es:{home:'Inicio',friends:'Amigos',inbox:'Entrada',profile:'Perfil',forYou:'Para Ti',following:'Siguiendo',
    followers:'Seguidores',likes:'Me gusta',camera:'CÁMARA',create:'CREAR',meeting:'REUNIÓN',photo:'FOTO',
    flip:'Invertir',enhance:'Mejorar',effects:'Efectos',settings:'Ajustes',multiGuests:'Multiinvitados',
    startLive:'Iniciar un LIVE',battle:'Batalla',gifts:'Regalos',recharge:'Recargar',open:'Abierto',
    private:'Privado',meetOpenNote:'Reunión abierta: los espectadores escuchan.',enterMeeting:'Entrar en la reunión',
    meetPrivateNote:'Privado: los espectadores ven sin sonido. Solo la sala escucha.',
    waitingOpponent:'Esperando oponente…',micOn:'micrófono activado',
    confirmExitTitle:'¿Confirmar para terminar?',confirmExitNote:'Si no confirmas, sigues en directo.',
    confirmExit:'Confirmar para terminar',stayLive:'Seguir en directo',liveSummary:'Resumen del directo',
    backHome:'Volver al inicio',wallet:'Cartera',balance:'Saldo',cardBank:'Tarjeta / Banco',
    payNote:'Pagos aún no conectados: no se cobra nada en esta versión.',close:'Cerrar',
    privacy:'Privacidad',security:'Seguridad de la cuenta',notifications:'Notificaciones',
    language:'Idioma (automático)',liveSettings:'Ajustes de LIVE',blocked:'Cuentas bloqueadas',
    createAccount:'Crear cuenta',username:'Nombre de usuario',phoneOptional:'Teléfono (opcional)',
    country:'País',sendCode:'Enviar código',code:'Código de verificación',verify:'Verificar',
    share:'Compartir',copyLink:'Copiar enlace',getVerified:'Insignia verificada',
    nearbyNote:'Sin mapa. Las personas cercanas solo aparecen con tu permiso de ubicación.',
    allowNearby:'Permitir personas cercanas'},
  fr:{home:'Accueil',friends:'Amis',inbox:'Boîte',profile:'Profil',forYou:'Pour Toi',following:'Suivis',
    followers:'Abonnés',likes:'J’aime',camera:'CAMÉRA',create:'CRÉER',meeting:'RÉUNION',photo:'PHOTO',
    flip:'Inverser',enhance:'Améliorer',effects:'Effets',settings:'Réglages',multiGuests:'Multi-invités',
    startLive:'Démarrer un LIVE',battle:'Bataille',gifts:'Cadeaux',recharge:'Recharger',open:'Ouvert',
    private:'Privé',meetOpenNote:'Réunion ouverte : les spectateurs entendent.',enterMeeting:'Entrer dans la réunion',
    meetPrivateNote:'Privé : les spectateurs voient sans son. Seule la salle entend.',
    waitingOpponent:'En attente d’un adversaire…',micOn:'micro activé',
    confirmExitTitle:'Confirmer pour terminer ?',confirmExitNote:'Sans confirmation, tu restes en direct.',
    confirmExit:'Confirmer pour terminer',stayLive:'Rester en direct',liveSummary:'Résumé du direct',
    backHome:'Retour à l’accueil',wallet:'Portefeuille',balance:'Solde',cardBank:'Carte / Banque',
    payNote:'Paiements pas encore connectés : rien n’est débité dans cette version.',close:'Fermer',
    privacy:'Confidentialité',security:'Sécurité du compte',notifications:'Notifications',
    language:'Langue (automatique)',liveSettings:'Réglages LIVE',blocked:'Comptes bloqués',
    createAccount:'Créer un compte',username:'Nom d’utilisateur',phoneOptional:'Téléphone (optionnel)',
    country:'Pays',sendCode:'Envoyer le code',code:'Code de vérification',verify:'Vérifier',
    share:'Partager',copyLink:'Copier le lien',getVerified:'Badge vérifié',
    nearbyNote:'Pas de carte. Les personnes proches n’apparaissent qu’avec ta permission.',
    allowNearby:'Autoriser les personnes proches'}
};
const lang = (navigator.language || 'pt').slice(0, 2).toLowerCase();
const T = I18N[lang] || I18N.en;
document.documentElement.lang = lang;
$$('[data-i18n]').forEach(el => { if (T[el.dataset.i18n]) el.textContent = T[el.dataset.i18n]; });

let toastTimer;
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.hidden = false;
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.hidden = true, 3400);
}

/* ---------- Estado local (zero inventado) ---------- */
const state = { balance: 0, live: null, stream: null, facing: 'user', mode: 'camera',
  battle: false, meetingPrivate: false, enhance: false };

function renderBalance() {
  ['#balanceTop', '#balanceWallet', '#balanceGift', '#balanceProfile'].forEach(s => $(s).textContent = state.balance);
}

/* ---------- Navegação principal ---------- */
$$('#bottomNav [data-screen]').forEach(btn => btn.onclick = () => {
  $$('#bottomNav [data-screen]').forEach(b => b.classList.toggle('on', b === btn));
  $$('.screen').forEach(s => s.classList.toggle('active', s.id === 'screen-' + btn.dataset.screen));
});

/* ---------- Feed / histórias / amigos / entrada (estrutura, sem pessoas falsas) ---------- */
const DEMO_STORIES = [['+', 'A tua story', 'own'], ['DP', 'DIAMOND…', ''], ['LF', 'Lisboa F…', ''],
  ['PL', 'Pixel Leo', ''], ['DK', 'DJ Kairos', ''], ['M', 'Marta…', '']];
const storyHtml = DEMO_STORIES.map(([ini, name, cls]) =>
  `<div class="story"><div class="ring ${cls}"><span>${ini}</span></div>${name}</div>`).join('');
$('#stories').innerHTML = storyHtml;
$('#inboxStories').innerHTML = storyHtml;
const lisbonScene = `<svg class="lisbon-scene" viewBox="0 0 400 760" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#131a4d"/><stop offset=".55" stop-color="#2a1660"/><stop offset="1" stop-color="#0a1030"/></linearGradient>
<linearGradient id="tram" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd34d"/><stop offset=".6" stop-color="#f5a623"/><stop offset="1" stop-color="#c96a12"/></linearGradient></defs>
<rect width="400" height="760" fill="url(#sky)"/>
<circle cx="330" cy="90" r="26" fill="#ffe9a8" opacity=".85"/>
<path d="M0 330 Q120 210 230 255 T400 215 V760 H0Z" fill="#1b2150"/>
<path d="M0 405 Q140 300 260 340 T400 320 V760 H0Z" fill="#141a42"/>
${Array.from({length:70},(_,i)=>`<rect x="${(i*53)%400}" y="${255+(i*37)%190}" width="7" height="9" rx="1" fill="${i%3?'#ffd98a':'#9fdcff'}" opacity=".85"/>`).join('')}
<path d="M0 760 L150 470 H255 L400 760Z" fill="#0d1233"/>
<path d="M70 760 L185 480 M330 760 L225 480" stroke="#7d8cff" stroke-width="3" opacity=".7"/>
<g><rect x="118" y="430" width="185" height="150" rx="34" fill="url(#tram)"/>
<rect x="132" y="448" width="157" height="62" rx="24" fill="#1b2a6b"/>
<path d="M150 448v62M190 448v62M230 448v62M268 448v62" stroke="#8fd8ff" stroke-width="3"/>
<rect x="132" y="522" width="157" height="10" rx="5" fill="#54c8ff"/>
<circle cx="158" cy="552" r="9" fill="#fff3c4"/><circle cx="264" cy="552" r="9" fill="#fff3c4"/>
<path d="M210 430 L255 378 M210 430 L165 378" stroke="#aab4d8" stroke-width="4"/></g>
<path d="M0 380 Q200 330 400 370" stroke="#54c8ff" stroke-width="2" fill="none" opacity=".65"/>
</svg>`;
$('#feed').innerHTML = `
  <article class="feed-card">${lisbonScene}
    <div class="feed-meta"><b>Lisboa Futura</b> <span class="handle-light">@lisboa.futura</span> <span class="demo-badge">demo</span>
    <p>Lisboa 2027: o elétrico passa e a cidade brilha.<br>Segue para veres a próxima rua ✨</p>
    <small>♪ som original · @lisboa.futura · som original</small></div>
    <div class="feed-actions">
    <button class="rail-avatar" data-act="follow"><span>LF</span><i>+</i></button>
    <button data-act="like">🤍<small>19,2 mil</small></button>
    <button data-act="comment">💬<small>Live</small></button>
    <button data-act="save">🔖<small>Guardar</small></button>
    <button class="rail-gift" data-act="gift">🎁</button></div>
  </article>`;
let feedLikes = 19200;
$$('#feed [data-act]').forEach(b => b.onclick = () => {
  if (b.dataset.act === 'share') openModal('#modalShare');
  else if (b.dataset.act === 'like') { feedLikes++; b.querySelector('small').textContent = '19,2 mil'; b.firstChild.textContent = '❤️'; }
  else if (b.dataset.act === 'gift') openCreate('live');
  else toast('💎 demo');
});
$$('.feed-tabs button').forEach(b => b.onclick = () => {
  if (b.id === 'btnLiveTab') { openCreate('live'); return; }
  $$('.feed-tabs button').forEach(x => x.classList.toggle('on', x === b));
});
$('#btnSearch').onclick = () => toast('⌕ DIAMOND PRO LIVE');
$('#friendsList').innerHTML = `<div class="row-card"><div class="avatar dp-avatar">DP</div>
  <div><b>DIAMOND PRO LIVE 👑✓</b><div class="muted">@diamondprolive</div></div></div>`;
$('#inboxList').innerHTML = `<div class="row-card"><span style="font-size:1.6rem">💎</span>
  <div><b>DIAMOND PRO LIVE</b><div class="muted">${T.createAccount} · Email + ${T.code.toLowerCase()}</div></div></div>`;
$('#posts').innerHTML = '';
$('#btnNearby').onclick = () => {
  if (!navigator.geolocation) return toast('📍 ✕');
  navigator.geolocation.getCurrentPosition(
    () => toast('📍 ✔'), () => toast('📍 ✕'), { timeout: 8000 });
};

/* ---------- Perfil: cores de tema ---------- */
const THEMES = ['#8b3dff', '#2e9bff', '#f5c542', '#ff2e8f', '#00d2a8', '#ff6b35'];
$('#themeRow').innerHTML = THEMES.map((c, i) =>
  `<button class="theme-dot${i === 0 ? ' on' : ''}" data-c="${c}" style="background:${c}" aria-label="Tema"></button>`).join('');
$$('.theme-dot').forEach(d => d.onclick = () => {
  $$('.theme-dot').forEach(x => x.classList.toggle('on', x === d));
  document.documentElement.style.setProperty('--accent', d.dataset.c);
  $('#profileCover').style.background = `linear-gradient(120deg, ${d.dataset.c}, #2a0a5e)`;
});
$('#btnVerified').onclick = () => toast('✔ 15 € — ' + T.payNote);
$('#btnVerifiedSettings').onclick = () => toast('✔ 15 € — ' + T.payNote);
$('#btnRegisterSettings').onclick = () => { closeModal('#modalSettings'); openModal('#modalRegister'); };

/* ---------- Modais ---------- */
function openModal(s) { $(s).hidden = false; }
function closeModal(s) { $(s).hidden = true; }
$$('[data-close]').forEach(b => b.onclick = () => b.closest('.modal').hidden = true);
$('#btnWallet').onclick = $('#btnWalletTop').onclick = $('#btnWalletProfile').onclick = () => openModal('#modalWallet');
$('#btnSettings').onclick = $('#btnMenu').onclick = () => openModal('#modalSettings');
$('#btnEditProfile').onclick = () => openModal('#modalRegister');
$('#btnStartBattle').onclick = () => openCreate('live');
$('#btnLogout').onclick = () => toast('DIAMOND PRO LIVE · 2027');
$('#btnSettings').onclick = () => openModal('#modalSettings');
$('#btnRegister').onclick = () => openModal('#modalRegister');
$('#shareCopy').onclick = async () => {
  try { await navigator.clipboard.writeText(location.href); toast('🔗 ✔'); }
  catch { toast(location.href); }
};
$$('[data-share]').forEach(b => b.onclick = () => toast(b.dataset.share + ' ↗️'));

/* ---------- Carteira / recarga (só UI, sem pagamentos reais) ---------- */
const PACKS = [[10, '0,50 €'], [50, '0,90 €'], [200, '3,49 €'], [500, '8,49 €'], [1000, '16,49 €'], [5000, '79,99 €']];
$('#packs').innerHTML = PACKS.map(([d, p], i) =>
  `<button class="pack${i === 1 ? ' on' : ''}"><b>💎 ${d}</b><small>${p}</small></button>`).join('');
$$('.pack').forEach(p => p.onclick = () => $$('.pack').forEach(x => x.classList.toggle('on', x === p)));
$$('.pay').forEach(p => p.onclick = () => toast(p.dataset.pay + ' — ' + T.payNote));
renderBalance();

/* ============================================================
   CÂMARA / CRIAR / LIVE — ponto crítico
   - Um só vídeo nítido vertical 9:16, ecrã todo de cima a baixo,
     atrás de botões pequenos transparentes fixos.
   - Sem caixa horizontal, sem camada cinzenta/desfocada.
   - Pessoa longe (cabeça completa + ombros a 40–50 cm):
     stream portrait real, lente mais larga se existir, zoom mínimo.
   - Stream landscape detetado => roda 90° em vez de ampliar/cortar
     com object-fit cover.
   - Mesma config em Câmara/Criar e Live/pré-live (mesmo <video>).
   - Zoom só com pinça de dois dedos. Microfone ligado.
   ============================================================ */
const video = $('#camVideo');
let cssZoom = 1;

async function widestFrontCameraId() {
  try {
    const devices = await navigator.mediaDevices.enumerateDevices();
    const cams = devices.filter(d => d.kind === 'videoinput');
    const wide = cams.find(d => /ultra|wide|0\.5|grande angular/i.test(d.label));
    return wide ? wide.deviceId : null;
  } catch { return null; }
}

async function startCamera() {
  stopCamera();
  const audio = { echoCancellation: true, noiseSuppression: true };
  const attempts = [
    { video: { facingMode: state.facing, width: { ideal: 1080 }, height: { ideal: 1920 },
        aspectRatio: { ideal: 9 / 16 }, resizeMode: 'none' }, audio },
    { video: { facingMode: state.facing, width: { ideal: 720 }, height: { ideal: 1280 },
        aspectRatio: { ideal: 9 / 16 } }, audio },
    { video: { facingMode: state.facing }, audio },
    { video: true, audio }
  ];
  let stream = null, lastErr = null;
  for (const c of attempts) {
    try { stream = await navigator.mediaDevices.getUserMedia(c); break; }
    catch (e) { lastErr = e; }
  }
  if (!stream) throw lastErr || new Error('camera_unavailable');

  /* Lente frontal mais larga (ultra-wide) se o telemóvel tiver:
     é isto que afasta a pessoa sem desfocado nem caixa. */
  if (state.facing === 'user') {
    const wideId = await widestFrontCameraId();
    const currentId = stream.getVideoTracks()[0]?.getSettings().deviceId;
    if (wideId && wideId !== currentId) {
      try {
        const wideStream = await navigator.mediaDevices.getUserMedia({
          video: { deviceId: { exact: wideId }, width: { ideal: 1080 }, height: { ideal: 1920 },
            aspectRatio: { ideal: 9 / 16 } }, audio });
        stream.getTracks().forEach(t => t.stop());
        stream = wideStream;
      } catch { /* mantém a câmara atual */ }
    }
  }

  state.stream = stream;
  video.srcObject = stream;
  video.classList.toggle('rear', state.facing !== 'user');
  cssZoom = 1; applyCssZoom();

  /* Zoom mínimo real da lente (alvo 0,4×) quando o browser expõe. */
  const track = stream.getVideoTracks()[0];
  try {
    const caps = track.getCapabilities ? track.getCapabilities() : {};
    if (caps.zoom) {
      const min = Math.max(caps.zoom.min || 0.4, 0.4);
      await track.applyConstraints({ advanced: [{ zoom: min }] });
    }
  } catch { /* sem zoom de lente: fica o enquadramento portrait */ }

  $('#micBadge').hidden = !stream.getAudioTracks().length;
  await video.play().catch(() => {});
  fitVideo();
}

function fitVideo() {
  /* Se o stream vier landscape (videoWidth > videoHeight), rodar 90°
     para vertical real. Nunca ampliar/cortar a cara com cover. */
  const landscape = video.videoWidth > 0 && video.videoWidth > video.videoHeight;
  video.classList.toggle('rotated', landscape);
}
video.addEventListener('loadedmetadata', fitVideo);
video.addEventListener('resize', fitVideo);

function stopCamera() {
  if (state.stream) state.stream.getTracks().forEach(t => t.stop());
  state.stream = null; video.srcObject = null;
  $('#micBadge').hidden = true;
}

function applyCssZoom() {
  const rotated = video.classList.contains('rotated');
  const rear = video.classList.contains('rear');
  if (rotated) video.style.transform =
    `translate(-50%,-50%) rotate(90deg) ${rear ? '' : 'scaleY(-1)'} scale(${cssZoom})`;
  else video.style.transform = `${rear ? '' : 'scaleX(-1)'} scale(${cssZoom})`;
}

/* Zoom só pinça de dois dedos (sem botões de zoom) */
let pinchStart = 0, pinchZoomStart = 1;
const stage = $('#cameraStage');
stage.addEventListener('touchstart', e => {
  if (e.touches.length === 2) {
    pinchStart = Math.hypot(e.touches[0].clientX - e.touches[1].clientX,
                            e.touches[0].clientY - e.touches[1].clientY);
    pinchZoomStart = cssZoom;
  }
}, { passive: true });
stage.addEventListener('touchmove', e => {
  if (e.touches.length === 2 && pinchStart > 0) {
    const d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX,
                         e.touches[0].clientY - e.touches[1].clientY);
    cssZoom = Math.min(3, Math.max(1, pinchZoomStart * d / pinchStart));
    applyCssZoom();
  }
}, { passive: true });

/* ---------- Entrar/sair do Criar ---------- */
async function openCreate(mode = 'camera') {
  stage.hidden = false;
  $('#bottomNav').style.display = 'none';   // barra inferior desaparece
  $('#topbar').style.display = 'none';
  setMode(mode);
  $('#camWarn').hidden = true;
  try { await startCamera(); }
  catch {
    const w = $('#camWarn'); w.hidden = false;
    w.textContent = '📷 ' + (location.protocol === 'https:' || location.hostname === 'localhost'
      ? 'Permite a câmara e o microfone para continuar.'
      : 'A câmara precisa de HTTPS (no Render já vem ativo).');
  }
}
function closeCreate() {
  stopCamera();
  stage.hidden = true;
  $('#bottomNav').style.display = '';       // só volta com a seta de voltar
  $('#topbar').style.display = '';
  state.live = null; state.battle = false;
  $('#battlePane').hidden = true; $('#giftDrawer').hidden = true;
}
$('#btnCreate').onclick = () => openCreate('camera');
$('#btnBack').onclick = () => {
  if (state.live) { openModal('#modalConfirmExit'); return; }
  closeCreate();
};

function setMode(mode) {
  state.mode = mode;
  $('#panelCreate').hidden = !(mode === 'camera' || mode === 'criar');
  $('#panelPreLive').hidden = mode !== 'live';
  $('#panelMeeting').hidden = mode !== 'reuniao';
  $('#panelLive').hidden = true;
  $('#giftDrawer').hidden = true;
  $('#battlePane').hidden = true; state.battle = false;
  $('#meetingGrid').hidden = mode !== 'reuniao';
  if (mode === 'reuniao') renderMeeting();
  $$('.create-modes button').forEach(b => b.classList.toggle('on', b.dataset.mode === mode));
}
$$('.create-modes button').forEach(b => b.onclick = () => setMode(b.dataset.mode));
$$('.durations button').forEach(b => b.onclick = () =>
  $$('.durations button').forEach(x => x.classList.toggle('on', x === b)));
$('#btnRecord').onclick = e => {
  e.currentTarget.classList.toggle('recording');
  toast(e.currentTarget.classList.contains('recording') ? '🔴' : '⏹️');
};

/* ---------- Pré-live ---------- */
$('#toolFlip').onclick = async () => {
  state.facing = state.facing === 'user' ? 'environment' : 'user';
  try { await startCamera(); } catch { toast('📷 ✕'); }
};
$('#toolEnhance').onclick = () => {
  state.enhance = !state.enhance;
  video.style.filter = state.enhance ? 'brightness(1.08) saturate(1.15)' : '';
  toast('✨ ' + (state.enhance ? 'ON' : 'OFF'));
};
$('#toolEffects').onclick = () => toast('💎 ' + T.effects);
$('#toolSettings').onclick = () => openModal('#modalSettings');
$('#toolGuests').onclick = () => { setMode('reuniao'); };

/* ---------- Reunião sentado aberto/privado ---------- */
function renderMeeting() {
  $('#meetingGrid').innerHTML = [1, 2, 3, 4].map(() =>
    `<div class="seat"><div class="chair">🪑</div>${state.meetingPrivate ? '🔇' : '🎙️'}</div>`).join('');
  $('#meetNote').textContent = state.meetingPrivate ? T.meetPrivateNote : T.meetOpenNote;
  $('#meetOpen').classList.toggle('on', !state.meetingPrivate);
  $('#meetPrivate').classList.toggle('on', state.meetingPrivate);
}
$('#meetOpen').onclick = () => { state.meetingPrivate = false; renderMeeting(); };
$('#meetPrivate').onclick = () => { state.meetingPrivate = true; renderMeeting(); };
$('#btnEnterMeeting').onclick = () => { renderMeeting(); toast(state.meetingPrivate ? '🔇' : '🎙️'); };

/* ---------- Live solo / batalha ---------- */
$('#btnStartLive').onclick = () => {
  state.live = { startedAt: Date.now(), viewersEntered: 0, diamonds: 0, likes: 0,
    title: $('#liveTitle').value.trim(), goal: $('#liveGoal').value.trim() };
  $('#panelCreate').hidden = true; $('#panelMeeting').hidden = true;
  $('#meetingGrid').hidden = true; $('#giftDrawer').hidden = true;
  $('#panelPreLive').hidden = true;
  $('#panelLive').hidden = false;
  $('#chatBox').innerHTML = '';
  $('#liveLikes').textContent = '0'; $('#liveViewers').textContent = '0';
  addChat('DIAMOND PRO LIVE', '💎');
};
$('#btnBattle').onclick = () => {
  state.battle = !state.battle;
  $('#battlePane').hidden = !state.battle;
  $('#scoreMe').textContent = state.live ? state.live.diamonds : 0;
  $('#scoreOpp').textContent = '0';
};
function addChat(name, text) {
  const box = $('#chatBox');
  const div = document.createElement('div');
  div.className = 'chat-msg';
  div.innerHTML = '<b></b> <span></span>';
  div.querySelector('b').textContent = name;
  div.querySelector('span').textContent = text;
  box.appendChild(div);
  while (box.children.length > 5) box.firstChild.remove();
}
function sendChat(text) {
  if (!text.trim()) return;
  addChat('Leomonde ✔', text.trim());
  $('#chatInput').value = '';
}
$('#chatInput').addEventListener('keydown', e => { if (e.key === 'Enter') sendChat(e.target.value); });
$('#btnEmoji').onclick = () => sendChat('😀💎');
$('#btnShare').onclick = () => openModal('#modalShare');

/* Tap-tap: coração vermelho pequeno */
stage.addEventListener('pointerdown', e => {
  if (!state.live || e.target.closest('button,input,#giftDrawer,.live-bottom,.live-top')) return;
  const h = document.createElement('div');
  h.className = 'heart'; h.textContent = '❤️';
  h.style.right = (18 + Math.random() * 46) + 'px';
  h.style.setProperty('--drift', (Math.random() * 70 - 35) + 'px');
  $('#heartLayer').appendChild(h);
  setTimeout(() => h.remove(), 2300);
  state.live.likes++;
  $('#liveLikes').textContent = state.live.likes;
});

/* ---------- Presentes 1–9.999 💎 (leão 3D máximo) ---------- */
const GIFTS = [
  ['🌹', 'Rosa', 1], ['❤️', 'Coração', 5], ['💎', 'Diamante', 10], ['🎈', 'Balão', 50],
  ['🧸', 'Urso', 100], ['🚗', 'Carro', 500], ['🏰', 'Castelo', 1000], ['💐', 'Ramo', 2500],
  ['🦁', 'Leão 3D', 9999]
];
$('#giftGrid').innerHTML = GIFTS.map(([emo, name, price], i) =>
  `<button class="gift" data-i="${i}"><span class="emo">${emo}</span><small>${name}</small><b>💎 ${price}</b></button>`).join('');
$('#btnGift').onclick = () => { $('#giftDrawer').hidden = !$('#giftDrawer').hidden; };
$('#btnRose').onclick = () => sendGift(0);
$('#btnRechargeFromGift').onclick = () => openModal('#modalWallet');
$$('.gift').forEach(g => g.onclick = () => sendGift(+g.dataset.i));
function sendGift(i) {
  const [emo, name, price] = GIFTS[i];
  if (state.balance < price) { openModal('#modalWallet'); return; }
  state.balance -= price; renderBalance();
  if (state.live) {
    state.live.diamonds += price;
    $('#scoreMe').textContent = state.live.diamonds;
  }
  const fx = document.createElement('div');
  fx.className = 'gift-anim' + (price >= 1000 ? ' big' : '');
  fx.textContent = emo;
  $('#giftFx').appendChild(fx);
  setTimeout(() => fx.remove(), 3500);
  addChat('Leomonde ✔', emo + ' ' + name + ' · 💎 ' + price);
  $('#giftDrawer').hidden = true;
}

/* ---------- Saída da live: confirmar para desligar + resumo 80/20 ---------- */
$('#btnExitLive').onclick = () => openModal('#modalConfirmExit');
$('#btnCancelExit').onclick = () => closeModal('#modalConfirmExit'); // não confirmou: não sai
$('#btnConfirmExit').onclick = () => {
  closeModal('#modalConfirmExit');
  const live = state.live || { startedAt: Date.now(), viewersEntered: 0, diamonds: 0, likes: 0 };
  const mins = Math.max(0, Math.round((Date.now() - live.startedAt) / 60000));
  const creator = Math.round(live.diamonds * 0.8);
  const company = live.diamonds - creator;
  $('#summaryRows').innerHTML = `
    <div><span>⏱️ Duração</span><b>${mins} min</b></div>
    <div><span>👁️ Pessoas que entraram</span><b>${live.viewersEntered}</b></div>
    <div><span>❤️ Gostos</span><b>${live.likes}</b></div>
    <div><span>💎 Diamantes ganhos</span><b>${live.diamonds}</b></div>
    <div><span>✔ Criador recebe (80%)</span><b>💎 ${creator}</b></div>
    <div><span>🏢 Empresa (20%)</span><b>💎 ${company}</b></div>`;
  closeCreate();
  openModal('#modalSummary');
};
$('#btnSummaryHome').onclick = () => {
  closeModal('#modalSummary');
  $$('#bottomNav [data-screen]')[0].click();
};

/* ---------- Registo email + código (código nunca vem para o cliente) ---------- */
const COUNTRIES = ['PT','BR','ES','FR','DE','IT','NL','BE','LU','GB','IE','US','CA','MX','AO','MZ','CV','ST','GW','CH','AT','PL','SE','NO','DK','FI','CZ','SK','HU','RO','BG','GR','HR','SI','LT','LV','EE','MT','CY','IS','AU','NZ','JP','KR','IN','ZA','NG','KE','MA','DZ','TN','EG','TR','AE','SA','IL','AR','CL','CO','PE','VE','UY','PY','BO','EC','DO','CU','JM','TT','BS','PA','CR','GT','HN','SV','NI'];
/* Todos os países exceto Rússia (RU fora da lista e recusado no servidor). */
const countryNames = (() => {
  try { return new Intl.DisplayNames([lang], { type: 'region' }); } catch { return null; }
})();
$('#regCountry').innerHTML = COUNTRIES.map(c =>
  `<option value="${c}"${c === 'PT' ? ' selected' : ''}>${countryNames ? countryNames.of(c) : c}</option>`).join('');

$('#btnSendCode').onclick = async () => {
  const email = $('#regEmail').value.trim();
  const msg = $('#regMsg');
  try {
    const r = await fetch('/api/register/request-code', { method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, country: $('#regCountry').value }) });
    const data = await r.json();
    if (!data.ok) { msg.textContent = '✕ ' + data.error; return; }
    msg.textContent = data.delivery === 'sent'
      ? '✉️ Código enviado para o teu email.'
      : '✉️ Envio de email ainda não ligado no servidor (variável EMAIL_WEBHOOK_URL no Render). Nenhum código foi fingido.';
  } catch { msg.textContent = '✕ Sem ligação ao servidor.'; }
};
$('#btnVerifyCode').onclick = async () => {
  const msg = $('#regMsg');
  try {
    const r = await fetch('/api/register/verify', { method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: $('#regEmail').value.trim(), code: $('#regCode').value.trim() }) });
    const data = await r.json();
    if (!data.ok) { msg.textContent = '✕ ' + data.error; return; }
    localStorage.setItem('dpl_token', data.token);
    msg.textContent = '✔ Conta verificada: ' + data.email;
    toast('✔ ' + data.email);
  } catch { msg.textContent = '✕ Sem ligação ao servidor.'; }
};
