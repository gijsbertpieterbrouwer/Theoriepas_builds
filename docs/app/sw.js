// The service worker of Theoriepas: the app works without a connection, and a new version comes in one piece. build/pwa.ts fills in the
// list of files and writes it as sw.js. src/updates.ts decides when a new version may take over.
const VERSION = '635b0134faae'
/** Everything of this version, relative to this file. The names of assets and content hold their version. */
const FILES = ["assets/BattlePlayView-DM1n4OSP.js","assets/BattleView-BcmsOJcz.css","assets/BattleView-_veI4Msg.js","assets/BeginView-BJmr1ZL-.css","assets/BeginView-Cc2dnfSx.js","assets/CarefulView-BhM9Mhpc.js","assets/CarefulView-BrbN6SBh.css","assets/ChallengeView-B-QMETtH.css","assets/ChallengeView-DTtTrCbX.js","assets/ConfettiBurst-C80Zy12d.css","assets/ConfettiBurst-CIkGG_5C.js","assets/ConfirmDialog-DK836_vd.js","assets/ConfirmDialog-Db-sYqJh.css","assets/CountUp-B2uPd0W5.js","assets/CountUp-CjcC9lP3.css","assets/DailyView-B6MpgpCx.js","assets/DailyView-DBmDF98N.css","assets/ExamAnswersView-BHksb16O.css","assets/ExamAnswersView-Da8Nk63W.js","assets/ExamDesk-CludWuF7.js","assets/ExamDesk-D12kqb7m.css","assets/ExamResultView-Bkvv8bIT.js","assets/ExamResultView-C8Nelo3N.css","assets/ExamRunView-BiLk7S6S.css","assets/ExamRunView-poAFjpmr.js","assets/ExamStartView-Bceq_Uoa.css","assets/ExamStartView-DkUVE4US.js","assets/ExamTopicsView-BdDWXxbQ.css","assets/ExamTopicsView-CUPMZy53.js","assets/ExamView-CmVOwAqs.css","assets/ExamView-DqnwfDQN.js","assets/FinishParty-C7GG6sWO.js","assets/FinishParty-Do8Q5q51.css","assets/FlowPanel-CetowJ7M.css","assets/FlowPanel-DQ6NOXIo.js","assets/FriendsCard-BRTbNF59.js","assets/FriendsCard-DUN061Gm.css","assets/FriendsView-CmG_Hwz7.js","assets/FriendsView-CvpPG6yR.css","assets/GameFoot-CaJtAQeJ.css","assets/GameFoot-DdSIF2DC.js","assets/GameHud-DWerhIF_.js","assets/GameHud-NJ2Y-iR3.css","assets/LearnView-BcZRo0qG.js","assets/LearnView-C8P8EIc3.css","assets/LessonView-B7KdgYOz.css","assets/LessonView-BMepFLB8.js","assets/LevelBadge-Bqmzwjvs.js","assets/LevelBadge-COadzx8L.css","assets/LevelMark-0S4wzNT8.js","assets/LevelMark-L4phWJ3A.css","assets/LevelUp-Bh5UN4KS.js","assets/LevelUp-c5QcNFgf.css","assets/MessageCard-CSOz1OMG.js","assets/MessageCard-ORMgbSWG.css","assets/MistakeCard-121FPJES.js","assets/MistakeCard-C4SZv5U8.css","assets/ModeIntro-9Vv_eeXo.css","assets/ModeIntro-S2CpCA2i.js","assets/NumbersView-D0qwG1aw.css","assets/NumbersView-Da6l_a2W.js","assets/OutcomeView-DjOohpSs.css","assets/OutcomeView-PSTjQmL2.js","assets/PageHero-BzkibK-z.css","assets/PageHero-Cg3Dk5jm.js","assets/PageRules-BTVjX5Pp.css","assets/PageRules-BYPyqRUe.js","assets/PaidView-DLMpI6WH.js","assets/PaidView-U-Z5OZo4.css","assets/PassFormView-DFRisv99.js","assets/PassFormView-H6xvP2EX.css","assets/PassView-CdpXwSg4.js","assets/PassView-fEjB_T72.css","assets/PayView-BtdxpPwa.js","assets/PayView-CbsDNHdi.css","assets/PlayView-BJQmEMgP.js","assets/PlayView-BgjzMv5I.css","assets/PracticeBlock-BAjpx3jS.js","assets/PracticeBlock-DclpxHVo.css","assets/PriorityView-B1YXY_cn.js","assets/PriorityView-DGhiIwDf.css","assets/QuestionRun-Bn-1v01F.css","assets/QuestionRun-DGVXsVNX.js","assets/QuickView-DdQ0WpPg.css","assets/QuickView-hD3YQU4h.js","assets/RoadTrack-Bb_4mfGV.js","assets/RoadTrack-DA5c5DYj.css","assets/RuleTag.vue_vue_type_script_setup_true_lang-BpXqSpJF.js","assets/ShareButton-BpKeFqnd.js","assets/ShareButton-JTU739g_.css","assets/SignsView-6-TDCp_L.js","assets/SignsView-Cw-LiEFu.css","assets/StarRow-BXjZvM1N.css","assets/StarRow-lQG_-4-t.js","assets/StrengthBar-DIjDbPOw.js","assets/StrengthBar-OrmAVe7E.css","assets/StudioView-BDuPcUBZ.js","assets/StudioView-T19lVH7S.css","assets/StyleView-CeKPjaMA.css","assets/StyleView-mZXp6pWL.js","assets/SurvivalView-BMxEnxPx.css","assets/SurvivalView-BmK4PapT.js","assets/TextCard-Dnm7LCk4.css","assets/TextCard-rg0Jl8gP.js","assets/TheoryView-AOas1IhD.css","assets/TheoryView-CmVT7cfH.js","assets/TopicView-CO8ONM-a.css","assets/TopicView-CTfOcorX.js","assets/VehicleIcon-CPy902nj.css","assets/VehicleIcon-Df5M-Qnt.js","assets/WalletCard-BJUS3dWG.css","assets/WalletCard-DG2gfRX7.js","assets/clock-BRwVy2d3.js","assets/clock-CmoMAbXT.css","assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2","assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2","assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2","assets/geist-latin-wght-normal-BgDaEnEv.woff2","assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2","assets/index-D75BX8O_.css","assets/index-Dj5qisD5.js","assets/lesson-scenes-Bm1ntTI9.js","assets/party-CeOtb6Mi.css","assets/party-DGjrwNn1.js","assets/pass-3d-KElCFhks.js","assets/pass-size-kZCubYIX.js","assets/result-CYoIsXds.js","assets/round-PaymiE-m.js","assets/scores-sjXou03H.js","assets/time-D813AEaA.js","badge.png","content/auto.8905cd2305.json","content/motor.9aeaae8a4f.json","content/scooter.40f2477eb2.json","icon-192.png","icon-512.png","icon-apple.png","icon-rond.png","icon.svg","manifest.webmanifest"]
/** The script that belongs to this version: an index.html without it is an older one from a cache on the way. */
const MAIN = 'assets/index-Dj5qisD5.js'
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
