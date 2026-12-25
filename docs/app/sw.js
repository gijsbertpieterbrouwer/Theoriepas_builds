// The service worker of Theoriepas: the app works without a connection, and a new version comes in one piece. build/pwa.ts fills in the
// list of files and writes it as sw.js. src/updates.ts decides when a new version may take over.
const VERSION = '76fb6b1e4894'
/** Everything of this version, relative to this file. The names of assets and content hold their version. */
const FILES = ["assets/BattleEditView-BKlnQs9A.css","assets/BattleEditView-Dn2Bxo43.js","assets/BattlePassMaker-BHkZuuIQ.js","assets/BattlePassMaker-BYtrV63T.css","assets/BattlePassView-5MJ33SpL.js","assets/BattlePassView-CRZqNR1y.css","assets/BattlePlayView-BDcSrAMo.css","assets/BattlePlayView-BzZc3pvQ.js","assets/BattleStickView-BfEeESxR.css","assets/BattleStickView-C2sFwOOp.js","assets/BattleView-0S_IY-I7.css","assets/BattleView-DbZTLGVk.js","assets/BattleWhoView-DyNcCUjo.js","assets/BattleWhoView-sh4FBRh3.css","assets/BattleWorld-BajTwx8b.js","assets/BattleWorld-DLBxf_OW.css","assets/BeginView-CgL8hvKx.js","assets/BeginView-Dd79-9Gy.css","assets/CarefulView-B4sDsu1y.css","assets/CarefulView-Dz1TxYS7.js","assets/ChallengeView-CyktQxOM.js","assets/ChallengeView-DLAfBhtU.css","assets/ClashArt-CFAVAwp9.css","assets/ClashArt-DUFKSEhb.js","assets/ConfettiBurst-C80Zy12d.css","assets/ConfettiBurst-CrROP1c1.js","assets/ConfirmDialog-CTBB7AuC.js","assets/ConfirmDialog-Db-sYqJh.css","assets/CountUp-CjcC9lP3.css","assets/CountUp-dlu3-jRm.js","assets/DailyView-Bbzcx4_K.css","assets/DailyView-UxemBTIs.js","assets/ExamAnswersView-BHksb16O.css","assets/ExamAnswersView-Gvt0_p3E.js","assets/ExamDesk-CWbbg9UZ.js","assets/ExamDesk-D12kqb7m.css","assets/ExamResultView-C8Nelo3N.css","assets/ExamResultView-CLz68DQh.js","assets/ExamRunView-BAqQ_r2H.js","assets/ExamRunView-BiLk7S6S.css","assets/ExamStartView-Bceq_Uoa.css","assets/ExamStartView-BknqI_Li.js","assets/ExamTopicsView-BdDWXxbQ.css","assets/ExamTopicsView-Cg1eGIsL.js","assets/ExamView-C84_DQrD.css","assets/ExamView-CVf1KwTG.js","assets/FinishParty-DbGEyqyo.js","assets/FinishParty-Do8Q5q51.css","assets/FriendView-Bcb8a9Kf.js","assets/FriendView-MteupaHO.css","assets/FriendsView-DhfDoU0H.js","assets/FriendsView-r_ba139l.css","assets/GameFoot-DIha1AzD.js","assets/GameFoot-DN4tuCUs.css","assets/GameHud-D8sKMsfT.css","assets/GameHud-DpgoNXq_.js","assets/LearnView-BCjuslL9.js","assets/LearnView-C3SfQo5q.css","assets/LessonView-CgJ4yITY.js","assets/LessonView-D1hUevgn.css","assets/LevelMark-2Bhm5ZJ0.js","assets/LevelMark-L4phWJ3A.css","assets/LevelUp-BiafwlAF.css","assets/LevelUp-C78uflVt.js","assets/LongView-Bp0Ikk1C.js","assets/LongView-D3q5ldJc.css","assets/MakeGood-D9y4BzYw.css","assets/MakeGood-vQ6Uxer-.js","assets/MessageCard-DpM69faV.css","assets/MessageCard-oVbfbH1K.js","assets/MistakeCard-C4SZv5U8.css","assets/MistakeCard-aUbUoBHy.js","assets/ModeIntro-C1C6Um0d.js","assets/ModeIntro-mCXzRmPC.css","assets/NumbersView-B6v_V71f.js","assets/NumbersView-D2HxYOrh.css","assets/OutcomeView-DCyMCjtL.js","assets/OutcomeView-DmeDCShL.css","assets/PageHero-BcWj-nXp.js","assets/PageHero-BzkibK-z.css","assets/PageRules-BObf625-.js","assets/PageRules-BTVjX5Pp.css","assets/PaidView-Db0JXLPo.js","assets/PaidView-U-Z5OZo4.css","assets/PassFormView-Ba2rPmZt.js","assets/PassFormView-H6xvP2EX.css","assets/PassView-CTyMpXaG.js","assets/PassView-ChuQzMya.css","assets/PayView-CbsDNHdi.css","assets/PayView-trmr8FVe.js","assets/PlayView-BsQpPFKk.css","assets/PlayView-Bvq7JtFP.js","assets/PracticeBlock-DclpxHVo.css","assets/PracticeBlock-MwErs4Ia.js","assets/PriorityView-CJ17g3Vb.js","assets/PriorityView-D6uzlaUE.css","assets/QuestionClock-CiPzvMgx.css","assets/QuestionClock-RfcmcvyA.js","assets/QuestionRun-CMjWW5v1.js","assets/QuestionRun-D3CUbuCs.css","assets/RoadTrack-DeQrfA4x.css","assets/RoadTrack-DrkdtKuy.js","assets/RuleTag.vue_vue_type_script_setup_true_lang-BqGVP7ap.js","assets/ShareButton-BXdWltNT.css","assets/ShareButton-DLq7Sdvk.js","assets/SignList-IDklMfN4.css","assets/SignList-zJxwzUdv.js","assets/SignsView-CPIzT56B.css","assets/SignsView-DEPSFRK7.js","assets/SixtyView-D88pGI80.css","assets/SixtyView-nFttJSVI.js","assets/StickerTools-qbeSKOI8.css","assets/StickerTools-uZAypZnG.js","assets/StrengthBar-OrmAVe7E.css","assets/StrengthBar-wVh45Dno.js","assets/StudioView-Cys5wNIW.css","assets/StudioView-DMbzNmWs.js","assets/StyleView-aHUScQm5.css","assets/StyleView-wuL375rt.js","assets/SurvivalView-AwN19oG-.js","assets/SurvivalView-C4l38j9t.css","assets/TextCard-CTJgTyiS.js","assets/TextCard-Dnm7LCk4.css","assets/TheoryView-BliTTJ8b.js","assets/TheoryView-DQCWHziJ.css","assets/ThickText.vue_vue_type_script_setup_true_lang-BUd7-jpy.js","assets/TimeBar-CZuOwiwh.js","assets/TimeBar-CmoMAbXT.css","assets/TopicView-CBpfYj2j.js","assets/TopicView-D2VxVJl4.css","assets/TrophyCase-CrJnd_7r.js","assets/TrophyCase-DqtdPCgH.css","assets/VehicleIcon--SQTq-4b.js","assets/VehicleIcon-CPy902nj.css","assets/WalletCard-BJUS3dWG.css","assets/WalletCard-hsPbhpwE.js","assets/choice-BFGbcuZQ.js","assets/clock-0UqOKH0j.js","assets/decorate-CvjthB2i.js","assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2","assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2","assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2","assets/geist-latin-wght-normal-BgDaEnEv.woff2","assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2","assets/index-BYxQqhn3.js","assets/index-CanozlLK.css","assets/invite-picture-EdV4Ekze.js","assets/lesson-scenes-dlHx3Jwb.js","assets/party-DMR2egVs.css","assets/party-DOlCD3MM.js","assets/pass-3d-CDRuvqH9.js","assets/pass-size-kZCubYIX.js","assets/result-CYf8YE-U.js","assets/round-CKJ_af41.css","assets/round-D4XsNfv7.js","assets/scores-CYUDgk3z.js","assets/swipe-BnKh1Bla.css","assets/swipe-BvyshjVF.js","assets/time-D813AEaA.js","badge.png","content/auto.f891042f6a.json","content/motor.79a3892ae4.json","content/scooter.bd602479e0.json","icon-192.png","icon-512.png","icon-apple.png","icon-rond.png","icon.svg","manifest.webmanifest"]
/** The script that belongs to this version: an index.html without it is an older one from a cache on the way. */
const MAIN = 'assets/index-BYxQqhn3.js'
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
