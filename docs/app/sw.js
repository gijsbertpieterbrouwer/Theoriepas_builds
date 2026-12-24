// The service worker of Theoriepas: the app works without a connection, and a new version comes in one piece. build/pwa.ts fills in the
// list of files and writes it as sw.js. src/updates.ts decides when a new version may take over.
const VERSION = '233fa6dc6891'
/** Everything of this version, relative to this file. The names of assets and content hold their version. */
const FILES = ["assets/BattleNewView-C7CcfVWw.js","assets/BattleNewView-DsHACVnN.css","assets/BattlePlayView-Cdzx2jN8.js","assets/BattleView-BTVv251n.js","assets/BattleView-C-TZcKVF.css","assets/BeginView-BVONdtJX.js","assets/BeginView-Dd79-9Gy.css","assets/CarefulView-BrbN6SBh.css","assets/CarefulView-BvnvWyC2.js","assets/ChallengeView-BlOIIay2.css","assets/ChallengeView-DSGmb4hQ.js","assets/ConfettiBurst-BChBcaVH.js","assets/ConfettiBurst-C80Zy12d.css","assets/ConfirmDialog-Ckbd9rXn.js","assets/ConfirmDialog-Db-sYqJh.css","assets/CountUp-CjcC9lP3.css","assets/CountUp-DTcqkS_5.js","assets/DailyView-BQtXm8gI.js","assets/DailyView-DBmDF98N.css","assets/ExamAnswersView-BHksb16O.css","assets/ExamAnswersView-D6jPgMfC.js","assets/ExamDesk-D12kqb7m.css","assets/ExamDesk-DMyNjoyr.js","assets/ExamResultView-C8Nelo3N.css","assets/ExamResultView-DjzBOtzl.js","assets/ExamRunView-BiLk7S6S.css","assets/ExamRunView-DTU4q-6H.js","assets/ExamStartView-BLyMAVq9.js","assets/ExamStartView-Bceq_Uoa.css","assets/ExamTopicsView-B-N0B6SC.js","assets/ExamTopicsView-BdDWXxbQ.css","assets/ExamView-B3hyqsW_.css","assets/ExamView-FeNod-dr.js","assets/FinishParty-CjcG-EkK.js","assets/FinishParty-Do8Q5q51.css","assets/FlowPanel-CaUQ9Sre.js","assets/FlowPanel-CetowJ7M.css","assets/FriendsCard-B6331k4n.js","assets/FriendsCard-C5bl5yvR.css","assets/FriendsView-B5o8Fjaa.js","assets/FriendsView-Bh43gQcK.css","assets/GameFoot-CJZfPnGT.js","assets/GameFoot-CaJtAQeJ.css","assets/GameHud-CazQnF_w.js","assets/GameHud-NJ2Y-iR3.css","assets/LearnView-B94Tjzhs.js","assets/LearnView-C8P8EIc3.css","assets/LessonView-Br9Xub8m.css","assets/LessonView-DHFNXxVT.js","assets/LevelBadge-COadzx8L.css","assets/LevelBadge-D73lJY6d.js","assets/LevelMark-Bvs_sx-6.js","assets/LevelMark-L4phWJ3A.css","assets/LevelUp-c5QcNFgf.css","assets/LevelUp-wMo_Yqso.js","assets/MessageCard-BJyFstN2.js","assets/MessageCard-BMQ50Bus.css","assets/MistakeCard-BP1Q5_Z9.js","assets/MistakeCard-C4SZv5U8.css","assets/ModeIntro-9Vv_eeXo.css","assets/ModeIntro-vFtqlWpZ.js","assets/NumbersView-D0qwG1aw.css","assets/NumbersView-stWFAQ0I.js","assets/OutcomeView-B-xOYeDQ.js","assets/OutcomeView-DmeDCShL.css","assets/PageHero-2z-3Y5RQ.js","assets/PageHero-BzkibK-z.css","assets/PageRules-BTVjX5Pp.css","assets/PageRules-D-xOgaDX.js","assets/PaidView-BJyHQl4-.js","assets/PaidView-U-Z5OZo4.css","assets/PassFormView-CTD9j9vp.js","assets/PassFormView-H6xvP2EX.css","assets/PassView-D6BrWMma.css","assets/PassView-zY077T9i.js","assets/PayView-BaZLsHkC.js","assets/PayView-CbsDNHdi.css","assets/PlayView-BaAwGrAF.css","assets/PlayView-DwEdpfyL.js","assets/PracticeBlock-BY1BJ96l.js","assets/PracticeBlock-DclpxHVo.css","assets/PriorityView-6qYMzDK0.js","assets/PriorityView-DGhiIwDf.css","assets/QuestionClock-CiPzvMgx.css","assets/QuestionClock-FmVeJTc_.js","assets/QuestionRun-BniGAhNR.css","assets/QuestionRun-CSusKzMd.js","assets/QuickView-DdQ0WpPg.css","assets/QuickView-pxyNQqyU.js","assets/RoadTrack-B7W-Fv76.js","assets/RoadTrack-DeQrfA4x.css","assets/RuleTag.vue_vue_type_script_setup_true_lang-BRQHDfDr.js","assets/ShareButton-BsiA9vqu.js","assets/ShareButton-CpOHoyZv.css","assets/SignsView-3Oa0gPEk.js","assets/SignsView-Cw-LiEFu.css","assets/StarRow-BC5BAiUA.js","assets/StarRow-BXjZvM1N.css","assets/StrengthBar-CcnP5yE3.js","assets/StrengthBar-OrmAVe7E.css","assets/StudioView-DSMsEpky.js","assets/StudioView-tiUo6kzV.css","assets/StyleView-CeKPjaMA.css","assets/StyleView-DzgvjQmX.js","assets/SurvivalView-BMxEnxPx.css","assets/SurvivalView-C9i4Rxh1.js","assets/TextCard-BKlRGnkf.js","assets/TextCard-Dnm7LCk4.css","assets/TheoryView-AOUZknTA.js","assets/TheoryView-AOas1IhD.css","assets/TopicView-CO8ONM-a.css","assets/TopicView-d8it1FVi.js","assets/TrophyCase-BVWLCZqg.js","assets/TrophyCase-NP5UqZZF.css","assets/VehicleIcon-CPy902nj.css","assets/VehicleIcon-DfSg6Yfg.js","assets/WalletCard-BJUS3dWG.css","assets/WalletCard-BiNN_qIz.js","assets/WeekRow-CjAa6RR9.js","assets/WeekRow-Dv4FYNSZ.css","assets/clock-BlU--GXW.js","assets/clock-CmoMAbXT.css","assets/decorate-JUtjnN_u.css","assets/decorate-huhXcXME.js","assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2","assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2","assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2","assets/geist-latin-wght-normal-BgDaEnEv.woff2","assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2","assets/index-5vWKehFk.css","assets/index-Bvu1yJB1.js","assets/invite-picture-CdRpH27x.js","assets/lesson-scenes-ChJbEMtM.js","assets/party-CJSOzNQZ.js","assets/party-CeOtb6Mi.css","assets/pass-3d-CcKWA5Q2.js","assets/pass-size-kZCubYIX.js","assets/result-CO6zZBnX.js","assets/round-BrNBDezz.js","assets/scores-CYUDgk3z.js","assets/time-D813AEaA.js","badge.png","content/auto.f891042f6a.json","content/motor.79a3892ae4.json","content/scooter.bd602479e0.json","icon-192.png","icon-512.png","icon-apple.png","icon-rond.png","icon.svg","manifest.webmanifest"]
/** The script that belongs to this version: an index.html without it is an older one from a cache on the way. */
const MAIN = 'assets/index-Bvu1yJB1.js'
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
