// The service worker of Theoriepas: the app works without a connection, and a new version comes in one piece. build/pwa.ts fills in the
// list of files and writes it as sw.js. src/updates.ts decides when a new version may take over.
const VERSION = 'b7d5635326b1'
/** Everything of this version, relative to this file. The names of assets and content hold their version. */
const FILES = ["assets/BattleEditView-BKlnQs9A.css","assets/BattleEditView-CydR1FMi.js","assets/BattlePassMaker-BYtrV63T.css","assets/BattlePassMaker-ZjT77drN.js","assets/BattlePassView-CRZqNR1y.css","assets/BattlePassView-Cpe8bo3n.js","assets/BattlePlayView-B36kixuP.js","assets/BattlePlayView-BDcSrAMo.css","assets/BattleStickView-BfEeESxR.css","assets/BattleStickView-MJJ845oq.js","assets/BattleView-0S_IY-I7.css","assets/BattleView-CkuYw8oJ.js","assets/BattleWhoView-DK-qWEVt.js","assets/BattleWhoView-sh4FBRh3.css","assets/BattleWorld-DLBxf_OW.css","assets/BattleWorld-DWqy2066.js","assets/BeginView-C5ke4B00.js","assets/BeginView-Dd79-9Gy.css","assets/CarefulView-B14jNilm.js","assets/CarefulView-B4sDsu1y.css","assets/ChallengeView-DLAfBhtU.css","assets/ChallengeView-DuQd_qFw.js","assets/ClashArt-C-NoQ-bO.js","assets/ClashArt-CFAVAwp9.css","assets/ConfettiBurst-C80Zy12d.css","assets/ConfettiBurst-Dg0xofTP.js","assets/ConfirmDialog-Cbo9TWFk.js","assets/ConfirmDialog-Db-sYqJh.css","assets/CountUp-CbVHkzRW.js","assets/CountUp-CjcC9lP3.css","assets/DailyView-Bbzcx4_K.css","assets/DailyView-PyuzFQUu.js","assets/ExamAnswersView-BHksb16O.css","assets/ExamAnswersView-mgFIRbwW.js","assets/ExamDesk-D12kqb7m.css","assets/ExamDesk-D_SeVgRz.js","assets/ExamResultView-63h55Vwb.js","assets/ExamResultView-C8Nelo3N.css","assets/ExamRunView-BiLk7S6S.css","assets/ExamRunView-CWYufY5u.js","assets/ExamStartView-Bceq_Uoa.css","assets/ExamStartView-C_6-TAv9.js","assets/ExamTopicsView-B34C4KxD.js","assets/ExamTopicsView-BdDWXxbQ.css","assets/ExamView-C84_DQrD.css","assets/ExamView-RcMBLVJ2.js","assets/FinishParty-DbBm4Iex.js","assets/FinishParty-Do8Q5q51.css","assets/FriendView-MteupaHO.css","assets/FriendView-OOvji3rK.js","assets/FriendsView-M6EpmHAc.js","assets/FriendsView-r_ba139l.css","assets/GameFoot-CEawmiPU.js","assets/GameFoot-DN4tuCUs.css","assets/GameHud-D8sKMsfT.css","assets/GameHud-owlbLdUW.js","assets/LearnView-C3SfQo5q.css","assets/LearnView-D7JXeBxG.js","assets/LessonView-D1hUevgn.css","assets/LessonView-DPI503Yc.js","assets/LevelMark-DrcIPFCG.js","assets/LevelMark-L4phWJ3A.css","assets/LevelUp-BiafwlAF.css","assets/LevelUp-iC5Wt_RK.js","assets/LongView-D3q5ldJc.css","assets/LongView-LEcLoOFb.js","assets/MakeGood-D9y4BzYw.css","assets/MakeGood-Duto1bWp.js","assets/MessageCard-B5k0VCth.js","assets/MessageCard-DpM69faV.css","assets/MistakeCard-C4SZv5U8.css","assets/MistakeCard-p_EZp9Rs.js","assets/ModeIntro-CLRrJNGj.js","assets/ModeIntro-mCXzRmPC.css","assets/NumbersView-BDjwTHCd.js","assets/NumbersView-D2HxYOrh.css","assets/OutcomeView-DmeDCShL.css","assets/OutcomeView-QWQeE03Y.js","assets/PageHero-84Ettmr_.js","assets/PageHero-BzkibK-z.css","assets/PageRules-BTVjX5Pp.css","assets/PageRules-BtfcKCti.js","assets/PaidView-BJZKtHGI.js","assets/PaidView-U-Z5OZo4.css","assets/PassFormView-CNHOVFOR.js","assets/PassFormView-H6xvP2EX.css","assets/PassView-BZ9JQ-sh.js","assets/PassView-ChuQzMya.css","assets/PayView-B6Ots5sJ.js","assets/PayView-CbsDNHdi.css","assets/PlayView-BAZ5zjjw.js","assets/PlayView-BsQpPFKk.css","assets/PracticeBlock-BbAekbQb.js","assets/PracticeBlock-DclpxHVo.css","assets/PriorityView-D6uzlaUE.css","assets/PriorityView-DyQ5KU4X.js","assets/QuestionClock-B7dGpG-b.js","assets/QuestionClock-CiPzvMgx.css","assets/QuestionRun-D3CUbuCs.css","assets/QuestionRun-mgLWnYXD.js","assets/RoadTrack-DUdpCT6-.js","assets/RoadTrack-DeQrfA4x.css","assets/RuleTag.vue_vue_type_script_setup_true_lang-C6DWVE_a.js","assets/ShareButton-BXdWltNT.css","assets/ShareButton-D96ASi1o.js","assets/SignList-IDklMfN4.css","assets/SignList-h9ewvBql.js","assets/SignsView-CPIzT56B.css","assets/SignsView-CcMiDeCN.js","assets/SixtyView-D88pGI80.css","assets/SixtyView-s3VMJHKC.js","assets/StickerTools-D7M4ch_X.js","assets/StickerTools-qbeSKOI8.css","assets/StrengthBar-D3VCng36.js","assets/StrengthBar-OrmAVe7E.css","assets/StudioView-Cys5wNIW.css","assets/StudioView-lq8CZP28.js","assets/StyleView-BVbN6oX3.js","assets/StyleView-aHUScQm5.css","assets/SurvivalView-C4l38j9t.css","assets/SurvivalView-K7Kc9_Xd.js","assets/TextCard-B4LTnUAT.js","assets/TextCard-Dnm7LCk4.css","assets/TheoryView-CSPEOvdv.js","assets/TheoryView-DQCWHziJ.css","assets/ThickText.vue_vue_type_script_setup_true_lang-BOth4rIT.js","assets/TimeBar-CJD_kAFx.js","assets/TimeBar-CmoMAbXT.css","assets/TopicView-ClIJcnG5.js","assets/TopicView-D2VxVJl4.css","assets/TrophyCase-BMMGQkHH.js","assets/TrophyCase-DqtdPCgH.css","assets/VehicleIcon-CPy902nj.css","assets/VehicleIcon-bPuRULhM.js","assets/WalletCard-BJUS3dWG.css","assets/WalletCard-CHxlpRNe.js","assets/choice-BvusJRlz.js","assets/clock-BoBdh12g.js","assets/decorate-CRe8awx7.js","assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2","assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2","assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2","assets/geist-latin-wght-normal-BgDaEnEv.woff2","assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2","assets/index-Ddyz5u64.js","assets/index-DtmbpHH_.css","assets/invite-picture-DntsHxZm.js","assets/lesson-scenes-CyVOORL9.js","assets/party-DMR2egVs.css","assets/party-lRqhdcxL.js","assets/pass-3d-CjntS5S8.js","assets/pass-size-kZCubYIX.js","assets/result-Cl26Eo9U.js","assets/round-CKJ_af41.css","assets/round-Cp7oxJMs.js","assets/scores-CYUDgk3z.js","assets/swipe-BiS87UC0.js","assets/swipe-BnKh1Bla.css","assets/time-D813AEaA.js","badge.png","content/auto.f891042f6a.json","content/motor.79a3892ae4.json","content/scooter.bd602479e0.json","icon-192.png","icon-512.png","icon-apple.png","icon-rond.png","icon.svg","manifest.webmanifest"]
/** The script that belongs to this version: an index.html without it is an older one from a cache on the way. */
const MAIN = 'assets/index-Ddyz5u64.js'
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
