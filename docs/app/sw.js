// The service worker of Theoriepas: the app works without a connection, and a new version comes in one piece. build/pwa.ts fills in the
// list of files and writes it as sw.js. src/updates.ts decides when a new version may take over.
const VERSION = 'aeb813fca7c9'
/** Everything of this version, relative to this file. The names of assets and content hold their version. */
const FILES = ["assets/BattlePlayView-PzC0aN0S.js","assets/BattleView-BcmsOJcz.css","assets/BattleView-DcBjZ6Ec.js","assets/BeginView-BJmr1ZL-.css","assets/BeginView-a20QohN7.js","assets/CarefulView-BrbN6SBh.css","assets/CarefulView-Dx1fxyRB.js","assets/ChallengeView-B-QMETtH.css","assets/ChallengeView-CHsT2NDS.js","assets/ConfettiBurst-C80Zy12d.css","assets/ConfettiBurst-CNdzys3_.js","assets/ConfirmDialog-Cmd-wYHm.js","assets/ConfirmDialog-Db-sYqJh.css","assets/CountUp-B4LIR1VL.js","assets/CountUp-CjcC9lP3.css","assets/DailyView-BmzMnsxQ.js","assets/DailyView-DBmDF98N.css","assets/ExamAnswersView-BHksb16O.css","assets/ExamAnswersView-jiNdwp_p.js","assets/ExamDesk-D12kqb7m.css","assets/ExamDesk-DF_4IHlc.js","assets/ExamResultView-C8Nelo3N.css","assets/ExamResultView-DYxGDY7I.js","assets/ExamRunView-BiLk7S6S.css","assets/ExamRunView-Ca72EZ9f.js","assets/ExamStartView-Bceq_Uoa.css","assets/ExamStartView-D8iK3mci.js","assets/ExamTopicsView-BdDWXxbQ.css","assets/ExamTopicsView-DeFlUYit.js","assets/ExamView-CmVOwAqs.css","assets/ExamView-CwGNwIUn.js","assets/FinishParty-Do8Q5q51.css","assets/FinishParty-DrLY-zni.js","assets/FlowPanel-CSMp9nNo.js","assets/FlowPanel-CetowJ7M.css","assets/FriendsCard-CTpe0lkA.js","assets/FriendsCard-DYIljY14.css","assets/FriendsView-CvpPG6yR.css","assets/FriendsView-D6PD1BHK.js","assets/GameFoot-CaJtAQeJ.css","assets/GameFoot-CznJRORC.js","assets/GameHud-CkoXpWy2.js","assets/GameHud-NJ2Y-iR3.css","assets/LearnView-C8P8EIc3.css","assets/LearnView-DraiO0QG.js","assets/LessonView-B7KdgYOz.css","assets/LessonView-DP6MhhC0.js","assets/LevelBadge-BmsbqrUm.js","assets/LevelBadge-COadzx8L.css","assets/LevelMark-DqOjbUBH.js","assets/LevelMark-L4phWJ3A.css","assets/LevelUp-BCAOWiUB.js","assets/LevelUp-c5QcNFgf.css","assets/MessageCard-DRKq6-Jr.js","assets/MessageCard-ORMgbSWG.css","assets/MistakeCard-C4SZv5U8.css","assets/MistakeCard-DsALVFs_.js","assets/ModeIntro-9Vv_eeXo.css","assets/ModeIntro-oqDk9zvy.js","assets/NumbersView-BXVVRPpZ.js","assets/NumbersView-D0qwG1aw.css","assets/OutcomeView-CISdph_w.js","assets/OutcomeView-DjOohpSs.css","assets/PageHero-BzkibK-z.css","assets/PageHero-DeIbfo75.js","assets/PageRules-BTVjX5Pp.css","assets/PageRules-txhyWEd_.js","assets/PaidView-Cltjh1tT.js","assets/PaidView-U-Z5OZo4.css","assets/PassFormView-DTA3xTv1.js","assets/PassFormView-H6xvP2EX.css","assets/PassView-BfmppGWb.js","assets/PassView-fEjB_T72.css","assets/PayView-CbsDNHdi.css","assets/PayView-DGnS2RpL.js","assets/PlayView-BgjzMv5I.css","assets/PlayView-CcnwArUe.js","assets/PracticeBlock-CdBNXvZu.js","assets/PracticeBlock-DclpxHVo.css","assets/PriorityView-CdmRIbJj.js","assets/PriorityView-DGhiIwDf.css","assets/QuestionRun-Bn-1v01F.css","assets/QuestionRun-W1v2w0ez.js","assets/QuickView-CHFAmtGd.js","assets/QuickView-DdQ0WpPg.css","assets/RoadTrack-DA5c5DYj.css","assets/RoadTrack-Lb8RY7J1.js","assets/RuleTag.vue_vue_type_script_setup_true_lang-BDD-MQtp.js","assets/ShareButton-FUBT6Rbh.js","assets/ShareButton-JTU739g_.css","assets/SignsView-BgNcDxmI.js","assets/SignsView-Cw-LiEFu.css","assets/StarRow-B3emtynk.js","assets/StarRow-BXjZvM1N.css","assets/StrengthBar-Di3St5nD.js","assets/StrengthBar-OrmAVe7E.css","assets/StudioView-T19lVH7S.css","assets/StudioView-wEFb-Z8I.js","assets/StyleView-CeKPjaMA.css","assets/StyleView-REVupBKb.js","assets/SurvivalView-BMxEnxPx.css","assets/SurvivalView-BmBuG44e.js","assets/TextCard-CJikFb5T.js","assets/TextCard-Dnm7LCk4.css","assets/TheoryView-AOas1IhD.css","assets/TheoryView-HPnJ7ac5.js","assets/TopicView-BOCXWgzC.js","assets/TopicView-CO8ONM-a.css","assets/VehicleIcon-B_H8CvLR.js","assets/VehicleIcon-CPy902nj.css","assets/WalletCard-B36neDWa.js","assets/WalletCard-BJUS3dWG.css","assets/clock-Cg_Wkl8e.js","assets/clock-CmoMAbXT.css","assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2","assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2","assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2","assets/geist-latin-wght-normal-BgDaEnEv.woff2","assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2","assets/index-D9XR5QZb.css","assets/index-OwIwCG6Z.js","assets/lesson-scenes-mhxk4f9U.js","assets/party-CeOtb6Mi.css","assets/party-CyFmwuPm.js","assets/pass-3d-TVKBWK_M.js","assets/pass-size-kZCubYIX.js","assets/result-ByIHlElN.js","assets/round-DsX8nDjd.js","assets/scores-sjXou03H.js","assets/time-D813AEaA.js","badge.png","content/auto.8905cd2305.json","content/motor.9aeaae8a4f.json","content/scooter.40f2477eb2.json","icon-192.png","icon-512.png","icon-apple.png","icon-rond.png","icon.svg","manifest.webmanifest"]
/** The script that belongs to this version: an index.html without it is an older one from a cache on the way. */
const MAIN = 'assets/index-OwIwCG6Z.js'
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
