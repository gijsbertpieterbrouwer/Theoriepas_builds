// The service worker of Theoriepas: the app works without a connection, and a new version comes in one piece. build/pwa.ts fills in the
// list of files and writes it as sw.js. src/updates.ts decides when a new version may take over.
const VERSION = '5584c21035a3'
/** Everything of this version, relative to this file. The names of assets and content hold their version. */
const FILES = ["assets/BattleNewView-CBJ4UtpM.css","assets/BattleNewView-CCodxaQN.js","assets/BattlePlayView-4OGGD49g.css","assets/BattlePlayView-DG-OtLDI.js","assets/BattleView-DoO40qQv.css","assets/BattleView-DsXy1Rgy.js","assets/BattleWorld-CGdnVKme.js","assets/BattleWorld-DLBxf_OW.css","assets/BeginView-COPFjbOQ.js","assets/BeginView-Dd79-9Gy.css","assets/CarefulView-BrbN6SBh.css","assets/CarefulView-Cl7rvKwo.js","assets/ChallengeView-BlOIIay2.css","assets/ChallengeView-DzEAKSmy.js","assets/ClashArt-CFAVAwp9.css","assets/ClashArt-D_LS04rv.js","assets/ConfettiBurst-C80Zy12d.css","assets/ConfettiBurst-CxuSxTmi.js","assets/ConfirmDialog-C0BizFaJ.js","assets/ConfirmDialog-Db-sYqJh.css","assets/CountUp-B5F_x4mi.js","assets/CountUp-CjcC9lP3.css","assets/DailyView-Bw0WBN-0.js","assets/DailyView-DBmDF98N.css","assets/ExamAnswersView-B3y6mLKz.js","assets/ExamAnswersView-BHksb16O.css","assets/ExamDesk-D12kqb7m.css","assets/ExamDesk-Q2_ANlI5.js","assets/ExamResultView-BX-I4xTS.js","assets/ExamResultView-C8Nelo3N.css","assets/ExamRunView-BiLk7S6S.css","assets/ExamRunView-CZ5TvUZ8.js","assets/ExamStartView-BXZh6eTX.js","assets/ExamStartView-Bceq_Uoa.css","assets/ExamTopicsView-BdDWXxbQ.css","assets/ExamTopicsView-CHgCsLTM.js","assets/ExamView-BULaXfvI.css","assets/ExamView-Bre0PUCK.js","assets/FinishParty-ChqDBmw-.js","assets/FinishParty-Do8Q5q51.css","assets/FlowPanel-BdIIuZRP.js","assets/FlowPanel-CetowJ7M.css","assets/FriendInvite.vue_vue_type_script_setup_true_lang-CrmbRLxu.js","assets/FriendView-CBIWMhsR.js","assets/FriendView-MteupaHO.css","assets/FriendsCard-D92DXwyD.js","assets/FriendsCard-DarShXY3.css","assets/FriendsView-CffSjx4U.js","assets/FriendsView-DQkfO_h3.css","assets/GameFoot-CaJtAQeJ.css","assets/GameFoot-KCrcLLbC.js","assets/GameHud-CnNTNrtw.js","assets/GameHud-NJ2Y-iR3.css","assets/LearnView-C8P8EIc3.css","assets/LearnView-D4SphAuV.js","assets/LessonView-D1hUevgn.css","assets/LessonView-ZF4xCxMH.js","assets/LevelBadge-COadzx8L.css","assets/LevelBadge-DcVQVFA0.js","assets/LevelMark-CcCprPMh.js","assets/LevelMark-L4phWJ3A.css","assets/LevelUp-BCNi_xsl.js","assets/LevelUp-c5QcNFgf.css","assets/MessageCard-BwouFiij.js","assets/MessageCard-DiqMu7Gt.css","assets/MistakeCard-C4SZv5U8.css","assets/MistakeCard-qyLrCsxJ.js","assets/ModeIntro-9Vv_eeXo.css","assets/ModeIntro-DmuUiRq8.js","assets/NumbersView-CDBgTQXb.js","assets/NumbersView-CTAoOsJ0.css","assets/OutcomeView-BFdMzP5h.js","assets/OutcomeView-DmeDCShL.css","assets/PageHero-BzkibK-z.css","assets/PageHero-fXzADKB0.js","assets/PageRules-BTVjX5Pp.css","assets/PageRules-BldTAJMj.js","assets/PaidView-U-Z5OZo4.css","assets/PaidView-vFycCnB3.js","assets/PassFormView-H6xvP2EX.css","assets/PassFormView-im5szcYl.js","assets/PassView-C9TQjTu1.js","assets/PassView-M-OoiG8U.css","assets/PayView-BncIUPaU.js","assets/PayView-CbsDNHdi.css","assets/PlayView-BaAwGrAF.css","assets/PlayView-hvRTjaT4.js","assets/PracticeBlock-DclpxHVo.css","assets/PracticeBlock-plU_LS9J.js","assets/PriorityView-D05Jlxa5.js","assets/PriorityView-Du5invFk.css","assets/QuestionClock-CcE2_HWH.js","assets/QuestionClock-CiPzvMgx.css","assets/QuestionRun-Do0Dkmqy.js","assets/QuestionRun-MwuxY93-.css","assets/QuickView--Ak37KTM.js","assets/QuickView-DdQ0WpPg.css","assets/RoadTrack-BkggALt4.js","assets/RoadTrack-DeQrfA4x.css","assets/RuleTag.vue_vue_type_script_setup_true_lang-DUcixqvi.js","assets/ShareButton-CcnFdxzS.js","assets/ShareButton-CpOHoyZv.css","assets/SignsView-CSM29-4p.css","assets/SignsView-yfNmYCK1.js","assets/StarRow-BXjZvM1N.css","assets/StarRow-DZ1GOAF8.js","assets/StickerSheet-CbLiynCp.css","assets/StickerSheet-DeGrcydH.js","assets/StrengthBar-B36M-mTQ.js","assets/StrengthBar-OrmAVe7E.css","assets/StudioView-Cys5wNIW.css","assets/StudioView-RSJz5As4.js","assets/StyleView-CeKPjaMA.css","assets/StyleView-JWWypbEW.js","assets/SurvivalView-BMxEnxPx.css","assets/SurvivalView-BPGw2nML.js","assets/TextCard-Dnm7LCk4.css","assets/TextCard-YWA50STr.js","assets/TheoryView-AOas1IhD.css","assets/TheoryView-hrPnOcYx.js","assets/TopicView-CO8ONM-a.css","assets/TopicView-o7YF4r6D.js","assets/TrophyCase-NP5UqZZF.css","assets/TrophyCase-oi9jNqvQ.js","assets/VehicleIcon-Biht8439.js","assets/VehicleIcon-CPy902nj.css","assets/WalletCard-BJUS3dWG.css","assets/WalletCard-DwQnkjhv.js","assets/WeekRow-BJUo1v7L.js","assets/WeekRow-Dv4FYNSZ.css","assets/clock-CmoMAbXT.css","assets/clock-zLOajvdG.js","assets/decorate-B2YO2d1l.css","assets/decorate-o7Lt5yzY.js","assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2","assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2","assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2","assets/geist-latin-wght-normal-BgDaEnEv.woff2","assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2","assets/index-CCZ8rtHL.css","assets/index-DxmtJPc-.js","assets/invite-picture-Chocp5KE.js","assets/lesson-scenes-Dsox9UxJ.js","assets/party-CeOtb6Mi.css","assets/party-rUBvemtQ.js","assets/pass-3d-CLQ63pJZ.js","assets/pass-size-kZCubYIX.js","assets/result-CrBiLLuV.js","assets/round-DFj33NTR.js","assets/scores-CYUDgk3z.js","assets/time-D813AEaA.js","badge.png","content/auto.f891042f6a.json","content/motor.79a3892ae4.json","content/scooter.bd602479e0.json","icon-192.png","icon-512.png","icon-apple.png","icon-rond.png","icon.svg","manifest.webmanifest"]
/** The script that belongs to this version: an index.html without it is an older one from a cache on the way. */
const MAIN = 'assets/index-DxmtJPc-.js'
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
