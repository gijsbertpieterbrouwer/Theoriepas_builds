// The service worker of Theoriepas: the app works without a connection, and a new version comes in one piece. build/pwa.ts fills in the
// list of files and writes it as sw.js. src/updates.ts decides when a new version may take over.
const VERSION = '1a481c1b78bd'
/** Everything of this version, relative to this file. The names of assets and content hold their version. */
const FILES = ["assets/BattlePlayView-BKOAjRwS.js","assets/BattleView-BZBUViTZ.js","assets/BattleView-BcmsOJcz.css","assets/BeginView-BJmr1ZL-.css","assets/BeginView-CJ0MwWDI.js","assets/CarefulView-BrbN6SBh.css","assets/CarefulView-BzNL_7IT.js","assets/ChallengeView-B-QMETtH.css","assets/ChallengeView-L2r5L2q5.js","assets/ConfettiBurst-C80Zy12d.css","assets/ConfettiBurst-Y7R35cy2.js","assets/ConfirmDialog-Cobi8Z7t.js","assets/ConfirmDialog-Db-sYqJh.css","assets/DailyView-CKjty8VN.js","assets/DailyView-DBmDF98N.css","assets/ExamAnswersView-BHksb16O.css","assets/ExamAnswersView-Tr2l6nev.js","assets/ExamDesk-CmZYyTWg.js","assets/ExamDesk-D12kqb7m.css","assets/ExamResultView-C8Nelo3N.css","assets/ExamResultView-CDL7fCCo.js","assets/ExamRunView-BJbMRZLz.js","assets/ExamRunView-BiLk7S6S.css","assets/ExamStartView-Bceq_Uoa.css","assets/ExamStartView-DdNJJnZz.js","assets/ExamTopicsView-BdDWXxbQ.css","assets/ExamTopicsView-Bfn6G8KW.js","assets/ExamView-CmVOwAqs.css","assets/ExamView-D8s5N2Td.js","assets/FinishParty-Do8Q5q51.css","assets/FinishParty-MjFiFDzl.js","assets/FlowPanel-CetowJ7M.css","assets/FlowPanel-D5IUS7IV.js","assets/FriendsCard-CEbOC46H.js","assets/FriendsCard-DUN061Gm.css","assets/FriendsView-CvpPG6yR.css","assets/FriendsView-DT5amgqw.js","assets/GameFoot-CaJtAQeJ.css","assets/GameFoot-XxFqvG4K.js","assets/GameHud-NJ2Y-iR3.css","assets/GameHud-ly6nWwT3.js","assets/LearnView-BCQTG-B8.js","assets/LearnView-C8P8EIc3.css","assets/LessonView-B7KdgYOz.css","assets/LessonView-DogA-zVn.js","assets/LevelBadge-COadzx8L.css","assets/LevelBadge-DDoMJLou.js","assets/LevelMark-BIwr40yr.js","assets/LevelMark-L4phWJ3A.css","assets/LevelUp-ColzYpwM.js","assets/LevelUp-c5QcNFgf.css","assets/MessageCard-D6SgF9ib.js","assets/MessageCard-ORMgbSWG.css","assets/MistakeCard-BgmfB8Iy.js","assets/MistakeCard-C4SZv5U8.css","assets/ModeIntro-9Vv_eeXo.css","assets/ModeIntro-YTV141oM.js","assets/NumbersView-C4LoasGM.js","assets/NumbersView-D0qwG1aw.css","assets/OutcomeView-CAzGYSXP.js","assets/OutcomeView-DjOohpSs.css","assets/PageHero-BzkibK-z.css","assets/PageHero-C9bK20Rh.js","assets/PageRules-BTVjX5Pp.css","assets/PageRules-Cv41ujc0.js","assets/PaidView-BfB58N0g.js","assets/PaidView-U-Z5OZo4.css","assets/PassFormView-D2OK1j4G.js","assets/PassFormView-H6xvP2EX.css","assets/PassView-5bTyM2N2.js","assets/PassView-fEjB_T72.css","assets/PayView-CaDkgaF8.js","assets/PayView-CbsDNHdi.css","assets/PlayView-B-pvy3Yd.js","assets/PlayView-BgjzMv5I.css","assets/PracticeBlock-D7hQ_uNB.js","assets/PracticeBlock-DclpxHVo.css","assets/PriorityView-DGhiIwDf.css","assets/PriorityView-DewndMUp.js","assets/QuestionRun-Bn-1v01F.css","assets/QuestionRun-s1XzR1YM.js","assets/QuickView-CD_xv_4J.js","assets/QuickView-DdQ0WpPg.css","assets/RoadTrack-Cdn9GgfR.js","assets/RoadTrack-DA5c5DYj.css","assets/RuleTag.vue_vue_type_script_setup_true_lang-6RUSt8Oe.js","assets/ShareButton-JTU739g_.css","assets/ShareButton-cAONKzG5.js","assets/SignsView-CIom5wLU.js","assets/SignsView-Cw-LiEFu.css","assets/StarRow-BXjZvM1N.css","assets/StarRow-fiiVhMab.js","assets/StrengthBar-COgPpo3E.js","assets/StrengthBar-OrmAVe7E.css","assets/StudioView-B5kPup6o.js","assets/StudioView-D4gMMkT0.css","assets/StyleView-BD2vwidb.js","assets/StyleView-CeKPjaMA.css","assets/SurvivalView-BMxEnxPx.css","assets/SurvivalView-CrFNc1ZY.js","assets/TextCard-DdzWODRj.js","assets/TextCard-Dnm7LCk4.css","assets/TheoryView-AOas1IhD.css","assets/TheoryView-DX_KsB4Q.js","assets/TopicView-B5Fk9g23.js","assets/TopicView-CO8ONM-a.css","assets/VehicleIcon-BkTUOjr5.js","assets/VehicleIcon-CPy902nj.css","assets/clock-CmoMAbXT.css","assets/clock-_KfYjVNc.js","assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2","assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2","assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2","assets/geist-latin-wght-normal-BgDaEnEv.woff2","assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2","assets/index-BymRwvFj.css","assets/index-D_804uFY.js","assets/lesson-scenes-DORzMVPs.js","assets/party-CeOtb6Mi.css","assets/party-DFugQY0m.js","assets/pass-3d-D4fJYg5t.js","assets/pass-size-kZCubYIX.js","assets/result-DARtK0Pi.js","assets/round-B7IViiCQ.js","assets/scores-sjXou03H.js","assets/time-D813AEaA.js","badge.png","content/auto.8905cd2305.json","content/motor.9aeaae8a4f.json","content/scooter.40f2477eb2.json","icon-192.png","icon-512.png","icon-apple.png","icon-rond.png","icon.svg","manifest.webmanifest"]
/** The script that belongs to this version: an index.html without it is an older one from a cache on the way. */
const MAIN = 'assets/index-D_804uFY.js'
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
