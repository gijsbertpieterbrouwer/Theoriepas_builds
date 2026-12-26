// The service worker of Theoriepas: the app works without a connection, and a new version comes in one piece. build/pwa.ts fills in the
// list of files and writes it as sw.js. src/updates.ts decides when a new version may take over.
const VERSION = 'c793fe207706'
/** Everything of this version, relative to this file. The names of assets and content hold their version. */
const FILES = ["assets/BattleEditView-C34kgvtt.css","assets/BattleEditView-W8Uodtkp.js","assets/BattlePassMaker-DAh3sKha.js","assets/BattlePassMaker-NalOp3up.css","assets/BattlePassView-C1yeBQR7.css","assets/BattlePassView-CjxATcx6.js","assets/BattlePlayView-Bvoabl3T.css","assets/BattlePlayView-LbswZxkW.js","assets/BattleStickView-B7d711gJ.css","assets/BattleStickView-Bc3Ym0JD.js","assets/BattleView-BplmIOCC.css","assets/BattleView-DoTWcsDh.js","assets/BattleWhoView-BsmJvVgP.css","assets/BattleWhoView-D3TP47Z0.js","assets/BattleWorld-DLBxf_OW.css","assets/BattleWorld-DsZu8PHT.js","assets/BeginView-CT1HgP-f.js","assets/BeginView-Dd79-9Gy.css","assets/BuySheet-Dcxb5MwQ.js","assets/BuySheet-Dj_ujXCw.css","assets/CarefulView-C0aIhVro.js","assets/CarefulView-Dmk7iHhb.css","assets/ChallengeView-DTPxM2eq.js","assets/ChallengeView-_6-F1kd7.css","assets/ClashArt-CFAVAwp9.css","assets/ClashArt-D35Z_Xsx.js","assets/ContentState-BiZp7oJt.js","assets/ContentState-Cyilcide.css","assets/CountUp-CjcC9lP3.css","assets/CountUp-DDyxVCKU.js","assets/DailyView-DF46v_uH.css","assets/DailyView-DV07_WI0.js","assets/ExamAnswersView-BDCd8955.js","assets/ExamAnswersView-BHksb16O.css","assets/ExamDesk-CGfTBtsu.js","assets/ExamDesk-D12kqb7m.css","assets/ExamResultView-29ZmTKvs.js","assets/ExamResultView-C8Nelo3N.css","assets/ExamRunView-BiLk7S6S.css","assets/ExamRunView-Dcs3Q_vC.js","assets/ExamStartView-Bceq_Uoa.css","assets/ExamStartView-UhlPUU1I.js","assets/ExamTopicsView-BDRbS5HU.js","assets/ExamTopicsView-BdDWXxbQ.css","assets/ExamView-CvfRiD1h.css","assets/ExamView-D5-bD4_k.js","assets/FinishParty-BbPpiT-f.js","assets/FinishParty-Do8Q5q51.css","assets/FlagIcon-CR6U6kac.css","assets/FlagIcon-C_vX_w-5.js","assets/FlagPlayView-BO99BZXj.css","assets/FlagPlayView-CWGJpM7L.js","assets/FlagScene-BL0mrcE3.css","assets/FlagScene-DjqOh_zd.js","assets/FlagsView-CatZ9l6Q.js","assets/FlagsView-DvLhn22E.css","assets/FriendInvite.vue_vue_type_script_setup_true_lang-CkupBBqQ.js","assets/FriendView-CUpP8Dbd.css","assets/FriendView-CnpzO3jV.js","assets/FriendsView-Ce10Gu54.css","assets/FriendsView-D_qilFl0.js","assets/GameFoot-BDVVvR2s.js","assets/GameFoot-DN4tuCUs.css","assets/GameHud-D8sKMsfT.css","assets/GameHud-U1Y7_fNu.js","assets/JunctionPlay-46wGLDMf.css","assets/JunctionPlay-FiNYQfwV.js","assets/LearnView-BLqt2hR0.css","assets/LearnView-BQbxz1BU.js","assets/LessonPicture-Bbit5uqF.js","assets/LessonPicture-RuDnbzrh.css","assets/LessonView-BktYAQpu.css","assets/LessonView-ClHpvy-C.js","assets/LevelMark-7oyz2XAV.js","assets/LevelMark-L4phWJ3A.css","assets/LevelUp-BiafwlAF.css","assets/LevelUp-nefVcNGq.js","assets/LongView-CJX2Ju7T.js","assets/LongView-D3q5ldJc.css","assets/MakeGood-B7TAiEOi.js","assets/MakeGood-D9y4BzYw.css","assets/MessageCard-D5_oZSXW.js","assets/MessageCard-DpM69faV.css","assets/MistakeCard-C4SZv5U8.css","assets/MistakeCard-QOSIL2yX.js","assets/ModeIntro-BRRUj4Ss.css","assets/ModeIntro-C1duubM3.js","assets/NumbersView-BdqQ8Kzl.css","assets/NumbersView-Sk97lydr.js","assets/OutcomeView-D-u_y1Tx.js","assets/OutcomeView-DmeDCShL.css","assets/PageHero-BYbe7aWu.js","assets/PageHero-BzkibK-z.css","assets/PageRules-BTVjX5Pp.css","assets/PageRules-C3RILXMq.js","assets/PaidView-BSeOiP_l.js","assets/PaidView-U-Z5OZo4.css","assets/PassFormView-CCv29Bws.js","assets/PassFormView-H6xvP2EX.css","assets/PassView-B0SXZm-v.css","assets/PassView-BNKdxwWh.js","assets/PayView-CbsDNHdi.css","assets/PayView-DtRaeahR.js","assets/PlayView-BsQpPFKk.css","assets/PlayView-C4kg6GJa.js","assets/PracticeBlock-Bn97LENf.js","assets/PracticeBlock-DclpxHVo.css","assets/PriorityView-1uKhP6AC.css","assets/PriorityView-CWhYrYKc.js","assets/QuestionCard-BtCb0xqB.js","assets/QuestionCard-DB9Cl9N8.css","assets/QuestionClock-BcdRUe0Z.js","assets/QuestionClock-CiPzvMgx.css","assets/QuestionRun-Cw15mYf3.css","assets/QuestionRun-pV8T_ZmU.js","assets/RideView-B0cLyCLW.css","assets/RideView-CZsflKwv.js","assets/RoadMap--rcL27A5.js","assets/RoadMap-DG7oCEVZ.css","assets/RoadTrack-D9QEnWrv.js","assets/RoadTrack-DeQrfA4x.css","assets/RoadView-CDjAYrHS.js","assets/RoadView-DHqCMZGJ.css","assets/RuleTag.vue_vue_type_script_setup_true_lang-MaGwq5Ne.js","assets/ShareButton-BIBuQoJQ.js","assets/ShareButton-BXdWltNT.css","assets/SignList-C6nPBO_U.js","assets/SignList-IDklMfN4.css","assets/SignsView-C1dP7fQI.js","assets/SignsView-J2-ET_o-.css","assets/SixtyView-CWvGodxU.js","assets/SixtyView-DiFFHWKn.css","assets/StepHead-CMPAwdh_.js","assets/StepHead-DrzQrrnQ.css","assets/StickerGift-DtxBlQn4.js","assets/StickerGift-Duiek_x9.css","assets/StickerTools-CuEPQSjJ.css","assets/StickerTools-kDU3H_sM.js","assets/StreakView-BdGxB42u.js","assets/StreakView-DSq7dy4x.css","assets/StrengthBar-Du3dt6zj.js","assets/StrengthBar-OrmAVe7E.css","assets/StudioView-B0Rb9Foc.js","assets/StudioView-DMNBMFCV.css","assets/StyleView-BlI0VjXT.js","assets/StyleView-aHUScQm5.css","assets/SurvivalView-B4SaBbx5.css","assets/SurvivalView-DIKU9U0f.js","assets/TextCard-B1KcHQaX.js","assets/TextCard-Dnm7LCk4.css","assets/TheoryView-C15ugbvk.css","assets/TheoryView-CdiH7DPY.js","assets/TimeBar-CmoMAbXT.css","assets/TimeBar-KeEtQA3s.js","assets/TopicView-CfUdwFep.js","assets/TopicView-qr42gUzA.css","assets/TrophyCase-DDXliQJm.css","assets/TrophyCase-MbdUnSKd.js","assets/VehicleIcon-CPy902nj.css","assets/VehicleIcon-DdKqAQ78.js","assets/WalletCard-BJUS3dWG.css","assets/WalletCard-D10UG45R.js","assets/burst-B9RIF7ux.js","assets/choice-DUOHYvEs.js","assets/clock-Ba-tHWzB.js","assets/decorate-CMLXQRx3.js","assets/decorate-DFbomfqw.css","assets/flags-mMNB_I96.js","assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2","assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2","assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2","assets/geist-latin-wght-normal-BgDaEnEv.woff2","assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2","assets/index-BCeA-JsH.css","assets/index-BeFC2QgP.js","assets/invite-picture-CBLvT9T1.js","assets/lesson-scenes-BNmaXpMd.js","assets/party-Bc_Oh1o5.js","assets/party-DMR2egVs.css","assets/pass-3d-tbXaHDBd.js","assets/pass-size-kZCubYIX.js","assets/result-DTcOxcL9.js","assets/round-Cd2mi428.js","assets/round-T_dlWQHp.css","assets/scene-kit-AnBc6X7w.js","assets/scores-CYUDgk3z.js","assets/swipe-m-fV8ak3.css","assets/swipe-qM-h6VQn.js","assets/time-D813AEaA.js","badge.png","content/auto.b6b9217a18.json","content/motor.dc859ce26a.json","content/scooter.a1c8780d24.json","icon-192.png","icon-512.png","icon-apple.png","icon-rond.png","icon.svg","manifest.webmanifest"]
/** The script that belongs to this version: an index.html without it is an older one from a cache on the way. */
const MAIN = 'assets/index-BeFC2QgP.js'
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
