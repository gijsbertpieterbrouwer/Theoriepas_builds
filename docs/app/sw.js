// The service worker of Theoriepas: the app works without a connection, and a new version comes in one piece. build/pwa.ts fills in the
// list of files and writes it as sw.js. src/updates.ts decides when a new version may take over.
const VERSION = '521c2792c7bf'
/** Everything of this version, relative to this file. The names of assets and content hold their version. */
const FILES = ["assets/BattlePlayView-C1kPSNHA.js","assets/BattleView-CbHbskpX.css","assets/BattleView-X3pClZ6y.js","assets/BeginView-Dd79-9Gy.css","assets/BeginView-UU-mRJ7L.js","assets/CarefulView-BY9ffBDg.js","assets/CarefulView-BrbN6SBh.css","assets/ChallengeView-BlOIIay2.css","assets/ChallengeView-C3i2uetx.js","assets/ConfettiBurst-C80Zy12d.css","assets/ConfettiBurst-niva3wbk.js","assets/ConfirmDialog-BaB3_r1e.js","assets/ConfirmDialog-Db-sYqJh.css","assets/CountUp-B2eQhT8w.js","assets/CountUp-CjcC9lP3.css","assets/DailyView-DBmDF98N.css","assets/DailyView-kF_xKcW3.js","assets/ExamAnswersView-BHksb16O.css","assets/ExamAnswersView-BYTt9DtH.js","assets/ExamDesk-BeCAdaxl.js","assets/ExamDesk-D12kqb7m.css","assets/ExamResultView-C8Nelo3N.css","assets/ExamResultView-zrZknNkt.js","assets/ExamRunView-BGYhLDGS.js","assets/ExamRunView-BiLk7S6S.css","assets/ExamStartView-Bceq_Uoa.css","assets/ExamStartView-xqS_2GSo.js","assets/ExamTopicsView-B0mKmPsp.js","assets/ExamTopicsView-BdDWXxbQ.css","assets/ExamView-B3hyqsW_.css","assets/ExamView-CTkQeZdL.js","assets/FinishParty-D0LsabAJ.js","assets/FinishParty-Do8Q5q51.css","assets/FlowPanel-CetowJ7M.css","assets/FlowPanel-CyVTcC9C.js","assets/FriendsCard-_SoM5_8c.css","assets/FriendsCard-nXwmbhl5.js","assets/FriendsView-D10Na6GV.js","assets/FriendsView-DIrkSKiw.css","assets/GameFoot-BZmfOIaa.js","assets/GameFoot-CaJtAQeJ.css","assets/GameHud-NJ2Y-iR3.css","assets/GameHud-yaWyeUMt.js","assets/LearnView-C8P8EIc3.css","assets/LearnView-zHUcD5Xl.js","assets/LessonView-Br9Xub8m.css","assets/LessonView-COfhMpEB.js","assets/LevelBadge--sf9fMzn.js","assets/LevelBadge-COadzx8L.css","assets/LevelMark-B_I461Xx.js","assets/LevelMark-L4phWJ3A.css","assets/LevelUp-JzuYoQQz.js","assets/LevelUp-c5QcNFgf.css","assets/MessageCard-Dp6Enh1O.js","assets/MessageCard-ORMgbSWG.css","assets/MistakeCard-C4SZv5U8.css","assets/MistakeCard-uCmRG5Y1.js","assets/ModeIntro-9Vv_eeXo.css","assets/ModeIntro-DmWrVs88.js","assets/NumbersView-CC3prLww.js","assets/NumbersView-D0qwG1aw.css","assets/OutcomeView-DhQ1ZSWd.js","assets/OutcomeView-DmeDCShL.css","assets/PageHero-BzkibK-z.css","assets/PageHero-DYkxEWHT.js","assets/PageRules-BTVjX5Pp.css","assets/PageRules-Df6VJjp0.js","assets/PaidView-U-Z5OZo4.css","assets/PaidView-aC5PZr-G.js","assets/PassFormView-BviPeQZX.js","assets/PassFormView-H6xvP2EX.css","assets/PassView-BPkv_gGr.js","assets/PassView-fEjB_T72.css","assets/PayView-CWPOtTPg.js","assets/PayView-CbsDNHdi.css","assets/PlayView-BgjzMv5I.css","assets/PlayView-mNewXDc_.js","assets/PracticeBlock-DclpxHVo.css","assets/PracticeBlock-DePnJHvW.js","assets/PriorityView-BTJP3Sd2.js","assets/PriorityView-DGhiIwDf.css","assets/QuestionRun-Bn-1v01F.css","assets/QuestionRun-DYHtLr2A.js","assets/QuickView-C89qZANi.js","assets/QuickView-DdQ0WpPg.css","assets/RoadTrack-C1iJqaLT.js","assets/RoadTrack-DA5c5DYj.css","assets/RuleTag.vue_vue_type_script_setup_true_lang-BQRjEvFi.js","assets/ShareButton-JTU739g_.css","assets/ShareButton-fw9xBeJM.js","assets/SignsView-Cw-LiEFu.css","assets/SignsView-CySMXTFG.js","assets/StarRow-BXjZvM1N.css","assets/StarRow-CLyL6oTN.js","assets/StrengthBar-B1QwH1EK.js","assets/StrengthBar-OrmAVe7E.css","assets/StudioView-BmQSUUJt.js","assets/StudioView-T19lVH7S.css","assets/StyleView-CeKPjaMA.css","assets/StyleView-k1IoDKiy.js","assets/SurvivalView-BJWZ1hY_.js","assets/SurvivalView-BMxEnxPx.css","assets/TextCard-Dnm7LCk4.css","assets/TextCard-DorbYLt5.js","assets/TheoryView-AOas1IhD.css","assets/TheoryView-CM9sQYmw.js","assets/TopicView-CO8ONM-a.css","assets/TopicView-Cr5X_Mng.js","assets/VehicleIcon-CPy902nj.css","assets/VehicleIcon-DuCvnFT7.js","assets/WalletCard-B3Bt099L.js","assets/WalletCard-BJUS3dWG.css","assets/WeekRow-CBoLGgW8.js","assets/WeekRow-Dv4FYNSZ.css","assets/clock-CmoMAbXT.css","assets/clock-jimoo_u-.js","assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2","assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2","assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2","assets/geist-latin-wght-normal-BgDaEnEv.woff2","assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2","assets/index-B_l1XIxO.js","assets/index-DJYKkw6M.css","assets/lesson-scenes-BcqLrc_W.js","assets/party-CeOtb6Mi.css","assets/party-K-VcXDFp.js","assets/pass-3d-fW6EJMfU.js","assets/pass-size-kZCubYIX.js","assets/result-B0_-EQIf.js","assets/round-D-ZaAxb_.js","assets/scores-CYUDgk3z.js","assets/time-D813AEaA.js","badge.png","content/auto.8905cd2305.json","content/motor.9aeaae8a4f.json","content/scooter.40f2477eb2.json","icon-192.png","icon-512.png","icon-apple.png","icon-rond.png","icon.svg","manifest.webmanifest"]
/** The script that belongs to this version: an index.html without it is an older one from a cache on the way. */
const MAIN = 'assets/index-B_l1XIxO.js'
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
