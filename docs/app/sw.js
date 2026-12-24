// The service worker of Theoriepas: the app works without a connection, and a new version comes in one piece. build/pwa.ts fills in the
// list of files and writes it as sw.js. src/updates.ts decides when a new version may take over.
const VERSION = '240cacaff173'
/** Everything of this version, relative to this file. The names of assets and content hold their version. */
const FILES = ["assets/BattleNewView-BPo2kKl2.css","assets/BattleNewView-DxJJFY9r.js","assets/BattlePlayView-4vV07kae.js","assets/BattleView-C-TZcKVF.css","assets/BattleView-vrNNAbFl.js","assets/BeginView-6qNoqX5B.js","assets/BeginView-Dd79-9Gy.css","assets/CarefulView-BrbN6SBh.css","assets/CarefulView-Cg7bVOZG.js","assets/ChallengeView-BlOIIay2.css","assets/ChallengeView-DiyO06Eg.js","assets/ConfettiBurst-By4khqPC.js","assets/ConfettiBurst-C80Zy12d.css","assets/ConfirmDialog-Db-sYqJh.css","assets/ConfirmDialog-DzwCxxxC.js","assets/CountUp-CjcC9lP3.css","assets/CountUp-b_KK7hu2.js","assets/DailyView-BEjSZu_f.js","assets/DailyView-DBmDF98N.css","assets/ExamAnswersView-BHksb16O.css","assets/ExamAnswersView-Btb8GJoP.js","assets/ExamDesk-BZF8HDoT.js","assets/ExamDesk-D12kqb7m.css","assets/ExamResultView-1kW431XB.js","assets/ExamResultView-C8Nelo3N.css","assets/ExamRunView-BN8ccaAi.js","assets/ExamRunView-BiLk7S6S.css","assets/ExamStartView-Bceq_Uoa.css","assets/ExamStartView-GxQo1-EE.js","assets/ExamTopicsView-BdDWXxbQ.css","assets/ExamTopicsView-ByAiGZNk.js","assets/ExamView-BULaXfvI.css","assets/ExamView-DlDV5Qmx.js","assets/FinishParty-DWJXZPdu.js","assets/FinishParty-Do8Q5q51.css","assets/FlowPanel-CetowJ7M.css","assets/FlowPanel-DJ7wsMfK.js","assets/FriendsCard-C5bl5yvR.css","assets/FriendsCard-oTccHzWr.js","assets/FriendsView-Bh43gQcK.css","assets/FriendsView-DVb7dUKO.js","assets/GameFoot-CaJtAQeJ.css","assets/GameFoot-DoU7YviD.js","assets/GameHud-BQmY8e_d.js","assets/GameHud-NJ2Y-iR3.css","assets/LearnView-5jR56FD0.js","assets/LearnView-C8P8EIc3.css","assets/LessonView-BktHGKtU.js","assets/LessonView-Br9Xub8m.css","assets/LevelBadge-COadzx8L.css","assets/LevelBadge-Q3ckYjXY.js","assets/LevelMark-DOZiBoUZ.js","assets/LevelMark-L4phWJ3A.css","assets/LevelUp-DcD1DvPi.js","assets/LevelUp-c5QcNFgf.css","assets/MessageCard-BMQ50Bus.css","assets/MessageCard-Crrzbx6k.js","assets/MistakeCard-C4SZv5U8.css","assets/MistakeCard-nCWgN21e.js","assets/ModeIntro-9Vv_eeXo.css","assets/ModeIntro-eY-CDUU-.js","assets/NumbersView-D0qwG1aw.css","assets/NumbersView-Dc0ye4jo.js","assets/OutcomeView-CY7s3nrH.js","assets/OutcomeView-DmeDCShL.css","assets/PageHero-BD1Z5hex.js","assets/PageHero-BzkibK-z.css","assets/PageRules-BTVjX5Pp.css","assets/PageRules-BdOSxxlr.js","assets/PaidView-Cjwg7Pvm.js","assets/PaidView-U-Z5OZo4.css","assets/PassFormView-7yKhDm55.js","assets/PassFormView-H6xvP2EX.css","assets/PassView-CXkLzbqy.js","assets/PassView-D6BrWMma.css","assets/PayView-C-qwJM-i.js","assets/PayView-CbsDNHdi.css","assets/PlayView-BaAwGrAF.css","assets/PlayView-D4BLbD8K.js","assets/PracticeBlock-DUWPz0Qq.js","assets/PracticeBlock-DclpxHVo.css","assets/PriorityView-B89HWPpe.js","assets/PriorityView-DGhiIwDf.css","assets/QuestionClock-2eKK670N.js","assets/QuestionClock-CiPzvMgx.css","assets/QuestionRun-BniGAhNR.css","assets/QuestionRun-Ch679KnT.js","assets/QuickView-BG63vj69.js","assets/QuickView-DdQ0WpPg.css","assets/RoadTrack-ChsppSGc.js","assets/RoadTrack-DeQrfA4x.css","assets/RuleTag.vue_vue_type_script_setup_true_lang-B-0jGDa4.js","assets/ShareButton-CpOHoyZv.css","assets/ShareButton-KDIpSioM.js","assets/SignsView-CUSOduOc.js","assets/SignsView-Cw-LiEFu.css","assets/StarRow-BLEggkzy.js","assets/StarRow-BXjZvM1N.css","assets/StrengthBar-OrmAVe7E.css","assets/StrengthBar-hsh37GR4.js","assets/StudioView-DO_VdESP.js","assets/StudioView-tiUo6kzV.css","assets/StyleView-CeKPjaMA.css","assets/StyleView-DuS57wkf.js","assets/SurvivalView-BMxEnxPx.css","assets/SurvivalView-DD7PJ9w5.js","assets/TextCard-Dnm7LCk4.css","assets/TextCard-DpLab1c9.js","assets/TheoryView-AOas1IhD.css","assets/TheoryView-DGYzsIB2.js","assets/TopicView-CO8ONM-a.css","assets/TopicView-IRzd-J0L.js","assets/TrophyCase-NP5UqZZF.css","assets/TrophyCase-o6yC5Ij4.js","assets/VehicleIcon-CHjAWIzw.js","assets/VehicleIcon-CPy902nj.css","assets/WalletCard-BJUS3dWG.css","assets/WalletCard-DPDSTQFL.js","assets/WeekRow-Dv4FYNSZ.css","assets/WeekRow-piqiW30h.js","assets/clock-CmoMAbXT.css","assets/clock-T2xj1I5l.js","assets/decorate-CZH0o77m.js","assets/decorate-JUtjnN_u.css","assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2","assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2","assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2","assets/geist-latin-wght-normal-BgDaEnEv.woff2","assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2","assets/index-3C5yHtoO.js","assets/index-BHt2HLq2.css","assets/invite-picture-Vbi7uChU.js","assets/lesson-scenes-BboZKsew.js","assets/party-CeOtb6Mi.css","assets/party-DRIdZE5E.js","assets/pass-3d-C8bEytu0.js","assets/pass-size-kZCubYIX.js","assets/result-b7wVmF_p.js","assets/round-BKl7TO9j.js","assets/scores-CYUDgk3z.js","assets/time-D813AEaA.js","badge.png","content/auto.f891042f6a.json","content/motor.79a3892ae4.json","content/scooter.bd602479e0.json","icon-192.png","icon-512.png","icon-apple.png","icon-rond.png","icon.svg","manifest.webmanifest"]
/** The script that belongs to this version: an index.html without it is an older one from a cache on the way. */
const MAIN = 'assets/index-3C5yHtoO.js'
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

// --- A message from the Worker (cloud/scores/push.js): { title, body, url }
self.addEventListener('push', (event) => {
  let said = {}
  try { said = event.data?.json() ?? {} } catch { /* then without words of its own */ }
  event.waitUntil(self.registration.showNotification(said.title || 'Theoriepas', { body: said.body || 'Er is nieuws voor je.', icon: './icon-192.png', badge: './badge.png', tag: said.url || 'nieuws', lang: 'nl', data: { url: said.url || '#/' } }))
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
