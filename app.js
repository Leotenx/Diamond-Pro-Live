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
    payNote:'Pagamentos em ativação: nenhum valor é cobrado.',close:'Fechar',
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
    payNote:'Payments are being activated: nothing is charged.',close:'Close',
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
    payNote:'Pagos en activación: no se cobra nada.',close:'Cerrar',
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
    payNote:'Paiements en cours d’activation : rien n’est débité.',close:'Fermer',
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
  ['#balanceTop', '#balanceGift', '#balanceProfile'].forEach(s => $(s).textContent = state.balance);
  $('#balanceWallet').textContent = state.balance.toLocaleString('pt-PT');
}

/* ---------- Navegação principal ---------- */
$$('#bottomNav [data-screen]').forEach(btn => btn.onclick = () => {
  $$('#bottomNav [data-screen]').forEach(b => b.classList.toggle('on', b === btn));
  $$('.screen').forEach(s => s.classList.toggle('active', s.id === 'screen-' + btn.dataset.screen));
  /* Perfil tem a sua própria capa: sem cabeçalho global por cima dela */
  $('#topbar').style.display = btn.dataset.screen === 'profile' ? 'none' : '';
});

/* ---------- Feed / histórias / amigos / entrada: conteúdo DIAMOND PRO LIVE ---------- */
const INITIAL_STORIES = [['+', 'A tua story', 'own'], ['DP', 'DIAMOND…', ''], ['LX', 'Lisboa', ''],
  ['●', 'LIVE', ''], ['⚔', 'Batalhas', ''], ['🎁', 'Presentes', '']];
const storyHtml = INITIAL_STORIES.map(([ini, name, cls]) =>
  `<div class="story"><div class="ring ${cls}"><span>${ini}</span></div>${name}</div>`).join('');
$('#stories').innerHTML = storyHtml;
$('#inboxStories').innerHTML = storyHtml;
$('#feed').innerHTML = `
  <article class="feed-card"><img class="feed-photo" src="/feed.webp" alt="Lisboa à noite com elétrico amarelo"><div class="feed-shade" aria-hidden="true"></div>
    <div class="feed-meta"><b>DIAMOND PRO LIVE</b> <span class="handle-light">@diamondprolive</span>
    <p>Lisboa 2027: o elétrico passa e a cidade brilha.<br>Segue para veres a próxima rua ✨</p>
    <small>♪ som original · @diamondprolive</small></div>
    <div class="feed-actions">
    <button class="rail-avatar" data-act="follow"><span>DP</span><i>+</i></button>
    <button data-act="like">🤍<small>Gostos</small></button>
    <button data-act="comment">💬<small>Live</small></button>
    <button data-act="save">🔖<small>Guardar</small></button>
    <button class="rail-gift" data-act="gift">🎁</button></div>
  </article>`;
let feedLiked = false;
$$('#feed [data-act]').forEach(b => b.onclick = () => {
  if (b.dataset.act === 'share') openModal('#modalShare');
  else if (b.dataset.act === 'like') { feedLiked = !feedLiked; b.firstChild.textContent = feedLiked ? '❤️' : '🤍'; }
  else if (b.dataset.act === 'gift') openCreate('live');
  else toast('💎 DIAMOND PRO LIVE');
});
$$('.feed-tabs button').forEach(b => b.onclick = () => {
  if (b.id === 'btnLiveTab') { openCreate('live'); return; }
  $$('.feed-tabs button').forEach(x => x.classList.toggle('on', x === b));
});
$('#btnSearch').onclick = () => toast('⌕ DIAMOND PRO LIVE');
$('#friendsList').innerHTML = [['DP','DIAMOND PRO LIVE 👑✓','@diamondprolive','dp-avatar'],
  ['LX','Lisboa','Conteúdo DIAMOND PRO LIVE',''],['●','Lives','Conteúdo DIAMOND PRO LIVE',''],
  ['⚔','Batalhas','Conteúdo DIAMOND PRO LIVE','']].map(([ini,name,handle,cls]) =>
  `<div class="row-card friend-row"><div class="avatar ${cls}">${ini}</div>
   <div><b>${name}</b><div class="muted">${handle}</div></div><span class="friend-dot"></span></div>`).join('');
const INITIAL_INBOX = [
  ['DP','DIAMOND PRO LIVE','Bem-vindo à DIAMOND PRO LIVE 💎','agora','dp-avatar'],
  ['LX','Lisboa','Novo conteúdo de Lisboa ✨','hoje',''],
  ['🎁','Presentes','Descobre os presentes da live 🎁','hoje',''],
  ['⚔','Batalhas','Prepara a tua próxima batalha ⚔️','hoje',''],
  ['●','Lives','Entra em live com a tua câmara 💜','hoje','']];
$('#inboxList').innerHTML = INITIAL_INBOX.map(([ini,name,preview,time,cls]) =>
  `<button class="row-card inbox-row" type="button"><span class="avatar ${cls}">${ini}</span>
   <span class="inbox-copy"><b>${name}</b><small>${preview}</small></span>
   <span class="inbox-time">${time}</span></button>`).join('') +
  `<button class="row-card inbox-row inbox-account" type="button"><span class="avatar dp-avatar">💎</span>
   <span class="inbox-copy"><b>${T.createAccount}</b><small>Email + ${T.code.toLowerCase()}</small></span>
   <span class="inbox-chevron">›</span></button>`;
