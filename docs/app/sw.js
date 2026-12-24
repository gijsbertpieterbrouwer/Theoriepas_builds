// The service worker of Theoriepas: the app works without a connection, and a new version comes in one piece. build/pwa.ts fills in the
// list of files and writes it as sw.js. src/updates.ts decides when a new version may take over.
const VERSION = 'bc1ac1728d8c'
/** Everything of this version, relative to this file. The names of assets and content hold their version. */
const FILES = ["assets/BattleNewView-CBJ4UtpM.css","assets/BattleNewView-CBL_WV56.js","assets/BattlePlayView-4OGGD49g.css","assets/BattlePlayView-B-kV42BA.js","assets/BattleView-De1_Rl-L.js","assets/BattleView-DoO40qQv.css","assets/BattleWorld-D26-ScXP.js","assets/BattleWorld-DLBxf_OW.css","assets/BeginView-BKQkHFJ6.js","assets/BeginView-Dd79-9Gy.css","assets/CarefulView-BrbN6SBh.css","assets/CarefulView-_fpeLjZY.js","assets/ChallengeView-BlOIIay2.css","assets/ChallengeView-DA1Ngoyr.js","assets/ClashArt-CFAVAwp9.css","assets/ClashArt-CoJEqNLW.js","assets/ConfettiBurst-C80Zy12d.css","assets/ConfettiBurst-fzzXuqqK.js","assets/ConfirmDialog-BmzHUudK.js","assets/ConfirmDialog-Db-sYqJh.css","assets/CountUp-CjcC9lP3.css","assets/CountUp-DLmyQaKH.js","assets/DailyView-DBmDF98N.css","assets/DailyView-DO2UkrnV.js","assets/ExamAnswersView-BHksb16O.css","assets/ExamAnswersView-CbNkTtlx.js","assets/ExamDesk-COU7S6Pg.js","assets/ExamDesk-D12kqb7m.css","assets/ExamResultView-C8Nelo3N.css","assets/ExamResultView-DvtKq_Or.js","assets/ExamRunView-BiLk7S6S.css","assets/ExamRunView-C3iqIEqU.js","assets/ExamStartView-Bceq_Uoa.css","assets/ExamStartView-DcGwUok7.js","assets/ExamTopicsView-BZVfUrPE.js","assets/ExamTopicsView-BdDWXxbQ.css","assets/ExamView-7-Tg-YhI.js","assets/ExamView-BULaXfvI.css","assets/FinishParty-CnYqcosO.js","assets/FinishParty-Do8Q5q51.css","assets/FlowPanel-CRyKwE_s.js","assets/FlowPanel-CetowJ7M.css","assets/FriendInvite.vue_vue_type_script_setup_true_lang-BkZ9fbi1.js","assets/FriendView-DajFdf1n.js","assets/FriendView-MteupaHO.css","assets/FriendsCard-BjzZpbXJ.js","assets/FriendsCard-DarShXY3.css","assets/FriendsView-BtHJ5xUQ.js","assets/FriendsView-DQkfO_h3.css","assets/GameFoot-CGHx--OE.js","assets/GameFoot-CaJtAQeJ.css","assets/GameHud-CO6NzWI8.js","assets/GameHud-NJ2Y-iR3.css","assets/LearnView-C8P8EIc3.css","assets/LearnView-CEALY7bb.js","assets/LessonView-9e5Hfvj6.js","assets/LessonView-D1hUevgn.css","assets/LevelBadge-BOMzvhyg.js","assets/LevelBadge-COadzx8L.css","assets/LevelMark-CMOr9eqC.js","assets/LevelMark-L4phWJ3A.css","assets/LevelUp-Dn0Tjz-C.js","assets/LevelUp-c5QcNFgf.css","assets/MessageCard-DWEySNNI.js","assets/MessageCard-DiqMu7Gt.css","assets/MistakeCard-C4SZv5U8.css","assets/MistakeCard-D6HEwhqZ.js","assets/ModeIntro-9Vv_eeXo.css","assets/ModeIntro-Bxt-Oevm.js","assets/NumbersView-CTAoOsJ0.css","assets/NumbersView-Ky7H-362.js","assets/OutcomeView-B9sq4nFD.js","assets/OutcomeView-DmeDCShL.css","assets/PageHero-BzkibK-z.css","assets/PageHero-CLYp__r1.js","assets/PageRules-BTVjX5Pp.css","assets/PageRules-DNbnYFpR.js","assets/PaidView-D5Ex6OwH.js","assets/PaidView-U-Z5OZo4.css","assets/PassFormView-BEnHbJA9.js","assets/PassFormView-H6xvP2EX.css","assets/PassView-8DcaQG6N.css","assets/PassView-Z2Qc8le0.js","assets/PayView-CbsDNHdi.css","assets/PayView-DtGvni59.js","assets/PlayView-BaAwGrAF.css","assets/PlayView-Bmgik3PS.js","assets/PracticeBlock--NiZEexM.js","assets/PracticeBlock-DclpxHVo.css","assets/PriorityView-Du5invFk.css","assets/PriorityView-GpKp1JhU.js","assets/QuestionClock-C9pLUv-w.js","assets/QuestionClock-CiPzvMgx.css","assets/QuestionRun-CAa4ot-A.js","assets/QuestionRun-MwuxY93-.css","assets/QuickView-BQAO6-7i.js","assets/QuickView-DdQ0WpPg.css","assets/RoadTrack-D3E7_d9p.js","assets/RoadTrack-DeQrfA4x.css","assets/RuleTag.vue_vue_type_script_setup_true_lang-z8OmY86h.js","assets/ShareButton-CpOHoyZv.css","assets/ShareButton-lpuEMJD6.js","assets/SignsView-CSM29-4p.css","assets/SignsView-_JZsiUnk.js","assets/StarRow-BXjZvM1N.css","assets/StarRow-E3qW6GTN.js","assets/StickerSheet-BUS6L4EA.js","assets/StickerSheet-CbLiynCp.css","assets/StrengthBar-D3eUHF8s.js","assets/StrengthBar-OrmAVe7E.css","assets/StudioView-Cys5wNIW.css","assets/StudioView-wU-W155w.js","assets/StyleView-CGIp_RJ0.js","assets/StyleView-CeKPjaMA.css","assets/SurvivalView-BMxEnxPx.css","assets/SurvivalView-DwcVAYPS.js","assets/TextCard-CRVF13g7.js","assets/TextCard-Dnm7LCk4.css","assets/TheoryView-AOas1IhD.css","assets/TheoryView-CzOWp2g0.js","assets/TopicView-CO8ONM-a.css","assets/TopicView-CguR9eGc.js","assets/TrophyCase-NP5UqZZF.css","assets/TrophyCase-VyTE1-K8.js","assets/VehicleIcon-COAS2Cd1.js","assets/VehicleIcon-CPy902nj.css","assets/WalletCard-BJUS3dWG.css","assets/WalletCard-C_9DZ_Dr.js","assets/WeekRow-BJiJHvjP.js","assets/WeekRow-Dv4FYNSZ.css","assets/clock-CmoMAbXT.css","assets/clock-DUSEwGKZ.js","assets/decorate-B2YO2d1l.css","assets/decorate-rGtamN-f.js","assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2","assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2","assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2","assets/geist-latin-wght-normal-BgDaEnEv.woff2","assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2","assets/index-CCZ8rtHL.css","assets/index-FqJmy4Y5.js","assets/invite-picture-CdlANCsE.js","assets/lesson-scenes-D7y9-Hbp.js","assets/party-CeOtb6Mi.css","assets/party-DhLMCDFU.js","assets/pass-3d-BKiQwldr.js","assets/pass-size-kZCubYIX.js","assets/result-DKrr48Fc.js","assets/round-CuPW3Sgy.js","assets/scores-CYUDgk3z.js","assets/time-D813AEaA.js","badge.png","content/auto.f891042f6a.json","content/motor.79a3892ae4.json","content/scooter.bd602479e0.json","icon-192.png","icon-512.png","icon-apple.png","icon-rond.png","icon.svg","manifest.webmanifest"]
/** The script that belongs to this version: an index.html without it is an older one from a cache on the way. */
const MAIN = 'assets/index-FqJmy4Y5.js'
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
