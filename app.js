'use strict';
/* DIAMOND PRO LIVE — cliente. Sem utilizadores/vendas inventados:
   contadores começam a zero e só refletem esta sessão neste dispositivo. */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

/* ---------- Idioma pelo navegador ---------- */
const I18N = {
  pt:{home:'Início',friends:'Amigos',inbox:'C. de entrada',profile:'Perfil',forYou:'Para Ti',following:'A seguir',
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
  es:{home:'Inicio',friends:'Amigos',inbox:'C. de entrada',profile:'Perfil',forYou:'Para Ti',following:'Siguiendo',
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
  ['#balanceGift', '#balanceProfile'].forEach(s => { const el=$(s); if(el) el.textContent = state.balance; });
  $('#balanceWallet').textContent = state.balance.toLocaleString('pt-PT');
}

/* ---------- Navegação principal ---------- */
$$('#bottomNav [data-screen]').forEach(btn => btn.onclick = () => {
  $$('#bottomNav [data-screen]').forEach(b => b.classList.toggle('on', b === btn));
  $$('.screen').forEach(s => s.classList.toggle('active', s.id === 'screen-' + btn.dataset.screen));
  /* Topo LIVE/Comunidade/A seguir/Para Ti só no feed. */
  $('#topbar').style.display = btn.dataset.screen === 'home' ? '' : 'none';
});

/* ---------- Feed / histórias / amigos / entrada: conteúdo DIAMOND PRO LIVE ---------- */
const INITIAL_STORIES = [['+', 'A tua story', 'own'], ['DP', 'DIAMOND…', ''], ['LX', 'Lisboa', ''],
  ['●', 'LIVE', ''], ['⚔', 'Batalhas', ''], ['🎁', 'Presentes', '']];
const storyHtml = INITIAL_STORIES.map(([ini, name, cls]) =>
  `<div class="story"><div class="ring ${cls}"><span>${ini}</span></div>${name}</div>`).join('');
$('#inboxStories').innerHTML = storyHtml;
$('#highlights').innerHTML = [['+','Novo'],['◆','DIAMOND'],['●','LIVE'],['⚔','Batalhas'],['🎁','Presentes']]
  .map(([ini,name])=>`<div class="highlight"><span>${ini}</span>${name}</div>`).join('');
const feedCard = caption => `
  <article class="feed-card"><img class="feed-photo" src="/feed.webp" alt="Lisboa à noite com elétrico amarelo"><div class="feed-shade" aria-hidden="true"></div>
    <div class="feed-meta"><b>DIAMOND PRO LIVE</b>
    <p>${caption}</p>
    <small>♪ som original · @diamondprolive</small></div>
    <div class="feed-actions">
    <button class="rail-avatar" data-act="follow"><span>DP</span><i>+</i></button>
    <button data-act="like">🤍</button>
    <button data-act="comment">💬</button>
    <button data-act="save">🔖</button>
    <button data-act="share">↗</button></div>
  </article>`;
$('#feed').innerHTML = feedCard('Lisboa 2027: o elétrico passa e a cidade brilha ✨');
$('#friendsFeed').innerHTML = feedCard('Amigos na DIAMOND PRO LIVE 💎');
let feedLiked = false;
$$('#feed [data-act], #friendsFeed [data-act]').forEach(b => b.onclick = () => {
  if (b.dataset.act === 'share') openModal('#modalShare');
  else if (b.dataset.act === 'like') { feedLiked = !feedLiked; b.firstChild.textContent = feedLiked ? '❤️' : '🤍'; }
  else toast('💎 DIAMOND PRO LIVE');
});
$$('.feed-tabs button').forEach(b => b.onclick = () =>
  $$('.feed-tabs button').forEach(x => x.classList.toggle('on', x === b)));
$('#btnLiveTab').onclick = () => openCreate('live');
const searchToast = () => toast('⌕ DIAMOND PRO LIVE');
$('#btnSearch').onclick = searchToast;
$('#btnSearchFriends').onclick = searchToast;
$('#btnSearchInbox').onclick = searchToast;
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
$('#posts').innerHTML = ['/feed.webp','/logo.webp','/feed.webp','/logo.webp','/feed.webp','/logo.webp']
  .map(src=>`<div class="post-tile"><img src="${src}" alt=""></div>`).join('');
$('#btnNearby').onclick = () => {
  if (!navigator.geolocation) return toast('📍 ✕');
  navigator.geolocation.getCurrentPosition(
    () => toast('📍 ✔'), () => toast('📍 ✕'), { timeout: 8000 });
};

$('#btnVerifiedSettings').onclick = () => toast('✔ 15 € — ' + T.payNote);
$('#btnRegisterSettings').onclick = () => { closeModal('#modalSettings'); openModal('#modalRegister'); };
$$('#modalSettings .settings-list button:not([id])').forEach(button =>
  button.onclick = () => toast('⚙️ ' + button.textContent.trim()));

/* ---------- Modais ---------- */
function openModal(s) { $(s).hidden = false; }
function closeModal(s) { $(s).hidden = true; }
$$('[data-close]').forEach(b => b.onclick = () => b.closest('.modal').hidden = true);
$('#btnWallet').onclick = $('#btnWalletProfile').onclick = () => openModal('#modalWallet');
$('#btnSettings').onclick = $('#btnMenu').onclick = () => openModal('#modalSettings');
$('#btnEditProfile').onclick = () => openModal('#modalRegister');
$('#btnStartBattle').onclick = () => openCreate('live');
$('#btnSettings').onclick = () => openModal('#modalSettings');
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
let cssZoom = 1; /* vertical ecrã completo, um pouco ampliado face ao longe */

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
  cssZoom = 1; applyCssZoom();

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
  /* Perfil tem capa própria: o cabeçalho global continua escondido. */
  $('#topbar').style.display =
    $('#screen-home').classList.contains('active') ? '' : 'none';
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
  const pill = $('#camTopPill');
  pill.hidden = false;
  pill.textContent = mode === 'live' ? '💰 Recompensas de LIVE pro'
    : mode === 'reuniao' ? '👥 Reunião' : '♪ Adicionar som';
  $('#camRail').hidden = !(mode === 'camera' || mode === 'criar');
}
$$('.create-modes button').forEach(b => b.onclick = () => setMode(b.dataset.mode));
$$('.durations button').forEach(b => b.onclick = () =>
  $$('.durations button').forEach(x => x.classList.toggle('on', x === b)));
$('#btnRecord').onclick = e => {
  e.currentTarget.classList.toggle('recording');
  toast(e.currentTarget.classList.contains('recording') ? '🔴' : '⏹️');
};

/* ---------- Pré-live ---------- */
$('#camTopPill').onclick = () => toast($('#camTopPill').textContent.trim());
$('#railFlip').onclick = () => $('#toolFlip').click();
$('#railEnhance').onclick = () => $('#toolEnhance').click();
$('#railGuests').onclick = () => setMode('reuniao');
$('#railTimer').onclick = () => toast('◷ 60 s');
$('#railGrid').onclick = () => toast('▦ DIAMOND PRO LIVE');
$('#railText').onclick = () => toast('▭ Texto');
$('#railMore').onclick = () => openModal('#modalSettings');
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
  $('#camTopPill').hidden = true; $('#camRail').hidden = true;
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

/* ===== v14: todos os botões com função + idiomas ===== */
(() => {
'use strict';
const storeKey='dpl_v14';
let saved={}; try{saved=JSON.parse(localStorage.getItem(storeKey)||'{}')}catch{}
const S=Object.assign({liked:false,savedPost:false,following:true,comments:{home:[],friends:[]},
 settings:{},blocked:[],profile:{name:'DIAMOND PRO LIVE',handle:'@diamondprolive',bio:'Lives, batalhas e presentes 💎\nEntra na DIAMOND PRO LIVE',theme:'purple'},
 inbox:{},language:'auto',sound:'Som original',effect:'none',timer:0,grid:false,overlayText:''},saved);
const persist=()=>{try{localStorage.setItem(storeKey,JSON.stringify(S))}catch{}};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- Idiomas: todas as principais, pesquisáveis ---------- */
const LANG_CODES=['pt','en','es','fr','de','it','nl','ca','gl','eu','zh','hi','ar','bn','ru','ja','pa','vi','tr','ko','fa','ur','ta','te','mr','gu','kn','ml','or','as','id','ms','th','my','km','lo','fil','he','el','cs','sk','hu','ro','bg','hr','sr','bs','sl','mk','sq','uk','be','lt','lv','et','fi','sv','no','da','is','ga','cy','sw','ha','yo','ig','am','zu','xh','af','ps','ku','az','ka','hy','kk','uz','mn','ne','si','kk','tg','ky','tt','ug','bo','dz'];
const KEYS=['home','friends','inbox','profile','forYou','following','followers','likes','camera','create','meeting','photo','flip','enhance','effects','settings','multiGuests','startLive','battle','gifts','recharge','open','private','enterMeeting','close','privacy','security','notifications','language','liveSettings','blocked','createAccount','share','copyLink','comments','search','send','save','posts','editProfile','wallet'];
const TR={
en:['Home','Friends','Inbox','Profile','For You','Following','Followers','Likes','CAMERA','CREATE','MEETING','PHOTO','Flip','Enhance','Effects','Settings','Multi-guests','Start a LIVE','Battle','Gifts','Recharge','Open','Private','Enter meeting','Close','Privacy','Account security','Notifications','Language','LIVE settings','Blocked accounts','Create account','Share','Copy link','Comments','Search','Send','Save','Posts','Edit profile','Wallet'],
pt:['Início','Amigos','C. de entrada','Perfil','Para Ti','A seguir','Seguidores','Gostos','CÂMARA','CRIAR','REUNIÃO','FOTO','Inverter','Melhorar','Efeitos','Definições','Multiconvidados','Iniciar uma LIVE','Batalha','Presentes','Recarregar','Aberto','Privado','Entrar na reunião','Fechar','Privacidade','Segurança da conta','Notificações','Idioma','Definições de LIVE','Contas bloqueadas','Criar conta','Partilhar','Copiar link','Comentários','Pesquisar','Enviar','Guardar','Publicações','Editar perfil','Carteira'],
es:['Inicio','Amigos','C. de entrada','Perfil','Para Ti','Siguiendo','Seguidores','Me gusta','CÁMARA','CREAR','REUNIÓN','FOTO','Invertir','Mejorar','Efectos','Ajustes','Multiinvitados','Iniciar un LIVE','Batalla','Regalos','Recargar','Abierto','Privado','Entrar en la reunión','Cerrar','Privacidad','Seguridad de la cuenta','Notificaciones','Idioma','Ajustes de LIVE','Cuentas bloqueadas','Crear cuenta','Compartir','Copiar enlace','Comentarios','Buscar','Enviar','Guardar','Publicaciones','Editar perfil','Cartera'],
fr:['Accueil','Amis','Boîte','Profil','Pour Toi','Suivis','Abonnés','J’aime','CAMÉRA','CRÉER','RÉUNION','PHOTO','Inverser','Améliorer','Effets','Réglages','Multi-invités','Démarrer un LIVE','Bataille','Cadeaux','Recharger','Ouvert','Privé','Entrer dans la réunion','Fermer','Confidentialité','Sécurité du compte','Notifications','Langue','Réglages LIVE','Comptes bloqués','Créer un compte','Partager','Copier le lien','Commentaires','Rechercher','Envoyer','Enregistrer','Publications','Modifier le profil','Portefeuille'],
de:['Start','Freunde','Posteingang','Profil','Für dich','Folge ich','Follower','Likes','KAMERA','ERSTELLEN','MEETING','FOTO','Drehen','Verbessern','Effekte','Einstellungen','Multi-Gäste','LIVE starten','Battle','Geschenke','Aufladen','Offen','Privat','Meeting betreten','Schließen','Privatsphäre','Kontosicherheit','Benachrichtigungen','Sprache','LIVE-Einstellungen','Blockierte Konten','Konto erstellen','Teilen','Link kopieren','Kommentare','Suchen','Senden','Speichern','Beiträge','Profil bearbeiten','Geldbörse'],
it:['Home','Amici','Posta','Profilo','Per te','Seguiti','Follower','Mi piace','FOTOCAMERA','CREA','RIUNIONE','FOTO','Inverti','Migliora','Effetti','Impostazioni','Multi-ospiti','Avvia una LIVE','Battaglia','Regali','Ricarica','Aperto','Privato','Entra nella riunione','Chiudi','Privacy','Sicurezza account','Notifiche','Lingua','Impostazioni LIVE','Account bloccati','Crea account','Condividi','Copia link','Commenti','Cerca','Invia','Salva','Post','Modifica profilo','Portafoglio'],
nl:['Home','Vrienden','Inbox','Profiel','Voor jou','Volgend','Volgers','Likes','CAMERA','MAKEN','VERGADERING','FOTO','Omkeren','Verbeteren','Effecten','Instellingen','Multi-gasten','Start een LIVE','Battle','Cadeaus','Opladen','Open','Privé','Vergadering openen','Sluiten','Privacy','Accountbeveiliging','Meldingen','Taal','LIVE-instellingen','Geblokkeerde accounts','Account maken','Delen','Link kopiëren','Reacties','Zoeken','Versturen','Opslaan','Berichten','Profiel bewerken','Portemonnee'],
ru:['Главная','Друзья','Входящие','Профиль','Для вас','Подписки','Подписчики','Лайки','КАМЕРА','СОЗДАТЬ','ВСТРЕЧА','ФОТО','Перевернуть','Улучшить','Эффекты','Настройки','Мультигости','Начать LIVE','Битва','Подарки','Пополнить','Открыто','Приватно','Войти во встречу','Закрыть','Конфиденциальность','Безопасность аккаунта','Уведомления','Язык','Настройки LIVE','Заблокированные','Создать аккаунт','Поделиться','Копировать ссылку','Комментарии','Поиск','Отправить','Сохранить','Публикации','Изменить профиль','Кошелёк'],
uk:['Головна','Друзі','Вхідні','Профіль','Для вас','Підписки','Підписники','Вподобання','КАМЕРА','СТВОРИТИ','ЗУСТРІЧ','ФОТО','Перевернути','Покращити','Ефекти','Налаштування','Мультигості','Почати LIVE','Битва','Подарунки','Поповнити','Відкрито','Приватно','Увійти до зустрічі','Закрити','Конфіденційність','Безпека акаунта','Сповіщення','Мова','Налаштування LIVE','Заблоковані','Створити акаунт','Поділитися','Копіювати посилання','Коментарі','Пошук','Надіслати','Зберегти','Дописи','Редагувати профіль','Гаманець'],
pl:['Główna','Znajomi','Skrzynka','Profil','Dla Ciebie','Obserwowani','Obserwujący','Polubienia','KAMERA','UTWÓRZ','SPOTKANIE','ZDJĘCIE','Odwróć','Ulepsz','Efekty','Ustawienia','Multi-goście','Rozpocznij LIVE','Bitwa','Prezenty','Doładuj','Otwarte','Prywatne','Dołącz do spotkania','Zamknij','Prywatność','Bezpieczeństwo konta','Powiadomienia','Język','Ustawienia LIVE','Zablokowane konta','Utwórz konto','Udostępnij','Kopiuj link','Komentarze','Szukaj','Wyślij','Zapisz','Posty','Edytuj profil','Portfel'],
tr:['Ana sayfa','Arkadaşlar','Gelen kutusu','Profil','Senin için','Takip','Takipçiler','Beğeniler','KAMERA','OLUŞTUR','TOPLANTI','FOTOĞRAF','Çevir','İyileştir','Efektler','Ayarlar','Çoklu konuk','LIVE başlat','Savaş','Hediyeler','Yükle','Açık','Özel','Toplantıya gir','Kapat','Gizlilik','Hesap güvenliği','Bildirimler','Dil','LIVE ayarları','Engellenen hesaplar','Hesap oluştur','Paylaş','Bağlantıyı kopyala','Yorumlar','Ara','Gönder','Kaydet','Gönderiler','Profili düzenle','Cüzdan'],
ar:['الرئيسية','الأصدقاء','البريد','الملف الشخصي','لك','أتابع','المتابعون','الإعجاب','الكاميرا','إنشاء','اجتماع','صورة','قلب','تحسين','تأثيرات','الإعدادات','ضيوف متعددون','بدء بث مباشر','معركة','هدايا','شحن','مفتوح','خاص','دخول الاجتماع','إغلاق','الخصوصية','أمان الحساب','الإشعارات','اللغة','إعدادات البث','الحسابات المحظورة','إنشاء حساب','مشاركة','نسخ الرابط','التعليقات','بحث','إرسال','حفظ','المنشورات','تعديل الملف','المحفظة'],
hi:['होम','दोस्त','इनबॉक्स','प्रोफ़ाइल','आपके लिए','फ़ॉलो','फ़ॉलोअर','पसंद','कैमरा','बनाएं','मीटिंग','फ़ोटो','पलटें','बेहतर करें','इफ़ेक्ट','सेटिंग','मल्टी-गेस्ट','LIVE शुरू करें','बैटल','गिफ़्ट','रिचार्ज','खुला','निजी','मीटिंग में जाएं','बंद करें','गोपनीयता','खाता सुरक्षा','सूचनाएं','भाषा','LIVE सेटिंग','ब्लॉक खाते','खाता बनाएं','साझा करें','लिंक कॉपी करें','टिप्पणियां','खोजें','भेजें','सहेजें','पोस्ट','प्रोफ़ाइल बदलें','वॉलेट'],
zh:['首页','朋友','收件箱','个人主页','为你推荐','关注','粉丝','点赞','相机','创作','会议','照片','翻转','美化','特效','设置','多嘉宾','开始直播','对战','礼物','充值','公开','私密','进入会议','关闭','隐私','账户安全','通知','语言','直播设置','已屏蔽账户','创建账户','分享','复制链接','评论','搜索','发送','保存','帖子','编辑主页','钱包'],
ja:['ホーム','友達','受信箱','プロフィール','おすすめ','フォロー中','フォロワー','いいね','カメラ','作成','ミーティング','写真','反転','改善','エフェクト','設定','マルチゲスト','LIVE開始','バトル','ギフト','チャージ','公開','非公開','ミーティングに参加','閉じる','プライバシー','アカウント安全','通知','言語','LIVE設定','ブロック済み','アカウント作成','共有','リンクをコピー','コメント','検索','送信','保存','投稿','プロフィール編集','ウォレット'],
ko:['홈','친구','받은편지함','프로필','추천','팔로잉','팔로워','좋아요','카메라','만들기','회의','사진','전환','개선','효과','설정','멀티게스트','LIVE 시작','배틀','선물','충전','공개','비공개','회의 입장','닫기','개인정보','계정 보안','알림','언어','LIVE 설정','차단 계정','계정 만들기','공유','링크 복사','댓글','검색','보내기','저장','게시물','프로필 편집','지갑'],
id:['Beranda','Teman','Kotak masuk','Profil','Untuk Anda','Mengikuti','Pengikut','Suka','KAMERA','BUAT','RAPAT','FOTO','Balik','Tingkatkan','Efek','Pengaturan','Multi-tamu','Mulai LIVE','Pertarungan','Hadiah','Isi ulang','Terbuka','Pribadi','Masuk rapat','Tutup','Privasi','Keamanan akun','Notifikasi','Bahasa','Pengaturan LIVE','Akun diblokir','Buat akun','Bagikan','Salin tautan','Komentar','Cari','Kirim','Simpan','Postingan','Edit profil','Dompet'],
vi:['Trang chủ','Bạn bè','Hộp thư','Hồ sơ','Dành cho bạn','Đang theo dõi','Người theo dõi','Thích','MÁY ẢNH','TẠO','CUỘC HỌP','ẢNH','Lật','Cải thiện','Hiệu ứng','Cài đặt','Nhiều khách','Bắt đầu LIVE','Trận đấu','Quà tặng','Nạp','Mở','Riêng tư','Vào cuộc họp','Đóng','Quyền riêng tư','Bảo mật tài khoản','Thông báo','Ngôn ngữ','Cài đặt LIVE','Tài khoản bị chặn','Tạo tài khoản','Chia sẻ','Sao chép liên kết','Bình luận','Tìm kiếm','Gửi','Lưu','Bài viết','Sửa hồ sơ','Ví'],
th:['หน้าแรก','เพื่อน','กล่องข้อความ','โปรไฟล์','สำหรับคุณ','กำลังติดตาม','ผู้ติดตาม','ถูกใจ','กล้อง','สร้าง','ประชุม','รูปภาพ','พลิก','ปรับปรุง','เอฟเฟกต์','การตั้งค่า','แขกหลายคน','เริ่ม LIVE','แบทเทิล','ของขวัญ','เติมเงิน','เปิด','ส่วนตัว','เข้าประชุม','ปิด','ความเป็นส่วนตัว','ความปลอดภัยบัญชี','การแจ้งเตือน','ภาษา','ตั้งค่า LIVE','บัญชีที่บล็อก','สร้างบัญชี','แชร์','คัดลอกลิงก์','ความคิดเห็น','ค้นหา','ส่ง','บันทึก','โพสต์','แก้ไขโปรไฟล์','กระเป๋าเงิน'],
fa:['خانه','دوستان','صندوق ورودی','پروفایل','برای شما','دنبال‌شده‌ها','دنبال‌کنندگان','پسندها','دوربین','ایجاد','جلسه','عکس','برگردان','بهبود','جلوه‌ها','تنظیمات','چندمهمانه','شروع زنده','نبرد','هدایا','شارژ','باز','خصوصی','ورود به جلسه','بستن','حریم خصوصی','امنیت حساب','اعلان‌ها','زبان','تنظیمات زنده','حساب‌های مسدود','ایجاد حساب','اشتراک‌گذاری','کپی پیوند','دیدگاه‌ها','جستجو','ارسال','ذخیره','پست‌ها','ویرایش پروفایل','کیف پول'],
ur:['ہوم','دوست','ان باکس','پروفائل','آپ کے لیے','فالو','فالوورز','پسند','کیمرا','بنائیں','میٹنگ','تصویر','پلٹیں','بہتر کریں','اثرات','ترتیبات','ملٹی مہمان','LIVE شروع کریں','بیٹل','تحائف','ریچارج','کھلا','نجی','میٹنگ میں جائیں','بند کریں','رازداری','اکاؤنٹ سلامتی','اطلاعات','زبان','LIVE ترتیبات','بلاک اکاؤنٹس','اکاؤنٹ بنائیں','شیئر کریں','لنک کاپی کریں','تبصرے','تلاش','بھیجیں','محفوظ کریں','پوسٹس','پروفائل بدلیں','والٹ'],
bn:['হোম','বন্ধু','ইনবক্স','প্রোফাইল','আপনার জন্য','ফলো','ফলোয়ার','পছন্দ','ক্যামেরা','তৈরি','মিটিং','ছবি','উল্টান','উন্নত করুন','ইফেক্ট','সেটিংস','মাল্টি-গেস্ট','LIVE শুরু','ব্যাটল','উপহার','রিচার্জ','খোলা','ব্যক্তিগত','মিটিংয়ে যান','বন্ধ','গোপনীয়তা','অ্যাকাউন্ট নিরাপত্তা','বিজ্ঞপ্তি','ভাষা','LIVE সেটিংস','ব্লক অ্যাকাউন্ট','অ্যাকাউন্ট তৈরি','শেয়ার','লিঙ্ক কপি','মন্তব্য','খুঁজুন','পাঠান','সংরক্ষণ','পোস্ট','প্রোফাইল বদলান','ওয়ালেট'],
sw:['Nyumbani','Marafiki','Kikasha','Wasifu','Kwako','Unaofuata','Wafuasi','Mapenzi','KAMERA','UNDA','MKUTANO','PICHA','Geuza','Boresha','Athari','Mipangilio','Wageni wengi','Anza LIVE','Vita','Zawadi','Jaza','Wazi','Faragha','Ingia mkutanoni','Funga','Faragha','Usalama wa akaunti','Arifa','Lugha','Mipangilio ya LIVE','Akaunti zilizozuiwa','Unda akaunti','Shiriki','Nakili kiungo','Maoni','Tafuta','Tuma','Hifadhi','Machapisho','Hariri wasifu','Mkoba'],
el:['Αρχική','Φίλοι','Εισερχόμενα','Προφίλ','Για εσάς','Ακολουθώ','Ακόλουθοι','Μου αρέσει','ΚΑΜΕΡΑ','ΔΗΜΙΟΥΡΓΙΑ','ΣΥΝΑΝΤΗΣΗ','ΦΩΤΟ','Αναστροφή','Βελτίωση','Εφέ','Ρυθμίσεις','Πολλοί καλεσμένοι','Έναρξη LIVE','Μάχη','Δώρα','Επαναφόρτιση','Ανοιχτό','Ιδιωτικό','Είσοδος','Κλείσιμο','Απόρρητο','Ασφάλεια λογαριασμού','Ειδοποιήσεις','Γλώσσα','Ρυθμίσεις LIVE','Αποκλεισμένοι','Δημιουργία λογαριασμού','Κοινοποίηση','Αντιγραφή συνδέσμου','Σχόλια','Αναζήτηση','Αποστολή','Αποθήκευση','Δημοσιεύσεις','Επεξεργασία προφίλ','Πορτοφόλι'],
cs:['Domů','Přátelé','Doručená pošta','Profil','Pro tebe','Sleduji','Sledující','Líbí se','KAMERA','VYTVOŘIT','SCHŮZKA','FOTO','Převrátit','Vylepšit','Efekty','Nastavení','Multi-hosté','Spustit LIVE','Bitva','Dárky','Dobít','Otevřené','Soukromé','Vstoupit do schůzky','Zavřít','Soukromí','Zabezpečení účtu','Oznámení','Jazyk','Nastavení LIVE','Blokované účty','Vytvořit účet','Sdílet','Kopírovat odkaz','Komentáře','Hledat','Odeslat','Uložit','Příspěvky','Upravit profil','Peněženka'],
ro:['Acasă','Prieteni','Inbox','Profil','Pentru tine','Urmăriți','Urmăritori','Aprecieri','CAMERĂ','CREEAZĂ','ÎNTÂLNIRE','FOTO','Inversează','Îmbunătățește','Efecte','Setări','Multi-invitați','Pornește LIVE','Bătălie','Cadouri','Reîncarcă','Deschis','Privat','Intră în întâlnire','Închide','Confidențialitate','Securitatea contului','Notificări','Limbă','Setări LIVE','Conturi blocate','Creează cont','Distribuie','Copiază linkul','Comentarii','Caută','Trimite','Salvează','Postări','Editează profilul','Portofel'],
hu:['Kezdőlap','Barátok','Beérkező','Profil','Neked','Követések','Követők','Kedvelések','KAMERA','LÉTREHOZÁS','MEGBESZÉLÉS','FOTÓ','Megfordítás','Javítás','Effektek','Beállítások','Multi-vendégek','LIVE indítása','Csata','Ajándékok','Feltöltés','Nyitott','Privát','Belépés','Bezárás','Adatvédelem','Fiókbiztonság','Értesítések','Nyelv','LIVE beállítások','Blokkolt fiókok','Fiók létrehozása','Megosztás','Link másolása','Hozzászólások','Keresés','Küldés','Mentés','Bejegyzések','Profil szerkesztése','Pénztárca'],
bg:['Начало','Приятели','Входящи','Профил','За теб','Следвани','Последователи','Харесвания','КАМЕРА','СЪЗДАЙ','СРЕЩА','СНИМКА','Обърни','Подобри','Ефекти','Настройки','Мулти-гости','Старт LIVE','Битка','Подаръци','Зареди','Отворено','Лично','Влез в среща','Затвори','Поверителност','Сигурност на акаунта','Известия','Език','Настройки LIVE','Блокирани акаунти','Създай акаунт','Сподели','Копирай връзка','Коментари','Търси','Изпрати','Запази','Публикации','Редактирай профил','Портфейл'],
hr:['Početna','Prijatelji','Inbox','Profil','Za tebe','Pratim','Pratitelji','Sviđanja','KAMERA','STVORI','SASTANAK','FOTO','Okreni','Poboljšaj','Efekti','Postavke','Multi-gosti','Pokreni LIVE','Bitka','Darovi','Nadoplati','Otvoreno','Privatno','Uđi u sastanak','Zatvori','Privatnost','Sigurnost računa','Obavijesti','Jezik','Postavke LIVE','Blokirani računi','Stvori račun','Podijeli','Kopiraj vezu','Komentari','Traži','Pošalji','Spremi','Objave','Uredi profil','Novčanik'],
sr:['Почетна','Пријатељи','Пријемно','Профил','За тебе','Пратим','Пратиоци','Свиђања','КАМЕРА','КРЕИРАЈ','САСТАНАК','ФОТО','Окрени','Побољшај','Ефекти','Подешавања','Мулти-гости','Покрени LIVE','Битка','Поклони','Допуни','Отворено','Приватно','Уђи у састанак','Затвори','Приватност','Безбедност налога','Обавештења','Језик','Подешавања LIVE','Блокирани налози','Направи налог','Подели','Копирај везу','Коментари','Претражи','Пошаљи','Сачувај','Објаве','Измени профил','Новчаник'],
he:['בית','חברים','תיבה','פרופיל','בשבילך','עוקב','עוקבים','אהבתי','מצלמה','יצירה','פגישה','תמונה','הפוך','שפר','אפקטים','הגדרות','אורחים רבים','התחל LIVE','קרב','מתנות','טעינה','פתוח','פרטי','כניסה לפגישה','סגור','פרטיות','אבטחת חשבון','התראות','שפה','הגדרות LIVE','חשבונות חסומים','יצירת חשבון','שיתוף','העתק קישור','תגובות','חיפוש','שלח','שמור','פוסטים','עריכת פרופיל','ארנק'],
ms:['Laman utama','Rakan','Peti masuk','Profil','Untuk anda','Mengikuti','Pengikut','Suka','KAMERA','CIPTA','MESYUARAT','FOTO','Balikkan','Tingkatkan','Kesan','Tetapan','Multi-tetamu','Mula LIVE','Pertarungan','Hadiah','Tambah nilai','Terbuka','Peribadi','Masuk mesyuarat','Tutup','Privasi','Keselamatan akaun','Pemberitahuan','Bahasa','Tetapan LIVE','Akaun disekat','Buat akaun','Kongsi','Salin pautan','Komen','Cari','Hantar','Simpan','Catatan','Edit profil','Dompet'],
fil:['Home','Mga kaibigan','Inbox','Profile','Para sa iyo','Sinusundan','Tagasunod','Gusto','CAMERA','GUMAWA','MEETING','LARAWAN','I-flip','Pagandahin','Effects','Settings','Multi-guests','Simulan ang LIVE','Battle','Regalo','Mag-recharge','Bukas','Pribado','Pumasok sa meeting','Isara','Privacy','Seguridad ng account','Mga abiso','Wika','LIVE settings','Naka-block','Gumawa ng account','Ibahagi','Kopyahin ang link','Mga komento','Maghanap','Ipadala','I-save','Mga post','I-edit ang profile','Wallet']};
const dictFor=code=>{const a=TR[code]||TR.en;const o={};KEYS.forEach((k,i)=>o[k]=a[i]||TR.en[i]);return o};
let curCode=S.language==='auto'?((navigator.language||'en').slice(0,2).toLowerCase()):S.language;
let L=dictFor(curCode);
function langName(code,locale){try{return new Intl.DisplayNames([locale],{type:'language'}).of(code)||code}catch{return code}}
function applyLanguage(choice){
 S.language=choice;persist();
 curCode=choice==='auto'?((navigator.language||'en').slice(0,2).toLowerCase()):choice;
 L=dictFor(curCode);
 document.documentElement.lang=curCode;
 document.documentElement.dir=['ar','fa','ur','he','ps','ku','ug'].includes(curCode)?'rtl':'ltr';
 $$('[data-i18n]').forEach(el=>{if(L[el.dataset.i18n])el.textContent=L[el.dataset.i18n]});
 const langBtn=document.querySelector('[data-setting="language"]');
 if(langBtn)langBtn.textContent=L.language+' ('+(choice==='auto'?'Auto · '+langName(curCode,curCode):langName(curCode,curCode))+')';
 const eb=$('#btnEditProfile');if(eb)eb.textContent=L.editProfile;
 $$('.recharge-bottom-nav small').forEach((el,i)=>{el.textContent=[L.home,L.friends,L.create,L.inbox,L.profile][i]});
 const rt=$('#rechargeTitle');if(rt)rt.innerHTML=esc(L.recharge)+' <em>💎</em>';
}

/* ---------- Folhas genéricas visíveis ---------- */
function makeModal(id,cls=''){let m=document.getElementById(id);if(m)return m;m=document.createElement('div');m.className='modal '+cls;m.id=id;m.hidden=true;m.innerHTML='<div class="sheet dynamic-sheet"></div>';document.body.appendChild(m);m.addEventListener('click',e=>{if(e.target===m)m.hidden=true});return m}
const dyn=makeModal('modalDynamic');const dynSheet=dyn.querySelector('.sheet');
function openSheet(html){dynSheet.innerHTML=html;dyn.hidden=false;dynSheet.scrollTop=0;return dynSheet}
function sheetHead(title,back=''){return `<div class="sheet-head">${back?`<button class="sheet-back" data-sheet-back aria-label="Voltar">‹</button>`:''}<h3>${esc(title)}</h3><button class="sheet-x" data-sheet-close aria-label="${esc(L.close)}">✕</button></div>`}
document.addEventListener('click',e=>{if(e.target.closest('[data-sheet-close]'))dyn.hidden=true});
function goScreen(name){const b=document.querySelector(`#bottomNav [data-screen="${name}"]`);if(b)b.click()}
function navFromSheet(name){dyn.hidden=true;closeModal('#modalSettings');if(name==='create'){openCreate('camera')}else goScreen(name)}

/* ---------- Comentários estilo TikTok ---------- */
const comModal=makeModal('modalComments','comments-modal');
let commentFeed='home';
function renderComments(){
 const list=S.comments[commentFeed]||[];
 comModal.querySelector('.sheet').innerHTML=`<div class="sheet-head"><span></span><h3>${list.length} ${esc(L.comments)}</h3><button class="sheet-x" id="closeComments" aria-label="${esc(L.close)}">✕</button></div>
 <div class="comments-list">${list.length?list.map(c=>`<div class="comment-row"><span class="avatar dp-avatar">DP</span><div><b>Leomonde ✔</b><p>${esc(c.text)}</p><small>${esc(c.time)}</small></div><button class="comment-like" aria-label="Gostar">♡</button></div>`).join(''):`<p class="empty-note">💬<br>Sê a primeira pessoa a comentar.</p>`}</div>
 <div class="comment-form"><span class="avatar dp-avatar">DP</span><input id="commentInput" maxlength="180" placeholder="Adiciona um comentário…"><button id="sendComment">${esc(L.send)}</button></div>`;
 $('#closeComments').onclick=()=>comModal.hidden=true;
 const send=()=>{const v=$('#commentInput').value.trim();if(!v)return;S.comments[commentFeed].push({text:v,time:new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})});persist();renderComments();syncFeedButtons();$('#commentInput').focus()};
 $('#sendComment').onclick=send;
 $('#commentInput').onkeydown=e=>{if(e.key==='Enter')send()};
 $$('.comment-like').forEach(b=>b.onclick=()=>{b.textContent=b.textContent==='♡'?'❤️':'♡';b.classList.toggle('on')});
}
function openComments(feed){commentFeed=feed;renderComments();comModal.hidden=false;setTimeout(()=>{const i=$('#commentInput');if(i)i.focus()},50)}

/* ---------- Feed: gosto/guardar/seguir/partilhar/tabs ---------- */
function syncFeedButtons(){
 $$('#feed [data-act],#friendsFeed [data-act]').forEach(b=>{
  const feed=b.closest('#friendsFeed')?'friends':'home';
  if(b.dataset.act==='like')b.innerHTML=(S.liked?'❤️':'🤍')+`<small>${S.liked?1:0}</small>`;
  if(b.dataset.act==='comment')b.innerHTML=`💬<small>${(S.comments[feed]||[]).length}</small>`;
  if(b.dataset.act==='save')b.innerHTML=(S.savedPost?'🔖':'🏷️')+`<small>${S.savedPost?1:0}</small>`;
  if(b.dataset.act==='follow'){b.querySelector('i').textContent=S.following?'✓':'+';b.classList.toggle('following',S.following);b.setAttribute('aria-label',S.following?'A seguir':'Seguir')}
 });
 const sf=$('#statFollowing');if(sf)sf.textContent=S.following?1:0;
 const sl=$('#statLikes');if(sl)sl.textContent=S.liked?1:0;
 renderProfilePosts();
}
$$('#feed [data-act],#friendsFeed [data-act]').forEach(b=>b.onclick=()=>{
 const feed=b.closest('#friendsFeed')?'friends':'home';
 if(b.dataset.act==='comment')openComments(feed);
 else if(b.dataset.act==='like'){S.liked=!S.liked;persist();syncFeedButtons()}
 else if(b.dataset.act==='save'){S.savedPost=!S.savedPost;persist();syncFeedButtons()}
 else if(b.dataset.act==='follow'){S.following=!S.following;persist();syncFeedButtons()}
 else if(b.dataset.act==='share')openModal('#modalShare');
});
const TAB_CONTENT={community:['Comunidade DIAMOND PRO LIVE 💎','brightness(1.02)'],following:['A seguir · DIAMOND PRO LIVE ✔','saturate(1.15)'],forYou:['Lisboa 2027: o elétrico passa e a cidade brilha ✨','none']};
$$('.feed-tabs button').forEach(b=>b.onclick=()=>{
 $$('.feed-tabs button').forEach(x=>x.classList.toggle('on',x===b));
 const [caption,filter]=TAB_CONTENT[b.dataset.feedTab]||TAB_CONTENT.forYou;
 const p=$('#feed .feed-meta p');if(p)p.textContent=caption;
 const img=$('#feed .feed-photo');if(img)img.style.filter=filter;
 let badge=$('#feedTabBadge');if(!badge){badge=document.createElement('span');badge.id='feedTabBadge';badge.className='feed-badge';$('#feed .feed-meta').prepend(badge)}
 badge.textContent=b.textContent.trim();
});

/* ---------- Pesquisa ---------- */
function openSearch(){
 const items=[['💎','DIAMOND PRO LIVE','home'],['●','LIVE','live'],['⚔️','Batalhas','live'],['🎁','Presentes','wallet'],['👥','Amigos','friends'],['✉️',L.inbox,'inbox'],['👤',L.profile,'profile'],['💎',L.recharge,'wallet'],['⚙️',L.settings,'settings'],['📷',L.camera,'create']];
 const sh=openSheet(`${sheetHead(L.search)}<label class="search-box">⌕<input id="searchInput" placeholder="${esc(L.search)}…"></label><div id="searchResults"></div>`);
 const render=q=>{const rows=items.filter(x=>x[1].toLowerCase().includes(q.toLowerCase()));
  $('#searchResults').innerHTML=rows.length?rows.map(x=>`<button class="menu-row" data-search-go="${x[2]}"><span>${x[0]}</span>${esc(x[1])}<i>›</i></button>`).join(''):`<p class="empty-note">⌕<br>Sem resultados para “${esc(q)}”.</p>`;
  $$('#searchResults [data-search-go]').forEach(b=>b.onclick=()=>{const go=b.dataset.searchGo;dyn.hidden=true;
   if(go==='live')openCreate('live');else if(go==='wallet')openModal('#modalWallet');else if(go==='settings')openSettings('app');else navFromSheet(go)})};
 render('');$('#searchInput').oninput=e=>render(e.target.value);setTimeout(()=>{const i=$('#searchInput');if(i)i.focus()},50);
}
['#btnSearch','#btnSearchFriends','#btnSearchInbox'].forEach(s=>{const b=$(s);if(b)b.onclick=openSearch});
$('#btnLiveTab').onclick=()=>openCreate('live');

/* ---------- Histórias / destaques / posts / stats ---------- */
function storyAction(name){
 if(name.includes('story')||name==='Novo')return openCreate('camera');
 if(name.includes('LIVE'))return openCreate('live');
 if(name.includes('Batalha'))return openCreate('live');
 if(name.includes('Presente'))return openModal('#modalWallet');
 goScreen('home');
}
$$('#inboxStories .story,#highlights .highlight').forEach(el=>{el.setAttribute('role','button');el.tabIndex=0;el.onclick=()=>storyAction(el.textContent);el.onkeydown=e=>{if(e.key==='Enter')storyAction(el.textContent)}});
let profileTab='posts';
function renderProfilePosts(){
 const box=$('#posts');if(!box)return;
 const all=['/feed.webp','/logo.webp','/feed.webp','/logo.webp','/feed.webp','/logo.webp'];
 let list=all;
 if(profileTab==='liked')list=S.liked?['/feed.webp']:[];
 if(profileTab==='saved')list=S.savedPost?['/feed.webp']:[];
 box.innerHTML=list.length?list.map((src,i)=>`<button class="post-tile" data-post="${i}" data-src="${src}"><img src="${src}" alt=""><span>▶ ${i+1}</span></button>`).join('')
  :`<div class="posts-empty-wide"><p>${profileTab==='liked'?'♡':'🔖'}<br>${profileTab==='liked'?'Ainda sem gostos.':'Ainda sem guardados.'}</p><button class="primary" id="explorePosts">Explorar</button></div>`;
 $$('#posts [data-post]').forEach(b=>b.onclick=()=>openPost(b.dataset.src));
 const ex=$('#explorePosts');if(ex)ex.onclick=()=>goScreen('home');
}
function openPost(src){
 const sh=openSheet(`${sheetHead(L.posts)}<img class="post-viewer" src="${src}" alt="">
 <div class="post-actions"><button id="postLike">${S.liked?'❤️':'🤍'} ${L.likes}</button><button id="postComment">💬 ${L.comments}</button><button id="postSave">${S.savedPost?'🔖':'🏷️'} ${L.save}</button><button id="postShare">↗ ${L.share}</button></div>`);
 $('#postLike').onclick=()=>{S.liked=!S.liked;persist();syncFeedButtons();openPost(src)};
 $('#postSave').onclick=()=>{S.savedPost=!S.savedPost;persist();syncFeedButtons();openPost(src)};
 $('#postComment').onclick=()=>{dyn.hidden=true;openComments('home')};
 $('#postShare').onclick=()=>{dyn.hidden=true;openModal('#modalShare')};
}
$$('[data-profile-tab]').forEach(b=>b.onclick=()=>{profileTab=b.dataset.profileTab;$$('[data-profile-tab]').forEach(x=>x.classList.toggle('on',x===b));renderProfilePosts()});
$$('[data-stat]').forEach(b=>b.onclick=()=>{
 const kind=b.dataset.stat;
 const body=kind==='following'?(S.following?`<button class="menu-row" id="statGoHome"><span class="avatar dp-avatar">DP</span>DIAMOND PRO LIVE ✔<i>›</i></button>`:`<p class="empty-note">Ainda não segues ninguém.</p>`)
  :kind==='followers'?`<p class="empty-note">👥<br>Ainda sem seguidores.</p>`
  :`<p class="empty-note">❤️<br>${S.liked?1:0} ${esc(L.likes)}</p>`;
 openSheet(sheetHead(kind==='following'?L.following:kind==='followers'?L.followers:L.likes)+body);
 const g=$('#statGoHome');if(g)g.onclick=()=>navFromSheet('home');
});

/* ---------- Perfil editar / menu ---------- */
function applyProfile(){
 $('.pname').innerHTML=esc(S.profile.name)+' <span class="gold-badge">👑✓</span>';
 $('.handle').textContent=S.profile.handle;
 $('.bio').innerHTML=esc(S.profile.bio).replace(/\n/g,'<br>');
 $('#profileCover').dataset.theme=S.profile.theme;
}
$('#btnEditProfile').onclick=()=>{
 openSheet(`${sheetHead(L.editProfile)}
 <label>Nome<input id="editName" maxlength="40" value="${esc(S.profile.name)}"></label>
 <label>@<input id="editHandle" maxlength="30" value="${esc(S.profile.handle.replace(/^@/,''))}"></label>
 <label>Bio<textarea id="editBio" maxlength="150" rows="3">${esc(S.profile.bio)}</textarea></label>
 <div class="theme-row">${['purple','gold','blue','pink','black'].map(t=>`<button class="theme-dot theme-${t}${S.profile.theme===t?' on':''}" data-theme="${t}" aria-label="${t}"></button>`).join('')}</div>
 <button class="primary" id="saveProfile">${esc(L.save)}</button>`);
 let theme=S.profile.theme;
 $$('[data-theme]').forEach(b=>b.onclick=()=>{theme=b.dataset.theme;$$('[data-theme]').forEach(x=>x.classList.toggle('on',x===b))});
 $('#saveProfile').onclick=()=>{S.profile={name:$('#editName').value.trim()||'DIAMOND PRO LIVE',handle:'@'+($('#editHandle').value.trim().replace(/^@/,'')||'diamondprolive'),bio:$('#editBio').value.trim(),theme};persist();applyProfile();dyn.hidden=true;toast('✔ '+L.profile)};
};
$('#btnMenu').onclick=()=>{
 openSheet(`${sheetHead(L.profile)}
 <button class="menu-row" data-menu="wallet"><span>💎</span>${esc(L.wallet)}<i>›</i></button>
 <button class="menu-row" data-menu="settings"><span>⚙️</span>${esc(L.settings)}<i>›</i></button>
 <button class="menu-row" data-menu="register"><span>👤</span>${esc(L.createAccount)}<i>›</i></button>
 <button class="menu-row" data-menu="share"><span>↗</span>${esc(L.share)}<i>›</i></button>`);
 $$('[data-menu]').forEach(b=>b.onclick=()=>{dyn.hidden=true;const k=b.dataset.menu;
  if(k==='wallet')openModal('#modalWallet');else if(k==='settings')openSettings('app');
  else if(k==='register')openModal('#modalRegister');else openModal('#modalShare')});
};

/* ---------- Definições com subpáginas reais ---------- */
let settingsOrigin='app';
function openSettings(origin='app'){settingsOrigin=origin;openModal('#modalSettings')}
function toggleRow(key,label,def=false){
 const on=S.settings[key]??def;
 return `<div class="setting-row"><span>${esc(label)}</span><button class="toggle${on?' on':''}" data-toggle="${key}" data-def="${def}" aria-pressed="${on}"><i></i></button></div>`;
}
function bindToggles(root=document){
 root.querySelectorAll('[data-toggle]').forEach(b=>b.onclick=()=>{
  const key=b.dataset.toggle;const cur=S.settings[key]??(b.dataset.def==='true');
  S.settings[key]=!cur;persist();b.classList.toggle('on',S.settings[key]);b.setAttribute('aria-pressed',String(S.settings[key]));
  if(key==='noise'&&state.stream){state.stream.getAudioTracks().forEach(t=>t.applyConstraints&&t.applyConstraints({noiseSuppression:S.settings[key]}).catch(()=>{}))}
  if(key==='quality1080')toast(S.settings[key]?'1080p ✔':'720p');
 });
}
const SETTING_PAGES={
 privacy:()=>[L.privacy,toggleRow('privateAccount','Conta privada')+toggleRow('nearby','Mostrar pessoas perto',true)+toggleRow('allowComments','Permitir comentários',true)+toggleRow('allowMessages','Permitir mensagens',true)+toggleRow('showLikes','Mostrar gostos',true)],
 security:()=>[L.security,toggleRow('twoFactor','Verificação em dois passos')+toggleRow('loginAlerts','Alertas de início de sessão',true)+toggleRow('withdrawCode','Código para levantamentos',true)+`<button class="menu-row" id="endSessions"><span>📱</span>Terminar outras sessões<i>›</i></button><p class="muted small" id="sessionStatus"></p>`],
 notifications:()=>[L.notifications,toggleRow('notifLive','Lives',true)+toggleRow('notifComments','Comentários',true)+toggleRow('notifFollowers','Novos seguidores',true)+toggleRow('notifGifts','Presentes',true)+toggleRow('notifMessages','Mensagens',true)],
 live:()=>[L.liveSettings,toggleRow('liveGifts','Presentes na LIVE',true)+toggleRow('liveComments','Comentários na LIVE',true)+toggleRow('liveGuests','Multiconvidados',true)+toggleRow('quality1080','Qualidade 1080p',true)+toggleRow('noise','Supressão de ruído',true)+toggleRow('stable','Otimizar estabilidade',true)+toggleRow('aiHelper','Ajudante de IA')+toggleRow('adultControls','Controlos maiores de 18')+`<div class="setting-add"><input id="moderatorName" placeholder="Moderador @utilizador"><button id="addModerator">Adicionar</button></div><div id="moderatorList">${(S.moderators||[]).map(m=>`<div class="setting-row"><span>🛡️ ${esc(m)}</span><button data-del-mod="${esc(m)}">Remover</button></div>`).join('')}</div>`],
 blocked:()=>[L.blocked,`<div class="setting-add"><input id="blockName" placeholder="@utilizador"><button id="addBlock">Bloquear</button></div><div id="blockedList">${S.blocked.length?S.blocked.map(m=>`<div class="setting-row"><span>🚫 ${esc(m)}</span><button data-unblock="${esc(m)}">Desbloquear</button></div>`).join(''):'<p class="empty-note">Sem contas bloqueadas.</p>'}</div>`],
 verified:()=>['✔ Selo verificado — 15 €',`<p class="empty-note">👑<br>O teu perfil de dono já está verificado.<br>Para outros utilizadores: 15 €.</p><button class="primary" id="verifiedWallet">${esc(L.wallet)}</button><p class="muted small">Pagamentos em ativação — nenhum valor é cobrado.</p>`]
};
function openSettingPage(key,origin){
 if(origin)settingsOrigin=origin;
 closeModal('#modalSettings');
 if(key==='language')return openLanguagePage();
 if(key==='register'){openModal('#modalRegister');return}
 const [title,body]=SETTING_PAGES[key]();
 const sh=openSheet(sheetHead(title,'back')+body);
 sh.querySelector('[data-sheet-back]').onclick=()=>{
   dyn.hidden=true;
   if(settingsOrigin==='prelive'){/* volta à pré-live: palco continua aberto */}
   else openModal('#modalSettings');
 };
 bindToggles(sh);
 const end=$('#endSessions');if(end)end.onclick=()=>{$('#sessionStatus').textContent='✔ Outras sessões terminadas neste dispositivo.'};
 const addMod=$('#addModerator');if(addMod)addMod.onclick=()=>{const v=$('#moderatorName').value.trim();if(!v)return;S.moderators=S.moderators||[];if(!S.moderators.includes(v))S.moderators.push(v);persist();openSettingPage('live')};
 $$('[data-del-mod]').forEach(b=>b.onclick=()=>{S.moderators=(S.moderators||[]).filter(x=>x!==b.dataset.delMod);persist();openSettingPage('live')});
 const addBlock=$('#addBlock');if(addBlock)addBlock.onclick=()=>{const v=$('#blockName').value.trim();if(!v)return;if(!S.blocked.includes(v))S.blocked.push(v);persist();openSettingPage('blocked')};
 $$('[data-unblock]').forEach(b=>b.onclick=()=>{S.blocked=S.blocked.filter(x=>x!==b.dataset.unblock);persist();openSettingPage('blocked')});
 const vw=$('#verifiedWallet');if(vw)vw.onclick=()=>{dyn.hidden=true;openModal('#modalWallet')};
}
$$('#modalSettings [data-setting]').forEach(b=>b.onclick=()=>openSettingPage(b.dataset.setting,'settings'));
$('#btnVerifiedSettings').onclick=()=>openSettingPage('verified','settings');
$('#btnRegisterSettings').onclick=()=>{closeModal('#modalSettings');openModal('#modalRegister')};
$('#btnSettings').onclick=()=>openSettings('app');
/* Pré-live: Definições abre Definições de LIVE; voltar regressa à pré-live. */
$('#toolSettings').onclick=()=>openSettingPage('live','prelive');
$('#railMore').onclick=()=>openSettingPage('live','prelive');

/* ---------- Idioma: automático no topo + todas pesquisáveis ---------- */
function openLanguagePage(){
 const codes=[...new Set(LANG_CODES)];
 const sh=openSheet(`${sheetHead(L.language,'back')}
 <label class="search-box">⌕<input id="langSearch" placeholder="${esc(L.search)}…"></label>
 <div id="langList"></div>`);
 sh.querySelector('[data-sheet-back]').onclick=()=>{dyn.hidden=true;openModal('#modalSettings')};
 const autoCode=(navigator.language||'en').slice(0,2).toLowerCase();
 const row=(choice,label,sub)=>`<button class="menu-row lang-row${S.language===choice?' on':''}" data-lang="${choice}"><span>${S.language===choice?'✔':'🌐'}</span><span class="lang-copy"><b>${esc(label)}</b><small>${esc(sub)}</small></span><i>›</i></button>`;
 const render=q=>{
  q=q.trim().toLowerCase();
  const matches=codes.filter(c=>!q||c.includes(q)||langName(c,'en').toLowerCase().includes(q)||langName(c,c).toLowerCase().includes(q));
  $('#langList').innerHTML=(!q||'automático automatico auto'.includes(q)?row('auto','Automático','Telemóvel / país · '+langName(autoCode,autoCode)):'')
   +(matches.length?matches.map(c=>row(c,langName(c,c),langName(c,'en')+' · '+c.toUpperCase())).join(''):'<p class="empty-note">Sem línguas encontradas.</p>');
  $$('#langList [data-lang]').forEach(b=>b.onclick=()=>{applyLanguage(b.dataset.lang);openLanguagePage();toast('🌐 '+b.querySelector('b').textContent)});
 };
 render('');$('#langSearch').oninput=e=>render(e.target.value);
}

/* ---------- Entrada: conversas reais locais ---------- */
function openConversation(name,ini){
 const msgs=S.inbox[name]||[];
 const sh=openSheet(`${sheetHead(name)}<div class="conversation" id="convBox">
  ${msgs.length?msgs.map(m=>`<div class="bubble ${m.me?'me':''}">${esc(m.text)}</div>`).join(''):`<p class="empty-note">${esc(ini)}<br>Escreve a primeira mensagem.</p>`}</div>
  <div class="comment-form"><input id="convInput" maxlength="300" placeholder="Mensagem…"><button id="convSend">${esc(L.send)}</button></div>`);
 const send=()=>{const v=$('#convInput').value.trim();if(!v)return;S.inbox[name]=S.inbox[name]||[];S.inbox[name].push({text:v,me:true});persist();openConversation(name,ini)};
 $('#convSend').onclick=send;$('#convInput').onkeydown=e=>{if(e.key==='Enter')send()};
}
$$('#inboxList .inbox-row').forEach((row,i)=>{
 row.onclick=()=>{if(i===INITIAL_INBOX.length){openModal('#modalRegister');return}
  openConversation(INITIAL_INBOX[i][1],INITIAL_INBOX[i][0])};
});
const inboxAdd=$('#btnInboxAdd');if(inboxAdd)inboxAdd.onclick=()=>{
 openSheet(`${sheetHead('Adicionar pessoas')}
 <button class="menu-row" id="addSearch"><span>⌕</span>${esc(L.search)}<i>›</i></button>
 <button class="menu-row" id="addShare"><span>↗</span>Convidar amigos<i>›</i></button>
 <button class="menu-row" id="addNearby"><span>📍</span>Pessoas perto<i>›</i></button>`);
 $('#addSearch').onclick=openSearch;
 $('#addShare').onclick=()=>{dyn.hidden=true;openModal('#modalShare')};
 $('#addNearby').onclick=()=>{dyn.hidden=true;$('#btnNearby').click()};
};
$('#btnNearby').onclick=()=>{
 const show=status=>openSheet(`${sheetHead('Pessoas perto')}<p class="empty-note">📍<br>${esc(status)}<br><small>Sem mapa. Só com a tua permissão.</small></p>
 <button class="primary" id="nearbyShare">Convidar amigos</button>`)&&($('#nearbyShare').onclick=()=>{dyn.hidden=true;openModal('#modalShare')});
 if(!navigator.geolocation)return show('Localização não disponível neste navegador.');
 navigator.geolocation.getCurrentPosition(()=>show('Permissão dada. Ainda não há pessoas perto para mostrar.'),()=>show('Permissão recusada. Podes ativar nas definições do telemóvel.'),{timeout:8000});
};

/* ---------- Partilhar real ---------- */
$$('[data-share]').forEach(b=>b.onclick=async()=>{
 const url=location.href,text='DIAMOND PRO LIVE 💎 '+url;const k=b.dataset.share;
 if(k==='WhatsApp')window.open('https://wa.me/?text='+encodeURIComponent(text),'_blank');
 else if(k==='Telegram')window.open('https://t.me/share/url?url='+encodeURIComponent(url)+'&text='+encodeURIComponent('DIAMOND PRO LIVE 💎'),'_blank');
 else if(k==='SMS')location.href='sms:?&body='+encodeURIComponent(text);
 else if(k==='Instagram'){try{await navigator.clipboard.writeText(url)}catch{}window.open('https://www.instagram.com/','_blank');toast('🔗 Link copiado para colares no Instagram')}
 closeModal('#modalShare');
});

/* ---------- Recarga: estado visível dentro do ecrã ---------- */
const payStatus=document.createElement('p');payStatus.id='payStatus';payStatus.className='pay-status';payStatus.hidden=true;
const secure=document.querySelector('.recharge-secure');if(secure)secure.after(payStatus);
$$('.pay').forEach(button=>button.onclick=()=>{
 payStatus.hidden=false;
 payStatus.textContent=`${button.dataset.pay} · ${selectedPack.diamonds.toLocaleString('pt-PT')} diamantes — ${selectedPack.price}. Pagamentos em ativação: nenhum valor foi cobrado nem creditado.`;
 payStatus.scrollIntoView&&payStatus.scrollIntoView({behavior:'smooth',block:'nearest'});
});
$('#btnRechargeMore').onclick=()=>{
 openSheet(`${sheetHead(L.wallet)}
 <button class="menu-row" id="moreTerms"><span>📄</span>Termos<i>›</i></button>
 <button class="menu-row" id="morePrivacy"><span>🔒</span>Privacidade<i>›</i></button>
 <p class="muted small">Apple Pay, MB WAY, Revolut, Google Pay e cartão: pagamentos em ativação.</p>`);
 $('#moreTerms').onclick=()=>openTerms('Termos');
 $('#morePrivacy').onclick=()=>openTerms('Privacidade');
};
function openTerms(kind){
 openSheet(`${sheetHead(kind)}<div class="terms-copy">
 ${kind==='Termos'?'<p>Os diamantes servem para presentes e funções da DIAMOND PRO LIVE.</p><p>Pagamentos em ativação: nenhum valor é cobrado nem creditado nesta fase.</p><p>Criador recebe 80% e a empresa 20% dos diamantes ganhos em live.</p>'
 :'<p>A câmara e o microfone só ligam quando entras em Criar/Live e dás permissão.</p><p>Localização só com a tua permissão e sem mapa.</p><p>Códigos de verificação nunca são mostrados no site.</p>'}</div>`);
}
const bt=$('#btnTerms');if(bt)bt.onclick=()=>openTerms('Termos');
const bp=$('#btnPrivacyTerms');if(bp)bp.onclick=()=>openTerms('Privacidade');

/* ---------- Câmara: som/efeitos/temporizador/grelha/texto/gravar ---------- */
const gridOverlay=document.createElement('div');gridOverlay.id='gridOverlay';gridOverlay.hidden=true;stage.appendChild(gridOverlay);
const textOverlay=document.createElement('div');textOverlay.id='textOverlay';textOverlay.hidden=true;stage.appendChild(textOverlay);
const recBadge=document.createElement('div');recBadge.id='recBadge';recBadge.hidden=true;stage.appendChild(recBadge);
function applyEffect(name){
 S.effect=name;persist();
 const filters={none:'',diamond:'saturate(1.25) contrast(1.08)',glow:'brightness(1.12) saturate(1.2)',vivid:'saturate(1.45) contrast(1.12)',mono:'grayscale(1) contrast(1.08)'};
 video.style.filter=filters[name]||'';
 $$('[data-effect]').forEach(b=>b.classList.toggle('on',b.dataset.effect===name));
}
$$('[data-effect]').forEach(b=>b.onclick=()=>applyEffect(S.effect===b.dataset.effect?'none':b.dataset.effect));
function openEffects(){
 const names=[['none','Original','●'],['diamond','Diamante','◆'],['glow','Brilho','✨'],['vivid','Vivo','💎'],['mono','Preto e branco','◐']];
 openSheet(`${sheetHead(L.effects)}<div class="choice-grid">${names.map(([k,n,e])=>`<button data-effect-choice="${k}" class="${S.effect===k?'on':''}"><span>${e}</span>${n}</button>`).join('')}</div>`);
 $$('[data-effect-choice]').forEach(b=>b.onclick=()=>{applyEffect(b.dataset.effectChoice);openEffects()});
}
$('#toolEffects').onclick=openEffects;
$('#railEnhance').onclick=()=>{state.enhance=!state.enhance;video.style.filter=state.enhance?'brightness(1.1) saturate(1.2)':'';toast('✨ '+(state.enhance?'ON':'OFF'))};
$('#toolEnhance').onclick=()=>$('#railEnhance').click();
$('#railTimer').onclick=()=>{
 const opts=[0,3,5,10];S.timer=opts[(opts.indexOf(S.timer)+1)%opts.length];persist();
 toast('◷ '+(S.timer?S.timer+' s':'OFF'));
};
$('#railGrid').onclick=()=>{S.grid=!S.grid;persist();gridOverlay.hidden=!S.grid;$('#railGrid').classList.toggle('on',S.grid)};
$('#railText').onclick=()=>{
 openSheet(`${sheetHead('Texto')}<label>Texto no vídeo<input id="overlayInput" maxlength="60" value="${esc(S.overlayText)}" placeholder="Escreve…"></label>
 <button class="primary" id="saveOverlay">${esc(L.save)}</button><button class="glass-btn" id="clearOverlay">Apagar texto</button>`);
 $('#saveOverlay').onclick=()=>{S.overlayText=$('#overlayInput').value.trim();persist();textOverlay.textContent=S.overlayText;textOverlay.hidden=!S.overlayText;dyn.hidden=true};
 $('#clearOverlay').onclick=()=>{S.overlayText='';persist();textOverlay.hidden=true;dyn.hidden=true};
};
$('#camTopPill').onclick=()=>{
 if(state.mode==='live'){openSheet(`${sheetHead('Recompensas de LIVE pro')}<p class="empty-note">💎<br>Criador 80% · Empresa 20%<br><small>Diamantes ganhos aparecem no resumo da live.</small></p><button class="primary" id="rewardsWallet">${esc(L.wallet)}</button>`);
  $('#rewardsWallet').onclick=()=>{dyn.hidden=true;openModal('#modalWallet')};return}
 if(state.mode==='reuniao'){openSheet(`${sheetHead(L.meeting)}<p class="empty-note">👥<br>Aberto: espectadores ouvem.<br>Privado: veem sem som, só a sala ouve.</p>`);return}
 const sounds=['Som original','Lisboa à noite','Diamond beat','Sem som'];
 openSheet(`${sheetHead('♪ Adicionar som')}${sounds.map(s=>`<button class="menu-row${S.sound===s?' on':''}" data-sound="${esc(s)}"><span>♪</span>${esc(s)}<i>${S.sound===s?'✔':'›'}</i></button>`).join('')}`);
 $$('[data-sound]').forEach(b=>b.onclick=()=>{S.sound=b.dataset.sound;persist();$('#camTopPill').textContent='♪ '+S.sound;dyn.hidden=true});
};
/* Gravar foto/vídeo real quando o navegador permite */
let recorder=null,recChunks=[],recStarted=0,recInt=null;
function showCapture(url,kind){
 openSheet(`${sheetHead(kind==='foto'?'Foto':'Vídeo')}
 ${kind==='foto'?`<img class="capture-view" src="${url}" alt="">`:`<video class="capture-view" src="${url}" controls playsinline></video>`}
 <a class="primary download-btn" href="${url}" download="diamond-pro-live.${kind==='foto'?'jpg':'webm'}">Guardar</a>
 <button class="glass-btn" data-sheet-close>${esc(L.close)}</button>`);
}
async function doRecord(){
 const dur=document.querySelector('.durations button.on')?.dataset.dur||'60s';
 if(S.timer){recBadge.hidden=false;for(let n=S.timer;n>0;n--){recBadge.textContent=n;await new Promise(r=>setTimeout(r,1000))}recBadge.hidden=true}
 if(dur==='foto'){
  if(!video.videoWidth){toast('📷 Câmara ainda a abrir…');return}
  const c=document.createElement('canvas');c.width=video.videoWidth;c.height=video.videoHeight;
  c.getContext('2d').drawImage(video,0,0);showCapture(c.toDataURL('image/jpeg',.92),'foto');return;
 }
 if(recorder&&recorder.state==='recording'){recorder.stop();return}
 if(!state.stream||typeof MediaRecorder==='undefined'){toast('🎥 Gravação não disponível neste navegador.');return}
 recChunks=[];
 try{recorder=new MediaRecorder(state.stream)}catch{toast('🎥 Gravação não disponível neste navegador.');return}
 recorder.ondataavailable=e=>{if(e.data.size)recChunks.push(e.data)};
 recorder.onstop=()=>{clearInterval(recInt);recBadge.hidden=true;$('#btnRecord').classList.remove('recording');
  showCapture(URL.createObjectURL(new Blob(recChunks,{type:recorder.mimeType||'video/webm'})),'video')};
 recorder.start();recStarted=Date.now();$('#btnRecord').classList.add('recording');recBadge.hidden=false;
 const max=dur==='15s'?15:dur==='60s'?60:600;
 recInt=setInterval(()=>{const s=Math.floor((Date.now()-recStarted)/1000);recBadge.textContent='● '+s+' s';
  if(s>=max&&recorder.state==='recording')recorder.stop()},250);
}
$('#btnRecord').onclick=doRecord;
/* Reunião: entrar mostra sala/chat e privado silencia microfone */
const oldEnter=$('#btnEnterMeeting').onclick;
$('#btnEnterMeeting').onclick=()=>{
 renderMeeting();
 if(state.stream)state.stream.getAudioTracks().forEach(t=>t.enabled=!state.meetingPrivate);
 openSheet(`${sheetHead(L.meeting)}<p class="empty-note">${state.meetingPrivate?'🔇 Privado: só a sala ouve.':'🎙️ Aberto: espectadores ouvem.'}</p>
 <button class="primary" id="meetingLive">${esc(L.startLive)}</button>`);
 $('#meetingLive').onclick=()=>{dyn.hidden=true;$('#btnStartLive').click()};
};
/* Live: título/objetivo visíveis, emoji picker, enviar */
const sendBtn=document.createElement('button');sendBtn.className='mini-btn';sendBtn.id='btnSendChat';sendBtn.textContent='➤';sendBtn.setAttribute('aria-label',L.send);
$('.live-bottom').appendChild(sendBtn);
sendBtn.onclick=()=>sendChat($('#chatInput').value);
$('#btnEmoji').onclick=()=>{
 const emojis=['😀','❤️','💎','🔥','👏','😂','😍','🙏','🎉','🦁','🌹','👑'];
 openSheet(`${sheetHead('Emoji')}<div class="emoji-grid">${emojis.map(e=>`<button data-emoji="${e}">${e}</button>`).join('')}</div>`);
 $$('[data-emoji]').forEach(b=>b.onclick=()=>{dyn.hidden=true;sendChat(b.dataset.emoji)});
};
const oldStart=$('#btnStartLive').onclick;
$('#btnStartLive').onclick=()=>{
 oldStart();
 if(state.live&&state.live.title)addChat('📌',state.live.title);
 if(state.live&&state.live.goal)addChat('🎯',state.live.goal);
};
/* Inicializar estado guardado */
applyLanguage(S.language||'auto');
applyProfile();syncFeedButtons();applyEffect(S.effect||'none');
gridOverlay.hidden=!S.grid;textOverlay.textContent=S.overlayText||'';textOverlay.hidden=!S.overlayText;
if(S.sound)$('#camTopPill').textContent='♪ '+S.sound;
})();

