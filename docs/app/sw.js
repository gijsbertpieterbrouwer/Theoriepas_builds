// The service worker of Theoriepas: the app works without a connection, and a new version comes in one piece. build/pwa.ts fills in the
// list of files and writes it as sw.js. src/updates.ts decides when a new version may take over.
const VERSION = 'b8a842b0a1ca'
/** Everything of this version, relative to this file. The names of assets and content hold their version. */
const FILES = ["assets/BattleNewView-C0QFzPWe.css","assets/BattleNewView-C3uD3cVT.js","assets/BattlePlayView-B5gpPg4l.js","assets/BattleView-C1_fgjag.css","assets/BattleView-gizQtUZI.js","assets/BeginView-DQvv3p7a.js","assets/BeginView-Dd79-9Gy.css","assets/CarefulView-BrbN6SBh.css","assets/CarefulView-CynFT8Hn.js","assets/ChallengeView-BWy-wtbo.js","assets/ChallengeView-BlOIIay2.css","assets/ConfettiBurst-C80Zy12d.css","assets/ConfettiBurst-DGAg_3ez.js","assets/ConfirmDialog-Db-sYqJh.css","assets/ConfirmDialog-Dff4xLRc.js","assets/CountUp-CjcC9lP3.css","assets/CountUp-Drc5CCuy.js","assets/DailyView-BeTm6pnX.js","assets/DailyView-DBmDF98N.css","assets/ExamAnswersView-BHksb16O.css","assets/ExamAnswersView-D86TsOww.js","assets/ExamDesk-B15ILY-a.js","assets/ExamDesk-D12kqb7m.css","assets/ExamResultView-C8Nelo3N.css","assets/ExamResultView-CYHLg33o.js","assets/ExamRunView-BiLk7S6S.css","assets/ExamRunView-iyWxlSyr.js","assets/ExamStartView-Bceq_Uoa.css","assets/ExamStartView-VhAtDAF4.js","assets/ExamTopicsView-BdDWXxbQ.css","assets/ExamTopicsView-QeCAoxuD.js","assets/ExamView-B3hyqsW_.css","assets/ExamView-Dv2ga7_6.js","assets/FinishParty-C9UoruLX.js","assets/FinishParty-Do8Q5q51.css","assets/FlowPanel-CetowJ7M.css","assets/FlowPanel-CtL6iLcM.js","assets/FriendsCard-C5bl5yvR.css","assets/FriendsCard-DC2QRdLX.js","assets/FriendsView-CcY2sTAX.js","assets/FriendsView-Co5aXLc3.css","assets/GameFoot-CaJtAQeJ.css","assets/GameFoot-ClBqt7Lk.js","assets/GameHud-BUrw3PVU.js","assets/GameHud-NJ2Y-iR3.css","assets/LearnView-9-q5U9rI.js","assets/LearnView-C8P8EIc3.css","assets/LessonView-B7I__l9N.js","assets/LessonView-Br9Xub8m.css","assets/LevelBadge-COadzx8L.css","assets/LevelBadge-DfEdNqmy.js","assets/LevelMark-BkeMZM5E.js","assets/LevelMark-L4phWJ3A.css","assets/LevelUp-Cwy9xJjD.js","assets/LevelUp-c5QcNFgf.css","assets/MessageCard-LfyK60ou.js","assets/MessageCard-ORMgbSWG.css","assets/MistakeCard-C4SZv5U8.css","assets/MistakeCard-q6P5CnxZ.js","assets/ModeIntro-9Vv_eeXo.css","assets/ModeIntro-CrV3fAqi.js","assets/NumbersView-D-LlM5no.js","assets/NumbersView-D0qwG1aw.css","assets/OutcomeView-CGyi8e7d.js","assets/OutcomeView-DmeDCShL.css","assets/PageHero-BzkibK-z.css","assets/PageHero-V9CxGXpf.js","assets/PageRules-BTVjX5Pp.css","assets/PageRules-CRNF5nYT.js","assets/PaidView-BXaRLTSZ.js","assets/PaidView-U-Z5OZo4.css","assets/PassFormView-H6xvP2EX.css","assets/PassFormView-i_PUSLPV.js","assets/PassView-DJch0eic.css","assets/PassView-DWjHX-JN.js","assets/PayView-CLdc1Ayc.js","assets/PayView-CbsDNHdi.css","assets/PlayView-BaAwGrAF.css","assets/PlayView-DdSUIdxq.js","assets/PracticeBlock-DclpxHVo.css","assets/PracticeBlock-DslyS2k7.js","assets/PriorityView-DGhiIwDf.css","assets/PriorityView-D_96pTXy.js","assets/QuestionClock-Bk6C1d0t.js","assets/QuestionClock-CiPzvMgx.css","assets/QuestionRun-BniGAhNR.css","assets/QuestionRun-Di4SGEA2.js","assets/QuickView-DdQ0WpPg.css","assets/QuickView-sVbdkzB9.js","assets/RoadTrack-Cc0PgHbn.js","assets/RoadTrack-DeQrfA4x.css","assets/RuleTag.vue_vue_type_script_setup_true_lang-Dvf1CAWx.js","assets/ShareButton-BJ3ad8vt.js","assets/ShareButton-JTU739g_.css","assets/SignsView-Cw-LiEFu.css","assets/SignsView-DZHQr7tC.js","assets/StarRow-BXjZvM1N.css","assets/StarRow-DrwhyCg6.js","assets/StrengthBar-OrmAVe7E.css","assets/StrengthBar-wf7l5Dv9.js","assets/StudioView-DAax2RMf.js","assets/StudioView-UO1cbG9P.css","assets/StyleView-BfJAkMYa.js","assets/StyleView-CeKPjaMA.css","assets/SurvivalView-BMxEnxPx.css","assets/SurvivalView-DkZmmXj7.js","assets/TextCard-CdC9DeGQ.js","assets/TextCard-Dnm7LCk4.css","assets/TheoryView-AOas1IhD.css","assets/TheoryView-rGqrPzfn.js","assets/TopicView-BKAo6vMK.js","assets/TopicView-CO8ONM-a.css","assets/VehicleIcon-CPy902nj.css","assets/VehicleIcon-D0JSRO0p.js","assets/WalletCard-BJUS3dWG.css","assets/WalletCard-tXwM_ufM.js","assets/WeekRow-Cqdgp8WP.js","assets/WeekRow-Dv4FYNSZ.css","assets/clock-BVYarM1B.js","assets/clock-CmoMAbXT.css","assets/decorate-BHUXQB15.js","assets/decorate-yVA5u-xY.css","assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2","assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2","assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2","assets/geist-latin-wght-normal-BgDaEnEv.woff2","assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2","assets/index-52SNe57_.css","assets/index-DanOLNYD.js","assets/lesson-scenes-VOXvAqLe.js","assets/party-CeOtb6Mi.css","assets/party-zwkphIZG.js","assets/pass-3d-Dc-ua4yd.js","assets/pass-size-kZCubYIX.js","assets/result-C9i22L97.js","assets/round-BmmZde-g.js","assets/scores-CYUDgk3z.js","assets/time-D813AEaA.js","badge.png","content/auto.8905cd2305.json","content/motor.9aeaae8a4f.json","content/scooter.40f2477eb2.json","icon-192.png","icon-512.png","icon-apple.png","icon-rond.png","icon.svg","manifest.webmanifest"]
/** The script that belongs to this version: an index.html without it is an older one from a cache on the way. */
const MAIN = 'assets/index-DanOLNYD.js'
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
