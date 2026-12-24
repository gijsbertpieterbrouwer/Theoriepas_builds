// The service worker of Theoriepas: the app works without a connection, and a new version comes in one piece. build/pwa.ts fills in the
// list of files and writes it as sw.js. src/updates.ts decides when a new version may take over.
const VERSION = '6e236bac7824'
/** Everything of this version, relative to this file. The names of assets and content hold their version. */
const FILES = ["assets/BattleNewView-DVBdEYRu.css","assets/BattleNewView-w3h6jlkv.js","assets/BattlePlayView-CGuy3nUg.js","assets/BattleView-CMXiIBxX.js","assets/BattleView-zJuTW_vW.css","assets/BeginView-BiwReAsG.js","assets/BeginView-Dd79-9Gy.css","assets/CarefulView-8HK29irC.js","assets/CarefulView-BrbN6SBh.css","assets/ChallengeView-BlOIIay2.css","assets/ChallengeView-C_4wbuaw.js","assets/ConfettiBurst-C80Zy12d.css","assets/ConfettiBurst-wuEX_DEO.js","assets/ConfirmDialog-B-jvUKMi.js","assets/ConfirmDialog-Db-sYqJh.css","assets/CountUp-CjcC9lP3.css","assets/CountUp-qPonRb8k.js","assets/DailyView-B_lLNjZ_.js","assets/DailyView-DBmDF98N.css","assets/ExamAnswersView-BBmnTq-8.js","assets/ExamAnswersView-BHksb16O.css","assets/ExamDesk-D12kqb7m.css","assets/ExamDesk-D6Rgu4mg.js","assets/ExamResultView-BBCLUb11.js","assets/ExamResultView-C8Nelo3N.css","assets/ExamRunView-BiLk7S6S.css","assets/ExamRunView-DiRtvLL8.js","assets/ExamStartView-Bceq_Uoa.css","assets/ExamStartView-MwAua9-I.js","assets/ExamTopicsView-BdDWXxbQ.css","assets/ExamTopicsView-D1i997oF.js","assets/ExamView-B3hyqsW_.css","assets/ExamView-DAbu9Ety.js","assets/FinishParty-CxPZVGRo.js","assets/FinishParty-Do8Q5q51.css","assets/FlowPanel-C5CFqAcZ.js","assets/FlowPanel-CetowJ7M.css","assets/FriendsCard-C5bl5yvR.css","assets/FriendsCard-DC-QmiZs.js","assets/FriendsView-Co5aXLc3.css","assets/FriendsView-DgSDYq8k.js","assets/GameFoot-BpUsXfa3.js","assets/GameFoot-CaJtAQeJ.css","assets/GameHud-BPfNIwsK.js","assets/GameHud-NJ2Y-iR3.css","assets/LearnView-C8P8EIc3.css","assets/LearnView-Ce5HHr89.js","assets/LessonView-Br9Xub8m.css","assets/LessonView-FWmj54F9.js","assets/LevelBadge-C1iZ9tqp.js","assets/LevelBadge-COadzx8L.css","assets/LevelMark-JgYRbp9v.js","assets/LevelMark-L4phWJ3A.css","assets/LevelUp-XqhK2BVk.js","assets/LevelUp-c5QcNFgf.css","assets/MessageCard-ORMgbSWG.css","assets/MessageCard-ti8zh0q4.js","assets/MistakeCard-C4SZv5U8.css","assets/MistakeCard-aAaxcNdt.js","assets/ModeIntro-9Vv_eeXo.css","assets/ModeIntro-dkLVDG9z.js","assets/NumbersView-D0qwG1aw.css","assets/NumbersView-iQlHP5MF.js","assets/OutcomeView-BUVblPzJ.js","assets/OutcomeView-DmeDCShL.css","assets/PageHero-B5vlDPr9.js","assets/PageHero-BzkibK-z.css","assets/PageRules-BTVjX5Pp.css","assets/PageRules-DzuniZq9.js","assets/PaidView-3-m_rZDd.js","assets/PaidView-U-Z5OZo4.css","assets/PassFormView-DIKxu_8Z.js","assets/PassFormView-H6xvP2EX.css","assets/PassView-3bQNgdFU.css","assets/PassView-CFHe7_LS.js","assets/PayView-CbsDNHdi.css","assets/PayView-po2MzYEN.js","assets/PlayView-BaAwGrAF.css","assets/PlayView-p5DxjQWp.js","assets/PracticeBlock-7zflvR52.js","assets/PracticeBlock-DclpxHVo.css","assets/PriorityView-DGhiIwDf.css","assets/PriorityView-DtChsNMZ.js","assets/QuestionClock-CiPzvMgx.css","assets/QuestionClock-rWT1FtQV.js","assets/QuestionRun-BniGAhNR.css","assets/QuestionRun-Bv99o2Lo.js","assets/QuickView-Cvc-poFx.js","assets/QuickView-DdQ0WpPg.css","assets/RoadTrack-BGLkq08M.js","assets/RoadTrack-DeQrfA4x.css","assets/RuleTag.vue_vue_type_script_setup_true_lang-CVmm83hB.js","assets/ShareButton-CIwXRayq.js","assets/ShareButton-JTU739g_.css","assets/SignsView-CaCTbczG.js","assets/SignsView-Cw-LiEFu.css","assets/StarRow-B5ARniCg.js","assets/StarRow-BXjZvM1N.css","assets/StrengthBar-B9Fm782q.js","assets/StrengthBar-OrmAVe7E.css","assets/StudioView-DfNS4nwg.js","assets/StudioView-UO1cbG9P.css","assets/StyleView-CeKPjaMA.css","assets/StyleView-DVrO7u6E.js","assets/SurvivalView-BMxEnxPx.css","assets/SurvivalView-BrD-DbkX.js","assets/TextCard-Dnm7LCk4.css","assets/TextCard-kCzYlUUg.js","assets/TheoryView-AOas1IhD.css","assets/TheoryView-TvXbJL5A.js","assets/TopicView-CO8ONM-a.css","assets/TopicView-jRdwq4HJ.js","assets/VehicleIcon-CPy902nj.css","assets/VehicleIcon-fer7cL8-.js","assets/WalletCard-BJUS3dWG.css","assets/WalletCard-CKMjSGiM.js","assets/WeekRow-D3dKgHN-.js","assets/WeekRow-Dv4FYNSZ.css","assets/clock-CmoMAbXT.css","assets/clock-DE8ZON7i.js","assets/decorate-VqRzFffg.js","assets/decorate-yVA5u-xY.css","assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2","assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2","assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2","assets/geist-latin-wght-normal-BgDaEnEv.woff2","assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2","assets/index-DuWUhf4z.js","assets/index-DwIyxqi8.css","assets/lesson-scenes-DJvyMye6.js","assets/party-BRepyDWW.js","assets/party-CeOtb6Mi.css","assets/pass-3d-BMRhm7DU.js","assets/pass-size-kZCubYIX.js","assets/result-DtcNCLXr.js","assets/round-BHpl0hBC.js","assets/scores-CYUDgk3z.js","assets/time-D813AEaA.js","badge.png","content/auto.8905cd2305.json","content/motor.9aeaae8a4f.json","content/scooter.40f2477eb2.json","icon-192.png","icon-512.png","icon-apple.png","icon-rond.png","icon.svg","manifest.webmanifest"]
/** The script that belongs to this version: an index.html without it is an older one from a cache on the way. */
const MAIN = 'assets/index-DuWUhf4z.js'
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
