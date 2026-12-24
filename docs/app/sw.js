// The service worker of Theoriepas: the app works without a connection, and a new version comes in one piece. build/pwa.ts fills in the
// list of files and writes it as sw.js. src/updates.ts decides when a new version may take over.
const VERSION = '917cbe584f14'
/** Everything of this version, relative to this file. The names of assets and content hold their version. */
const FILES = ["assets/BattleNewView-CBJ4UtpM.css","assets/BattleNewView-Cxi13PEg.js","assets/BattlePlayView-4OGGD49g.css","assets/BattlePlayView-CzEKEScu.js","assets/BattleView-DoO40qQv.css","assets/BattleView-ho7Srvs6.js","assets/BattleWorld-CZRJMO7X.js","assets/BattleWorld-DLBxf_OW.css","assets/BeginView-CkS2annK.js","assets/BeginView-Dd79-9Gy.css","assets/CarefulView-BrbN6SBh.css","assets/CarefulView-CPSDHj8r.js","assets/ChallengeView-BlOIIay2.css","assets/ChallengeView-D3E21ErU.js","assets/ClashArt-8jTI-w_j.js","assets/ClashArt-CFAVAwp9.css","assets/ConfettiBurst-C7GgJANq.js","assets/ConfettiBurst-C80Zy12d.css","assets/ConfirmDialog-Db-sYqJh.css","assets/ConfirmDialog-S2t9g0Eu.js","assets/CountUp-CTk0WwcY.js","assets/CountUp-CjcC9lP3.css","assets/DailyView-DBmDF98N.css","assets/DailyView-U2o_4muU.js","assets/ExamAnswersView-BHksb16O.css","assets/ExamAnswersView-fdwmHdR8.js","assets/ExamDesk-D-OCJBzf.js","assets/ExamDesk-D12kqb7m.css","assets/ExamResultView-C8Nelo3N.css","assets/ExamResultView-DLSmgN-l.js","assets/ExamRunView-BiLk7S6S.css","assets/ExamRunView-DWe5Q-fZ.js","assets/ExamStartView-Bceq_Uoa.css","assets/ExamStartView-Cb9-99-J.js","assets/ExamTopicsView-BdDWXxbQ.css","assets/ExamTopicsView-Bt3qLnHc.js","assets/ExamView-BULaXfvI.css","assets/ExamView-DJl5EZn0.js","assets/FinishParty-Do8Q5q51.css","assets/FinishParty-DuCArxRA.js","assets/FlowPanel-CetowJ7M.css","assets/FlowPanel-ClrKXKJh.js","assets/FriendInvite.vue_vue_type_script_setup_true_lang-DkY4pcf8.js","assets/FriendView-CGbtbJYC.js","assets/FriendView-MteupaHO.css","assets/FriendsCard-B-BIZ5VK.js","assets/FriendsCard-DarShXY3.css","assets/FriendsView-CRoW79XX.js","assets/FriendsView-DQkfO_h3.css","assets/GameFoot-BXdDVQeb.js","assets/GameFoot-CaJtAQeJ.css","assets/GameHud-NJ2Y-iR3.css","assets/GameHud-dxnYTSXz.js","assets/LearnView-C8P8EIc3.css","assets/LearnView-CTrVvhDc.js","assets/LessonView-9tzQoI5S.js","assets/LessonView-D1hUevgn.css","assets/LevelBadge-COadzx8L.css","assets/LevelBadge-D1nDBHVG.js","assets/LevelMark-DBjNFnUp.js","assets/LevelMark-L4phWJ3A.css","assets/LevelUp-0K2BPaNp.js","assets/LevelUp-c5QcNFgf.css","assets/MessageCard-DiqMu7Gt.css","assets/MessageCard-Dz_0lswF.js","assets/MistakeCard-BTQppBRp.js","assets/MistakeCard-C4SZv5U8.css","assets/ModeIntro-9Vv_eeXo.css","assets/ModeIntro-CSdttNUL.js","assets/NumbersView-CTAoOsJ0.css","assets/NumbersView-CdJbBbEZ.js","assets/OutcomeView-BDOxfWi9.js","assets/OutcomeView-DmeDCShL.css","assets/PageHero-BzkibK-z.css","assets/PageHero-XVENvY1n.js","assets/PageRules-BTVjX5Pp.css","assets/PageRules-CMsjWgK_.js","assets/PaidView-CrOyR8Sx.js","assets/PaidView-U-Z5OZo4.css","assets/PassFormView-BKeb2D1d.js","assets/PassFormView-H6xvP2EX.css","assets/PassView-8DcaQG6N.css","assets/PassView-C3Sdjrfb.js","assets/PayView-CbsDNHdi.css","assets/PayView-vEoi_X_v.js","assets/PlayView-BaAwGrAF.css","assets/PlayView-Clif69pB.js","assets/PracticeBlock-DclpxHVo.css","assets/PracticeBlock-R0Bn5zfN.js","assets/PriorityView-Du5invFk.css","assets/PriorityView-M0-kAsv6.js","assets/QuestionClock-BDm7rbA7.js","assets/QuestionClock-CiPzvMgx.css","assets/QuestionRun-Cwdf8ToV.js","assets/QuestionRun-MwuxY93-.css","assets/QuickView-D7Ikd2X-.js","assets/QuickView-DdQ0WpPg.css","assets/RoadTrack-DeQrfA4x.css","assets/RoadTrack-zs4pJivH.js","assets/RuleTag.vue_vue_type_script_setup_true_lang-pDO-gl-5.js","assets/ShareButton-CDNLXWk5.js","assets/ShareButton-CpOHoyZv.css","assets/SignsView-CCRBs5Vr.js","assets/SignsView-CSM29-4p.css","assets/StarRow-BXjZvM1N.css","assets/StarRow-BriOWY0G.js","assets/StickerSheet-CbLiynCp.css","assets/StickerSheet-FBCIxWfp.js","assets/StrengthBar-0CKH5ZId.js","assets/StrengthBar-OrmAVe7E.css","assets/StudioView-004mlOtW.js","assets/StudioView-Cys5wNIW.css","assets/StyleView-BMPg8qwK.js","assets/StyleView-CeKPjaMA.css","assets/SurvivalView-BMxEnxPx.css","assets/SurvivalView-DsWuHFAO.js","assets/TextCard-AtnkST--.js","assets/TextCard-Dnm7LCk4.css","assets/TheoryView-AOas1IhD.css","assets/TheoryView-GaeTm2ge.js","assets/TopicView-CO8ONM-a.css","assets/TopicView-CS7PWFQH.js","assets/TrophyCase-CoXfVcT1.js","assets/TrophyCase-NP5UqZZF.css","assets/VehicleIcon-CPy902nj.css","assets/VehicleIcon-NznqSwD1.js","assets/WalletCard-BJUS3dWG.css","assets/WalletCard-CwLELCMC.js","assets/WeekRow-BwFG4FeS.js","assets/WeekRow-Dv4FYNSZ.css","assets/clock-CcQ4ZovO.js","assets/clock-CmoMAbXT.css","assets/decorate-B2YO2d1l.css","assets/decorate-DxC6TGrm.js","assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2","assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2","assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2","assets/geist-latin-wght-normal-BgDaEnEv.woff2","assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2","assets/index-CyZPbLJq.js","assets/index-wZ7xR3Ka.css","assets/invite-picture-Dw4mt_vx.js","assets/lesson-scenes-Bd5mS7Ba.js","assets/party-CeOtb6Mi.css","assets/party-CoFmN8x_.js","assets/pass-3d-Cmgogl_6.js","assets/pass-size-kZCubYIX.js","assets/result-BrO9Zt79.js","assets/round-bEiUnRUC.js","assets/scores-CYUDgk3z.js","assets/time-D813AEaA.js","badge.png","content/auto.f891042f6a.json","content/motor.79a3892ae4.json","content/scooter.bd602479e0.json","icon-192.png","icon-512.png","icon-apple.png","icon-rond.png","icon.svg","manifest.webmanifest"]
/** The script that belongs to this version: an index.html without it is an older one from a cache on the way. */
const MAIN = 'assets/index-CyZPbLJq.js'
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
