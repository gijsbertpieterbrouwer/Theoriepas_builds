// The service worker of Theoriepas: the app works without a connection, and a new version comes in one piece. build/pwa.ts fills in the
// list of files and writes it as sw.js. src/updates.ts decides when a new version may take over.
const VERSION = '971294d50429'
/** Everything of this version, relative to this file. The names of assets and content hold their version. */
const FILES = ["assets/BattleNewView-BE3pkvRb.js","assets/BattleNewView-BPo2kKl2.css","assets/BattlePlayView-4OGGD49g.css","assets/BattlePlayView-D0GpURaH.js","assets/BattleView-DoO40qQv.css","assets/BattleView-Gv3hUKwd.js","assets/BattleWorld-BhkT78A8.js","assets/BattleWorld-DLBxf_OW.css","assets/BeginView-B002RFQU.js","assets/BeginView-Dd79-9Gy.css","assets/CarefulView-BrbN6SBh.css","assets/CarefulView-Dp11H2uQ.js","assets/ChallengeView-BlOIIay2.css","assets/ChallengeView-CFzVEKiP.js","assets/ConfettiBurst-BMIKqWMs.js","assets/ConfettiBurst-C80Zy12d.css","assets/ConfirmDialog-BiPZ5tKL.js","assets/ConfirmDialog-Db-sYqJh.css","assets/CountUp-CjcC9lP3.css","assets/CountUp-Cxueous8.js","assets/DailyView-6VNttivN.js","assets/DailyView-DBmDF98N.css","assets/ExamAnswersView-BDvxVc91.js","assets/ExamAnswersView-BHksb16O.css","assets/ExamDesk-D12kqb7m.css","assets/ExamDesk-DPS3RSGq.js","assets/ExamResultView-BiX3MtBd.js","assets/ExamResultView-C8Nelo3N.css","assets/ExamRunView-BiLk7S6S.css","assets/ExamRunView-Bxr1XSwW.js","assets/ExamStartView-Bceq_Uoa.css","assets/ExamStartView-BeoqXvWc.js","assets/ExamTopicsView-BRfB0yyL.js","assets/ExamTopicsView-BdDWXxbQ.css","assets/ExamView-BULaXfvI.css","assets/ExamView-Cyo8UnF3.js","assets/FinishParty-Do8Q5q51.css","assets/FinishParty-R4sJoHo0.js","assets/FlowPanel-BgYkJbYh.js","assets/FlowPanel-CetowJ7M.css","assets/FriendsCard-C5bl5yvR.css","assets/FriendsCard-DfX9ZPv_.js","assets/FriendsView-Bh43gQcK.css","assets/FriendsView-DuNNaAe2.js","assets/GameFoot-CaJtAQeJ.css","assets/GameFoot-D6PtRToH.js","assets/GameHud-Bgd3UDK_.js","assets/GameHud-NJ2Y-iR3.css","assets/LearnView-BNQplpMl.js","assets/LearnView-C8P8EIc3.css","assets/LessonView-B6ZEH8bF.js","assets/LessonView-Br9Xub8m.css","assets/LevelBadge-COadzx8L.css","assets/LevelBadge-re03IcSg.js","assets/LevelMark-L4phWJ3A.css","assets/LevelMark-dsl8yGEb.js","assets/LevelUp-BY4CczdC.js","assets/LevelUp-c5QcNFgf.css","assets/MessageCard--F3wfgT3.js","assets/MessageCard-BMQ50Bus.css","assets/MistakeCard-B-Se6cIP.js","assets/MistakeCard-C4SZv5U8.css","assets/ModeIntro-9Vv_eeXo.css","assets/ModeIntro-np-2Tagu.js","assets/NumbersView-55Tkj_w4.js","assets/NumbersView-D0qwG1aw.css","assets/OutcomeView-DmeDCShL.css","assets/OutcomeView-DyiR_C1W.js","assets/PageHero-BzkibK-z.css","assets/PageHero-w1Ek7iJ8.js","assets/PageRules-BTVjX5Pp.css","assets/PageRules-CzNYEs5i.js","assets/PaidView-CeygqZSn.js","assets/PaidView-U-Z5OZo4.css","assets/PassFormView-H6xvP2EX.css","assets/PassFormView-av7oM5-4.js","assets/PassView-D6BrWMma.css","assets/PassView-DKSlBStR.js","assets/PayView-BdL7PD27.js","assets/PayView-CbsDNHdi.css","assets/PlayView-BaAwGrAF.css","assets/PlayView-fFFEgHuw.js","assets/PracticeBlock-DclpxHVo.css","assets/PracticeBlock-Dldp2QZ_.js","assets/PriorityView-C1VJ7Id-.js","assets/PriorityView-DGhiIwDf.css","assets/QuestionClock-Bo75hZNz.js","assets/QuestionClock-CiPzvMgx.css","assets/QuestionRun-BBnpoU98.js","assets/QuestionRun-MwuxY93-.css","assets/QuickView-BANvI4Hr.js","assets/QuickView-DdQ0WpPg.css","assets/RoadTrack-DdCFWYWE.js","assets/RoadTrack-DeQrfA4x.css","assets/RuleTag.vue_vue_type_script_setup_true_lang-BR3uRVuh.js","assets/ShareButton-CFvbCzkp.js","assets/ShareButton-CpOHoyZv.css","assets/SignsView-Cw-LiEFu.css","assets/SignsView-OMUXwcdv.js","assets/StarRow-BXjZvM1N.css","assets/StarRow-a30EqJOk.js","assets/StickerSheet-CbLiynCp.css","assets/StickerSheet-DlXfreYa.js","assets/StrengthBar-DE8zb0GS.js","assets/StrengthBar-OrmAVe7E.css","assets/StudioView-BJGtX7eA.js","assets/StudioView-tiUo6kzV.css","assets/StyleView-Bkpf4kkl.js","assets/StyleView-CeKPjaMA.css","assets/SurvivalView-BLcktvlp.js","assets/SurvivalView-BMxEnxPx.css","assets/TextCard-CgwcTvMz.js","assets/TextCard-Dnm7LCk4.css","assets/TheoryView-AOas1IhD.css","assets/TheoryView-CU_i8djk.js","assets/TopicView-CO8ONM-a.css","assets/TopicView-D3_PeXa9.js","assets/TrophyCase-DL0MatgT.js","assets/TrophyCase-NP5UqZZF.css","assets/VehicleIcon-BlBH7TkY.js","assets/VehicleIcon-CPy902nj.css","assets/WalletCard-B5oqcfJ2.js","assets/WalletCard-BJUS3dWG.css","assets/WeekRow-Cy-K1zmQ.js","assets/WeekRow-Dv4FYNSZ.css","assets/clock-BriY_Cru.js","assets/clock-CmoMAbXT.css","assets/decorate-Dd3-zWFE.js","assets/decorate-JUtjnN_u.css","assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2","assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2","assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2","assets/geist-latin-wght-normal-BgDaEnEv.woff2","assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2","assets/index-BDR8fQr4.js","assets/index-D5fwTF72.css","assets/invite-picture-CpiyApZo.js","assets/lesson-scenes-9UD7g0t_.js","assets/party-BJpmTPKM.js","assets/party-CeOtb6Mi.css","assets/pass-3d-vl-Z3E3u.js","assets/pass-size-kZCubYIX.js","assets/result-B7uskTk6.js","assets/round-BrEOV3Nx.js","assets/scores-CYUDgk3z.js","assets/time-D813AEaA.js","badge.png","content/auto.f891042f6a.json","content/motor.79a3892ae4.json","content/scooter.bd602479e0.json","icon-192.png","icon-512.png","icon-apple.png","icon-rond.png","icon.svg","manifest.webmanifest"]
/** The script that belongs to this version: an index.html without it is an older one from a cache on the way. */
const MAIN = 'assets/index-BDR8fQr4.js'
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
self.addEventListener('push', (event) => {
  let said = {}
  try { said = event.data?.json() ?? {} } catch { /* then without words of its own */ }
  event.waitUntil(self.registration.showNotification(said.title || 'Theoriepas', { body: said.body || 'Er is nieuws voor je.', icon: './icon-192.png', badge: './badge.png', tag: said.url || 'nieuws', lang: 'nl', data: { url: said.url || '#/' }, ...(said.act ? { actions: [{ action: 'open', title: said.act }] } : {}) }))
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
