// The service worker of Theoriepas: the app works without a connection, and a new version comes in one piece. build/pwa.ts fills in the
// list of files and writes it as sw.js. src/updates.ts decides when a new version may take over.
const VERSION = '3d987fe557be'
/** Everything of this version, relative to this file. The names of assets and content hold their version. */
const FILES = ["assets/BattleNewView-Cg5T5EeY.js","assets/BattleNewView-DsHACVnN.css","assets/BattlePlayView-CQR8lSbg.js","assets/BattleView-C-TZcKVF.css","assets/BattleView-DZZ3eVZW.js","assets/BeginView-BKBNfhLo.js","assets/BeginView-Dd79-9Gy.css","assets/CarefulView-BrbN6SBh.css","assets/CarefulView-uEZOhnYk.js","assets/ChallengeView-BlOIIay2.css","assets/ChallengeView-DZ2Ahe-c.js","assets/ConfettiBurst-BdSlVRrt.js","assets/ConfettiBurst-C80Zy12d.css","assets/ConfirmDialog-Db-sYqJh.css","assets/ConfirmDialog-x5bUfJAP.js","assets/CountUp-CjcC9lP3.css","assets/CountUp-Cv1ogi5i.js","assets/DailyView-Cc3K65vB.js","assets/DailyView-DBmDF98N.css","assets/ExamAnswersView-BHksb16O.css","assets/ExamAnswersView-CaLB_Msz.js","assets/ExamDesk-D12kqb7m.css","assets/ExamDesk-EzSnR70q.js","assets/ExamResultView-C8Nelo3N.css","assets/ExamResultView-Ddo-9blD.js","assets/ExamRunView-BiLk7S6S.css","assets/ExamRunView-aqxA9VrX.js","assets/ExamStartView-Bceq_Uoa.css","assets/ExamStartView-Dlgwzgxb.js","assets/ExamTopicsView-BdDWXxbQ.css","assets/ExamTopicsView-NYEiDY3H.js","assets/ExamView-B3hyqsW_.css","assets/ExamView-BRemiyiX.js","assets/FinishParty-BM5t1pfl.js","assets/FinishParty-Do8Q5q51.css","assets/FlowPanel-CetowJ7M.css","assets/FlowPanel-aIinPZlV.js","assets/FriendsCard-C5bl5yvR.css","assets/FriendsCard-C7Yoo2ev.js","assets/FriendsView-BI-IqkK_.js","assets/FriendsView-Bh43gQcK.css","assets/GameFoot-CaJtAQeJ.css","assets/GameFoot-jdvZ5Vmv.js","assets/GameHud-DliGSMdf.js","assets/GameHud-NJ2Y-iR3.css","assets/LearnView-C5CbUJug.js","assets/LearnView-C8P8EIc3.css","assets/LessonView-Br9Xub8m.css","assets/LessonView-ri8IoRMj.js","assets/LevelBadge-C9LTLY_n.js","assets/LevelBadge-COadzx8L.css","assets/LevelMark-CsNIPx03.js","assets/LevelMark-L4phWJ3A.css","assets/LevelUp-c5QcNFgf.css","assets/LevelUp-kwBtkWGX.js","assets/MessageCard-BMQ50Bus.css","assets/MessageCard-EK_pZyoS.js","assets/MistakeCard-C4SZv5U8.css","assets/MistakeCard-CN3LF_Eo.js","assets/ModeIntro-9Vv_eeXo.css","assets/ModeIntro-BvwJ3NcM.js","assets/NumbersView-D0qwG1aw.css","assets/NumbersView-KkZ0_sBF.js","assets/OutcomeView-DmeDCShL.css","assets/OutcomeView-iVGqHFds.js","assets/PageHero-BzkibK-z.css","assets/PageHero-ExNoBvxG.js","assets/PageRules-BTVjX5Pp.css","assets/PageRules-Dfp6dFdg.js","assets/PaidView-C7WsPaUU.js","assets/PaidView-U-Z5OZo4.css","assets/PassFormView-Bg83yH3e.js","assets/PassFormView-H6xvP2EX.css","assets/PassView-D6BrWMma.css","assets/PassView-DOKBmbSL.js","assets/PayView-CbsDNHdi.css","assets/PayView-rbs4Wm0R.js","assets/PlayView-BaAwGrAF.css","assets/PlayView-DeP81cpZ.js","assets/PracticeBlock-BEN7MrVF.js","assets/PracticeBlock-DclpxHVo.css","assets/PriorityView-Bc_PYM8q.js","assets/PriorityView-DGhiIwDf.css","assets/QuestionClock-BqWHZFL3.js","assets/QuestionClock-CiPzvMgx.css","assets/QuestionRun-BniGAhNR.css","assets/QuestionRun-o9c5oLl4.js","assets/QuickView-DR4474FG.js","assets/QuickView-DdQ0WpPg.css","assets/RoadTrack-Bd_kRrQG.js","assets/RoadTrack-DeQrfA4x.css","assets/RuleTag.vue_vue_type_script_setup_true_lang-9x04Opmk.js","assets/ShareButton-CJT59um8.js","assets/ShareButton-CpOHoyZv.css","assets/SignsView-Cw-LiEFu.css","assets/SignsView-DMn_bheg.js","assets/StarRow-BXjZvM1N.css","assets/StarRow-bTdb-ZZS.js","assets/StrengthBar-C-LIDbde.js","assets/StrengthBar-OrmAVe7E.css","assets/StudioView-DrrlgNHm.js","assets/StudioView-tiUo6kzV.css","assets/StyleView-CeKPjaMA.css","assets/StyleView-FKnSf598.js","assets/SurvivalView-BMxEnxPx.css","assets/SurvivalView-CxDhXqaT.js","assets/TextCard-Db3u0qN3.js","assets/TextCard-Dnm7LCk4.css","assets/TheoryView-AOas1IhD.css","assets/TheoryView-Cag53dV5.js","assets/TopicView-CFbnwK3c.js","assets/TopicView-CO8ONM-a.css","assets/TrophyCase-HN4PPueb.js","assets/TrophyCase-NP5UqZZF.css","assets/VehicleIcon-CPy902nj.css","assets/VehicleIcon-DXJYo4tK.js","assets/WalletCard-BJUS3dWG.css","assets/WalletCard-CDvJ2kiE.js","assets/WeekRow-Dv4FYNSZ.css","assets/WeekRow-Dx1OMT_K.js","assets/clock-C7fvTLTd.js","assets/clock-CmoMAbXT.css","assets/decorate-Dc0BwNKl.js","assets/decorate-JUtjnN_u.css","assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2","assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2","assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2","assets/geist-latin-wght-normal-BgDaEnEv.woff2","assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2","assets/index-B3QtPfrK.js","assets/index-CllP-gXT.css","assets/invite-picture-C-ELrfvS.js","assets/lesson-scenes-CKMcGN0w.js","assets/party-B_Uos2aB.js","assets/party-CeOtb6Mi.css","assets/pass-3d-C-46131s.js","assets/pass-size-kZCubYIX.js","assets/result-B4yfX7Fb.js","assets/round-DXrpLlkD.js","assets/scores-CYUDgk3z.js","assets/time-D813AEaA.js","badge.png","content/auto.f891042f6a.json","content/motor.79a3892ae4.json","content/scooter.bd602479e0.json","icon-192.png","icon-512.png","icon-apple.png","icon-rond.png","icon.svg","manifest.webmanifest"]
/** The script that belongs to this version: an index.html without it is an older one from a cache on the way. */
const MAIN = 'assets/index-B3QtPfrK.js'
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
