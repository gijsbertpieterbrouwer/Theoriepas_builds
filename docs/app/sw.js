// The service worker of Theoriepas: the app works without a connection, and a new version comes in one piece. build/pwa.ts fills in the
// list of files and writes it as sw.js. src/updates.ts decides when a new version may take over.
const VERSION = '088d5a7537d6'
/** Everything of this version, relative to this file. The names of assets and content hold their version. */
const FILES = ["assets/BattleNewView--_sYgmiB.js","assets/BattleNewView-CBJ4UtpM.css","assets/BattlePlayView-4OGGD49g.css","assets/BattlePlayView-Bn2vByiD.js","assets/BattleView-DLGTu2HY.js","assets/BattleView-DoO40qQv.css","assets/BattleWorld-DLBxf_OW.css","assets/BattleWorld-z9bYI27m.js","assets/BeginView-Dd79-9Gy.css","assets/BeginView-QUxFlxVv.js","assets/CarefulView-BrbN6SBh.css","assets/CarefulView-DtUE4FGu.js","assets/ChallengeView-BlOIIay2.css","assets/ChallengeView-CTsMlMev.js","assets/ClashArt-CFAVAwp9.css","assets/ClashArt-DvufLTN6.js","assets/ConfettiBurst-B1-4msJR.js","assets/ConfettiBurst-C80Zy12d.css","assets/ConfirmDialog-DKXWUENE.js","assets/ConfirmDialog-Db-sYqJh.css","assets/CountUp-CIzYlYbK.js","assets/CountUp-CjcC9lP3.css","assets/DailyView-CfrSK2Vy.js","assets/DailyView-DBmDF98N.css","assets/ExamAnswersView-BHksb16O.css","assets/ExamAnswersView-BOJW32oa.js","assets/ExamDesk-D12kqb7m.css","assets/ExamDesk-DKc9j0JR.js","assets/ExamResultView-C8Nelo3N.css","assets/ExamResultView-Cf2VY8CX.js","assets/ExamRunView-BiLk7S6S.css","assets/ExamRunView-Bqk3iYC2.js","assets/ExamStartView-Bceq_Uoa.css","assets/ExamStartView-PlENhJ-R.js","assets/ExamTopicsView-BdDWXxbQ.css","assets/ExamTopicsView-CvBbg6Vr.js","assets/ExamView-BULaXfvI.css","assets/ExamView-NGFIG00a.js","assets/FinishParty-Bz31a3i2.js","assets/FinishParty-Do8Q5q51.css","assets/FlowPanel-CetowJ7M.css","assets/FlowPanel-IcSbXO97.js","assets/FriendInvite.vue_vue_type_script_setup_true_lang-BpMMNDN0.js","assets/FriendView-BLMaGvR-.js","assets/FriendView-MteupaHO.css","assets/FriendsCard-DarShXY3.css","assets/FriendsCard-LCp1gWpl.js","assets/FriendsView-BUIQzLiG.js","assets/FriendsView-DQkfO_h3.css","assets/GameFoot-CaJtAQeJ.css","assets/GameFoot-DasMhdlq.js","assets/GameHud-NJ2Y-iR3.css","assets/GameHud-Y4ms-Ugh.js","assets/LearnView-C8P8EIc3.css","assets/LearnView-bp0xRBxX.js","assets/LessonView-D1hUevgn.css","assets/LessonView-_LZ0KFcf.js","assets/LevelBadge-BugJEkz4.js","assets/LevelBadge-COadzx8L.css","assets/LevelMark-4Sm6BamD.js","assets/LevelMark-L4phWJ3A.css","assets/LevelUp-B6nXVQxA.js","assets/LevelUp-c5QcNFgf.css","assets/MessageCard-DiqMu7Gt.css","assets/MessageCard-_T4P2cdi.js","assets/MistakeCard-BOZcLT3l.js","assets/MistakeCard-C4SZv5U8.css","assets/ModeIntro-9Vv_eeXo.css","assets/ModeIntro-DyXkPGKp.js","assets/NumbersView-CTAoOsJ0.css","assets/NumbersView-D4wI41HU.js","assets/OutcomeView-CurHBA3K.js","assets/OutcomeView-DmeDCShL.css","assets/PageHero-BzkibK-z.css","assets/PageHero-Cn7odYhU.js","assets/PageRules-BTVjX5Pp.css","assets/PageRules-riUJFKdd.js","assets/PaidView-BWwxdYOY.js","assets/PaidView-U-Z5OZo4.css","assets/PassFormView-C604ZU-I.js","assets/PassFormView-H6xvP2EX.css","assets/PassView-8DcaQG6N.css","assets/PassView-BqEbSEI3.js","assets/PayView-BpVLUUKE.js","assets/PayView-CbsDNHdi.css","assets/PlayView-BaAwGrAF.css","assets/PlayView-DZ0kB8wo.js","assets/PracticeBlock-6O2Dv6hn.js","assets/PracticeBlock-DclpxHVo.css","assets/PriorityView-B2qBN8vb.js","assets/PriorityView-Du5invFk.css","assets/QuestionClock-CiPzvMgx.css","assets/QuestionClock-krf432nf.js","assets/QuestionRun-MwuxY93-.css","assets/QuestionRun-tTNsiu__.js","assets/QuickView-C6uwaPtX.js","assets/QuickView-DdQ0WpPg.css","assets/RoadTrack-DeQrfA4x.css","assets/RoadTrack-yrGJ1_A0.js","assets/RuleTag.vue_vue_type_script_setup_true_lang-D3rkmRHq.js","assets/ShareButton-BwQ564Oz.js","assets/ShareButton-CpOHoyZv.css","assets/SignsView-CSM29-4p.css","assets/SignsView-D5yX_DZO.js","assets/StarRow-BXjZvM1N.css","assets/StarRow-BzIyPV0f.js","assets/StickerSheet-BXXyhEUJ.js","assets/StickerSheet-CbLiynCp.css","assets/StrengthBar-OrmAVe7E.css","assets/StrengthBar-Wf9fLBqH.js","assets/StudioView-A-j2e0EA.js","assets/StudioView-Cys5wNIW.css","assets/StyleView-CeKPjaMA.css","assets/StyleView-F5U6Ep-Y.js","assets/SurvivalView-BMxEnxPx.css","assets/SurvivalView-Cjim4Ysz.js","assets/TextCard-BQUVlETU.js","assets/TextCard-Dnm7LCk4.css","assets/TheoryView-5j8Cf5L0.js","assets/TheoryView-AOas1IhD.css","assets/TopicView-BLIZGnsm.js","assets/TopicView-CO8ONM-a.css","assets/TrophyCase-DA-MG10R.js","assets/TrophyCase-NP5UqZZF.css","assets/VehicleIcon-BEAVIbaS.js","assets/VehicleIcon-CPy902nj.css","assets/WalletCard-BJUS3dWG.css","assets/WalletCard-FSKC5rU4.js","assets/WeekRow-Dv4FYNSZ.css","assets/WeekRow-GAf7HxMP.js","assets/clock-CmoMAbXT.css","assets/clock-cRHRrkRC.js","assets/decorate-B2YO2d1l.css","assets/decorate-BQ9cMNXO.js","assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2","assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2","assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2","assets/geist-latin-wght-normal-BgDaEnEv.woff2","assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2","assets/index-BL8tQKKX.css","assets/index-BLplzgVw.js","assets/invite-picture-CuM_2npl.js","assets/lesson-scenes-DliWU4z3.js","assets/party-CeOtb6Mi.css","assets/party-D59Qt9Cj.js","assets/pass-3d-DvHnGIFU.js","assets/pass-size-kZCubYIX.js","assets/result-fM4Ltghw.js","assets/round-CBJIuGmt.js","assets/scores-CYUDgk3z.js","assets/time-D813AEaA.js","badge.png","content/auto.f891042f6a.json","content/motor.79a3892ae4.json","content/scooter.bd602479e0.json","icon-192.png","icon-512.png","icon-apple.png","icon-rond.png","icon.svg","manifest.webmanifest"]
/** The script that belongs to this version: an index.html without it is an older one from a cache on the way. */
const MAIN = 'assets/index-BLplzgVw.js'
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

