// The service worker of Theoriepas: the app works without a connection, and a new version comes in one piece. build/pwa.ts fills in the
// list of files and writes it as sw.js. src/updates.ts decides when a new version may take over.
const VERSION = 'cc154061cb5b'
/** Everything of this version, relative to this file. The names of assets and content hold their version. */
const FILES = ["assets/BattleEditView-D78CrQTk.css","assets/BattleEditView-std8Iipl.js","assets/BattlePassMaker-Cmv6kH73.css","assets/BattlePassMaker-DXGgYlbF.js","assets/BattlePassView-CRZqNR1y.css","assets/BattlePassView-LNYIYfnl.js","assets/BattlePlayView-BDcSrAMo.css","assets/BattlePlayView-CYrKQQ0n.js","assets/BattleStickView-DNaXxBUc.css","assets/BattleStickView-Dfj-Zrq6.js","assets/BattleView-0S_IY-I7.css","assets/BattleView-COdKDDWZ.js","assets/BattleWhoView-D8uZFYZD.js","assets/BattleWhoView-sh4FBRh3.css","assets/BattleWorld-CLI4W378.js","assets/BattleWorld-DLBxf_OW.css","assets/BeginView-B_Z8JV6q.js","assets/BeginView-Dd79-9Gy.css","assets/CarefulView-B4sDsu1y.css","assets/CarefulView-uP9KKDBW.js","assets/ChallengeView-B3IQlZB4.js","assets/ChallengeView-BKrbDwAx.css","assets/ClashArt-CFAVAwp9.css","assets/ClashArt-Dr-D1t4G.js","assets/ConfettiBurst-C80Zy12d.css","assets/ConfettiBurst-x8Fs_vqK.js","assets/CountUp-CjcC9lP3.css","assets/CountUp-Cz7SR4EP.js","assets/DailyView-Bbzcx4_K.css","assets/DailyView-CT2pUQ1f.js","assets/ExamAnswersView-BHksb16O.css","assets/ExamAnswersView-NiUjMlfW.js","assets/ExamDesk-C-r7w0FY.js","assets/ExamDesk-D12kqb7m.css","assets/ExamResultView-C8Nelo3N.css","assets/ExamResultView-CSDp9xhl.js","assets/ExamRunView-BiLk7S6S.css","assets/ExamRunView-CsGud2ox.js","assets/ExamStartView-Bceq_Uoa.css","assets/ExamStartView-DJAo0sS3.js","assets/ExamTopicsView-BdDWXxbQ.css","assets/ExamTopicsView-CwRxTYkY.js","assets/ExamView-BZ9lZFD7.js","assets/ExamView-C84_DQrD.css","assets/FinishParty-DaLb277m.js","assets/FinishParty-Do8Q5q51.css","assets/FriendView-MteupaHO.css","assets/FriendView-WJEFgaiG.js","assets/FriendsView-BNekL7sR.js","assets/FriendsView-Ce10Gu54.css","assets/GameFoot-C0MiGiUn.js","assets/GameFoot-DN4tuCUs.css","assets/GameHud-CrNlS_n-.js","assets/GameHud-D8sKMsfT.css","assets/LearnView-BLqt2hR0.css","assets/LearnView-C3OvEcx-.js","assets/LessonView-CcOhxe7C.css","assets/LessonView-wPmNCvWF.js","assets/LevelMark-BIaNt_so.js","assets/LevelMark-L4phWJ3A.css","assets/LevelUp-BiafwlAF.css","assets/LevelUp-BqJeonQJ.js","assets/LongView-D03Ov6yj.js","assets/LongView-D3q5ldJc.css","assets/MakeGood-D9y4BzYw.css","assets/MakeGood-rMzKOBdF.js","assets/MessageCard-CdfFZfdH.js","assets/MessageCard-DpM69faV.css","assets/MistakeCard-B5VP729s.js","assets/MistakeCard-C4SZv5U8.css","assets/ModeIntro-C3lFPnZO.js","assets/ModeIntro-mCXzRmPC.css","assets/NumbersView-3ALBiGTb.js","assets/NumbersView-D2HxYOrh.css","assets/OutcomeView-CkGv9O6h.js","assets/OutcomeView-DmeDCShL.css","assets/PageHero-BzkibK-z.css","assets/PageHero-DTthOfxL.js","assets/PageRules-BTVjX5Pp.css","assets/PageRules-CsDH0CZe.js","assets/PaidView-U-Z5OZo4.css","assets/PaidView-fp1vB4FR.js","assets/PassFormView-H6xvP2EX.css","assets/PassFormView-jvWAs5uQ.js","assets/PassView-A5Hd4k_Z.js","assets/PassView-ChuQzMya.css","assets/PayView-B7X8qZPE.js","assets/PayView-CbsDNHdi.css","assets/PlayView-B6j1yD2W.js","assets/PlayView-BsQpPFKk.css","assets/PracticeBlock-CEnROtxV.js","assets/PracticeBlock-DclpxHVo.css","assets/PriorityView-D2jzPZpm.css","assets/PriorityView-DbNE3Xe7.js","assets/QuestionClock-ChIdirvy.js","assets/QuestionClock-CiPzvMgx.css","assets/QuestionRun-B3FGjPYR.js","assets/QuestionRun-D3CUbuCs.css","assets/RoadTrack-DeQrfA4x.css","assets/RoadTrack-W0KLaElJ.js","assets/RuleTag.vue_vue_type_script_setup_true_lang-O_skW4oI.js","assets/ShareButton-BXdWltNT.css","assets/ShareButton-LrPWrZjO.js","assets/SignList-CkzOGOd2.js","assets/SignList-IDklMfN4.css","assets/SignsView-C8utvMoC.js","assets/SignsView-CPIzT56B.css","assets/SixtyView-CFaFYx_q.js","assets/SixtyView-D88pGI80.css","assets/StickerTools-B5JajQZt.css","assets/StickerTools-CfkhwYFh.js","assets/StrengthBar-6R69ieqQ.js","assets/StrengthBar-OrmAVe7E.css","assets/StudioView-C2YPiEKc.css","assets/StudioView-CERybAxC.js","assets/StyleView-Zkw3QxMe.js","assets/StyleView-aHUScQm5.css","assets/SurvivalView-C4l38j9t.css","assets/SurvivalView-DVBLWPO1.js","assets/TextCard-BhKHFxWC.js","assets/TextCard-Dnm7LCk4.css","assets/TheoryView-DDyOEo2U.js","assets/TheoryView-DY-bP7Ld.css","assets/ThickText.vue_vue_type_script_setup_true_lang-DjK-bib0.js","assets/TimeBar-CAh7r2tR.js","assets/TimeBar-CmoMAbXT.css","assets/TopicView-B_DZXD85.css","assets/TopicView-Cje2wnIj.js","assets/TrophyCase-Cd_j3CI4.css","assets/TrophyCase-DwJktDCS.js","assets/TryBar-BzIs7MJf.js","assets/TryBar-SLGeDO9i.css","assets/VehicleIcon-BXeqhaYv.js","assets/VehicleIcon-CPy902nj.css","assets/WalletCard-B2LXOpnS.js","assets/WalletCard-BJUS3dWG.css","assets/choice-Ci8-uGSK.js","assets/clock-BvfY2jcm.js","assets/decorate-BDwUPDqV.css","assets/decorate-BcbrQwAO.js","assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2","assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2","assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2","assets/geist-latin-wght-normal-BgDaEnEv.woff2","assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2","assets/index-BGAtTLGW.js","assets/index-BZo4V_hh.css","assets/invite-picture-DTx-_ixB.js","assets/lesson-scenes-CLwuT3Sr.js","assets/party-CmBimgT2.js","assets/party-DMR2egVs.css","assets/pass-3d-BpUvb2IX.js","assets/pass-size-kZCubYIX.js","assets/result-CN0W6SlJ.js","assets/round-CKJ_af41.css","assets/round-DqGaTt9u.js","assets/scores-CYUDgk3z.js","assets/swipe-BMy9LBUl.js","assets/swipe-R37MNWDZ.css","assets/time-D813AEaA.js","badge.png","content/auto.f891042f6a.json","content/motor.79a3892ae4.json","content/scooter.bd602479e0.json","icon-192.png","icon-512.png","icon-apple.png","icon-rond.png","icon.svg","manifest.webmanifest"]
/** The script that belongs to this version: an index.html without it is an older one from a cache on the way. */
const MAIN = 'assets/index-BGAtTLGW.js'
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
