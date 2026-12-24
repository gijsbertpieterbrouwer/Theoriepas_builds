// The service worker of Theoriepas: the app works without a connection, and a new version comes in one piece. build/pwa.ts fills in the
// list of files and writes it as sw.js. src/updates.ts decides when a new version may take over.
const VERSION = '093c7d13c17b'
/** Everything of this version, relative to this file. The names of assets and content hold their version. */
const FILES = ["assets/BattleNewView-BcVHVJHk.js","assets/BattleNewView-CBJ4UtpM.css","assets/BattlePlayView-4OGGD49g.css","assets/BattlePlayView-DUBwzB0E.js","assets/BattleView-DiVYymxF.js","assets/BattleView-DoO40qQv.css","assets/BattleWorld-DLBxf_OW.css","assets/BattleWorld-DwS6dHFv.js","assets/BeginView-BNIJpZJM.js","assets/BeginView-Dd79-9Gy.css","assets/CarefulView-BrbN6SBh.css","assets/CarefulView-DYtbn9Up.js","assets/ChallengeView-BlOIIay2.css","assets/ChallengeView-DK8CLCaU.js","assets/ClashArt-B0nQp2jZ.js","assets/ClashArt-CFAVAwp9.css","assets/ConfettiBurst-C80Zy12d.css","assets/ConfettiBurst-Dy7Jm1ad.js","assets/ConfirmDialog-BPzWTFoO.js","assets/ConfirmDialog-Db-sYqJh.css","assets/CountUp-B2XxSbrH.js","assets/CountUp-CjcC9lP3.css","assets/DailyView-DBmDF98N.css","assets/DailyView-hwD477qQ.js","assets/ExamAnswersView-BHksb16O.css","assets/ExamAnswersView-DFCp4XKS.js","assets/ExamDesk-ChEJlR_I.js","assets/ExamDesk-D12kqb7m.css","assets/ExamResultView-BYGzWNwu.js","assets/ExamResultView-C8Nelo3N.css","assets/ExamRunView-BiLk7S6S.css","assets/ExamRunView-Cidxea_8.js","assets/ExamStartView-Bceq_Uoa.css","assets/ExamStartView-KZN3BNNH.js","assets/ExamTopicsView-BdDWXxbQ.css","assets/ExamTopicsView-BhshkU-L.js","assets/ExamView-1k4QVKi0.js","assets/ExamView-BULaXfvI.css","assets/FinishParty-CxYOHFF1.js","assets/FinishParty-Do8Q5q51.css","assets/FlowPanel-CetowJ7M.css","assets/FlowPanel-DF7I5ahB.js","assets/FriendInvite.vue_vue_type_script_setup_true_lang-C1FxhuQQ.js","assets/FriendView-MmILsSKw.js","assets/FriendView-MteupaHO.css","assets/FriendsCard-DarShXY3.css","assets/FriendsCard-Db3-jQAz.js","assets/FriendsView-5CKrxp9Q.js","assets/FriendsView-CGJOVN1T.css","assets/GameFoot-CaJtAQeJ.css","assets/GameFoot-qMQmVmp0.js","assets/GameHud-C1rcmveV.js","assets/GameHud-NJ2Y-iR3.css","assets/LearnView-C8P8EIc3.css","assets/LearnView-CgH63LVI.js","assets/LessonView-BnHarrNz.js","assets/LessonView-D1hUevgn.css","assets/LevelBadge-C5DQTnsi.js","assets/LevelBadge-COadzx8L.css","assets/LevelMark-BNuXdjMt.js","assets/LevelMark-L4phWJ3A.css","assets/LevelUp-DZ_IVMdz.js","assets/LevelUp-c5QcNFgf.css","assets/MessageCard-DC1Sij8d.js","assets/MessageCard-DpM69faV.css","assets/MistakeCard-C4SZv5U8.css","assets/MistakeCard-CPKTzMRv.js","assets/ModeIntro-9Vv_eeXo.css","assets/ModeIntro-BmhZBlFo.js","assets/NumbersView-BVfDJg-z.js","assets/NumbersView-CTAoOsJ0.css","assets/OutcomeView-DmZ5vcm-.js","assets/OutcomeView-DmeDCShL.css","assets/PageHero-BzkibK-z.css","assets/PageHero-C5z9BWP0.js","assets/PageRules-BTVjX5Pp.css","assets/PageRules-D8MSOAqe.js","assets/PaidView-DBQe2VGO.js","assets/PaidView-U-Z5OZo4.css","assets/PassFormView-DUGVFosq.js","assets/PassFormView-H6xvP2EX.css","assets/PassView-Bqij8jYl.js","assets/PassView-M-OoiG8U.css","assets/PayView-CbsDNHdi.css","assets/PayView-o0Ep5DO6.js","assets/PlayView-BaAwGrAF.css","assets/PlayView-CqSF93b0.js","assets/PracticeBlock-DclpxHVo.css","assets/PracticeBlock-XFISlhB6.js","assets/PriorityView-BHkPI_lV.js","assets/PriorityView-Du5invFk.css","assets/QuestionClock-CiPzvMgx.css","assets/QuestionClock-D-rierEF.js","assets/QuestionRun-B3snxOqJ.js","assets/QuestionRun-MwuxY93-.css","assets/QuickView-4YnxU8-Y.js","assets/QuickView-DdQ0WpPg.css","assets/RoadTrack-Ca4OIIfc.js","assets/RoadTrack-DeQrfA4x.css","assets/RuleTag.vue_vue_type_script_setup_true_lang-CKsl_-Gp.js","assets/ShareButton-CpOHoyZv.css","assets/ShareButton-un8pwZEy.js","assets/SignsView-CSM29-4p.css","assets/SignsView-DVVbn_2V.js","assets/StarRow-BXjZvM1N.css","assets/StarRow-CA8r6TnL.js","assets/StickerSheet-CbLiynCp.css","assets/StickerSheet-CreJpbCD.js","assets/StrengthBar-OrmAVe7E.css","assets/StrengthBar-zivzo1lY.js","assets/StudioView-CVYp17ex.js","assets/StudioView-Cys5wNIW.css","assets/StyleView-C80tL52C.js","assets/StyleView-CeKPjaMA.css","assets/SurvivalView-BMxEnxPx.css","assets/SurvivalView-CR-s0icR.js","assets/TextCard-CqZVSpg0.js","assets/TextCard-Dnm7LCk4.css","assets/TheoryView-AOas1IhD.css","assets/TheoryView-BBdOZx5E.js","assets/TopicView-CO8ONM-a.css","assets/TopicView-FRbeb3mW.js","assets/TrophyCase-DzW4YSEC.js","assets/TrophyCase-NP5UqZZF.css","assets/VehicleIcon-CPy902nj.css","assets/VehicleIcon-y_xCpDjp.js","assets/WalletCard-BJUS3dWG.css","assets/WalletCard-DDQzaR2r.js","assets/WeekRow-C9iDcTns.js","assets/WeekRow-Dv4FYNSZ.css","assets/clock-CmoMAbXT.css","assets/clock-DSG0pGyM.js","assets/decorate-B2YO2d1l.css","assets/decorate-Cc_JzVQh.js","assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2","assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2","assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2","assets/geist-latin-wght-normal-BgDaEnEv.woff2","assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2","assets/index-CWEfBD0d.js","assets/index-cj-K_9Je.css","assets/invite-picture-GH_Cv5YK.js","assets/lesson-scenes-i6MgJTTG.js","assets/party-CeOtb6Mi.css","assets/party-D1PdxKGf.js","assets/pass-3d-B28PpOig.js","assets/pass-size-kZCubYIX.js","assets/result-DbhLGEmA.js","assets/round-B5jzalpj.js","assets/scores-CYUDgk3z.js","assets/time-D813AEaA.js","badge.png","content/auto.f891042f6a.json","content/motor.79a3892ae4.json","content/scooter.bd602479e0.json","icon-192.png","icon-512.png","icon-apple.png","icon-rond.png","icon.svg","manifest.webmanifest"]
/** The script that belongs to this version: an index.html without it is an older one from a cache on the way. */
const MAIN = 'assets/index-CWEfBD0d.js'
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