// --- A message from the Worker (cloud/scores/push.js): { title, body, url, act }; `act`: the words on a button that opens it (not on an iPhone)
/** Only a place inside the app. */
const inside = (url) => (/^#\/[\w/-]*$/.test(url) ? url : '#/')
self.addEventListener('push', (event) => {
  let said = {}
  try { said = event.data?.json() ?? {} } catch { /* then without words of its own */ }
  const url = inside(said.url)
  event.waitUntil(Promise.all([
    self.registration.showNotification(said.title || 'Theoriepas', { body: said.body || 'Er is nieuws voor je.', icon: './icon-192.png', badge: './badge.png', tag: said.url || 'nieuws', renotify: true, lang: 'nl', data: { url }, ...(said.act ? { actions: [{ action: 'open', title: said.act }] } : {}) }),
    // With the app open a phone shows it only small, at the top: then the app shows it too (src/news.ts).
    self.clients.matchAll({ type: 'window' }).then((pages) => { for (const page of pages) if (page.visibilityState === 'visible') page.postMessage({ news: { title: said.title || 'Theoriepas', body: said.body || 'Er is nieuws voor je.', act: said.act, url: url.slice(1) } }) }),
  ]))
})
self.addEventListener('notificationclick', (event) => {
  event.notification.close()
  const url = inside(event.notification.data?.url)
  event.waitUntil((async () => {
    const open = (await self.clients.matchAll({ type: 'window', includeUncontrolled: true }))[0]
    if (!open) return self.clients.openWindow(new URL(url, self.registration.scope).href)
    await open.focus()
    open.postMessage({ open: url.slice(1) })
  })())
})
