// The service worker of Theoriepas: the app works without a connection, and a new version comes in one piece. build/pwa.ts fills in the
// list of files and writes it as sw.js. src/updates.ts decides when a new version may take over.
const VERSION = '6bb6f786c80e'
/** Everything of this version, relative to this file. The names of assets and content hold their version. */
const FILES = ["assets/BattleNewView-BnVErn12.css","assets/BattleNewView-CZdDs4dn.js","assets/BattlePlayView-CmBJzIhz.js","assets/BattleView-CI__49cx.css","assets/BattleView-CZoExs5f.js","assets/BeginView-Dd79-9Gy.css","assets/BeginView-DltYNawu.js","assets/CarefulView-BrbN6SBh.css","assets/CarefulView-D0HSCc_e.js","assets/ChallengeView-BlOIIay2.css","assets/ChallengeView-CVT5XykL.js","assets/ConfettiBurst-B7Tcz546.js","assets/ConfettiBurst-C80Zy12d.css","assets/ConfirmDialog-BW27elsh.js","assets/ConfirmDialog-Db-sYqJh.css","assets/CountUp-ChCu_AvC.js","assets/CountUp-CjcC9lP3.css","assets/DailyView-D9upQ0C2.js","assets/DailyView-DBmDF98N.css","assets/ExamAnswersView-BHksb16O.css","assets/ExamAnswersView-BbqL0pWm.js","assets/ExamDesk-D12kqb7m.css","assets/ExamDesk-ePRtnqOW.js","assets/ExamResultView-C8Nelo3N.css","assets/ExamResultView-CRftSJeB.js","assets/ExamRunView-BiLk7S6S.css","assets/ExamRunView-n8Dc0sqT.js","assets/ExamStartView-Bceq_Uoa.css","assets/ExamStartView-DWL4ttCC.js","assets/ExamTopicsView-BdDWXxbQ.css","assets/ExamTopicsView-R1pim1Z8.js","assets/ExamView-B3hyqsW_.css","assets/ExamView-k4I-COZ1.js","assets/FinishParty-CIIjhvPp.js","assets/FinishParty-Do8Q5q51.css","assets/FlowPanel-CetowJ7M.css","assets/FlowPanel-b_ZI7xQd.js","assets/FriendsCard-BoWn4UjU.js","assets/FriendsCard-C5bl5yvR.css","assets/FriendsView-CWwvZrj9.js","assets/FriendsView-DN0DOFgE.css","assets/GameFoot-CaJtAQeJ.css","assets/GameFoot-DaIEgMo_.js","assets/GameHud-DYittu29.js","assets/GameHud-NJ2Y-iR3.css","assets/LearnView-7ZrBwR7L.js","assets/LearnView-C8P8EIc3.css","assets/LessonView-Bpr23gYl.js","assets/LessonView-Br9Xub8m.css","assets/LevelBadge-COadzx8L.css","assets/LevelBadge-v4hT3Nt5.js","assets/LevelMark-BQ6PdW8i.js","assets/LevelMark-L4phWJ3A.css","assets/LevelUp-ChMRl9XA.js","assets/LevelUp-c5QcNFgf.css","assets/MessageCard-DzlzPy2d.js","assets/MessageCard-ORMgbSWG.css","assets/MistakeCard-C4SZv5U8.css","assets/MistakeCard-wgD5Nvkx.js","assets/ModeIntro-9Vv_eeXo.css","assets/ModeIntro-CosXD8v8.js","assets/NumbersView-CRbZCeHQ.js","assets/NumbersView-D0qwG1aw.css","assets/OutcomeView-DmeDCShL.css","assets/OutcomeView-iTrmDYgE.js","assets/PageHero-BzkibK-z.css","assets/PageHero-DSQGP1YL.js","assets/PageRules-BTVjX5Pp.css","assets/PageRules-dcW2YnKE.js","assets/PaidView-U-Z5OZo4.css","assets/PaidView-pYT6Oht1.js","assets/PassFormView-D7tNtTm-.js","assets/PassFormView-H6xvP2EX.css","assets/PassView-D6BrWMma.css","assets/PassView-w29stf79.js","assets/PayView-BaF116gj.js","assets/PayView-CbsDNHdi.css","assets/PlayView-BaAwGrAF.css","assets/PlayView-BiGhhDQK.js","assets/PracticeBlock-C9ibilXS.js","assets/PracticeBlock-DclpxHVo.css","assets/PriorityView-CcYadS2S.js","assets/PriorityView-DGhiIwDf.css","assets/QuestionClock-CiPzvMgx.css","assets/QuestionClock-DsN49hCT.js","assets/QuestionRun-B7YApAaR.js","assets/QuestionRun-BniGAhNR.css","assets/QuickView-DQevfD4A.js","assets/QuickView-DdQ0WpPg.css","assets/RoadTrack-2NZSEa1r.js","assets/RoadTrack-DeQrfA4x.css","assets/RuleTag.vue_vue_type_script_setup_true_lang--pJQJCTj.js","assets/ShareButton-B_wf8oUz.js","assets/ShareButton-JTU739g_.css","assets/SignsView-CcQPvMzZ.js","assets/SignsView-Cw-LiEFu.css","assets/StarRow-BXjZvM1N.css","assets/StarRow-stjpldea.js","assets/StrengthBar-DBX1yzTH.js","assets/StrengthBar-OrmAVe7E.css","assets/StudioView-ZtAJ07ak.js","assets/StudioView-tiUo6kzV.css","assets/StyleView-CXNlQxIt.js","assets/StyleView-CeKPjaMA.css","assets/SurvivalView-BMxEnxPx.css","assets/SurvivalView-R0d5261R.js","assets/TextCard-D1K4ssZX.js","assets/TextCard-Dnm7LCk4.css","assets/TheoryView-AOas1IhD.css","assets/TheoryView-BbQeWVsq.js","assets/TopicView-CO8ONM-a.css","assets/TopicView-CW2Cl_-a.js","assets/TrophyCase-C2fvOPes.js","assets/TrophyCase-LaafJBlR.css","assets/VehicleIcon-CPy902nj.css","assets/VehicleIcon-CVCZHPwP.js","assets/WalletCard-BJUS3dWG.css","assets/WalletCard-BmXruTN2.js","assets/WeekRow-CaKpEg3d.js","assets/WeekRow-Dv4FYNSZ.css","assets/clock-CWxVlxiC.js","assets/clock-CmoMAbXT.css","assets/decorate-BQC_H60j.js","assets/decorate-JUtjnN_u.css","assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2","assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2","assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2","assets/geist-latin-wght-normal-BgDaEnEv.woff2","assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2","assets/index-8e1Riu1j.js","assets/index-DwIyxqi8.css","assets/lesson-scenes-BmT-5QIP.js","assets/party-CNN22oRv.js","assets/party-CeOtb6Mi.css","assets/pass-3d-CE-E1F3f.js","assets/pass-size-kZCubYIX.js","assets/result-85mEvGcs.js","assets/round-FwoumwqG.js","assets/scores-CYUDgk3z.js","assets/time-D813AEaA.js","badge.png","content/auto.8905cd2305.json","content/motor.9aeaae8a4f.json","content/scooter.40f2477eb2.json","icon-192.png","icon-512.png","icon-apple.png","icon-rond.png","icon.svg","manifest.webmanifest"]
/** The script that belongs to this version: an index.html without it is an older one from a cache on the way. */
const MAIN = 'assets/index-8e1Riu1j.js'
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
