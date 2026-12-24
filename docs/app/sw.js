// The service worker of Theoriepas: the app works without a connection, and a new version comes in one piece. build/pwa.ts fills in the
// list of files and writes it as sw.js. src/updates.ts decides when a new version may take over.
const VERSION = 'e53b21a340c3'
/** Everything of this version, relative to this file. The names of assets and content hold their version. */
const FILES = ["assets/BattleNewView-CBJ4UtpM.css","assets/BattleNewView-DILJQZpI.js","assets/BattlePlayView-4OGGD49g.css","assets/BattlePlayView-CCFJG3Vf.js","assets/BattleView-Diexrt58.js","assets/BattleView-DoO40qQv.css","assets/BattleWorld-DLBxf_OW.css","assets/BattleWorld-Djo90xzh.js","assets/BeginView-Bi73hTrw.js","assets/BeginView-Dd79-9Gy.css","assets/CarefulView-BrbN6SBh.css","assets/CarefulView-CSBW9vMY.js","assets/ChallengeView-BlOIIay2.css","assets/ChallengeView-CohJaI4y.js","assets/ClashArt-CFAVAwp9.css","assets/ClashArt-DUcddYVS.js","assets/ConfettiBurst-4cqUyyIH.js","assets/ConfettiBurst-C80Zy12d.css","assets/ConfirmDialog-DQXIoZ4W.js","assets/ConfirmDialog-Db-sYqJh.css","assets/CountUp-BEK5yFRP.js","assets/CountUp-CjcC9lP3.css","assets/DailyView-C2wHvtLT.js","assets/DailyView-DBmDF98N.css","assets/ExamAnswersView-BHksb16O.css","assets/ExamAnswersView-D1k6_11x.js","assets/ExamDesk-D0_4P4p_.js","assets/ExamDesk-D12kqb7m.css","assets/ExamResultView-C8Nelo3N.css","assets/ExamResultView-DdCiyBlz.js","assets/ExamRunView-BiLk7S6S.css","assets/ExamRunView-Cjs83COf.js","assets/ExamStartView-Bceq_Uoa.css","assets/ExamStartView-CzlnKykU.js","assets/ExamTopicsView-BdDWXxbQ.css","assets/ExamTopicsView-COjIvoru.js","assets/ExamView-C84_DQrD.css","assets/ExamView-CtcGslj1.js","assets/FinishParty-B63rbtCK.js","assets/FinishParty-Do8Q5q51.css","assets/FlowPanel-CetowJ7M.css","assets/FlowPanel-CfxItN10.js","assets/FriendInvite.vue_vue_type_script_setup_true_lang-DM_lFpuR.js","assets/FriendView-BNICC5tI.js","assets/FriendView-MteupaHO.css","assets/FriendsCard-D9YntRfF.js","assets/FriendsCard-DarShXY3.css","assets/FriendsView-BHgmaeJf.js","assets/FriendsView-DuPZniKk.css","assets/GameFoot-CaJtAQeJ.css","assets/GameFoot-MX45J4Kp.js","assets/GameHud-NJ2Y-iR3.css","assets/GameHud-vlVdkMHP.js","assets/LearnView-C8P8EIc3.css","assets/LearnView-DlCnU9yD.js","assets/LessonView-D1hUevgn.css","assets/LessonView-D2oqiVr_.js","assets/LevelBadge-BYneyWrF.js","assets/LevelBadge-COadzx8L.css","assets/LevelMark-CO5GmbCB.js","assets/LevelMark-L4phWJ3A.css","assets/LevelUp-CUTD3SPu.js","assets/LevelUp-c5QcNFgf.css","assets/MessageCard-CXsVDyeL.js","assets/MessageCard-DpM69faV.css","assets/MistakeCard-C4SZv5U8.css","assets/MistakeCard-DoyYqNC5.js","assets/ModeIntro-9Vv_eeXo.css","assets/ModeIntro-DW0_d8PB.js","assets/NumbersView-CTAoOsJ0.css","assets/NumbersView-CbV0p53T.js","assets/OutcomeView-DmeDCShL.css","assets/OutcomeView-Dy0q_sYW.js","assets/PageHero-BzkibK-z.css","assets/PageHero-D6uBbBa_.js","assets/PageRules-BTVjX5Pp.css","assets/PageRules-nsYQjGri.js","assets/PaidView-Sqoi6YHO.js","assets/PaidView-U-Z5OZo4.css","assets/PassFormView-CSUbdq9C.js","assets/PassFormView-H6xvP2EX.css","assets/PassView-KBs9riEf.js","assets/PassView-M-OoiG8U.css","assets/PayView-CbsDNHdi.css","assets/PayView-Cr2Vf2HF.js","assets/PlayView-BaAwGrAF.css","assets/PlayView-CK800A-5.js","assets/PracticeBlock-DclpxHVo.css","assets/PracticeBlock-ZtbcMUkV.js","assets/PriorityView-CDbV4q-0.js","assets/PriorityView-Du5invFk.css","assets/QuestionClock-CiPzvMgx.css","assets/QuestionClock-DDBjiChe.js","assets/QuestionRun-MwuxY93-.css","assets/QuestionRun-lDkR-Hrc.js","assets/QuickView-DCiu-oPA.js","assets/QuickView-DdQ0WpPg.css","assets/RoadTrack-DdE79uFB.js","assets/RoadTrack-DeQrfA4x.css","assets/RuleTag.vue_vue_type_script_setup_true_lang-g9ZDCTHn.js","assets/ShareButton-BoVQ5mhW.js","assets/ShareButton-CpOHoyZv.css","assets/SignsView-COoBhLcM.js","assets/SignsView-CSM29-4p.css","assets/StarRow-BXjZvM1N.css","assets/StarRow-QLdDXXLA.js","assets/StickerSheet-CQ7dIUlZ.js","assets/StickerSheet-CbLiynCp.css","assets/StrengthBar-DxekpEqF.js","assets/StrengthBar-OrmAVe7E.css","assets/StudioView-BEqpP6_w.js","assets/StudioView-Cys5wNIW.css","assets/StyleView-CeKPjaMA.css","assets/StyleView-YSdiPXmM.js","assets/SurvivalView-BMxEnxPx.css","assets/SurvivalView-D6KnbwIE.js","assets/TextCard-Dnm7LCk4.css","assets/TextCard-yG5aZrkb.js","assets/TheoryView-AOas1IhD.css","assets/TheoryView-BR-ZzX8_.js","assets/TopicView-BWwbTIlR.js","assets/TopicView-CO8ONM-a.css","assets/TrophyCase-CEzhQ6Qf.js","assets/TrophyCase-NP5UqZZF.css","assets/VehicleIcon-B3R3KqvI.js","assets/VehicleIcon-CPy902nj.css","assets/WalletCard-BJUS3dWG.css","assets/WalletCard-QzfG2etM.js","assets/WeekRow-DVy4Zq1M.js","assets/WeekRow-Dv4FYNSZ.css","assets/clock-Bw_A5xCk.js","assets/clock-CmoMAbXT.css","assets/decorate-B2YO2d1l.css","assets/decorate-CleL9ZXi.js","assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2","assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2","assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2","assets/geist-latin-wght-normal-BgDaEnEv.woff2","assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2","assets/index-BnOZtfiw.js","assets/index-jpcF14nw.css","assets/invite-picture-BYWuY1gq.js","assets/lesson-scenes-Bgc9SzMv.js","assets/party-C0QE1qPm.js","assets/party-CeOtb6Mi.css","assets/pass-3d-Dv9oEMml.js","assets/pass-size-kZCubYIX.js","assets/result-C2TMxTxs.js","assets/round-DwxiR9Li.js","assets/scores-CYUDgk3z.js","assets/time-D813AEaA.js","badge.png","content/auto.f891042f6a.json","content/motor.79a3892ae4.json","content/scooter.bd602479e0.json","icon-192.png","icon-512.png","icon-apple.png","icon-rond.png","icon.svg","manifest.webmanifest"]
/** The script that belongs to this version: an index.html without it is an older one from a cache on the way. */
const MAIN = 'assets/index-BnOZtfiw.js'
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