$$('#inboxList .inbox-row').forEach((row,i)=>row.onclick=()=>{
  if(i===INITIAL_INBOX.length) openModal('#modalRegister'); else toast('💬 DIAMOND PRO LIVE');
});
$('#posts').innerHTML = `<div class="post-tile"><img src="/feed.webp" alt=""><span>Lisboa</span></div>
  <div class="post-tile post-logo"><img src="/logo.webp" alt=""><span>DIAMOND</span></div>
  <div class="post-tile"><img src="/feed.webp" alt=""><span>Live</span></div>`;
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
$$('#modalSettings .settings-list button:not([id])').forEach(button =>
  button.onclick = () => toast('⚙️ ' + button.textContent.trim()));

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

/* ---------- Recarga igual ao exemplo; pagamentos em ativação ---------- */
const PACKS = [
  { diamonds: 10, price: '0,50 €', badge: '', gems: '💎💎' },
  { diamonds: 50, price: '0,90 €', badge: '+10%', gems: '💎💎💎' },
  { diamonds: 500, price: '4,99 €', badge: '★ MAIS ESCOLHIDO', gems: '💎💎💎💎' },
  { diamonds: 1000, price: '9,99 €', badge: 'POUPANÇA EXTRA', gems: '💎💎💎💎💎' }
];
let selectedPack = PACKS[2];
function selectPack(pack, button) {
  selectedPack = pack;
  $$('.pack').forEach(x => {
    const on = x === button;
    x.classList.toggle('on', on);
    x.setAttribute('aria-pressed', String(on));
  });
  $('#btnCustomPack').classList.toggle('on', !button);
}
$('#packs').innerHTML = PACKS.map((pack, i) => `
  <button class="pack${i === 2 ? ' on' : ''}" data-pack="${i}" aria-pressed="${i === 2}"
    aria-label="${pack.diamonds.toLocaleString('pt-PT')} diamantes por ${pack.price}">
    ${pack.badge ? `<span class="pack-badge">${pack.badge}</span>` : ''}
    <span class="pack-gems" aria-hidden="true">${pack.gems}</span>
    <span class="pack-copy"><b>${pack.diamonds.toLocaleString('pt-PT')}</b><small>diamantes</small>
      <span class="pack-price">${pack.price}</span></span>
  </button>`).join('');
$$('.pack').forEach(button => button.onclick = () => selectPack(PACKS[+button.dataset.pack], button));

$('#btnCustomPack').onclick = () => {
  const form = $('#customPackForm');
  form.hidden = !form.hidden;
  $('#btnCustomPack').setAttribute('aria-expanded', String(!form.hidden));
  if (!form.hidden) $('#customAmount').focus();
};
$('#customAmount').oninput = event => {
  const euros = Number(String(event.target.value).replace(',', '.'));
  const valid = Number.isFinite(euros) && euros >= 0.5;
  const diamonds = valid ? Math.floor(euros * 100) : 0;
  $('#customEstimate').textContent = `≈ ${diamonds.toLocaleString('pt-PT')} diamantes`;
  if (valid) {
    selectPack({ diamonds, price: euros.toLocaleString('pt-PT', {
      style: 'currency', currency: 'EUR' }) }, null);
    $('#customPackNote').textContent =
      `${selectedPack.price} · ≈ ${diamonds.toLocaleString('pt-PT')} diamantes`;
  }
};
$$('.pay').forEach(button => button.onclick = () => toast(
  `${button.dataset.pay}: Pagamentos em ativação. Selecionado: ` +
  `${selectedPack.diamonds.toLocaleString('pt-PT')} diamantes — ${selectedPack.price}. ` +
  'Nenhum valor foi cobrado nem creditado.'));
$('#btnRechargeMore').onclick = () => toast('Pagamentos em ativação — nenhum valor é cobrado.');
$$('[data-recharge-nav]').forEach(button => button.onclick = () => {
  closeModal('#modalWallet');
  /* Aberta a partir da câmara/live: voltar ao mesmo sítio, sem
     trocar de ecrã por baixo do palco da câmara. */
  if (!stage.hidden) return;
  if (button.dataset.rechargeNav === 'create') { openCreate('camera'); return; }
  const target = document.querySelector(
    `#bottomNav [data-screen="${button.dataset.rechargeNav}"]`);
  if (target) target.click();
});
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
const videoBg = $('#camVideoBg');
let cssZoom = 0.8; /* mais longe possível por defeito */

