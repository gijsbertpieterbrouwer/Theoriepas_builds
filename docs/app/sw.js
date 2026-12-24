// The service worker of Theoriepas: the app works without a connection, and a new version comes in one piece. build/pwa.ts fills in the
// list of files and writes it as sw.js. src/updates.ts decides when a new version may take over.
const VERSION = '9aacb28d4185'
/** Everything of this version, relative to this file. The names of assets and content hold their version. */
const FILES = ["assets/BattleNewView-BnVErn12.css","assets/BattleNewView-DtZTpx4S.js","assets/BattlePlayView-VpbZVseV.js","assets/BattleView-BaBLJ9Ao.js","assets/BattleView-CI__49cx.css","assets/BeginView-8VYD_DXk.js","assets/BeginView-Dd79-9Gy.css","assets/CarefulView-BrbN6SBh.css","assets/CarefulView-D4cyWDyf.js","assets/ChallengeView-BZ0pdHct.js","assets/ChallengeView-BlOIIay2.css","assets/ConfettiBurst-C80Zy12d.css","assets/ConfettiBurst-D1ZmWvUB.js","assets/ConfirmDialog-4w1pd2vQ.js","assets/ConfirmDialog-Db-sYqJh.css","assets/CountUp-CjcC9lP3.css","assets/CountUp-Dn9txNjb.js","assets/DailyView-DBmDF98N.css","assets/DailyView-DO9KvOAS.js","assets/ExamAnswersView-BHksb16O.css","assets/ExamAnswersView-DKM2ZiHn.js","assets/ExamDesk-CIOPnnCD.js","assets/ExamDesk-D12kqb7m.css","assets/ExamResultView-C8Nelo3N.css","assets/ExamResultView-CzCsxq-e.js","assets/ExamRunView-BiLk7S6S.css","assets/ExamRunView-DUN7xk3F.js","assets/ExamStartView-Bceq_Uoa.css","assets/ExamStartView-DQX-qTlp.js","assets/ExamTopicsView-AkGENHdq.js","assets/ExamTopicsView-BdDWXxbQ.css","assets/ExamView-B3hyqsW_.css","assets/ExamView-BcLH358S.js","assets/FinishParty-Do8Q5q51.css","assets/FinishParty-cZD9Iy5U.js","assets/FlowPanel-CetowJ7M.css","assets/FlowPanel-DkgANiA4.js","assets/FriendsCard-Bf1nTSL3.js","assets/FriendsCard-C5bl5yvR.css","assets/FriendsView-DN0DOFgE.css","assets/FriendsView-DbmP0R2D.js","assets/GameFoot-CaJtAQeJ.css","assets/GameFoot-CyKTZkFX.js","assets/GameHud-NJ2Y-iR3.css","assets/GameHud-XZuv8V-Z.js","assets/LearnView-C8P8EIc3.css","assets/LearnView-DxuTFpx1.js","assets/LessonView-Br9Xub8m.css","assets/LessonView-Bs50UTAA.js","assets/LevelBadge-COadzx8L.css","assets/LevelBadge-Eo2m0vqQ.js","assets/LevelMark-DeouswHs.js","assets/LevelMark-L4phWJ3A.css","assets/LevelUp-DIAjrvAd.js","assets/LevelUp-c5QcNFgf.css","assets/MessageCard-B1cspihS.js","assets/MessageCard-ORMgbSWG.css","assets/MistakeCard-BAfhUBEr.js","assets/MistakeCard-C4SZv5U8.css","assets/ModeIntro-9Vv_eeXo.css","assets/ModeIntro-BZv1thfz.js","assets/NumbersView-D0qwG1aw.css","assets/NumbersView-D4a9qZeG.js","assets/OutcomeView-BGyA9jKv.js","assets/OutcomeView-DmeDCShL.css","assets/PageHero-BpYpz-Og.js","assets/PageHero-BzkibK-z.css","assets/PageRules-BTVjX5Pp.css","assets/PageRules-pAtDKqFL.js","assets/PaidView-CM307ct0.js","assets/PaidView-U-Z5OZo4.css","assets/PassFormView-DLot0RiN.js","assets/PassFormView-H6xvP2EX.css","assets/PassView-D6BrWMma.css","assets/PassView-XLMieUzs.js","assets/PayView-CbsDNHdi.css","assets/PayView-DfsXFGbh.js","assets/PlayView-BaAwGrAF.css","assets/PlayView-S542nCkw.js","assets/PracticeBlock-D7ogY2TO.js","assets/PracticeBlock-DclpxHVo.css","assets/PriorityView-ClO6zdY9.js","assets/PriorityView-DGhiIwDf.css","assets/QuestionClock-CiPzvMgx.css","assets/QuestionClock-DgZKmPWg.js","assets/QuestionRun-BniGAhNR.css","assets/QuestionRun-CawJBUHC.js","assets/QuickView-DXinqvuo.js","assets/QuickView-DdQ0WpPg.css","assets/RoadTrack-DeQrfA4x.css","assets/RoadTrack-Lfb5eCLN.js","assets/RuleTag.vue_vue_type_script_setup_true_lang-DRFvZeAW.js","assets/ShareButton-DyJSOr5_.js","assets/ShareButton-JTU739g_.css","assets/SignsView-Cw-LiEFu.css","assets/SignsView-Db-gyh2k.js","assets/StarRow-BFbP-7S0.js","assets/StarRow-BXjZvM1N.css","assets/StrengthBar-OrmAVe7E.css","assets/StrengthBar-Ryi_Nmdt.js","assets/StudioView-DEZ32Bsk.js","assets/StudioView-tiUo6kzV.css","assets/StyleView-BTL43lgF.js","assets/StyleView-CeKPjaMA.css","assets/SurvivalView-BMxEnxPx.css","assets/SurvivalView-DIpSUG3P.js","assets/TextCard-Dnm7LCk4.css","assets/TextCard-KWQ0oCKs.js","assets/TheoryView-AOas1IhD.css","assets/TheoryView-Bev-JK0J.js","assets/TopicView-Bg44eU8x.js","assets/TopicView-CO8ONM-a.css","assets/TrophyCase-DHekyVmG.js","assets/TrophyCase-LaafJBlR.css","assets/VehicleIcon-CPy902nj.css","assets/VehicleIcon-U0Z34OZz.js","assets/WalletCard-BJUS3dWG.css","assets/WalletCard-DnpUo1K7.js","assets/WeekRow-Dv4FYNSZ.css","assets/WeekRow-L9ykFZVy.js","assets/clock-8SeGDEpb.js","assets/clock-CmoMAbXT.css","assets/decorate-DIiZiOwZ.js","assets/decorate-JUtjnN_u.css","assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2","assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2","assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2","assets/geist-latin-wght-normal-BgDaEnEv.woff2","assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2","assets/index-DUisf-oC.css","assets/index-ma9_fnUd.js","assets/lesson-scenes-VxOiyl2a.js","assets/party-CeOtb6Mi.css","assets/party-DO5OhBD_.js","assets/pass-3d-CQ9-VejQ.js","assets/pass-size-kZCubYIX.js","assets/result-Cwhj7nAo.js","assets/round-BcLOZ3iV.js","assets/scores-CYUDgk3z.js","assets/time-D813AEaA.js","badge.png","content/auto.8905cd2305.json","content/motor.9aeaae8a4f.json","content/scooter.40f2477eb2.json","icon-192.png","icon-512.png","icon-apple.png","icon-rond.png","icon.svg","manifest.webmanifest"]
/** The script that belongs to this version: an index.html without it is an older one from a cache on the way. */
const MAIN = 'assets/index-ma9_fnUd.js'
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
