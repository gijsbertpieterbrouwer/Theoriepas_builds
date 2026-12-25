// The service worker of Theoriepas: the app works without a connection, and a new version comes in one piece. build/pwa.ts fills in the
// list of files and writes it as sw.js. src/updates.ts decides when a new version may take over.
const VERSION = 'a9d3d319e7ec'
/** Everything of this version, relative to this file. The names of assets and content hold their version. */
const FILES = ["assets/BattleEditView-D78CrQTk.css","assets/BattleEditView-Daj6Br-H.js","assets/BattlePassMaker-C9xplhwf.js","assets/BattlePassMaker-CX1Z9Dzs.css","assets/BattlePassView-CRZqNR1y.css","assets/BattlePassView-mZDEHJ_E.js","assets/BattlePlayView-BDcSrAMo.css","assets/BattlePlayView-DIBdvL2h.js","assets/BattleStickView-35zKLTy5.js","assets/BattleStickView-dJ3h1KfX.css","assets/BattleView-DaIciEGw.js","assets/BattleView-qvR8-pU4.css","assets/BattleWhoView-CZd-J-5K.js","assets/BattleWhoView-sh4FBRh3.css","assets/BattleWorld-DLBxf_OW.css","assets/BattleWorld-Dqb0dPfM.js","assets/BeginView-CM6HacJv.js","assets/BeginView-Dd79-9Gy.css","assets/CarefulView-B4sDsu1y.css","assets/CarefulView-C86a7Gvh.js","assets/ChallengeView-BKrbDwAx.css","assets/ChallengeView-BNLlHdUI.js","assets/ClashArt-CFAVAwp9.css","assets/ClashArt-lK3dcXwm.js","assets/ConfettiBurst-BOrZLJ9E.js","assets/ConfettiBurst-C80Zy12d.css","assets/ContentState-C8tt7CpE.js","assets/ContentState-Cyilcide.css","assets/CountUp-CjcC9lP3.css","assets/CountUp-GqPpwt9u.js","assets/DailyView-BXFl_X3M.js","assets/DailyView-Bbzcx4_K.css","assets/ExamAnswersView-BHksb16O.css","assets/ExamAnswersView-t57zYVZj.js","assets/ExamDesk-CDH81TQg.js","assets/ExamDesk-D12kqb7m.css","assets/ExamResultView-C8Nelo3N.css","assets/ExamResultView-DuPr4V-C.js","assets/ExamRunView-BiLk7S6S.css","assets/ExamRunView-Du4-dhX8.js","assets/ExamStartView-Bceq_Uoa.css","assets/ExamStartView-DLirVs0j.js","assets/ExamTopicsView-BdDWXxbQ.css","assets/ExamTopicsView-DS8kyKyl.js","assets/ExamView-82t_w-cl.js","assets/ExamView-CxKQT0Si.css","assets/FinishParty-6ejdpv2n.js","assets/FinishParty-Do8Q5q51.css","assets/FriendView-7dT9Ziop.js","assets/FriendView-MteupaHO.css","assets/FriendsView-Ce10Gu54.css","assets/FriendsView-RjC8nBA-.js","assets/GameFoot-CdJ8PPd_.js","assets/GameFoot-DN4tuCUs.css","assets/GameHud-BoL9VsEI.js","assets/GameHud-D8sKMsfT.css","assets/LearnView-BLqt2hR0.css","assets/LearnView-zSGb2UBV.js","assets/LessonView-CVl8H6RG.js","assets/LessonView-CcOhxe7C.css","assets/LevelMark-D0bOz_P1.js","assets/LevelMark-L4phWJ3A.css","assets/LevelUp-BiafwlAF.css","assets/LevelUp-I-KQHvGB.js","assets/LongView-D3q5ldJc.css","assets/LongView-Db54TOTX.js","assets/MakeGood-D9y4BzYw.css","assets/MakeGood-DzBeheTm.js","assets/MessageCard-DbjJCgY-.js","assets/MessageCard-DpM69faV.css","assets/MistakeCard-C4SZv5U8.css","assets/MistakeCard-CBv4QDIW.js","assets/ModeIntro-CIEpcsBm.js","assets/ModeIntro-mCXzRmPC.css","assets/NumbersView-D2HxYOrh.css","assets/NumbersView-D_84Ql8o.js","assets/OutcomeView-CuVV1OtY.js","assets/OutcomeView-DmeDCShL.css","assets/PageHero-3cedRIj5.js","assets/PageHero-BzkibK-z.css","assets/PageRules-BTVjX5Pp.css","assets/PageRules-CPs4NwTk.js","assets/PaidView-CeDJqnd-.js","assets/PaidView-U-Z5OZo4.css","assets/PassFormView-CwkcRl3M.js","assets/PassFormView-H6xvP2EX.css","assets/PassView-ChuQzMya.css","assets/PassView-mbuajn7w.js","assets/PayView-B9eCkYRY.js","assets/PayView-CbsDNHdi.css","assets/PlayView-BsQpPFKk.css","assets/PlayView-Cb-dxnv8.js","assets/PracticeBlock-DclpxHVo.css","assets/PracticeBlock-DfvLEmws.js","assets/PriorityView-Bmioc5DV.js","assets/PriorityView-D2jzPZpm.css","assets/QuestionCard-1uTBUjyj.css","assets/QuestionCard-DD0NSCEC.js","assets/QuestionClock-CXmhQ4Fd.js","assets/QuestionClock-CiPzvMgx.css","assets/QuestionRun-D3CUbuCs.css","assets/QuestionRun-DsIAbDff.js","assets/RoadTrack-CLVfBhlY.js","assets/RoadTrack-DeQrfA4x.css","assets/RuleTag.vue_vue_type_script_setup_true_lang-DrOUxMRO.js","assets/ShareButton-BXdWltNT.css","assets/ShareButton-D-jL4exI.js","assets/SignList-IDklMfN4.css","assets/SignList-oYtOWe62.js","assets/SignsView-CPIzT56B.css","assets/SignsView-CcPsng8h.js","assets/SixtyView-D88pGI80.css","assets/SixtyView-DqjPQZn3.js","assets/StickerTools-66A5DjjZ.js","assets/StickerTools-CzjS2PW0.css","assets/StrengthBar-CCBTolG2.js","assets/StrengthBar-OrmAVe7E.css","assets/StudioView-Cy36jc68.css","assets/StudioView-r4xmXgRl.js","assets/StyleView-aHUScQm5.css","assets/StyleView-oNqij_s4.js","assets/SurvivalView-C4l38j9t.css","assets/SurvivalView-DYunYHYl.js","assets/TextCard-BRN4JGHQ.js","assets/TextCard-Dnm7LCk4.css","assets/TheoryView-DY-bP7Ld.css","assets/TheoryView-QzOB2wUm.js","assets/TimeBar-CmoMAbXT.css","assets/TimeBar-DOlmgfe0.js","assets/TopicView-B_DZXD85.css","assets/TopicView-Xb4FtYn5.js","assets/TrophyCase-Cd_j3CI4.css","assets/TrophyCase-fmIKxhVc.js","assets/VehicleIcon-CPy902nj.css","assets/VehicleIcon-DcNNgCnT.js","assets/WalletCard-BJUS3dWG.css","assets/WalletCard-BSS0Voqf.js","assets/choice-bp7fvms0.js","assets/clock-fYN9ALER.js","assets/decorate-BVuW7y2S.css","assets/decorate-TYor0OPb.js","assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2","assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2","assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2","assets/geist-latin-wght-normal-BgDaEnEv.woff2","assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2","assets/index-B4F8eDot.css","assets/index-c4IjsmpW.js","assets/invite-picture-DwKFogAB.js","assets/lesson-scenes-DVbBu7nY.js","assets/party-BjPpycoM.js","assets/party-DMR2egVs.css","assets/pass-3d-CGNR_V2t.js","assets/pass-size-kZCubYIX.js","assets/result-C4icQYWS.js","assets/round-CKJ_af41.css","assets/round-b6UquBpo.js","assets/scores-CYUDgk3z.js","assets/sound-nk7FDo9f.js","assets/swipe-DOWnh1ob.js","assets/swipe-R37MNWDZ.css","assets/time-D813AEaA.js","badge.png","content/auto.f891042f6a.json","content/motor.79a3892ae4.json","content/scooter.bd602479e0.json","icon-192.png","icon-512.png","icon-apple.png","icon-rond.png","icon.svg","manifest.webmanifest"]
/** The script that belongs to this version: an index.html without it is an older one from a cache on the way. */
const MAIN = 'assets/index-c4IjsmpW.js'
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
