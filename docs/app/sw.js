// The service worker of Theoriepas: the app works without a connection, and a new version comes in one piece. build/pwa.ts fills in the
// list of files and writes it as sw.js. src/updates.ts decides when a new version may take over.
const VERSION = '9792043f6748'
/** Everything of this version, relative to this file. The names of assets and content hold their version. */
const FILES = ["assets/BattleNewView-CBJ4UtpM.css","assets/BattleNewView-CGCys6Cf.js","assets/BattlePlayView-4OGGD49g.css","assets/BattlePlayView-DyS_oy0Y.js","assets/BattleView-DiegFze8.js","assets/BattleView-DoO40qQv.css","assets/BattleWorld-BR37FEA4.js","assets/BattleWorld-DLBxf_OW.css","assets/BeginView-CUuhdQdx.js","assets/BeginView-Dd79-9Gy.css","assets/CarefulView-BrbN6SBh.css","assets/CarefulView-DIMssgS9.js","assets/ChallengeView-BdZFNAsM.js","assets/ChallengeView-BlOIIay2.css","assets/ConfettiBurst-C80Zy12d.css","assets/ConfettiBurst-CzshUJMI.js","assets/ConfirmDialog-C1FWQy6X.js","assets/ConfirmDialog-Db-sYqJh.css","assets/CountUp-BDwesBDM.js","assets/CountUp-CjcC9lP3.css","assets/DailyView-DBmDF98N.css","assets/DailyView-DCXZzjZu.js","assets/ExamAnswersView-BHksb16O.css","assets/ExamAnswersView-CXza15CT.js","assets/ExamDesk-COPO88Gp.js","assets/ExamDesk-D12kqb7m.css","assets/ExamResultView-BFzFO0Yn.js","assets/ExamResultView-C8Nelo3N.css","assets/ExamRunView-BiLk7S6S.css","assets/ExamRunView-DLcqe3-r.js","assets/ExamStartView-Bceq_Uoa.css","assets/ExamStartView-D3UHHITi.js","assets/ExamTopicsView-BdDWXxbQ.css","assets/ExamTopicsView-IEVe1PPq.js","assets/ExamView-BULaXfvI.css","assets/ExamView-DV8zAujP.js","assets/FinishParty-Do8Q5q51.css","assets/FinishParty-RFQ2iRce.js","assets/FlowPanel-BcitPtqa.js","assets/FlowPanel-CetowJ7M.css","assets/FriendsCard-C5bl5yvR.css","assets/FriendsCard-QpMFFMec.js","assets/FriendsView-Bh43gQcK.css","assets/FriendsView-DKSniOrF.js","assets/GameFoot-CaJtAQeJ.css","assets/GameFoot-CsaQndoC.js","assets/GameHud-Dtv59U86.js","assets/GameHud-NJ2Y-iR3.css","assets/LearnView-C8P8EIc3.css","assets/LearnView-DU917D24.js","assets/LessonView-D1hUevgn.css","assets/LessonView-MhC7UMQH.js","assets/LevelBadge-COadzx8L.css","assets/LevelBadge-rG7Tyxd_.js","assets/LevelMark-BprN9-pf.js","assets/LevelMark-L4phWJ3A.css","assets/LevelUp-DlCuXZTu.js","assets/LevelUp-c5QcNFgf.css","assets/MessageCard-BMQ50Bus.css","assets/MessageCard-DL8nyp6v.js","assets/MistakeCard-BynApFfx.js","assets/MistakeCard-C4SZv5U8.css","assets/ModeIntro-9Vv_eeXo.css","assets/ModeIntro-BXWWrFyD.js","assets/NumbersView-CTAoOsJ0.css","assets/NumbersView-ZEwsSPDS.js","assets/OutcomeView-BB-SYlec.js","assets/OutcomeView-DmeDCShL.css","assets/PageHero-BzkibK-z.css","assets/PageHero-CGpx2aod.js","assets/PageRules-BTVjX5Pp.css","assets/PageRules-D4OKUEib.js","assets/PaidView-CvulR8jI.js","assets/PaidView-U-Z5OZo4.css","assets/PassFormView-C4gO5hb1.js","assets/PassFormView-H6xvP2EX.css","assets/PassView-BurppdPX.js","assets/PassView-D6BrWMma.css","assets/PayView-BwPKChdb.js","assets/PayView-CbsDNHdi.css","assets/PlayView-BaAwGrAF.css","assets/PlayView-DFoW3ov0.js","assets/PracticeBlock-BVo8BcCY.js","assets/PracticeBlock-DclpxHVo.css","assets/PriorityView-DodKOjo2.js","assets/PriorityView-Du5invFk.css","assets/QuestionClock-B7fq98eM.js","assets/QuestionClock-CiPzvMgx.css","assets/QuestionRun-BH7uiXFz.js","assets/QuestionRun-MwuxY93-.css","assets/QuickView-DdQ0WpPg.css","assets/QuickView-DiSYjLTx.js","assets/RoadTrack-BCEdF7ut.js","assets/RoadTrack-DeQrfA4x.css","assets/RuleTag.vue_vue_type_script_setup_true_lang-C9yjTSw5.js","assets/ShareButton-CCev--5G.js","assets/ShareButton-CpOHoyZv.css","assets/SignsView-BA6fi4Hq.js","assets/SignsView-CSM29-4p.css","assets/StarRow--08cDHRS.js","assets/StarRow-BXjZvM1N.css","assets/StickerSheet-Bx6T_po4.js","assets/StickerSheet-CbLiynCp.css","assets/StrengthBar-B7tFVeFa.js","assets/StrengthBar-OrmAVe7E.css","assets/StudioView-BqPkP2Zm.js","assets/StudioView-Cys5wNIW.css","assets/StyleView-5SvLoeZw.js","assets/StyleView-CeKPjaMA.css","assets/SurvivalView-BMxEnxPx.css","assets/SurvivalView-CkDxJshe.js","assets/TextCard-B7KQhEXe.js","assets/TextCard-Dnm7LCk4.css","assets/TheoryView-8r3pgg1D.js","assets/TheoryView-AOas1IhD.css","assets/TopicView-CO8ONM-a.css","assets/TopicView-CzjUg6Bb.js","assets/TrophyCase-C4IyQ23Y.js","assets/TrophyCase-NP5UqZZF.css","assets/VehicleIcon-CPy902nj.css","assets/VehicleIcon-CWetUBzO.js","assets/WalletCard-BJUS3dWG.css","assets/WalletCard-WfxlKoDh.js","assets/WeekRow-BIPEaihr.js","assets/WeekRow-Dv4FYNSZ.css","assets/clock-CmoMAbXT.css","assets/clock-_m7V6J4R.js","assets/decorate-B2YO2d1l.css","assets/decorate-C8hcrH1S.js","assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2","assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2","assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2","assets/geist-latin-wght-normal-BgDaEnEv.woff2","assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2","assets/index-Bum6w0S5.js","assets/index-Dc6avOyK.css","assets/invite-picture-Y9WGTExS.js","assets/lesson-scenes-BaEhBAxA.js","assets/party-B4u26gN4.js","assets/party-CeOtb6Mi.css","assets/pass-3d-B26CDtCG.js","assets/pass-size-kZCubYIX.js","assets/result-D6Kaf5SJ.js","assets/round-CkS5bBnc.js","assets/scores-CYUDgk3z.js","assets/time-D813AEaA.js","badge.png","content/auto.f891042f6a.json","content/motor.79a3892ae4.json","content/scooter.bd602479e0.json","icon-192.png","icon-512.png","icon-apple.png","icon-rond.png","icon.svg","manifest.webmanifest"]
/** The script that belongs to this version: an index.html without it is an older one from a cache on the way. */
const MAIN = 'assets/index-Bum6w0S5.js'
const NAME = `theoriepas-${VERSION}`
const PAGE = './index.html'
const FIXED = /\/(assets|content)\//

