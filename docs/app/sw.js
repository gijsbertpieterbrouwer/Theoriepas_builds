// The service worker of Theoriepas: the app works without a connection, and a new version comes in one piece. build/pwa.ts fills in the
// list of files and writes it as sw.js. src/updates.ts decides when a new version may take over.
const VERSION = '81a0e6c9def1'
/** Everything of this version, relative to this file. The names of assets and content hold their version. */
const FILES = ["assets/BattlePlayView-C1TFTHTu.js","assets/BattleView-D3s1K2w1.js","assets/BattleView-DCqlkM1E.css","assets/BeginView-BJmr1ZL-.css","assets/BeginView-DlhL5nDe.js","assets/CarefulView-Bg94aUsO.js","assets/CarefulView-BrbN6SBh.css","assets/ChallengeView-B-QMETtH.css","assets/ChallengeView-DKdKexp8.js","assets/ConfettiBurst-C80Zy12d.css","assets/ConfettiBurst-Cdx2sAwr.js","assets/ConfirmDialog-D8lZ9bxH.js","assets/ConfirmDialog-Db-sYqJh.css","assets/DailyView-B94QnhMN.js","assets/DailyView-DBmDF98N.css","assets/ExamAnswersView-BHksb16O.css","assets/ExamAnswersView-OEcjKhXj.js","assets/ExamDesk-D12kqb7m.css","assets/ExamDesk-c8w7wx6M.js","assets/ExamResultView-2LqzzLT3.js","assets/ExamResultView-C8Nelo3N.css","assets/ExamRunView-BiLk7S6S.css","assets/ExamRunView-CFH7H2Ff.js","assets/ExamStartView-Bceq_Uoa.css","assets/ExamStartView-Bsh7qbp_.js","assets/ExamTopicsView-BZsnAhyc.js","assets/ExamTopicsView-BdDWXxbQ.css","assets/ExamView-CmVOwAqs.css","assets/ExamView-DtXHzkfe.js","assets/FinishParty-Cxi6bk1g.js","assets/FinishParty-Do8Q5q51.css","assets/FlowPanel-BFIxGYOI.js","assets/FlowPanel-CetowJ7M.css","assets/FriendsCard-DUN061Gm.css","assets/FriendsCard-DcIpvplV.js","assets/FriendsView-CnfPgNl8.js","assets/FriendsView-SOlyhvms.css","assets/GameFoot-8UtOQbfP.js","assets/GameFoot-CaJtAQeJ.css","assets/GameHud-CZ5Gq-xZ.js","assets/GameHud-NJ2Y-iR3.css","assets/LearnView-C8P8EIc3.css","assets/LearnView-C9C0DW4j.js","assets/LessonView-B7KdgYOz.css","assets/LessonView-BzOwPSPs.js","assets/LevelBadge-COadzx8L.css","assets/LevelBadge-CujISi7N.js","assets/LevelMark-BsFLRoVF.js","assets/LevelMark-L4phWJ3A.css","assets/LevelUp-BsGB-xZu.js","assets/LevelUp-c5QcNFgf.css","assets/MistakeCard-C4SZv5U8.css","assets/MistakeCard-RTtr8YdV.js","assets/ModeIntro-9Vv_eeXo.css","assets/ModeIntro-B2q9u5FI.js","assets/NumbersView-D0qwG1aw.css","assets/NumbersView-E6uaTjZC.js","assets/OutcomeView-3eoofx3F.js","assets/OutcomeView-DjOohpSs.css","assets/PageHero-BzkibK-z.css","assets/PageHero-WK1-SbPw.js","assets/PageRules-BTVjX5Pp.css","assets/PageRules-CHvIgFX4.js","assets/PaidView-U-Z5OZo4.css","assets/PaidView-X9ygBsSl.js","assets/PassFormView-DPrQh51V.js","assets/PassFormView-H6xvP2EX.css","assets/PassStage-CmQUCRbp.js","assets/PassStage-Mmq6M7fH.css","assets/PassView-Ebmi5jGL.js","assets/PassView-fEjB_T72.css","assets/PayView-CbsDNHdi.css","assets/PayView-tbJ3OCDS.js","assets/PlayView-B2-RaHem.js","assets/PlayView-BgjzMv5I.css","assets/PracticeBlock-BoTgituq.js","assets/PracticeBlock-DclpxHVo.css","assets/PriorityView-DGhiIwDf.css","assets/PriorityView-gxA1VtDd.js","assets/QuestionRun-BAy5p2od.js","assets/QuestionRun-Bn-1v01F.css","assets/QuickView-BqWxhFH6.js","assets/QuickView-DdQ0WpPg.css","assets/RoadTrack-DA5c5DYj.css","assets/RoadTrack-DR1ngbtm.js","assets/RuleTag.vue_vue_type_script_setup_true_lang-8guwKcXo.js","assets/ShareButton-JTU739g_.css","assets/ShareButton-q7K9vKIn.js","assets/SignsView-CcjBZTad.js","assets/SignsView-Cw-LiEFu.css","assets/StarRow-B5tnQctx.js","assets/StarRow-BXjZvM1N.css","assets/StrengthBar-D3W-KxHt.js","assets/StrengthBar-OrmAVe7E.css","assets/StudioView-1InCxElw.css","assets/StudioView-BK7BxZCq.js","assets/StyleView-CMRv9Dyi.js","assets/StyleView-CeKPjaMA.css","assets/SurvivalView-BMxEnxPx.css","assets/SurvivalView-ByChs0hc.js","assets/TextCard-DBy4VL-O.js","assets/TextCard-Dnm7LCk4.css","assets/TheoryView-AOas1IhD.css","assets/TheoryView-suHyXlv1.js","assets/TopicView-BsN63vr4.js","assets/TopicView-CO8ONM-a.css","assets/VehicleIcon-CPy902nj.css","assets/VehicleIcon-CzI1xYPX.js","assets/clock-CmoMAbXT.css","assets/clock-CwsQJXao.js","assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2","assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2","assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2","assets/geist-latin-wght-normal-BgDaEnEv.woff2","assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2","assets/index-BLgORXeO.js","assets/index-CMvLuk3t.css","assets/lesson-scenes-D8yYF19H.js","assets/party-CLxEa94I.js","assets/party-CeOtb6Mi.css","assets/pass-3d-HrL3xHiO.js","assets/pass-info-J_Zp5X4u.js","assets/pass-size-kZCubYIX.js","assets/result-CfHBsm0D.js","assets/round-Crqpc0dS.js","assets/scores-sjXou03H.js","assets/time-D813AEaA.js","badge.png","content/auto.8905cd2305.json","content/motor.9aeaae8a4f.json","content/scooter.40f2477eb2.json","icon-192.png","icon-512.png","icon-apple.png","icon-rond.png","icon.svg","manifest.webmanifest"]
/** The script that belongs to this version: an index.html without it is an older one from a cache on the way. */
const MAIN = 'assets/index-BLgORXeO.js'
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
