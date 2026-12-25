// The service worker of Theoriepas: the app works without a connection, and a new version comes in one piece. build/pwa.ts fills in the
// list of files and writes it as sw.js. src/updates.ts decides when a new version may take over.
const VERSION = '8df9f73b69b3'
/** Everything of this version, relative to this file. The names of assets and content hold their version. */
const FILES = ["assets/BattleEditView-BKlnQs9A.css","assets/BattleEditView-Dl3UhH33.js","assets/BattlePassMaker-DHJ1xK2W.js","assets/BattlePassMaker-DU7Qpdyb.css","assets/BattlePassView-CRZqNR1y.css","assets/BattlePassView-DrbTdFAc.js","assets/BattlePlayView-BDcSrAMo.css","assets/BattlePlayView-CXdl3550.js","assets/BattleStickView-CThIK0xl.js","assets/BattleStickView-Cg4OTqBl.css","assets/BattleView-0S_IY-I7.css","assets/BattleView-DQOGY_SV.js","assets/BattleWhoView-C0rLJbIF.js","assets/BattleWhoView-sh4FBRh3.css","assets/BattleWorld-BlGezMOl.js","assets/BattleWorld-DLBxf_OW.css","assets/BeginView-Dd79-9Gy.css","assets/BeginView-Ln4LjXSH.js","assets/CarefulView-B4sDsu1y.css","assets/CarefulView-DMlCBKsc.js","assets/ChallengeView-BKrbDwAx.css","assets/ChallengeView-VvA7WHtL.js","assets/ClashArt-BGVeOWXA.js","assets/ClashArt-CFAVAwp9.css","assets/ConfettiBurst-05g-V4KR.js","assets/ConfettiBurst-C80Zy12d.css","assets/CountUp-CjcC9lP3.css","assets/CountUp-sLk9X7Im.js","assets/DailyView-Bbzcx4_K.css","assets/DailyView-N24eS6hN.js","assets/ExamAnswersView-BHksb16O.css","assets/ExamAnswersView-CUPlFhVm.js","assets/ExamDesk-CoLh4Ifc.js","assets/ExamDesk-D12kqb7m.css","assets/ExamResultView-BC8D4lK2.js","assets/ExamResultView-C8Nelo3N.css","assets/ExamRunView-BiLk7S6S.css","assets/ExamRunView-qZ2wYozc.js","assets/ExamStartView-Bceq_Uoa.css","assets/ExamStartView-DeXm2jH5.js","assets/ExamTopicsView-BdDWXxbQ.css","assets/ExamTopicsView-ClY6WjW_.js","assets/ExamView-C84_DQrD.css","assets/ExamView-mLd1DWhF.js","assets/FinishParty-BUSPVbX6.js","assets/FinishParty-Do8Q5q51.css","assets/FriendView-B5tWFn4d.js","assets/FriendView-MteupaHO.css","assets/FriendsView-Ce10Gu54.css","assets/FriendsView-D67t97IP.js","assets/GameFoot-DN4tuCUs.css","assets/GameFoot-zL9WXx7Z.js","assets/GameHud-CsXZ3Hqy.js","assets/GameHud-D8sKMsfT.css","assets/LearnView-BLqt2hR0.css","assets/LearnView-CigJXuaE.js","assets/LessonView-CcOhxe7C.css","assets/LessonView-DOLJjOni.js","assets/LevelMark-Dmr8ToW_.js","assets/LevelMark-L4phWJ3A.css","assets/LevelUp-BiafwlAF.css","assets/LevelUp-Dd6vW61r.js","assets/LongView-CxcTQSfl.js","assets/LongView-D3q5ldJc.css","assets/MakeGood-7V51jUS4.js","assets/MakeGood-D9y4BzYw.css","assets/MessageCard-BOTR1ZpX.js","assets/MessageCard-DpM69faV.css","assets/MistakeCard-BqIpwOaC.js","assets/MistakeCard-C4SZv5U8.css","assets/ModeIntro-Dl1w3W4a.js","assets/ModeIntro-mCXzRmPC.css","assets/NumbersView-C34zXWq_.js","assets/NumbersView-D2HxYOrh.css","assets/OutcomeView-BbPk_yyf.js","assets/OutcomeView-DmeDCShL.css","assets/PageHero-BzkibK-z.css","assets/PageHero-CnLvzo3p.js","assets/PageRules-BTVjX5Pp.css","assets/PageRules-BYVWQ3dC.js","assets/PaidView-D4i3TnBb.js","assets/PaidView-U-Z5OZo4.css","assets/PassFormView-H6xvP2EX.css","assets/PassFormView-IQzNTBl_.js","assets/PassView-ChuQzMya.css","assets/PassView-a7z7SMaW.js","assets/PayView-B3v5dM9B.js","assets/PayView-CbsDNHdi.css","assets/PlayView-BsQpPFKk.css","assets/PlayView-D7hq1SVn.js","assets/PracticeBlock-DXt_j1WQ.js","assets/PracticeBlock-DclpxHVo.css","assets/PriorityView-D2jzPZpm.css","assets/PriorityView-DzGj-pME.js","assets/QuestionClock-CiPzvMgx.css","assets/QuestionClock-n_HA_ZL6.js","assets/QuestionRun-CFy0oC1Q.js","assets/QuestionRun-D3CUbuCs.css","assets/RoadTrack-CShEHKzY.js","assets/RoadTrack-DeQrfA4x.css","assets/RuleTag.vue_vue_type_script_setup_true_lang-DmXti9lL.js","assets/ShareButton-B8I6O25q.js","assets/ShareButton-BXdWltNT.css","assets/SignList-Dg_5kyL_.js","assets/SignList-IDklMfN4.css","assets/SignsView-CPIzT56B.css","assets/SignsView-CpNCk2Bn.js","assets/SixtyView-BNA5ZdLL.js","assets/SixtyView-D88pGI80.css","assets/StickerTools-B5JajQZt.css","assets/StickerTools-Biodnp6b.js","assets/StrengthBar-B5dNA_aM.js","assets/StrengthBar-OrmAVe7E.css","assets/StudioView-CT0-fgP6.js","assets/StudioView-EBr3LsSt.css","assets/StyleView-BgCWCEFH.js","assets/StyleView-aHUScQm5.css","assets/SurvivalView-C4l38j9t.css","assets/SurvivalView-DAd_v9SV.js","assets/TextCard-B82HfMl1.js","assets/TextCard-Dnm7LCk4.css","assets/TheoryView-BMzSp69y.js","assets/TheoryView-DY-bP7Ld.css","assets/ThickText.vue_vue_type_script_setup_true_lang-DJNMiSeK.js","assets/TimeBar-CmoMAbXT.css","assets/TimeBar-D9nmk-eb.js","assets/TopicView-BG4VfuNu.js","assets/TopicView-B_DZXD85.css","assets/TrophyCase-Cav7Djna.js","assets/TrophyCase-Cd_j3CI4.css","assets/VehicleIcon-CPy902nj.css","assets/VehicleIcon-DRj6oqtP.js","assets/WalletCard-BJUS3dWG.css","assets/WalletCard-iNB5mbAx.js","assets/choice-BmQtWduI.js","assets/clock-B_Rc9ONz.js","assets/decorate-Bxv7pejC.js","assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2","assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2","assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2","assets/geist-latin-wght-normal-BgDaEnEv.woff2","assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2","assets/index-BZo4V_hh.css","assets/index-Df7HdsaO.js","assets/invite-picture-CDvGcyvv.js","assets/lesson-scenes-Dx-1xQVE.js","assets/party-DMR2egVs.css","assets/party-TxIsVzpb.js","assets/pass-3d-C-F44Wpy.js","assets/pass-size-kZCubYIX.js","assets/result-0CJsCS3a.js","assets/round-CBHlLsqD.js","assets/round-CKJ_af41.css","assets/scores-CYUDgk3z.js","assets/swipe-CWDPPFhY.js","assets/swipe-R37MNWDZ.css","assets/time-D813AEaA.js","badge.png","content/auto.f891042f6a.json","content/motor.79a3892ae4.json","content/scooter.bd602479e0.json","icon-192.png","icon-512.png","icon-apple.png","icon-rond.png","icon.svg","manifest.webmanifest"]
/** The script that belongs to this version: an index.html without it is an older one from a cache on the way. */
const MAIN = 'assets/index-Df7HdsaO.js'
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
