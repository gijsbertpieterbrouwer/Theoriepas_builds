// The service worker of Theoriepas: the app works without a connection, and a new version comes in one piece. build/pwa.ts fills in the
// list of files and writes it as sw.js. src/updates.ts decides when a new version may take over.
const VERSION = '9a76006d30c9'
/** Everything of this version, relative to this file. The names of assets and content hold their version. */
const FILES = ["assets/BattleEditView-DdCqdMK3.js","assets/BattleEditView-Dt1Nk1vw.css","assets/BattlePassMaker-Da5JVpbR.js","assets/BattlePassMaker-DttD5Jvv.css","assets/BattlePassView-BCGLkgJN.css","assets/BattlePassView-D5mqBzCI.js","assets/BattlePlayView-BDcSrAMo.css","assets/BattlePlayView-DteT4Ui6.js","assets/BattleStickView-CZ16b-3h.css","assets/BattleStickView-DiQnkjWx.js","assets/BattleView-0S_IY-I7.css","assets/BattleView-BkewSr8Z.js","assets/BattleWhoView-SuuK0EdF.css","assets/BattleWhoView-zswOJSHi.js","assets/BattleWorld-DLBxf_OW.css","assets/BattleWorld-Dk-YzCcQ.js","assets/BeginView-D3bIka0w.js","assets/BeginView-Dd79-9Gy.css","assets/CarefulView-6DINQCq0.js","assets/CarefulView-B4sDsu1y.css","assets/ChallengeView-Bh39w1CC.js","assets/ChallengeView-DLAfBhtU.css","assets/ClashArt-CFAVAwp9.css","assets/ClashArt-T_2MKcq3.js","assets/ConfettiBurst-C80Zy12d.css","assets/ConfettiBurst-K3kqIIY4.js","assets/ConfirmDialog-D6CXsDcN.js","assets/ConfirmDialog-Db-sYqJh.css","assets/CountUp-CjcC9lP3.css","assets/CountUp-D6PVKo7h.js","assets/DailyView-BAPRkbGG.js","assets/DailyView-Bbzcx4_K.css","assets/ExamAnswersView-BHksb16O.css","assets/ExamAnswersView-Dc7J74SU.js","assets/ExamDesk-D12kqb7m.css","assets/ExamDesk-DorkRfhM.js","assets/ExamResultView-Bshq52JO.js","assets/ExamResultView-C8Nelo3N.css","assets/ExamRunView-BiLk7S6S.css","assets/ExamRunView-aF8YSmyE.js","assets/ExamStartView-Bceq_Uoa.css","assets/ExamStartView-Be2ZCNeo.js","assets/ExamTopicsView-BdDWXxbQ.css","assets/ExamTopicsView-CWuQW0Nd.js","assets/ExamView-C84_DQrD.css","assets/ExamView-ERVNZkRZ.js","assets/FinishParty-BFVKfgs-.js","assets/FinishParty-Do8Q5q51.css","assets/FriendView-DZvnkZ61.js","assets/FriendView-MteupaHO.css","assets/FriendsView-DbKTiAHO.js","assets/FriendsView-r_ba139l.css","assets/GameFoot-DN4tuCUs.css","assets/GameFoot-nIPMQdqA.js","assets/GameHud-0-Zmv86k.js","assets/GameHud-D8sKMsfT.css","assets/LearnView-BcIYprjd.js","assets/LearnView-C3SfQo5q.css","assets/LessonView-CVtD-ZJP.js","assets/LessonView-D1hUevgn.css","assets/LevelMark-CQCASJKW.js","assets/LevelMark-L4phWJ3A.css","assets/LevelUp-BNFSmUPV.js","assets/LevelUp-BiafwlAF.css","assets/LongView-CVOsRqmy.js","assets/LongView-D3q5ldJc.css","assets/MakeGood-D9y4BzYw.css","assets/MakeGood-DhCUCbtQ.js","assets/MessageCard-BcFa-zUQ.js","assets/MessageCard-DpM69faV.css","assets/MistakeCard-Bcb6Jl2b.js","assets/MistakeCard-C4SZv5U8.css","assets/ModeIntro-CHFbjR1Q.js","assets/ModeIntro-mCXzRmPC.css","assets/NumbersView-D2HxYOrh.css","assets/NumbersView-X0IoxKir.js","assets/OutcomeView-BLSKTA0y.js","assets/OutcomeView-DmeDCShL.css","assets/PageHero-BuCKvbMP.js","assets/PageHero-BzkibK-z.css","assets/PageRules-BTVjX5Pp.css","assets/PageRules-C87zQoy7.js","assets/PaidView-BplMI8vl.js","assets/PaidView-U-Z5OZo4.css","assets/PassFormView-DO6WVLGk.js","assets/PassFormView-H6xvP2EX.css","assets/PassView-ChuQzMya.css","assets/PassView-DDcqJPGA.js","assets/PayView-BbSFMO11.js","assets/PayView-CbsDNHdi.css","assets/PlayView-AWIkaGg6.js","assets/PlayView-BsQpPFKk.css","assets/PracticeBlock-ByNNSSqv.js","assets/PracticeBlock-DclpxHVo.css","assets/PriorityView-BxgsYZ-4.js","assets/PriorityView-D6uzlaUE.css","assets/QuestionClock-B2hJztx0.js","assets/QuestionClock-CiPzvMgx.css","assets/QuestionRun-CO0fREwH.js","assets/QuestionRun-D3CUbuCs.css","assets/RoadTrack-CAVjJQjq.js","assets/RoadTrack-DeQrfA4x.css","assets/RuleTag.vue_vue_type_script_setup_true_lang-C6SeCHdl.js","assets/ShareButton-BXdWltNT.css","assets/ShareButton-CC6lvja8.js","assets/SignList-IDklMfN4.css","assets/SignList-d86GnetL.js","assets/SignsView-CPIzT56B.css","assets/SignsView-xGpZdNZT.js","assets/SixtyView-BLjdPGoy.js","assets/SixtyView-D88pGI80.css","assets/StepHead-Be_5Sq7r.js","assets/StepHead-DfhyhXQZ.css","assets/StickerTools-BuxIz8ui.js","assets/StickerTools-qbeSKOI8.css","assets/StrengthBar-D-26jiEh.js","assets/StrengthBar-OrmAVe7E.css","assets/StudioView-CV6VJ7CP.js","assets/StudioView-Cys5wNIW.css","assets/StyleView-DBfvEVYc.js","assets/StyleView-aHUScQm5.css","assets/SurvivalView-B7HpJRn_.js","assets/SurvivalView-C4l38j9t.css","assets/TextCard-B48bXQW2.js","assets/TextCard-Dnm7LCk4.css","assets/TheoryView-DQCWHziJ.css","assets/TheoryView-Nj433-L6.js","assets/ThickText.vue_vue_type_script_setup_true_lang-D-PT-AAY.js","assets/TimeBar-CmoMAbXT.css","assets/TimeBar-DxbnS7Zu.js","assets/TopicView-D2VxVJl4.css","assets/TopicView-DkMO36qH.js","assets/TrophyCase-DLbQuhWf.js","assets/TrophyCase-DqtdPCgH.css","assets/VehicleIcon-CPy902nj.css","assets/VehicleIcon-nEBUCy26.js","assets/WalletCard-BJUS3dWG.css","assets/WalletCard-DFv7zk4m.js","assets/choice-M3xJZZJA.js","assets/clock-DVgnBdEQ.js","assets/decorate-C--qO1mG.js","assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2","assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2","assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2","assets/geist-latin-wght-normal-BgDaEnEv.woff2","assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2","assets/index-BTQiqqic.js","assets/index-Be5zkAg6.css","assets/invite-picture-DJvtqXc8.js","assets/lesson-scenes-CdjhO1fl.js","assets/party-CY_swNHU.js","assets/party-DMR2egVs.css","assets/pass-3d-CFDI1Bok.js","assets/pass-size-kZCubYIX.js","assets/result-DJtqLsx6.js","assets/round-BAigIaiC.js","assets/round-CKJ_af41.css","assets/scores-CYUDgk3z.js","assets/time-D813AEaA.js","badge.png","content/auto.f891042f6a.json","content/motor.79a3892ae4.json","content/scooter.bd602479e0.json","icon-192.png","icon-512.png","icon-apple.png","icon-rond.png","icon.svg","manifest.webmanifest"]
/** The script that belongs to this version: an index.html without it is an older one from a cache on the way. */
const MAIN = 'assets/index-BTQiqqic.js'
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
