// The service worker of Theoriepas: the app works without a connection, and a new version comes in one piece. build/pwa.ts fills in the
// list of files and writes it as sw.js. src/updates.ts decides when a new version may take over.
const VERSION = 'd7a68369f701'
/** Everything of this version, relative to this file. The names of assets and content hold their version. */
const FILES = ["assets/BattleEditView-D78CrQTk.css","assets/BattleEditView-DtHTPibQ.js","assets/BattlePassMaker-Cmv6kH73.css","assets/BattlePassMaker-DTHDAvag.js","assets/BattlePassView-Bj2pJcN3.js","assets/BattlePassView-CRZqNR1y.css","assets/BattlePlayView-BDcSrAMo.css","assets/BattlePlayView-D6Hql-Yd.js","assets/BattleStickView-B7w4_LS-.js","assets/BattleStickView-DNaXxBUc.css","assets/BattleView-0S_IY-I7.css","assets/BattleView-CMDSCEOc.js","assets/BattleWhoView-CoBTJCf4.js","assets/BattleWhoView-sh4FBRh3.css","assets/BattleWorld-CCuSxjgc.js","assets/BattleWorld-DLBxf_OW.css","assets/BeginView-Dd79-9Gy.css","assets/BeginView-bdJ9_b19.js","assets/CarefulView-B4sDsu1y.css","assets/CarefulView-BaBccH_i.js","assets/ChallengeView-BKrbDwAx.css","assets/ChallengeView-CgN5XCLA.js","assets/ClashArt-BxF0CiqY.js","assets/ClashArt-CFAVAwp9.css","assets/ConfettiBurst-BovporM2.js","assets/ConfettiBurst-C80Zy12d.css","assets/CountUp-CjcC9lP3.css","assets/CountUp-DCyWsMJW.js","assets/DailyView-Bbzcx4_K.css","assets/DailyView-CuRdEHLJ.js","assets/ExamAnswersView-B4f2nsp4.js","assets/ExamAnswersView-BHksb16O.css","assets/ExamDesk-D12kqb7m.css","assets/ExamDesk-EKPfaIWS.js","assets/ExamResultView-C0yqEWtQ.js","assets/ExamResultView-C8Nelo3N.css","assets/ExamRunView-BiLk7S6S.css","assets/ExamRunView-BwzS0AMU.js","assets/ExamStartView-Bceq_Uoa.css","assets/ExamStartView-CQBCXPzN.js","assets/ExamTopicsView-BdDWXxbQ.css","assets/ExamTopicsView-CQAtyhUa.js","assets/ExamView-C84_DQrD.css","assets/ExamView-VGvQnAs0.js","assets/FinishParty-BleHGGRJ.js","assets/FinishParty-Do8Q5q51.css","assets/FriendView-Dt6w7Pe9.js","assets/FriendView-MteupaHO.css","assets/FriendsView-Ce10Gu54.css","assets/FriendsView-CuO-9wrX.js","assets/GameFoot-CTpd55cr.js","assets/GameFoot-DN4tuCUs.css","assets/GameHud-CMrMkIoX.js","assets/GameHud-D8sKMsfT.css","assets/LearnView-BLqt2hR0.css","assets/LearnView-Ds_KkMCC.js","assets/LessonView-CcOhxe7C.css","assets/LessonView-CcQ3N-LA.js","assets/LevelMark-Bm3jaMXU.js","assets/LevelMark-L4phWJ3A.css","assets/LevelUp-BY67NMTp.js","assets/LevelUp-BiafwlAF.css","assets/LongView-D3q5ldJc.css","assets/LongView-DFHnaMd1.js","assets/MakeGood-D9y4BzYw.css","assets/MakeGood-Dqqzo8wY.js","assets/MessageCard-DSAzEHsX.js","assets/MessageCard-DpM69faV.css","assets/MistakeCard-C4SZv5U8.css","assets/MistakeCard-DwGiEOPe.js","assets/ModeIntro-DXMdgNGJ.js","assets/ModeIntro-mCXzRmPC.css","assets/NumbersView-BRCXGfmD.js","assets/NumbersView-D2HxYOrh.css","assets/OutcomeView-C8CUGxA9.js","assets/OutcomeView-DmeDCShL.css","assets/PageHero-BzkibK-z.css","assets/PageHero-NS_VOwB0.js","assets/PageRules-BTVjX5Pp.css","assets/PageRules-D1KaQHfY.js","assets/PaidView-U-Z5OZo4.css","assets/PaidView-daNfsfTK.js","assets/PassFormView-6WZh26hX.js","assets/PassFormView-H6xvP2EX.css","assets/PassView-ChuQzMya.css","assets/PassView-DhtqTdOu.js","assets/PayView-CbsDNHdi.css","assets/PayView-wWJUTTHw.js","assets/PlayView-B6X9oHj1.js","assets/PlayView-BsQpPFKk.css","assets/PracticeBlock-DSWxa4Cw.js","assets/PracticeBlock-DclpxHVo.css","assets/PriorityView-COFYshpK.js","assets/PriorityView-D2jzPZpm.css","assets/QuestionClock-CNS6t4Va.js","assets/QuestionClock-CiPzvMgx.css","assets/QuestionRun-D3CUbuCs.css","assets/QuestionRun-NrcyioIm.js","assets/RoadTrack-DeQrfA4x.css","assets/RoadTrack-ilXqDwS0.js","assets/RuleTag.vue_vue_type_script_setup_true_lang-BUN0lBdt.js","assets/ShareButton-B2GXNTSf.js","assets/ShareButton-BXdWltNT.css","assets/SignList-IDklMfN4.css","assets/SignList-W7saTEi5.js","assets/SignsView-CPIzT56B.css","assets/SignsView-Cs0L9HJ7.js","assets/SixtyView-D88pGI80.css","assets/SixtyView-DcYOQ5FQ.js","assets/StickerTools-B5JajQZt.css","assets/StickerTools-DhmTVYpQ.js","assets/StrengthBar-Ba21LLmO.js","assets/StrengthBar-OrmAVe7E.css","assets/StudioView-BKglOKoL.js","assets/StudioView-C2YPiEKc.css","assets/StyleView-BBkVqcdM.js","assets/StyleView-aHUScQm5.css","assets/SurvivalView-C1E4yTY5.js","assets/SurvivalView-C4l38j9t.css","assets/TextCard-D1X83FoI.js","assets/TextCard-Dnm7LCk4.css","assets/TheoryView-B1eNNrp_.js","assets/TheoryView-DY-bP7Ld.css","assets/ThickText.vue_vue_type_script_setup_true_lang-e0LD5Ec4.js","assets/TimeBar-Cd1-2DtO.js","assets/TimeBar-CmoMAbXT.css","assets/TopicView-5Mia6ZQu.js","assets/TopicView-B_DZXD85.css","assets/TrophyCase-Cd_j3CI4.css","assets/TrophyCase-Cgd8r8oP.js","assets/TryBar-BzvPxZQI.js","assets/TryBar-SLGeDO9i.css","assets/VehicleIcon-B23-khWq.js","assets/VehicleIcon-CPy902nj.css","assets/WalletCard-BJUS3dWG.css","assets/WalletCard-_Yu9Zaqb.js","assets/choice-KL_Ggo6Z.js","assets/clock-CbHvR4iK.js","assets/decorate-Bhotsxx_.css","assets/decorate-DRFUla6T.js","assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2","assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2","assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2","assets/geist-latin-wght-normal-BgDaEnEv.woff2","assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2","assets/index-BZo4V_hh.css","assets/index-Zt-gCq_W.js","assets/invite-picture-BwYjUR-B.js","assets/lesson-scenes-DIOQmnN3.js","assets/party-CnJ61uTb.js","assets/party-DMR2egVs.css","assets/pass-3d-ChYhT8y5.js","assets/pass-size-kZCubYIX.js","assets/result-BdOF7Mej.js","assets/round-CF9JGu71.js","assets/round-CKJ_af41.css","assets/scores-CYUDgk3z.js","assets/swipe-DV8fxjtf.js","assets/swipe-R37MNWDZ.css","assets/time-D813AEaA.js","badge.png","content/auto.f891042f6a.json","content/motor.79a3892ae4.json","content/scooter.bd602479e0.json","icon-192.png","icon-512.png","icon-apple.png","icon-rond.png","icon.svg","manifest.webmanifest"]
/** The script that belongs to this version: an index.html without it is an older one from a cache on the way. */
const MAIN = 'assets/index-Zt-gCq_W.js'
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