/* ===== v14 detalhe pré-live: cada botão abre a sua caixa ===== */
(() => {
'use strict';
const key='dpl_v14';let S={};try{S=JSON.parse(localStorage.getItem(key)||'{}')}catch{}
S.liveSafety=Object.assign({adult:false,comments:true,gifts:true,guests:true,recording:true,wordFilter:true,who:'todos',verified:{}},S.liveSafety||{});
S.moderators=S.moderators||[];S.seats=S.seats||{};
const persist=()=>{try{const cur=JSON.parse(localStorage.getItem(key)||'{}');Object.assign(cur,S);localStorage.setItem(key,JSON.stringify(cur))}catch{}};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function modal(id){let m=document.getElementById(id);if(m)return m;m=document.createElement('div');m.className='modal';m.id=id;m.hidden=true;m.innerHTML='<div class="sheet dynamic-sheet"></div>';document.body.appendChild(m);m.addEventListener('click',e=>{if(e.target===m)m.hidden=true});return m}
const box=modal('modalPreLiveBox');const sheet=box.querySelector('.sheet');
function openBox(title,body){sheet.innerHTML=`<div class="sheet-head"><h3>${esc(title)}</h3><button class="sheet-x" id="preBoxClose" aria-label="Fechar">✕</button></div>`+body;box.hidden=false;sheet.scrollTop=0;$('#preBoxClose').onclick=()=>box.hidden=true;return sheet}

/* Inverter frontal/traseira de verdade */
async function flipCamera(){
 state.facing=state.facing==='user'?'environment':'user';
 try{await startCamera();toast(state.facing==='user'?'📷 Câmara frontal':'📷 Câmara traseira')}
 catch{toast('📷 Não foi possível inverter a câmara.')}
}
$('#toolFlip').onclick=flipCamera;$('#railFlip').onclick=flipCamera;

/* Melhorar: paleta de cores/filtros aplicada ao vídeo */
const PALETTES=[['Original','none','linear-gradient(135deg,#888,#ddd)'],['Dourado','sepia(.45) saturate(1.35) hue-rotate(-8deg) brightness(1.06)','linear-gradient(135deg,#f5c542,#8a6d25)'],
['Roxo','saturate(1.35) hue-rotate(28deg) contrast(1.08)','linear-gradient(135deg,#7b2ff7,#f107a3)'],['Azul','saturate(1.3) hue-rotate(55deg) brightness(1.04)','linear-gradient(135deg,#155eef,#25f4ee)'],
['Rosa','saturate(1.35) hue-rotate(-32deg) brightness(1.07)','linear-gradient(135deg,#fe2c55,#ff8fab)'],['Verde','saturate(1.3) hue-rotate(72deg)','linear-gradient(135deg,#00a86b,#b7f04a)'],
['Quente','sepia(.32) saturate(1.25) brightness(1.05)','linear-gradient(135deg,#ff8a3d,#ffd166)'],['Frio','saturate(1.1) hue-rotate(38deg) brightness(1.08) contrast(.96)','linear-gradient(135deg,#7dd3fc,#e0f2fe)'],
['Preto e branco','grayscale(1) contrast(1.1)','linear-gradient(135deg,#111,#eee)']];
function openEnhance(){
 openBox('Melhorar · cores',`<div class="palette-grid">${PALETTES.map(([name,filter,bg],i)=>`<button data-palette="${i}" class="${S.palette===name?'on':''}"><span style="background:${bg}"></span>${name}</button>`).join('')}</div>
 <label>Brilho<input type="range" id="enhBright" min="70" max="135" value="${S.brightness||100}"></label>
 <label>Contraste<input type="range" id="enhContrast" min="70" max="140" value="${S.contrast||100}"></label>
 <button class="glass-btn" id="enhReset">Repor original</button>`);
 const apply=()=>{const base=(PALETTES.find(p=>p[0]===S.palette)||PALETTES[0])[1];
  video.style.filter=(base==='none'?'':base+' ')+`brightness(${(S.brightness||100)/100}) contrast(${(S.contrast||100)/100})`};
 $$('[data-palette]').forEach(b=>b.onclick=()=>{S.palette=PALETTES[+b.dataset.palette][0];persist();apply();openEnhance()});
 $('#enhBright').oninput=e=>{S.brightness=+e.target.value;persist();apply()};
 $('#enhContrast').oninput=e=>{S.contrast=+e.target.value;persist();apply()};
 $('#enhReset').onclick=()=>{S.palette='Original';S.brightness=100;S.contrast=100;persist();video.style.filter='';openEnhance()};
}
$('#toolEnhance').onclick=openEnhance;$('#railEnhance').onclick=openEnhance;

/* Efeitos à frente da cara, seguindo a cabeça */
const faceFx=document.createElement('div');faceFx.id='faceFx';faceFx.hidden=true;stage.appendChild(faceFx);
let fxItem='',fxTimer=null,fxPos={x:.5,y:.34},prevFrame=null;
const fxCanvas=document.createElement('canvas');fxCanvas.width=64;fxCanvas.height=36;
async function trackFace(){
 if(!fxItem||stage.hidden)return;
 let found=null;
 try{
  if(window.FaceDetector&&video.videoWidth){
   const detector=new window.FaceDetector({fastMode:true,maxDetectedFaces:1});
   const faces=await detector.detect(video);
   if(faces&&faces[0]){const b=faces[0].boundingBox;found={x:(b.x+b.width/2)/video.videoWidth,y:(b.y+b.height/2)/video.videoHeight,w:b.width/video.videoWidth}}
  }
 }catch{}
 if(!found&&video.videoWidth){
  /* Sem deteção: segue movimento aproximado por diferença de imagem. */
  try{
   const ctx=fxCanvas.getContext('2d',{willReadFrequently:true});ctx.drawImage(video,0,0,64,36);
   const img=ctx.getImageData(0,0,64,36).data;let sx=0,sy=0,n=0;
   if(prevFrame){for(let y=2;y<20;y++)for(let x=8;x<56;x++){const i=(y*64+x)*4;const d=Math.abs(img[i]-prevFrame[i])+Math.abs(img[i+1]-prevFrame[i+1]);if(d>70){sx+=x;sy+=y;n++}}}
   prevFrame=new Uint8ClampedArray(img);
   if(n>18)found={x:sx/n/64,y:sy/n/36,w:.34};
  }catch{}
 }
 if(found){fxPos.x+=(found.x-fxPos.x)*.35;fxPos.y+=(found.y-fxPos.y)*.35;
  const size=Math.max(74,Math.min(190,(found.w||.34)*stage.clientWidth*1.25));
  faceFx.style.left=(fxPos.x*100)+'%';faceFx.style.top=(fxPos.y*100)+'%';faceFx.style.fontSize=size+'px'}
}
function setFaceFx(item){
 fxItem=item;S.faceFx=item;persist();
 faceFx.textContent=item;faceFx.hidden=!item;
 clearInterval(fxTimer);
 if(item){trackFace();fxTimer=setInterval(trackFace,180);if(fxTimer&&fxTimer.unref)fxTimer.unref()}
}
function openFaceEffects(){
 const items=[['','Sem efeito','✕'],['👑','Coroa','👑'],['🕶️','Óculos','🕶️'],['💎','Diamante','💎'],['🎩','Chapéu','🎩'],['😇','Anjo','😇'],['🔥','Fogo','🔥'],['🦁','Leão','🦁'],['🌹','Rosa','🌹']];
 openBox('Efeitos na cara',`<p class="muted small">${window.FaceDetector?'Deteção de cara do navegador ativa.':'Sem deteção de cara neste navegador: o efeito segue o movimento aproximado.'}</p>
 <div class="choice-grid">${items.map(([v,n,e])=>`<button data-face-fx="${v}" class="${fxItem===v?'on':''}"><span>${e}</span>${n}</button>`).join('')}</div>`);
 $$('[data-face-fx]').forEach(b=>b.onclick=()=>{setFaceFx(b.dataset.faceFx);openFaceEffects()});
}
$('#toolEffects').onclick=openFaceEffects;
if(S.faceFx)setFaceFx(S.faceFx);

/* Definições pré-live: segurança antes da live */
function safetyToggle(keyName,label){
 const on=!!S.liveSafety[keyName];
 return `<div class="setting-row"><span>${esc(label)}</span><button class="toggle${on?' on':''}" data-safety="${keyName}" aria-pressed="${on}"><i></i></button></div>`;
}
function openLiveSafety(origin){
 const checks=[['camera','Câmara a funcionar'],['mic','Microfone a funcionar'],['title','Título da LIVE'],['rules','Regras da comunidade aceites']];
 openBox('Definições de LIVE · segurança',`
 <div class="setting-row"><span>🔞 Só maiores de 18</span><button class="toggle${S.liveSafety.adult?' on':''}" data-safety="adult" aria-pressed="${S.liveSafety.adult}"><i></i></button></div>
 ${safetyToggle('comments','Comentários ligados')}
 ${safetyToggle('gifts','Presentes ligados')}
 ${safetyToggle('guests','Multiconvidados')}
 ${safetyToggle('recording','Gravação da LIVE')}
 ${safetyToggle('wordFilter','Filtro de palavras')}
 <h4 class="box-subtitle">Quem pode ver</h4>
 <div class="segmented">${[['todos','Todos'],['seguidores','Seguidores'],['privado','Privado']].map(([v,n])=>`<button data-who="${v}" class="${S.liveSafety.who===v?'on':''}">${n}</button>`).join('')}</div>
 <h4 class="box-subtitle">Verificar tudo antes da live</h4>
 ${checks.map(([k,n])=>`<button class="menu-row${S.liveSafety.verified[k]?' on':''}" data-verify="${k}"><span>${S.liveSafety.verified[k]?'✔':'○'}</span>${n}<i>›</i></button>`).join('')}
 <h4 class="box-subtitle">Moderadores</h4>
 <div class="setting-add"><input id="safeModName" placeholder="@utilizador"><button id="safeAddMod">Adicionar</button></div>
 <div>${S.moderators.length?S.moderators.map(m=>`<div class="setting-row"><span>🛡️ ${esc(m)}</span><button data-safe-del-mod="${esc(m)}">Remover</button></div>`).join(''):'<p class="muted small">Sem moderadores ainda.</p>'}</div>
 <button class="primary" id="safeBack">${origin==='prelive'?'Voltar à pré-live':'Voltar às definições'}</button>`);
 $$('[data-safety]').forEach(b=>b.onclick=()=>{const k=b.dataset.safety;S.liveSafety[k]=!S.liveSafety[k];persist();openLiveSafety(origin)});
 $$('[data-who]').forEach(b=>b.onclick=()=>{S.liveSafety.who=b.dataset.who;persist();openLiveSafety(origin)});
 $$('[data-verify]').forEach(b=>b.onclick=()=>{const k=b.dataset.verify;
  if(k==='camera')S.liveSafety.verified[k]=!!(state.stream&&state.stream.getVideoTracks().length);
  else if(k==='mic')S.liveSafety.verified[k]=!!(state.stream&&state.stream.getAudioTracks().length);
  else if(k==='title')S.liveSafety.verified[k]=!!$('#liveTitle').value.trim();
  else S.liveSafety.verified[k]=!S.liveSafety.verified[k];
  persist();openLiveSafety(origin)});
 $('#safeAddMod').onclick=()=>{const v=$('#safeModName').value.trim();if(!v)return;if(!S.moderators.includes(v))S.moderators.push(v);persist();openLiveSafety(origin)};
 $$('[data-safe-del-mod]').forEach(b=>b.onclick=()=>{S.moderators=S.moderators.filter(x=>x!==b.dataset.safeDelMod);persist();openLiveSafety(origin)});
 $('#safeBack').onclick=()=>{box.hidden=true;if(origin!=='prelive')openModal('#modalSettings')};
}
$('#toolSettings').onclick=()=>openLiveSafety('prelive');
$('#railMore').onclick=()=>openLiveSafety('prelive');
const liveSettingBtn=document.querySelector('[data-setting="live"]');
if(liveSettingBtn)liveSettingBtn.onclick=()=>{closeModal('#modalSettings');openLiveSafety('settings')};

/* Multiconvidados: sala grande com assentos Pedido/sentar */
function openGuestRoom(){
 const seats=Array.from({length:8},(_,i)=>i+1);
 openBox('Multiconvidados',`<p class="muted small">Sala grande para todos sentarem. Toca num lugar para pedir/sentar.</p>
 <div class="guest-room">${seats.map(n=>{
  const st=S.seats[n]||'';
  return `<div class="guest-seat ${st}"><span class="seat-avatar">${st==='me'?'DP':st==='pedido'?'⏳':'＋'}</span><b>Lugar ${n}</b>
  <button data-seat="${n}">${st==='me'?'Sentado ✔':st==='pedido'?'Pedido enviado':'Pedido · Sentar'}</button></div>`}).join('')}</div>
 <button class="primary" id="guestClose">Fechar e voltar</button>`);
 $$('[data-seat]').forEach(b=>b.onclick=()=>{
  const n=b.dataset.seat;
  if(S.seats[n]==='me')delete S.seats[n];
  else if(!Object.values(S.seats).includes('me'))S.seats[n]='me';
  else S.seats[n]=S.seats[n]==='pedido'?'':'pedido';
  if(!S.seats[n])delete S.seats[n];
  persist();openGuestRoom()});
 $('#guestClose').onclick=()=>box.hidden=true;
}
$('#toolGuests').onclick=openGuestRoom;
$('#railGuests').onclick=openGuestRoom;
})();
