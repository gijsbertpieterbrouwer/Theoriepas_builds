// The service worker of Theoriepas: the app works without a connection, and a new version comes in one piece. build/pwa.ts fills in the
// list of files and writes it as sw.js. src/updates.ts decides when a new version may take over.
const VERSION = 'd169fff855ff'
/** Everything of this version, relative to this file. The names of assets and content hold their version. */
const FILES = ["assets/BattleNewView-BanADA48.js","assets/BattleNewView-DUd83VtQ.css","assets/BattlePlayView-DpZCpt5e.js","assets/BattleView-UQi7UrUC.js","assets/BattleView-zJuTW_vW.css","assets/BeginView-Dd79-9Gy.css","assets/BeginView-DlWg1xXW.js","assets/CarefulView-BcsebRbM.js","assets/CarefulView-BrbN6SBh.css","assets/ChallengeView-BlOIIay2.css","assets/ChallengeView-DsSPatBd.js","assets/ConfettiBurst-C80Zy12d.css","assets/ConfettiBurst-CkODJuBf.js","assets/ConfirmDialog-Db-sYqJh.css","assets/ConfirmDialog-GtmSdLmc.js","assets/CountUp-CjcC9lP3.css","assets/CountUp-FQxuK7p8.js","assets/DailyView-D6QJdg90.js","assets/DailyView-DBmDF98N.css","assets/ExamAnswersView-BHksb16O.css","assets/ExamAnswersView-CxJag2xO.js","assets/ExamDesk-D12kqb7m.css","assets/ExamDesk-lOWn-iOS.js","assets/ExamResultView-C8Nelo3N.css","assets/ExamResultView-DH8b54OV.js","assets/ExamRunView-BiLk7S6S.css","assets/ExamRunView-ODG0bRV_.js","assets/ExamStartView-Bceq_Uoa.css","assets/ExamStartView-Cty4scXQ.js","assets/ExamTopicsView-BdDWXxbQ.css","assets/ExamTopicsView-D_LbAP1F.js","assets/ExamView-B3hyqsW_.css","assets/ExamView-fBj1z-ni.js","assets/FinishParty-2OJ1mcN3.js","assets/FinishParty-Do8Q5q51.css","assets/FlowPanel-CetowJ7M.css","assets/FlowPanel-DZ-zKJU0.js","assets/FriendsCard-B5mrRKF8.js","assets/FriendsCard-C5bl5yvR.css","assets/FriendsView-DN0DOFgE.css","assets/FriendsView-mVLTjy-K.js","assets/GameFoot-BLgx6mlz.js","assets/GameFoot-CaJtAQeJ.css","assets/GameHud-CN8eT6hB.js","assets/GameHud-NJ2Y-iR3.css","assets/LearnView-Brm24Pgn.js","assets/LearnView-C8P8EIc3.css","assets/LessonView-Br9Xub8m.css","assets/LessonView-CbdSvmEK.js","assets/LevelBadge-COadzx8L.css","assets/LevelBadge-DcSzlf57.js","assets/LevelMark-D49oM7n7.js","assets/LevelMark-L4phWJ3A.css","assets/LevelUp-CQKfhPaO.js","assets/LevelUp-c5QcNFgf.css","assets/MessageCard-ORMgbSWG.css","assets/MessageCard-VAcuBuBQ.js","assets/MistakeCard-C4SZv5U8.css","assets/MistakeCard-DyHWldQH.js","assets/ModeIntro-9Vv_eeXo.css","assets/ModeIntro-BcNSrYP3.js","assets/NumbersView-D0qwG1aw.css","assets/NumbersView-z1qpZuuI.js","assets/OutcomeView-0za3yQF_.js","assets/OutcomeView-DmeDCShL.css","assets/PageHero-Bt5jFZgv.js","assets/PageHero-BzkibK-z.css","assets/PageRules-BTVjX5Pp.css","assets/PageRules-CRiYLAGW.js","assets/PaidView-U-Z5OZo4.css","assets/PaidView-gTJm1zat.js","assets/PassFormView-CSLxDcLg.js","assets/PassFormView-H6xvP2EX.css","assets/PassView-CNTP-ut4.js","assets/PassView-D6BrWMma.css","assets/PayView-CbsDNHdi.css","assets/PayView-DDZR2KQH.js","assets/PlayView-BaAwGrAF.css","assets/PlayView-q0wIXxPn.js","assets/PracticeBlock-BkjS4n0a.js","assets/PracticeBlock-DclpxHVo.css","assets/PriorityView-BYxgruk5.js","assets/PriorityView-DGhiIwDf.css","assets/QuestionClock-CKxLIepq.js","assets/QuestionClock-CiPzvMgx.css","assets/QuestionRun-BniGAhNR.css","assets/QuestionRun-GZBLPfBG.js","assets/QuickView-CodW4EOQ.js","assets/QuickView-DdQ0WpPg.css","assets/RoadTrack-Bp7FqKH7.js","assets/RoadTrack-DeQrfA4x.css","assets/RuleTag.vue_vue_type_script_setup_true_lang-CFIT_z8u.js","assets/ShareButton-DGEC_GDQ.js","assets/ShareButton-JTU739g_.css","assets/SignsView-BljCkoWt.js","assets/SignsView-Cw-LiEFu.css","assets/StarRow-BXjZvM1N.css","assets/StarRow-CWA5GYZq.js","assets/StrengthBar-CrDg6CXk.js","assets/StrengthBar-OrmAVe7E.css","assets/StudioView-DCzzDZwq.js","assets/StudioView-tiUo6kzV.css","assets/StyleView-CDbz_vLP.js","assets/StyleView-CeKPjaMA.css","assets/SurvivalView-BMxEnxPx.css","assets/SurvivalView-DSdvziuS.js","assets/TextCard-DBwS9Um_.js","assets/TextCard-Dnm7LCk4.css","assets/TheoryView-AOas1IhD.css","assets/TheoryView-b07LHjsS.js","assets/TopicView-CO8ONM-a.css","assets/TopicView-D6dPNgyt.js","assets/TrophyCase-BeLRyNLx.js","assets/TrophyCase-hp9Iw3oW.css","assets/VehicleIcon-CGvORdsf.js","assets/VehicleIcon-CPy902nj.css","assets/WalletCard-BJUS3dWG.css","assets/WalletCard-CI-SMd-I.js","assets/WeekRow-B6wY0JwQ.js","assets/WeekRow-Dv4FYNSZ.css","assets/clock-CmoMAbXT.css","assets/clock-IGWgaBGM.js","assets/decorate-B2MFHT-D.js","assets/decorate-JUtjnN_u.css","assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2","assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2","assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2","assets/geist-latin-wght-normal-BgDaEnEv.woff2","assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2","assets/index-DwIyxqi8.css","assets/index-Unr4P0GG.js","assets/lesson-scenes-BXAZ-eQk.js","assets/party-CeOtb6Mi.css","assets/party-DFSNvl5E.js","assets/pass-3d-DpOpAzRQ.js","assets/pass-size-kZCubYIX.js","assets/result-CByBVfIt.js","assets/round-Dzg9T3La.js","assets/scores-CYUDgk3z.js","assets/time-D813AEaA.js","badge.png","content/auto.8905cd2305.json","content/motor.9aeaae8a4f.json","content/scooter.40f2477eb2.json","icon-192.png","icon-512.png","icon-apple.png","icon-rond.png","icon.svg","manifest.webmanifest"]
/** The script that belongs to this version: an index.html without it is an older one from a cache on the way. */
const MAIN = 'assets/index-Unr4P0GG.js'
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