async function startCamera() {
  stopCamera();
  const audio = { echoCancellation: true, noiseSuppression: true, autoGainControl: true,
    sampleRate: { ideal: 48000 }, channelCount: { ideal: 1 } };
  /* Frontal por defeito (state.facing='user'), sem inversão: exact
     primeiro para nunca abrir a traseira/chão. Máxima qualidade
     portrait: 1080x1920, 60fps se suportado, sem resize borrado;
     fallbacks altos a seguir. */
  const vq = (facing, w, h, fps) => ({ facingMode: facing, width: { ideal: w, max: 1440 },
    height: { ideal: h, max: 2560 }, aspectRatio: { ideal: 9 / 16 },
    frameRate: { ideal: fps, max: 60 }, resizeMode: 'none' });
  const attempts = [
    { video: vq({ exact: state.facing }, 1080, 1920, 60), audio },
    { video: vq({ exact: state.facing }, 1080, 1920, 30), audio },
    { video: vq({ ideal: state.facing }, 1080, 1920, 30), audio },
    { video: vq({ ideal: state.facing }, 720, 1280, 30), audio },
    { video: { facingMode: state.facing }, audio },
    { video: true, audio }
  ];
  let stream = null, lastErr = null;
  for (const c of attempts) {
    try { stream = await navigator.mediaDevices.getUserMedia(c); break; }
    catch (e) { lastErr = e; }
  }
  if (!stream) throw lastErr || new Error('camera_unavailable');

  state.stream = stream;
  video.srcObject = stream;
  if (videoBg) videoBg.srcObject = stream;
  cssZoom = 0.8; applyCssZoom();

  /* Qualidade real da lente: zoom mínimo (alvo 0,4x, cabeça+ombros
     longe) e foco/exposição/balanço contínuos quando expostos. */
  const track = stream.getVideoTracks()[0];
  try {
    const caps = track.getCapabilities ? track.getCapabilities() : {};
    const adv = {};
    if (caps.zoom) adv.zoom = caps.zoom.min; /* zoom mínimo real da lente frontal */
    if (caps.focusMode && caps.focusMode.includes('continuous')) adv.focusMode = 'continuous';
    if (caps.exposureMode && caps.exposureMode.includes('continuous')) adv.exposureMode = 'continuous';
    if (caps.whiteBalanceMode && caps.whiteBalanceMode.includes('continuous')) adv.whiteBalanceMode = 'continuous';
    if (Object.keys(adv).length) await track.applyConstraints({ advanced: [adv] });
  } catch { /* sem controlos de lente: fica o enquadramento portrait */ }

  $('#micBadge').hidden = !stream.getAudioTracks().length;
  await video.play().catch(() => {});
  if (videoBg) videoBg.play().catch(() => {});
  fitCameraFrame();
  /* Resolução real pequena no selo do microfone (sem botão extra). */
  try {
    const st = track.getSettings ? track.getSettings() : {};
    const w = st.width || video.videoWidth, h = st.height || video.videoHeight;
    const fps = st.frameRate ? ' · ' + Math.round(st.frameRate) + 'fps' : '';
    if (w && h) $('#micBadge').innerHTML = '🎙️ ' + T.micOn + ' · ' + w + '×' + h + fps;
  } catch { /* mantém o selo simples */ }
}

function stopCamera() {
  if (state.stream) state.stream.getTracks().forEach(t => t.stop());
  state.stream = null; video.srcObject = null;
  if (videoBg) videoBg.srcObject = null;
  stage.classList.remove('cam-landscape');
  $('#micBadge').hidden = true;
}

/* iOS pode entregar 1920x1080 landscape mesmo pedindo portrait.
   Nesse caso NUNCA cover (crop = zoom gigante no boné): vídeo inteiro
   contain centrado, pessoa longe cabeça+ombros, fundo desfocado discreto
   do mesmo stream atrás. Portrait real => cover ecrã todo. */
function fitCameraFrame() {
  const w = video.videoWidth, h = video.videoHeight;
  if (!w || !h) return;
  stage.classList.toggle('cam-landscape', w > h);
}
video.addEventListener('loadedmetadata', fitCameraFrame);
video.addEventListener('resize', fitCameraFrame);

/* Altura real visível (barra do navegador iOS): palco = visualViewport,
   para nenhum botão ficar escondido em baixo. */
function fitStage() {
  const vv = window.visualViewport;
  if (!vv) return;
  const st = document.querySelector('#cameraStage');
  st.style.height = vv.height + 'px';
  st.style.top = vv.offsetTop + 'px';
}
if (window.visualViewport) {
  window.visualViewport.addEventListener('resize', fitStage);
  window.visualViewport.addEventListener('scroll', fitStage);
  fitStage();
}
window.addEventListener('orientationchange', () => setTimeout(fitStage, 60));

function applyCssZoom() {
  /* Sem espelho/inversão e sem rotação: vídeo sempre centrado e a
     ocupar o ecrã todo. Pinça só amplia a partir do centro. */
  video.style.transform = `scale(${cssZoom})`;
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
    cssZoom = Math.min(3, Math.max(0.8, pinchZoomStart * d / pinchStart));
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
  /* Perfil tem capa própria: o cabeçalho global continua escondido. */
  $('#topbar').style.display =
    $('#screen-profile').classList.contains('active') ? 'none' : '';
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
$('#btnCloseGift').onclick = () => { $('#giftDrawer').hidden = true; };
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
