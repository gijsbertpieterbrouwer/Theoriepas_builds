// The service worker of Theoriepas: the app works without a connection, and a new version comes in one piece. build/pwa.ts fills in the
// list of files and writes it as sw.js. src/updates.ts decides when a new version may take over.
const VERSION = 'fdf404ec8ae0'
/** Everything of this version, relative to this file. The names of assets and content hold their version. */
const FILES = ["assets/BattleNewView-CDCALIhr.js","assets/BattleNewView-DsHACVnN.css","assets/BattlePlayView-BCmsdrVu.js","assets/BattleView-D_tq64X8.css","assets/BattleView-iB_B5Qys.js","assets/BeginView-Dd79-9Gy.css","assets/BeginView-zGmo4F1-.js","assets/CarefulView-BrbN6SBh.css","assets/CarefulView-Cd1aTwc1.js","assets/ChallengeView-BlOIIay2.css","assets/ChallengeView-BrC3-PFL.js","assets/ConfettiBurst-C80Zy12d.css","assets/ConfettiBurst-DgdMr0Fc.js","assets/ConfirmDialog-BNzSohzr.js","assets/ConfirmDialog-Db-sYqJh.css","assets/CountUp-CjcC9lP3.css","assets/CountUp-uK_Ze0oM.js","assets/DailyView-C4IULyCN.js","assets/DailyView-DBmDF98N.css","assets/ExamAnswersView-BHksb16O.css","assets/ExamAnswersView-CzTKWScE.js","assets/ExamDesk-CVoXHEaY.js","assets/ExamDesk-D12kqb7m.css","assets/ExamResultView-C8Nelo3N.css","assets/ExamResultView-VhXNk86l.js","assets/ExamRunView-BiLk7S6S.css","assets/ExamRunView-CyuWqWhP.js","assets/ExamStartView-Bceq_Uoa.css","assets/ExamStartView-Cpg0JG8k.js","assets/ExamTopicsView-BdDWXxbQ.css","assets/ExamTopicsView-DgY6AAwN.js","assets/ExamView-B3hyqsW_.css","assets/ExamView-BgaTZF2R.js","assets/FinishParty-C3LPnbL3.js","assets/FinishParty-Do8Q5q51.css","assets/FlowPanel-BRxykqPe.js","assets/FlowPanel-CetowJ7M.css","assets/FriendsCard-BAIrAJwC.js","assets/FriendsCard-C5bl5yvR.css","assets/FriendsView-DN0DOFgE.css","assets/FriendsView-_vnyOC-o.js","assets/GameFoot--QKY8CQl.js","assets/GameFoot-CaJtAQeJ.css","assets/GameHud-Bcv3400w.js","assets/GameHud-NJ2Y-iR3.css","assets/LearnView-BAIcOeZs.js","assets/LearnView-C8P8EIc3.css","assets/LessonView-Br9Xub8m.css","assets/LessonView-RXd1MULh.js","assets/LevelBadge-BO0sg8i7.js","assets/LevelBadge-COadzx8L.css","assets/LevelMark-L4phWJ3A.css","assets/LevelMark-WuQsnSDm.js","assets/LevelUp-c5QcNFgf.css","assets/LevelUp-jfRhcsvj.js","assets/MessageCard-CfF7G8N_.js","assets/MessageCard-ORMgbSWG.css","assets/MistakeCard-BD3LVTCf.js","assets/MistakeCard-C4SZv5U8.css","assets/ModeIntro-9Vv_eeXo.css","assets/ModeIntro-DdqjukEG.js","assets/NumbersView-D0qwG1aw.css","assets/NumbersView-mnJIbI7u.js","assets/OutcomeView-DdJrqzbw.js","assets/OutcomeView-DmeDCShL.css","assets/PageHero-BubtF4sB.js","assets/PageHero-BzkibK-z.css","assets/PageRules-BTVjX5Pp.css","assets/PageRules-BzYgVwb9.js","assets/PaidView-BU8W7OXz.js","assets/PaidView-U-Z5OZo4.css","assets/PassFormView-CoKzjaBI.js","assets/PassFormView-H6xvP2EX.css","assets/PassView-BNt7mX4t.js","assets/PassView-D6BrWMma.css","assets/PayView-BiKc1GWj.js","assets/PayView-CbsDNHdi.css","assets/PlayView-BM0Oop7F.js","assets/PlayView-BaAwGrAF.css","assets/PracticeBlock-BV3TavpD.js","assets/PracticeBlock-DclpxHVo.css","assets/PriorityView-DGhiIwDf.css","assets/PriorityView-FkR4sM6U.js","assets/QuestionClock-CiPzvMgx.css","assets/QuestionClock-DowjPqkb.js","assets/QuestionRun-BniGAhNR.css","assets/QuestionRun-DvuPOh7W.js","assets/QuickView-DdQ0WpPg.css","assets/QuickView-gCMUW0Kd.js","assets/RoadTrack-BzrZUrgN.js","assets/RoadTrack-DeQrfA4x.css","assets/RuleTag.vue_vue_type_script_setup_true_lang-CvIqI4wI.js","assets/ShareButton-C8-anYgQ.js","assets/ShareButton-CpOHoyZv.css","assets/SignsView-C8PsOIF4.js","assets/SignsView-Cw-LiEFu.css","assets/StarRow-BXjZvM1N.css","assets/StarRow-DvpUFPXK.js","assets/StrengthBar-CVrdl35l.js","assets/StrengthBar-OrmAVe7E.css","assets/StudioView-B6_8BSqM.js","assets/StudioView-tiUo6kzV.css","assets/StyleView-BukS8_qS.js","assets/StyleView-CeKPjaMA.css","assets/SurvivalView-B1ZBeyWc.js","assets/SurvivalView-BMxEnxPx.css","assets/TextCard-BkjkJc5c.js","assets/TextCard-Dnm7LCk4.css","assets/TheoryView-AOas1IhD.css","assets/TheoryView-tKOgB__g.js","assets/TopicView-C60ruSFH.js","assets/TopicView-CO8ONM-a.css","assets/TrophyCase-BiWCkCxP.js","assets/TrophyCase-NP5UqZZF.css","assets/VehicleIcon-CPy902nj.css","assets/VehicleIcon-CqPC1xej.js","assets/WalletCard-BJUS3dWG.css","assets/WalletCard-CX9l9na9.js","assets/WeekRow-B1mAudlF.js","assets/WeekRow-Dv4FYNSZ.css","assets/clock-CmoMAbXT.css","assets/clock-DlEsFvjq.js","assets/decorate-Cecch6T-.js","assets/decorate-JUtjnN_u.css","assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2","assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2","assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2","assets/geist-latin-wght-normal-BgDaEnEv.woff2","assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2","assets/index-5vWKehFk.css","assets/index-B3U6Lm4T.js","assets/invite-picture-ehmTNfc9.js","assets/lesson-scenes-DZ39b-qt.js","assets/party-CeOtb6Mi.css","assets/party-Coc1N5dl.js","assets/pass-3d-D2vnewKg.js","assets/pass-size-kZCubYIX.js","assets/result-D-gAwtbW.js","assets/round-v-xH4hoy.js","assets/scores-CYUDgk3z.js","assets/time-D813AEaA.js","badge.png","content/auto.f891042f6a.json","content/motor.79a3892ae4.json","content/scooter.bd602479e0.json","icon-192.png","icon-512.png","icon-apple.png","icon-rond.png","icon.svg","manifest.webmanifest"]
/** The script that belongs to this version: an index.html without it is an older one from a cache on the way. */
const MAIN = 'assets/index-B3U6Lm4T.js'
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
