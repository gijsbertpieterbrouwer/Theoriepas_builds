// The service worker of Theoriepas: the app works without a connection, and a new version comes in one piece. build/pwa.ts fills in the
// list of files and writes it as sw.js. src/updates.ts decides when a new version may take over.
const VERSION = 'ed55da193cba'
/** Everything of this version, relative to this file. The names of assets and content hold their version. */
const FILES = ["assets/BattleNewView-BPo2kKl2.css","assets/BattleNewView-DE199wVi.js","assets/BattlePlayView-B-SF48lZ.js","assets/BattleView-C-TZcKVF.css","assets/BattleView-Dx5qGnJ_.js","assets/BeginView-CH81dGrw.js","assets/BeginView-Dd79-9Gy.css","assets/CarefulView-BrbN6SBh.css","assets/CarefulView-D_9i0YEQ.js","assets/ChallengeView-BlOIIay2.css","assets/ChallengeView-DuX4A29G.js","assets/ConfettiBurst-C80Zy12d.css","assets/ConfettiBurst-DCsltwH5.js","assets/ConfirmDialog-Db-sYqJh.css","assets/ConfirmDialog-T7Wwzihe.js","assets/CountUp-4E8XeB-i.js","assets/CountUp-CjcC9lP3.css","assets/DailyView-CoKZXZ-R.js","assets/DailyView-DBmDF98N.css","assets/ExamAnswersView-BHksb16O.css","assets/ExamAnswersView-CCytIB4m.js","assets/ExamDesk-Cc1Yhx1V.js","assets/ExamDesk-D12kqb7m.css","assets/ExamResultView-C428qWAK.js","assets/ExamResultView-C8Nelo3N.css","assets/ExamRunView-BiLk7S6S.css","assets/ExamRunView-CmYcfVmt.js","assets/ExamStartView-Bceq_Uoa.css","assets/ExamStartView-DHjfzFaC.js","assets/ExamTopicsView-BdDWXxbQ.css","assets/ExamTopicsView-nYQulGux.js","assets/ExamView-58vDt60n.js","assets/ExamView-BULaXfvI.css","assets/FinishParty-C-OFC2VK.js","assets/FinishParty-Do8Q5q51.css","assets/FlowPanel-CetowJ7M.css","assets/FlowPanel-Dk1Z07FF.js","assets/FriendsCard-C5bl5yvR.css","assets/FriendsCard-Dh-VOv6J.js","assets/FriendsView-Bh43gQcK.css","assets/FriendsView-Bt-4edqH.js","assets/GameFoot-CGNeVsXm.js","assets/GameFoot-CaJtAQeJ.css","assets/GameHud-CY16EhI3.js","assets/GameHud-NJ2Y-iR3.css","assets/LearnView-BLOlP0_A.js","assets/LearnView-C8P8EIc3.css","assets/LessonView-4XVz-uUe.js","assets/LessonView-Br9Xub8m.css","assets/LevelBadge-COadzx8L.css","assets/LevelBadge-CvmZfgni.js","assets/LevelMark-BL6DvjuS.js","assets/LevelMark-L4phWJ3A.css","assets/LevelUp-BLCSl9Co.js","assets/LevelUp-c5QcNFgf.css","assets/MessageCard-BMQ50Bus.css","assets/MessageCard-CFYM2t8a.js","assets/MistakeCard-B36UNEHu.js","assets/MistakeCard-C4SZv5U8.css","assets/ModeIntro-9Vv_eeXo.css","assets/ModeIntro-p225GZos.js","assets/NumbersView-CHXx0WkS.js","assets/NumbersView-D0qwG1aw.css","assets/OutcomeView-DmeDCShL.css","assets/OutcomeView-hkecWPN5.js","assets/PageHero-BzkibK-z.css","assets/PageHero-xEW4mXhm.js","assets/PageRules-BTVjX5Pp.css","assets/PageRules-BrBglOt8.js","assets/PaidView-D3fFvsIt.js","assets/PaidView-U-Z5OZo4.css","assets/PassFormView-CimVOmOT.js","assets/PassFormView-H6xvP2EX.css","assets/PassView-CcRIxtqK.js","assets/PassView-D6BrWMma.css","assets/PayView-CbsDNHdi.css","assets/PayView-Crljba_3.js","assets/PlayView-BaAwGrAF.css","assets/PlayView-Dsm80Z2q.js","assets/PracticeBlock-7gZHT0d_.js","assets/PracticeBlock-DclpxHVo.css","assets/PriorityView-8-C_OA-U.js","assets/PriorityView-DGhiIwDf.css","assets/QuestionClock-Cb4C2oK8.js","assets/QuestionClock-CiPzvMgx.css","assets/QuestionRun-BniGAhNR.css","assets/QuestionRun-CZQJoscY.js","assets/QuickView-DdQ0WpPg.css","assets/QuickView-OpJTASTa.js","assets/RoadTrack-8n6PoLIL.js","assets/RoadTrack-DeQrfA4x.css","assets/RuleTag.vue_vue_type_script_setup_true_lang-BMNQR5nq.js","assets/ShareButton-B9hgTfNd.js","assets/ShareButton-CpOHoyZv.css","assets/SignsView-Cw-LiEFu.css","assets/SignsView-_bR9XQbu.js","assets/StarRow-BXjZvM1N.css","assets/StarRow-Be-K8WQK.js","assets/StrengthBar-OrmAVe7E.css","assets/StrengthBar-gQJv-r8X.js","assets/StudioView-3McAlZ1W.js","assets/StudioView-tiUo6kzV.css","assets/StyleView-CeKPjaMA.css","assets/StyleView-CwvaOt4j.js","assets/SurvivalView-BMxEnxPx.css","assets/SurvivalView-CbdwawGZ.js","assets/TextCard--tjXbH-s.js","assets/TextCard-Dnm7LCk4.css","assets/TheoryView-AOas1IhD.css","assets/TheoryView-hQH43yjU.js","assets/TopicView-CO8ONM-a.css","assets/TopicView-T3Fru5jb.js","assets/TrophyCase-CPL2ChRf.js","assets/TrophyCase-NP5UqZZF.css","assets/VehicleIcon-CPy902nj.css","assets/VehicleIcon-DeeqEb38.js","assets/WalletCard-BBxtY7Oq.js","assets/WalletCard-BJUS3dWG.css","assets/WeekRow-Cd2LRWg6.js","assets/WeekRow-Dv4FYNSZ.css","assets/clock-CXHjfVLJ.js","assets/clock-CmoMAbXT.css","assets/decorate-JUtjnN_u.css","assets/decorate-i4mL7sWj.js","assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2","assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2","assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2","assets/geist-latin-wght-normal-BgDaEnEv.woff2","assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2","assets/index-D7uAhpLv.css","assets/index-ZK3Yzvkk.js","assets/invite-picture-BbqHbW-b.js","assets/lesson-scenes-DivhAZoJ.js","assets/party-CeOtb6Mi.css","assets/party-eqertOuP.js","assets/pass-3d-BQI5YOpQ.js","assets/pass-size-kZCubYIX.js","assets/result-CqQ2rwGI.js","assets/round-B1s8t6V7.js","assets/scores-CYUDgk3z.js","assets/time-D813AEaA.js","badge.png","content/auto.f891042f6a.json","content/motor.79a3892ae4.json","content/scooter.bd602479e0.json","icon-192.png","icon-512.png","icon-apple.png","icon-rond.png","icon.svg","manifest.webmanifest"]
/** The script that belongs to this version: an index.html without it is an older one from a cache on the way. */
const MAIN = 'assets/index-ZK3Yzvkk.js'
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