async function fill() {
  const cache = await caches.open(NAME)
  const page = await fetch(`${PAGE}?v=${VERSION}`, { cache: 'reload' })
  // The next look tries again; the version that is here keeps working.
  if (!page.ok || !(await page.clone().text()).includes(MAIN)) throw new Error('The page is not of this version yet.')
  await cache.put(PAGE, page)
  await Promise.all(FILES.map(async (file) => {
    // What did not change is here already.
    const old = FIXED.test(`/${file}`) ? await caches.match(new URL(file, self.registration.scope).href) : undefined
    const answer = old ?? (await fetch(file, { cache: FIXED.test(`/${file}`) ? 'default' : 'reload' }))
    if (!answer.ok) throw new Error(`Missing: ${file}`)
    await cache.put(file, answer)
  }))
}
self.addEventListener('install', (event) => event.waitUntil(fill()))
self.addEventListener('activate', (event) => event.waitUntil((async () => {
  for (const name of await caches.keys()) if (name.startsWith('theoriepas-') && name !== NAME) await caches.delete(name)
  await self.clients.claim()
})()))
// Only when the app says so: never in the middle of a game or an exam.
self.addEventListener('message', (event) => { if (event.data === 'take over') self.skipWaiting() })

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url)
  if (event.request.method !== 'GET' || url.origin !== self.location.origin || !url.href.startsWith(self.registration.scope)) return
  const page = event.request.mode === 'navigate'
  event.respondWith((async () => {
    const cache = await caches.open(NAME)
    // An address with another path is still this one page.
    return (await cache.match(page ? PAGE : event.request, { ignoreSearch: true })) ?? fetch(event.request)
  })())
})

// --- A message from the Worker (cloud/scores/push.js): { title, body, url, act }; `act`: the words on a button that opens it (not on an iPhone)
self.addEventListener('push', (event) => {
  let said = {}
  try { said = event.data?.json() ?? {} } catch { /* then without words of its own */ }
  event.waitUntil(self.registration.showNotification(said.title || 'Theoriepas', { body: said.body || 'Er is nieuws voor je.', icon: './icon-192.png', badge: './badge.png', tag: said.url || 'nieuws', lang: 'nl', data: { url: said.url || '#/' }, ...(said.act ? { actions: [{ action: 'open', title: said.act }] } : {}) }))
})
self.addEventListener('notificationclick', (event) => {
  event.notification.close()
  // Only a place inside the app.
  const url = /^#\/[\w/-]*$/.test(event.notification.data?.url) ? event.notification.data.url : '#/'
  event.waitUntil((async () => {
    const open = (await self.clients.matchAll({ type: 'window', includeUncontrolled: true }))[0]
    if (!open) return self.clients.openWindow(new URL(url, self.registration.scope).href)
    await open.focus()
    open.postMessage({ open: url.slice(1) })
  })())
})
