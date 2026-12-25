// The service worker of Theoriepas: the app works without a connection, and a new version comes in one piece. build/pwa.ts fills in the
// list of files and writes it as sw.js. src/updates.ts decides when a new version may take over.
const VERSION = '99bc7f8c4118'
/** Everything of this version, relative to this file. The names of assets and content hold their version. */
const FILES = ["assets/BattleEditView-C34kgvtt.css","assets/BattleEditView-uQCt-sUy.js","assets/BattlePassMaker-CffLiU9p.js","assets/BattlePassMaker-NalOp3up.css","assets/BattlePassView-Ci3hjzGn.js","assets/BattlePassView-DLf3Q31W.css","assets/BattlePlayView-BDcSrAMo.css","assets/BattlePlayView-Dsga7KjS.js","assets/BattleStickView-Cttk7pC-.js","assets/BattleStickView-DMuzi5P8.css","assets/BattleView-BHdUUQko.css","assets/BattleView-Dqpmg1WI.js","assets/BattleWhoView-5jgoRDj1.css","assets/BattleWhoView-Cy91c7pA.js","assets/BattleWorld-C3hy13WV.js","assets/BattleWorld-DLBxf_OW.css","assets/BeginView-BF2w4c2R.js","assets/BeginView-Dd79-9Gy.css","assets/CarefulView-Dmk7iHhb.css","assets/CarefulView-v_iLhOYc.js","assets/ChallengeView-CMdAhmBD.css","assets/ChallengeView-Ckh_dT_y.js","assets/ClashArt-Bu2aEzaI.js","assets/ClashArt-CFAVAwp9.css","assets/ConfettiBurst-C80Zy12d.css","assets/ConfettiBurst-Di1ip8Oe.js","assets/ContentState-Cyilcide.css","assets/ContentState-gEAP_P3E.js","assets/CountUp-CjcC9lP3.css","assets/CountUp-D5HWD54W.js","assets/DailyView-EgekIO6r.css","assets/DailyView-TegayYmW.js","assets/ExamAnswersView-1oCypkkH.js","assets/ExamAnswersView-BHksb16O.css","assets/ExamDesk-CQqgqIOC.js","assets/ExamDesk-D12kqb7m.css","assets/ExamResultView-BNv6pM1k.js","assets/ExamResultView-C8Nelo3N.css","assets/ExamRunView-BiLk7S6S.css","assets/ExamRunView-D0rPciex.js","assets/ExamStartView-Bceq_Uoa.css","assets/ExamStartView-OBKZhc8l.js","assets/ExamTopicsView-BdDWXxbQ.css","assets/ExamTopicsView-CDJSW1vP.js","assets/ExamView-CxKQT0Si.css","assets/ExamView-Dcydc0Wl.js","assets/FinishParty-Do8Q5q51.css","assets/FinishParty-PRl5FNvz.js","assets/FriendView-MteupaHO.css","assets/FriendView-bTrKwpqW.js","assets/FriendsView-Bfe8nllt.js","assets/FriendsView-Ce10Gu54.css","assets/GameFoot-DN4tuCUs.css","assets/GameFoot-DdXNzJox.js","assets/GameHud-BIoh_dCp.js","assets/GameHud-D8sKMsfT.css","assets/LearnView-BLqt2hR0.css","assets/LearnView-BQDvy4eb.js","assets/LessonView-CcOhxe7C.css","assets/LessonView-D902kE8C.js","assets/LevelMark-BvxVenrO.js","assets/LevelMark-L4phWJ3A.css","assets/LevelUp-BiafwlAF.css","assets/LevelUp-DymASsSd.js","assets/LongView-BQIgrlEC.js","assets/LongView-D3q5ldJc.css","assets/MakeGood-D9y4BzYw.css","assets/MakeGood-DoqrALXU.js","assets/MessageCard-C5p6-jpL.js","assets/MessageCard-DpM69faV.css","assets/MistakeCard-C4SZv5U8.css","assets/MistakeCard-aWRcZGnv.js","assets/ModeIntro-BRRUj4Ss.css","assets/ModeIntro-ffN-IUjX.js","assets/NumbersView-3WY4eZni.js","assets/NumbersView-BdqQ8Kzl.css","assets/OutcomeView-DmeDCShL.css","assets/OutcomeView-IuDKTXzD.js","assets/PageHero-BmaylVzy.js","assets/PageHero-BzkibK-z.css","assets/PageRules-BTVjX5Pp.css","assets/PageRules-Dc73_cV1.js","assets/PaidView-DIHtH-2X.js","assets/PaidView-U-Z5OZo4.css","assets/PassFormView-H6xvP2EX.css","assets/PassFormView-HMNtNAu4.js","assets/PassView-ChuQzMya.css","assets/PassView-CnJsczJl.js","assets/PayView-BpVanD_P.js","assets/PayView-CbsDNHdi.css","assets/PlayView-BsQpPFKk.css","assets/PlayView-CAIwSKN3.js","assets/PracticeBlock-C8I7mxf_.js","assets/PracticeBlock-DclpxHVo.css","assets/PriorityView-CIiVuwqU.css","assets/PriorityView-DNOYlf78.js","assets/QuestionCard-BvIhKj_l.js","assets/QuestionCard-DB9Cl9N8.css","assets/QuestionClock-CUmLKvis.js","assets/QuestionClock-CiPzvMgx.css","assets/QuestionRun-D3CUbuCs.css","assets/QuestionRun-M_tM1dwW.js","assets/RoadTrack-C8Q5KNWo.js","assets/RoadTrack-DeQrfA4x.css","assets/RuleTag.vue_vue_type_script_setup_true_lang-CcGZeJf5.js","assets/ShareButton-BWBkq_U8.js","assets/ShareButton-BXdWltNT.css","assets/SignList-BloLEn_e.js","assets/SignList-IDklMfN4.css","assets/SignsView-99badFCR.js","assets/SignsView-J2-ET_o-.css","assets/SixtyView-C745fgVn.js","assets/SixtyView-DiFFHWKn.css","assets/StickerTools-B2V3ki_S.js","assets/StickerTools-CuEPQSjJ.css","assets/StrengthBar-CqjJJ7AR.js","assets/StrengthBar-OrmAVe7E.css","assets/StudioView-BqrsRCia.js","assets/StudioView-DMNBMFCV.css","assets/StyleView-CtrBa0J7.js","assets/StyleView-aHUScQm5.css","assets/SurvivalView-B4SaBbx5.css","assets/SurvivalView-CgilCXVV.js","assets/TextCard-DlEw7yMQ.js","assets/TextCard-Dnm7LCk4.css","assets/TheoryView-DY-bP7Ld.css","assets/TheoryView-DsEQxKHV.js","assets/TimeBar-CmoMAbXT.css","assets/TimeBar-D0zHtrd1.js","assets/TopicView-B_DZXD85.css","assets/TopicView-CH0YSxU6.js","assets/TrophyCase-BYPPPCkK.js","assets/TrophyCase-Cd_j3CI4.css","assets/VehicleIcon-CPy902nj.css","assets/VehicleIcon-D8wpa1Sr.js","assets/WalletCard-BJUS3dWG.css","assets/WalletCard-B_rEEiqL.js","assets/choice-Dgj69AcO.js","assets/clock-D5lqaBgv.js","assets/decorate-BAR239pd.css","assets/decorate-D-PfRHh9.js","assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2","assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2","assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2","assets/geist-latin-wght-normal-BgDaEnEv.woff2","assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2","assets/index-CHlCf9vN.css","assets/index-s_QSFc14.js","assets/invite-picture-BRVudzdv.js","assets/lesson-scenes-DnXIB7_Q.js","assets/party-BpshrOKm.js","assets/party-DMR2egVs.css","assets/pass-3d-MUdumI8h.js","assets/pass-size-kZCubYIX.js","assets/result-CEekTOsV.js","assets/round-BVCpmp4z.js","assets/round-T_dlWQHp.css","assets/scores-CYUDgk3z.js","assets/sound-6fKcai5q.js","assets/swipe-CsSKvfXH.css","assets/swipe-DHwgxXNB.js","assets/time-D813AEaA.js","badge.png","content/auto.f891042f6a.json","content/motor.79a3892ae4.json","content/scooter.bd602479e0.json","icon-192.png","icon-512.png","icon-apple.png","icon-rond.png","icon.svg","manifest.webmanifest"]
/** The script that belongs to this version: an index.html without it is an older one from a cache on the way. */
const MAIN = 'assets/index-s_QSFc14.js'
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
