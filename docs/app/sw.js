// The service worker of Theoriepas: the app works without a connection, and a new version comes in one piece. build/pwa.ts fills in the
// list of files and writes it as sw.js. src/updates.ts decides when a new version may take over.
const VERSION = '3fce959cabac'
/** Everything of this version, relative to this file. The names of assets and content hold their version. */
const FILES = ["assets/BattleNewView-BnVErn12.css","assets/BattleNewView-Cf8KpuGV.js","assets/BattlePlayView-BkuasPl5.js","assets/BattleView-CI__49cx.css","assets/BattleView-Cr7DRUNI.js","assets/BeginView-Dd79-9Gy.css","assets/BeginView-Mog1gmiW.js","assets/CarefulView-BrbN6SBh.css","assets/CarefulView-D3Atzbwj.js","assets/ChallengeView-BlOIIay2.css","assets/ChallengeView-RfVNgvWh.js","assets/ConfettiBurst-BvwmW0y2.js","assets/ConfettiBurst-C80Zy12d.css","assets/ConfirmDialog-D-Ik1fD1.js","assets/ConfirmDialog-Db-sYqJh.css","assets/CountUp-CjcC9lP3.css","assets/CountUp-DoktwvsC.js","assets/DailyView-BE2riCuU.js","assets/DailyView-DBmDF98N.css","assets/ExamAnswersView-BHksb16O.css","assets/ExamAnswersView-DD4mDXfO.js","assets/ExamDesk-Bsyi05L_.js","assets/ExamDesk-D12kqb7m.css","assets/ExamResultView-BUnKCk3A.js","assets/ExamResultView-C8Nelo3N.css","assets/ExamRunView-BEJRB-nk.js","assets/ExamRunView-BiLk7S6S.css","assets/ExamStartView-BG-U7rkT.js","assets/ExamStartView-Bceq_Uoa.css","assets/ExamTopicsView-BdDWXxbQ.css","assets/ExamTopicsView-BnrDO0UE.js","assets/ExamView-B3hyqsW_.css","assets/ExamView-DWLbH8Ij.js","assets/FinishParty-Do8Q5q51.css","assets/FinishParty-DtARMqG_.js","assets/FlowPanel-BFcycayR.js","assets/FlowPanel-CetowJ7M.css","assets/FriendsCard-C5bl5yvR.css","assets/FriendsCard-zkTY6jo3.js","assets/FriendsView-DN0DOFgE.css","assets/FriendsView-IHR9mbU8.js","assets/GameFoot-CaJtAQeJ.css","assets/GameFoot-YEPGRny5.js","assets/GameHud-C08QP4sq.js","assets/GameHud-NJ2Y-iR3.css","assets/LearnView-C8P8EIc3.css","assets/LearnView-CDC6CTXF.js","assets/LessonView-Br9Xub8m.css","assets/LessonView-CU4H5VB5.js","assets/LevelBadge-COadzx8L.css","assets/LevelBadge-Dw2fdXsk.js","assets/LevelMark-L4phWJ3A.css","assets/LevelMark-W7b0f-Hx.js","assets/LevelUp-DPTRahuG.js","assets/LevelUp-c5QcNFgf.css","assets/MessageCard-DA7gmL1T.js","assets/MessageCard-ORMgbSWG.css","assets/MistakeCard-C4SZv5U8.css","assets/MistakeCard-DcKNe0sM.js","assets/ModeIntro-9Vv_eeXo.css","assets/ModeIntro-DKQdzlW9.js","assets/NumbersView-D0qwG1aw.css","assets/NumbersView-FUeWAo41.js","assets/OutcomeView-DO_Ol0rz.js","assets/OutcomeView-DmeDCShL.css","assets/PageHero-BzkibK-z.css","assets/PageHero-CTNDNSgf.js","assets/PageRules-B1nSq7f8.js","assets/PageRules-BTVjX5Pp.css","assets/PaidView-DRvZcSrZ.js","assets/PaidView-U-Z5OZo4.css","assets/PassFormView-CKfFQVy-.js","assets/PassFormView-H6xvP2EX.css","assets/PassView-D6BrWMma.css","assets/PassView-zRt_3l3U.js","assets/PayView-CbsDNHdi.css","assets/PayView-ZtA7-Us-.js","assets/PlayView-BaAwGrAF.css","assets/PlayView-IyiVWb-z.js","assets/PracticeBlock-DclpxHVo.css","assets/PracticeBlock-bvBMxnAR.js","assets/PriorityView-BhUj_5dZ.js","assets/PriorityView-DGhiIwDf.css","assets/QuestionClock-CiPzvMgx.css","assets/QuestionClock-Dzlvw9ii.js","assets/QuestionRun-B14UMG_J.js","assets/QuestionRun-BniGAhNR.css","assets/QuickView-BQS1zy6q.js","assets/QuickView-DdQ0WpPg.css","assets/RoadTrack-DeQrfA4x.css","assets/RoadTrack-Uf8s_nAW.js","assets/RuleTag.vue_vue_type_script_setup_true_lang-CzQOZHGP.js","assets/ShareButton-24yH2dmX.js","assets/ShareButton-JTU739g_.css","assets/SignsView-Cw-LiEFu.css","assets/SignsView-DrDFuWKk.js","assets/StarRow-BXjZvM1N.css","assets/StarRow-zAsCb3K9.js","assets/StrengthBar-CKgBv3bY.js","assets/StrengthBar-OrmAVe7E.css","assets/StudioView-BqnyJzL7.js","assets/StudioView-tiUo6kzV.css","assets/StyleView-BZGJmhGO.js","assets/StyleView-CeKPjaMA.css","assets/SurvivalView-BMxEnxPx.css","assets/SurvivalView-Px7hWV53.js","assets/TextCard-B_VQTo0O.js","assets/TextCard-Dnm7LCk4.css","assets/TheoryView-AOas1IhD.css","assets/TheoryView-ClaocHE_.js","assets/TopicView-B6I3RrWC.js","assets/TopicView-CO8ONM-a.css","assets/TrophyCase-6rXwKli-.js","assets/TrophyCase-LaafJBlR.css","assets/VehicleIcon-CPy902nj.css","assets/VehicleIcon-DsyuUU89.js","assets/WalletCard-B1nKnMmF.js","assets/WalletCard-BJUS3dWG.css","assets/WeekRow-BHhcRi-X.js","assets/WeekRow-Dv4FYNSZ.css","assets/clock-CmoMAbXT.css","assets/clock-DcepRyR5.js","assets/decorate-B1fXnQ5W.js","assets/decorate-JUtjnN_u.css","assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2","assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2","assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2","assets/geist-latin-wght-normal-BgDaEnEv.woff2","assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2","assets/index-3UKv8VUf.css","assets/index-3VdukhG2.js","assets/invite-picture-CN4AG4x6.js","assets/lesson-scenes-BtZqc4DJ.js","assets/party-9Qi3jsTP.js","assets/party-CeOtb6Mi.css","assets/pass-3d-IsKOZsEJ.js","assets/pass-size-kZCubYIX.js","assets/result-BCUbH6iR.js","assets/round-BTcxMbTZ.js","assets/scores-CYUDgk3z.js","assets/time-D813AEaA.js","badge.png","content/auto.8905cd2305.json","content/motor.9aeaae8a4f.json","content/scooter.40f2477eb2.json","icon-192.png","icon-512.png","icon-apple.png","icon-rond.png","icon.svg","manifest.webmanifest"]
/** The script that belongs to this version: an index.html without it is an older one from a cache on the way. */
const MAIN = 'assets/index-3VdukhG2.js'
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
