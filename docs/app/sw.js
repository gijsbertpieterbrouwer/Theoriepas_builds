// The service worker of Theoriepas: the app works without a connection, and a new version comes in one piece. build/pwa.ts fills in the
// list of files and writes it as sw.js. src/updates.ts decides when a new version may take over.
const VERSION = 'edd0a2af9352'
/** Everything of this version, relative to this file. The names of assets and content hold their version. */
const FILES = ["assets/BattleEditView-DVcRORWT.js","assets/BattleEditView-Dt1Nk1vw.css","assets/BattlePassMaker-BkvGhOEh.css","assets/BattlePassMaker-Dx_xzk5i.js","assets/BattlePassView-BCGLkgJN.css","assets/BattlePassView-DXsQ_64r.js","assets/BattlePlayView-BDcSrAMo.css","assets/BattlePlayView-C-2zanQm.js","assets/BattleStickView-BvyJyIcV.css","assets/BattleStickView-Cva0FPOO.js","assets/BattleView-ByAEp7S7.css","assets/BattleView-Cxx2QaQs.js","assets/BattleWhoView-B7N8b5HN.js","assets/BattleWhoView-CRgTwfGO.css","assets/BattleWorld-D-qcnZNJ.js","assets/BattleWorld-DLBxf_OW.css","assets/BeginView-CWMtQwfE.js","assets/BeginView-Dd79-9Gy.css","assets/CarefulView-B4sDsu1y.css","assets/CarefulView-DuzusHFN.js","assets/ChallengeView-CmDY3RF2.js","assets/ChallengeView-DihZmtUc.css","assets/ClashArt-BCYrP_eZ.js","assets/ClashArt-CFAVAwp9.css","assets/ConfettiBurst-BXId7rpG.js","assets/ConfettiBurst-C80Zy12d.css","assets/ConfirmDialog-CghknIji.js","assets/ConfirmDialog-Db-sYqJh.css","assets/CountUp-BOv9O98X.js","assets/CountUp-CjcC9lP3.css","assets/DailyView-Bbzcx4_K.css","assets/DailyView-Cim_Y--B.js","assets/ExamAnswersView-B5NSxj_n.js","assets/ExamAnswersView-BHksb16O.css","assets/ExamDesk-D12kqb7m.css","assets/ExamDesk-RuWA_osS.js","assets/ExamResultView-BjLM8Qdu.js","assets/ExamResultView-C8Nelo3N.css","assets/ExamRunView-BiLk7S6S.css","assets/ExamRunView-DFMrVqbH.js","assets/ExamStartView-Bceq_Uoa.css","assets/ExamStartView-CEM2NoG3.js","assets/ExamTopicsView-BdDWXxbQ.css","assets/ExamTopicsView-_QsXYLd5.js","assets/ExamView-B8wse62b.js","assets/ExamView-C84_DQrD.css","assets/FinishParty-DLmjDbcq.js","assets/FinishParty-Do8Q5q51.css","assets/FriendInvite.vue_vue_type_script_setup_true_lang-C-JqsyNJ.js","assets/FriendView-BlmVyixP.js","assets/FriendView-MteupaHO.css","assets/FriendsView-B5gJkyXn.js","assets/FriendsView-r_ba139l.css","assets/GameFoot-DN4tuCUs.css","assets/GameFoot-hxk95Bfa.js","assets/GameHud-Bo5Wd-ZY.js","assets/GameHud-D8sKMsfT.css","assets/LearnView-C3SfQo5q.css","assets/LearnView-THL7Wq3p.js","assets/LessonView-D1hUevgn.css","assets/LessonView-DrURcPFm.js","assets/LevelMark-L4phWJ3A.css","assets/LevelMark-hsqBwq5N.js","assets/LevelUp-BiafwlAF.css","assets/LevelUp-CflTsIQo.js","assets/LongView-D3q5ldJc.css","assets/LongView-lu3YFqD4.js","assets/MakeGood-BFyQu41Z.js","assets/MakeGood-D9y4BzYw.css","assets/MessageCard-DpM69faV.css","assets/MessageCard-DukrKChp.js","assets/MistakeCard-BWSiy_SO.js","assets/MistakeCard-C4SZv5U8.css","assets/ModeIntro-C3yaOemp.js","assets/ModeIntro-mCXzRmPC.css","assets/NumbersView-D2HxYOrh.css","assets/NumbersView-MXyzeq1U.js","assets/OutcomeView-DmeDCShL.css","assets/OutcomeView-IOCTsfuF.js","assets/PageHero-BdnpAPQT.js","assets/PageHero-BzkibK-z.css","assets/PageRules-BTVjX5Pp.css","assets/PageRules-ChdwdKT4.js","assets/PaidView-CEKEXswy.js","assets/PaidView-U-Z5OZo4.css","assets/PassFormView-DI8h_GK9.js","assets/PassFormView-H6xvP2EX.css","assets/PassView-ChuQzMya.css","assets/PassView-Cv7bOCPQ.js","assets/PayView-Bln6tftA.js","assets/PayView-CbsDNHdi.css","assets/PlayView-BsQpPFKk.css","assets/PlayView-Cd2xMuJn.js","assets/PracticeBlock-CdNa9txB.js","assets/PracticeBlock-DclpxHVo.css","assets/PriorityView-4V0YaXei.js","assets/PriorityView-D6uzlaUE.css","assets/QuestionClock-CiPzvMgx.css","assets/QuestionClock-ieqLtS79.js","assets/QuestionRun-BZhEAZi6.js","assets/QuestionRun-D3CUbuCs.css","assets/RoadTrack-CbDxjQVQ.js","assets/RoadTrack-DeQrfA4x.css","assets/RuleTag.vue_vue_type_script_setup_true_lang-C8kZP7bp.js","assets/ShareButton-BXdWltNT.css","assets/ShareButton-DpsH0IzW.js","assets/SignList-CTqL-z3Y.js","assets/SignList-IDklMfN4.css","assets/SignsView-CPIzT56B.css","assets/SignsView-DmAUozAK.js","assets/SixtyView-BcmWk9Uj.js","assets/SixtyView-D88pGI80.css","assets/StepHead-DfhyhXQZ.css","assets/StepHead-_yAOkJ9K.js","assets/StickerTools-Bf5WASX6.js","assets/StickerTools-qbeSKOI8.css","assets/StrengthBar-OrmAVe7E.css","assets/StrengthBar-SKz_Gib-.js","assets/StudioView-BhFd2cnR.js","assets/StudioView-Cys5wNIW.css","assets/StyleView-CNd2mVnE.js","assets/StyleView-aHUScQm5.css","assets/SurvivalView-C4l38j9t.css","assets/SurvivalView-CnlQkosW.js","assets/TextCard-CKN76u_k.js","assets/TextCard-Dnm7LCk4.css","assets/TheoryView-DQCWHziJ.css","assets/TheoryView-DUeknaUU.js","assets/TimeBar-BTe4BuX1.js","assets/TimeBar-CmoMAbXT.css","assets/TopicView-BEufEZnc.js","assets/TopicView-D2VxVJl4.css","assets/TrophyCase-DqtdPCgH.css","assets/TrophyCase-leYDfPFN.js","assets/VehicleIcon-CPy902nj.css","assets/VehicleIcon-DxotGtjC.js","assets/WalletCard-BJUS3dWG.css","assets/WalletCard-Ca1H7Ztk.js","assets/choice-BSVUmnly.js","assets/clock-C7RHCPHy.js","assets/decorate-Czsrp7Rf.js","assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2","assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2","assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2","assets/geist-latin-wght-normal-BgDaEnEv.woff2","assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2","assets/index-C4a7wbyK.css","assets/index-lr4g3P8X.js","assets/invite-picture-BOV37BBM.js","assets/lesson-scenes-Cxj8SXJ3.js","assets/party-BoUMA9cV.js","assets/party-DMR2egVs.css","assets/pass-3d-IYeSVKMc.js","assets/pass-size-kZCubYIX.js","assets/result-DPNmImdc.js","assets/round-CKJ_af41.css","assets/round-CTrT4xa_.js","assets/scores-CYUDgk3z.js","assets/time-D813AEaA.js","badge.png","content/auto.f891042f6a.json","content/motor.79a3892ae4.json","content/scooter.bd602479e0.json","icon-192.png","icon-512.png","icon-apple.png","icon-rond.png","icon.svg","manifest.webmanifest"]
/** The script that belongs to this version: an index.html without it is an older one from a cache on the way. */
const MAIN = 'assets/index-lr4g3P8X.js'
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
