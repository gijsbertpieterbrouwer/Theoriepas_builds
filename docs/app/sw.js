// The service worker of Theoriepas: the app works without a connection, and a new version comes in one piece. build/pwa.ts fills in the
// list of files and writes it as sw.js. src/updates.ts decides when a new version may take over.
const VERSION = '25139fb3cfd0'
/** Everything of this version, relative to this file. The names of assets and content hold their version. */
const FILES = ["assets/BattleNewView-C--ZMPk8.js","assets/BattleNewView-C37haFkQ.css","assets/BattlePlayView-DtGNp2Q8.js","assets/BattleView-e2yukLZK.js","assets/BattleView-zJuTW_vW.css","assets/BeginView-DAKSybR5.js","assets/BeginView-Dd79-9Gy.css","assets/CarefulView-BrbN6SBh.css","assets/CarefulView-CnAh0bVV.js","assets/ChallengeView-BhSNFA0a.js","assets/ChallengeView-BlOIIay2.css","assets/ConfettiBurst-C80Zy12d.css","assets/ConfettiBurst-ChY6lVYe.js","assets/ConfirmDialog-Cml7vJ8D.js","assets/ConfirmDialog-Db-sYqJh.css","assets/CountUp-BKMeeSBF.js","assets/CountUp-CjcC9lP3.css","assets/DailyView-D5kjRSaM.js","assets/DailyView-DBmDF98N.css","assets/ExamAnswersView-BHksb16O.css","assets/ExamAnswersView-BkEinp4_.js","assets/ExamDesk-D12kqb7m.css","assets/ExamDesk-DrXQ6dDB.js","assets/ExamResultView-C8Nelo3N.css","assets/ExamResultView-CbDHvYt2.js","assets/ExamRunView-BiLk7S6S.css","assets/ExamRunView-ibXuOKqw.js","assets/ExamStartView-Bceq_Uoa.css","assets/ExamStartView-DTZ3b9T3.js","assets/ExamTopicsView-BdDWXxbQ.css","assets/ExamTopicsView-XiMFO84s.js","assets/ExamView-B3hyqsW_.css","assets/ExamView-BEadycKO.js","assets/FinishParty-CYn9awtd.js","assets/FinishParty-Do8Q5q51.css","assets/FlowPanel-BfejPoiD.js","assets/FlowPanel-CetowJ7M.css","assets/FriendsCard-C5bl5yvR.css","assets/FriendsCard-C8GYhBTD.js","assets/FriendsView-DN0DOFgE.css","assets/FriendsView-sFCsg72f.js","assets/GameFoot-CaJtAQeJ.css","assets/GameFoot-Ch9rIcBL.js","assets/GameHud-DrHQYTZX.js","assets/GameHud-NJ2Y-iR3.css","assets/LearnView-BMf6lI0t.js","assets/LearnView-C8P8EIc3.css","assets/LessonView-Br9Xub8m.css","assets/LessonView-pZui_S78.js","assets/LevelBadge-CDAgPYZz.js","assets/LevelBadge-COadzx8L.css","assets/LevelMark-D4QTu0Uj.js","assets/LevelMark-L4phWJ3A.css","assets/LevelUp-C4G2CUWf.js","assets/LevelUp-c5QcNFgf.css","assets/MessageCard-Dhcd0j21.js","assets/MessageCard-ORMgbSWG.css","assets/MistakeCard-C-_WeK2j.js","assets/MistakeCard-C4SZv5U8.css","assets/ModeIntro-9Vv_eeXo.css","assets/ModeIntro-yUvaDtNx.js","assets/NumbersView-CfszpsyU.js","assets/NumbersView-D0qwG1aw.css","assets/OutcomeView-Bp-91tFe.js","assets/OutcomeView-DmeDCShL.css","assets/PageHero-BzkibK-z.css","assets/PageHero-DJ8WeB4D.js","assets/PageRules-BTVjX5Pp.css","assets/PageRules-CqYXlWG8.js","assets/PaidView-BxKVvZg_.js","assets/PaidView-U-Z5OZo4.css","assets/PassFormView-B1uwko8z.js","assets/PassFormView-H6xvP2EX.css","assets/PassView-D6BrWMma.css","assets/PassView-cpODI99N.js","assets/PayView-B7u809cO.js","assets/PayView-CbsDNHdi.css","assets/PlayView-BaAwGrAF.css","assets/PlayView-DCLg6F-W.js","assets/PracticeBlock-CJiBNj3O.js","assets/PracticeBlock-DclpxHVo.css","assets/PriorityView-DGhiIwDf.css","assets/PriorityView-zC4VJYg3.js","assets/QuestionClock-BE1Uu23V.js","assets/QuestionClock-CiPzvMgx.css","assets/QuestionRun-BniGAhNR.css","assets/QuestionRun-DIwbt_53.js","assets/QuickView-DdQ0WpPg.css","assets/QuickView-WlAo9xdi.js","assets/RoadTrack-CIq-8lez.js","assets/RoadTrack-DeQrfA4x.css","assets/RuleTag.vue_vue_type_script_setup_true_lang-lbVERwhj.js","assets/ShareButton-JTU739g_.css","assets/ShareButton-w-52SoIb.js","assets/SignsView-Cw-LiEFu.css","assets/SignsView-k8c4oP29.js","assets/StarRow-BXjZvM1N.css","assets/StarRow-Sildxb6B.js","assets/StrengthBar-JqxTjZeH.js","assets/StrengthBar-OrmAVe7E.css","assets/StudioView-D3G8_5Ty.js","assets/StudioView-UO1cbG9P.css","assets/StyleView-CeKPjaMA.css","assets/StyleView-WAhqt0LP.js","assets/SurvivalView-BMxEnxPx.css","assets/SurvivalView-yFnyJIT1.js","assets/TextCard-BMUbI9TH.js","assets/TextCard-Dnm7LCk4.css","assets/TheoryView-AOas1IhD.css","assets/TheoryView-DG5HtgcT.js","assets/TopicView-BUIQ7Ml3.js","assets/TopicView-CO8ONM-a.css","assets/TrophyCase-CkjuuY0N.js","assets/TrophyCase-hp9Iw3oW.css","assets/VehicleIcon-CPy902nj.css","assets/VehicleIcon-EGJh71w_.js","assets/WalletCard-BJUS3dWG.css","assets/WalletCard-DfSPOycE.js","assets/WeekRow-CgmgynXO.js","assets/WeekRow-Dv4FYNSZ.css","assets/clock-CmoMAbXT.css","assets/clock-DEy8Moqk.js","assets/decorate-j1yZhgYo.js","assets/decorate-yVA5u-xY.css","assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2","assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2","assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2","assets/geist-latin-wght-normal-BgDaEnEv.woff2","assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2","assets/index-BLGqU5M0.js","assets/index-DwIyxqi8.css","assets/lesson-scenes-BYJIvoFr.js","assets/party-BgLd38Q9.js","assets/party-CeOtb6Mi.css","assets/pass-3d-D_uhTQ6d.js","assets/pass-size-kZCubYIX.js","assets/result-6CCnilVh.js","assets/round-Ednx0DgH.js","assets/scores-CYUDgk3z.js","assets/time-D813AEaA.js","badge.png","content/auto.8905cd2305.json","content/motor.9aeaae8a4f.json","content/scooter.40f2477eb2.json","icon-192.png","icon-512.png","icon-apple.png","icon-rond.png","icon.svg","manifest.webmanifest"]
/** The script that belongs to this version: an index.html without it is an older one from a cache on the way. */
const MAIN = 'assets/index-BLGqU5M0.js'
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
