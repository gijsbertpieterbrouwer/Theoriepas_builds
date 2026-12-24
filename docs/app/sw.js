// The service worker of Theoriepas: the app works without a connection, and a new version comes in one piece. build/pwa.ts fills in the
// list of files and writes it as sw.js. src/updates.ts decides when a new version may take over.
const VERSION = '7fe0d9f0e60e'
/** Everything of this version, relative to this file. The names of assets and content hold their version. */
const FILES = ["assets/BattleNewView-B3eJdWrl.js","assets/BattleNewView-CBJ4UtpM.css","assets/BattlePlayView-4OGGD49g.css","assets/BattlePlayView-BJEyCcEb.js","assets/BattleView-DDtFhVdK.js","assets/BattleView-DoO40qQv.css","assets/BattleWorld-CgIpD54Y.js","assets/BattleWorld-DLBxf_OW.css","assets/BeginView--WGfdj7n.js","assets/BeginView-Dd79-9Gy.css","assets/CarefulView-BrbN6SBh.css","assets/CarefulView-D-afSRdq.js","assets/ChallengeView-BeV6ZCOL.js","assets/ChallengeView-BlOIIay2.css","assets/ClashArt-CFAVAwp9.css","assets/ClashArt-YqBjoujg.js","assets/ConfettiBurst-C80Zy12d.css","assets/ConfettiBurst-Cf5lI1Dr.js","assets/ConfirmDialog-BqtV3Jja.js","assets/ConfirmDialog-Db-sYqJh.css","assets/CountUp-CjcC9lP3.css","assets/CountUp-CtQDcZ9a.js","assets/DailyView-C8UUh-6n.js","assets/DailyView-DBmDF98N.css","assets/ExamAnswersView-BHksb16O.css","assets/ExamAnswersView-Ix3aXGB1.js","assets/ExamDesk-C7_q4KCf.js","assets/ExamDesk-D12kqb7m.css","assets/ExamResultView-C8Nelo3N.css","assets/ExamResultView-CdVbhvyT.js","assets/ExamRunView-BT1eicHs.js","assets/ExamRunView-BiLk7S6S.css","assets/ExamStartView-BDrH_LE9.js","assets/ExamStartView-Bceq_Uoa.css","assets/ExamTopicsView-BdDWXxbQ.css","assets/ExamTopicsView-D2-s025P.js","assets/ExamView-BynIcWJ6.js","assets/ExamView-C84_DQrD.css","assets/FinishParty-Do8Q5q51.css","assets/FinishParty-QoBbZuYq.js","assets/FlowPanel-CetowJ7M.css","assets/FlowPanel-CiRrlk3x.js","assets/FriendInvite.vue_vue_type_script_setup_true_lang-lfY7yEMe.js","assets/FriendView-DR1971v_.js","assets/FriendView-MteupaHO.css","assets/FriendsCard-DarShXY3.css","assets/FriendsCard-W1JoRi1x.js","assets/FriendsView-B-RkaW4P.js","assets/FriendsView-DuPZniKk.css","assets/GameFoot-BwUkSNzh.js","assets/GameFoot-CaJtAQeJ.css","assets/GameHud-CtZ7TPVb.js","assets/GameHud-NJ2Y-iR3.css","assets/LearnView-C8P8EIc3.css","assets/LearnView-C8Z1xYzx.js","assets/LessonView-D1hUevgn.css","assets/LessonView-L_lVw3V1.js","assets/LevelBadge-COadzx8L.css","assets/LevelBadge-DhsLdpP8.js","assets/LevelMark-L4phWJ3A.css","assets/LevelMark-wE_C3nqA.js","assets/LevelUp-BPWiyr4g.js","assets/LevelUp-c5QcNFgf.css","assets/MessageCard-Bs_Bd7Y-.js","assets/MessageCard-DpM69faV.css","assets/MistakeCard-B_NIbEtF.js","assets/MistakeCard-C4SZv5U8.css","assets/ModeIntro-9Vv_eeXo.css","assets/ModeIntro-CRx8bdWg.js","assets/NumbersView-CTAoOsJ0.css","assets/NumbersView-CYXV2gNx.js","assets/OutcomeView-2LFPx5Wy.js","assets/OutcomeView-DmeDCShL.css","assets/PageHero-BzkibK-z.css","assets/PageHero-CwcfvlPX.js","assets/PageRules-BN6CTr6o.js","assets/PageRules-BTVjX5Pp.css","assets/PaidView-U-Z5OZo4.css","assets/PaidView-jEF4lidZ.js","assets/PassFormView-B9cZ2OTk.js","assets/PassFormView-H6xvP2EX.css","assets/PassView-Cx6FsvmU.js","assets/PassView-M-OoiG8U.css","assets/PayView-CG4REshh.js","assets/PayView-CbsDNHdi.css","assets/PlayView-BaAwGrAF.css","assets/PlayView-COhMLn4K.js","assets/PracticeBlock-DclpxHVo.css","assets/PracticeBlock-P1r6yHPE.js","assets/PriorityView-Du5invFk.css","assets/PriorityView-nm1Tr_8d.js","assets/QuestionClock-CiPzvMgx.css","assets/QuestionClock-j-FksKoN.js","assets/QuestionRun-MwuxY93-.css","assets/QuestionRun-fXAE7N6W.js","assets/QuickView-Dc4-s7Yj.js","assets/QuickView-DdQ0WpPg.css","assets/RoadTrack-BRMxUYeD.js","assets/RoadTrack-DeQrfA4x.css","assets/RuleTag.vue_vue_type_script_setup_true_lang-BSLQCSLw.js","assets/ShareButton-B_ycTaKp.js","assets/ShareButton-CpOHoyZv.css","assets/SignsView-CSM29-4p.css","assets/SignsView-qbVi23A3.js","assets/StarRow-BXjZvM1N.css","assets/StarRow-ReqeQVDA.js","assets/StickerSheet-CbLiynCp.css","assets/StickerSheet-D2fWsljD.js","assets/StrengthBar-DwsxMPhO.js","assets/StrengthBar-OrmAVe7E.css","assets/StudioView-Cys5wNIW.css","assets/StudioView-nEvC3GTg.js","assets/StyleView-BtcNZchj.js","assets/StyleView-CeKPjaMA.css","assets/SurvivalView-BHz6hZxm.js","assets/SurvivalView-BMxEnxPx.css","assets/TextCard-CoIfIMU7.js","assets/TextCard-Dnm7LCk4.css","assets/TheoryView-2Ba6_HKw.js","assets/TheoryView-AOas1IhD.css","assets/TopicView-CO8ONM-a.css","assets/TopicView-DyBzHYJZ.js","assets/TrophyCase-AVDYOQ0W.js","assets/TrophyCase-NP5UqZZF.css","assets/VehicleIcon-AGWzLnwG.js","assets/VehicleIcon-CPy902nj.css","assets/WalletCard-BJUS3dWG.css","assets/WalletCard-Cztwus5B.js","assets/WeekRow-Dv4FYNSZ.css","assets/WeekRow-IJAOXizV.js","assets/clock-CcBgwyfV.js","assets/clock-CmoMAbXT.css","assets/decorate-B2YO2d1l.css","assets/decorate-BF7plXaA.js","assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2","assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2","assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2","assets/geist-latin-wght-normal-BgDaEnEv.woff2","assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2","assets/index-CZCuBxtO.css","assets/index-D8ot3vfj.js","assets/invite-picture-B5VTrWUQ.js","assets/lesson-scenes-DAGn1vZi.js","assets/party-CeOtb6Mi.css","assets/party-CjE8eYGc.js","assets/pass-3d-_NwGfMKS.js","assets/pass-size-kZCubYIX.js","assets/result-CtxIUeSd.js","assets/round-CTk8qOix.js","assets/scores-CYUDgk3z.js","assets/time-D813AEaA.js","badge.png","content/auto.f891042f6a.json","content/motor.79a3892ae4.json","content/scooter.bd602479e0.json","icon-192.png","icon-512.png","icon-apple.png","icon-rond.png","icon.svg","manifest.webmanifest"]
/** The script that belongs to this version: an index.html without it is an older one from a cache on the way. */
const MAIN = 'assets/index-D8ot3vfj.js'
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
/** Only a place inside the app. */
const inside = (url) => (/^#\/[\w/-]*$/.test(url) ? url : '#/')
self.addEventListener('push', (event) => {
  let said = {}
  try { said = event.data?.json() ?? {} } catch { /* then without words of its own */ }
  const url = inside(said.url)
  event.waitUntil(Promise.all([
    self.registration.showNotification(said.title || 'Theoriepas', { body: said.body || 'Er is nieuws voor je.', icon: './icon-192.png', badge: './badge.png', tag: said.url || 'nieuws', renotify: true, lang: 'nl', data: { url }, ...(said.act ? { actions: [{ action: 'open', title: said.act }] } : {}) }),
    // With the app open a phone shows it only small, at the top: then the app shows it too (src/news.ts).
    self.clients.matchAll({ type: 'window' }).then((pages) => { for (const page of pages) if (page.visibilityState === 'visible') page.postMessage({ news: { title: said.title || 'Theoriepas', body: said.body || 'Er is nieuws voor je.', act: said.act, url: url.slice(1) } }) }),
  ]))
})
self.addEventListener('notificationclick', (event) => {
  event.notification.close()
  const url = inside(event.notification.data?.url)
  event.waitUntil((async () => {
    const open = (await self.clients.matchAll({ type: 'window', includeUncontrolled: true }))[0]
    if (!open) return self.clients.openWindow(new URL(url, self.registration.scope).href)
    await open.focus()
    open.postMessage({ open: url.slice(1) })
  })())
})
