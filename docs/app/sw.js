// The service worker of Theoriepas: the app works without a connection, and a new version comes in one piece. build/pwa.ts fills in the
// list of files and writes it as sw.js. src/updates.ts decides when a new version may take over.
const VERSION = '38862f9ef0e1'
/** Everything of this version, relative to this file. The names of assets and content hold their version. */
const FILES = ["assets/BattleEditView-BKlnQs9A.css","assets/BattleEditView-BZ4agD2r.js","assets/BattlePassMaker-BYtrV63T.css","assets/BattlePassMaker-BnXkmN7q.js","assets/BattlePassView-B_kPhVER.js","assets/BattlePassView-CRZqNR1y.css","assets/BattlePlayView-BDcSrAMo.css","assets/BattlePlayView-Bl1bwwcc.js","assets/BattleStickView-BfEeESxR.css","assets/BattleStickView-CUlcbDrZ.js","assets/BattleView-0S_IY-I7.css","assets/BattleView-C0Jloqlr.js","assets/BattleWhoView-kj6r0xy0.js","assets/BattleWhoView-sh4FBRh3.css","assets/BattleWorld-DLBxf_OW.css","assets/BattleWorld-x-l4NLFT.js","assets/BeginView-CHFweGbc.js","assets/BeginView-Dd79-9Gy.css","assets/CarefulView-B4sDsu1y.css","assets/CarefulView-DsCeq8qp.js","assets/ChallengeView-DLAfBhtU.css","assets/ChallengeView-VJOl_CwA.js","assets/ClashArt-CFAVAwp9.css","assets/ClashArt-Dh1o6RAM.js","assets/ConfettiBurst-9KlNAAJG.js","assets/ConfettiBurst-C80Zy12d.css","assets/ConfirmDialog-BcIehoYx.js","assets/ConfirmDialog-Db-sYqJh.css","assets/CountUp-CScfAWvM.js","assets/CountUp-CjcC9lP3.css","assets/DailyView-Bbzcx4_K.css","assets/DailyView-CyGqV3FA.js","assets/ExamAnswersView-BHksb16O.css","assets/ExamAnswersView-DbRdne19.js","assets/ExamDesk-BYuGAV38.js","assets/ExamDesk-D12kqb7m.css","assets/ExamResultView-BpF1ofXT.js","assets/ExamResultView-C8Nelo3N.css","assets/ExamRunView-BcsCwwcs.js","assets/ExamRunView-BiLk7S6S.css","assets/ExamStartView-Bceq_Uoa.css","assets/ExamStartView-CQJ4_urm.js","assets/ExamTopicsView-BdDWXxbQ.css","assets/ExamTopicsView-CviujFF4.js","assets/ExamView-C84_DQrD.css","assets/ExamView-FMNp64C_.js","assets/FinishParty-DJes8YgL.js","assets/FinishParty-Do8Q5q51.css","assets/FriendView-CmSZpZJo.js","assets/FriendView-MteupaHO.css","assets/FriendsView-nMduUlbj.js","assets/FriendsView-r_ba139l.css","assets/GameFoot-CfusG2Z8.js","assets/GameFoot-DN4tuCUs.css","assets/GameHud-BZLs27yK.js","assets/GameHud-D8sKMsfT.css","assets/LearnView-C3SfQo5q.css","assets/LearnView-CVn8rCOT.js","assets/LessonView-B4cwh-k5.js","assets/LessonView-D1hUevgn.css","assets/LevelMark-DYurnmgc.js","assets/LevelMark-L4phWJ3A.css","assets/LevelUp-BC3X2uzJ.js","assets/LevelUp-BiafwlAF.css","assets/LongView-CmOnGzUc.js","assets/LongView-D3q5ldJc.css","assets/MakeGood-D9y4BzYw.css","assets/MakeGood-WwfaSKqs.js","assets/MessageCard-DQnkeBn9.js","assets/MessageCard-DpM69faV.css","assets/MistakeCard--YBJQ5Ka.js","assets/MistakeCard-C4SZv5U8.css","assets/ModeIntro--lHBm4jR.js","assets/ModeIntro-mCXzRmPC.css","assets/NumbersView-D2HxYOrh.css","assets/NumbersView-DjPJaZo5.js","assets/OutcomeView-BH-paCAT.js","assets/OutcomeView-DmeDCShL.css","assets/PageHero-BzkibK-z.css","assets/PageHero-CQxAb6cx.js","assets/PageRules-BTVjX5Pp.css","assets/PageRules-C9gcyAi9.js","assets/PaidView-B-dXbRvg.js","assets/PaidView-U-Z5OZo4.css","assets/PassFormView-BTqUBmh4.js","assets/PassFormView-H6xvP2EX.css","assets/PassView-CDm1bXOr.js","assets/PassView-ChuQzMya.css","assets/PayView-COjGii7e.js","assets/PayView-CbsDNHdi.css","assets/PlayView-BsQpPFKk.css","assets/PlayView-JsI79Omw.js","assets/PracticeBlock-DH3jZ57q.js","assets/PracticeBlock-DclpxHVo.css","assets/PriorityView-CVsxkKOR.js","assets/PriorityView-D6uzlaUE.css","assets/QuestionClock-CiPzvMgx.css","assets/QuestionClock-DBKxBc_R.js","assets/QuestionRun-C2psnubv.js","assets/QuestionRun-D3CUbuCs.css","assets/RoadTrack-DB1xV3NB.js","assets/RoadTrack-DeQrfA4x.css","assets/RuleTag.vue_vue_type_script_setup_true_lang-Diz6ElV-.js","assets/ShareButton-BXdWltNT.css","assets/ShareButton-BxurFKKM.js","assets/SignList-B4Izw5jt.js","assets/SignList-IDklMfN4.css","assets/SignsView-CPIzT56B.css","assets/SignsView-KiJSjI_a.js","assets/SixtyView-D88pGI80.css","assets/SixtyView-D9052CSp.js","assets/StickerTools-BVfeRQYx.js","assets/StickerTools-qbeSKOI8.css","assets/StrengthBar-OrmAVe7E.css","assets/StrengthBar-f4xN7xHC.js","assets/StudioView-Cys5wNIW.css","assets/StudioView-DqHAHJVD.js","assets/StyleView-DSorefWA.js","assets/StyleView-aHUScQm5.css","assets/SurvivalView-C4l38j9t.css","assets/SurvivalView-DeUUYVxp.js","assets/TextCard-Dnm7LCk4.css","assets/TextCard-zKr_ECCS.js","assets/TheoryView-CtjMH4yX.js","assets/TheoryView-DQCWHziJ.css","assets/ThickText.vue_vue_type_script_setup_true_lang-nkUh9qKa.js","assets/TimeBar-BCQsNai6.js","assets/TimeBar-CmoMAbXT.css","assets/TopicView-BMOVbww8.js","assets/TopicView-D2VxVJl4.css","assets/TrophyCase-CSNsIylV.js","assets/TrophyCase-DqtdPCgH.css","assets/VehicleIcon-CPy902nj.css","assets/VehicleIcon-DbX644s3.js","assets/WalletCard-BJUS3dWG.css","assets/WalletCard-CUegMmJE.js","assets/choice-CiBFr01n.js","assets/clock-BezucKHU.js","assets/decorate-QyFeiujf.js","assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2","assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2","assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2","assets/geist-latin-wght-normal-BgDaEnEv.woff2","assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2","assets/index-CanozlLK.css","assets/index-CwVTAL75.js","assets/invite-picture-DE4IqejR.js","assets/lesson-scenes-BrtdTPgS.js","assets/party-DMR2egVs.css","assets/party-TScdcfjQ.js","assets/pass-3d-BnB5hT1G.js","assets/pass-size-kZCubYIX.js","assets/result-xziSwl5V.js","assets/round-BB6TLFQ-.js","assets/round-CKJ_af41.css","assets/scores-CYUDgk3z.js","assets/swipe-B5jUCtcM.css","assets/swipe-CTn3tqWz.js","assets/time-D813AEaA.js","badge.png","content/auto.f891042f6a.json","content/motor.79a3892ae4.json","content/scooter.bd602479e0.json","icon-192.png","icon-512.png","icon-apple.png","icon-rond.png","icon.svg","manifest.webmanifest"]
/** The script that belongs to this version: an index.html without it is an older one from a cache on the way. */
const MAIN = 'assets/index-CwVTAL75.js'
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
