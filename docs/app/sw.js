// The service worker of Theoriepas: the app works without a connection, and a new version comes in one piece. build/pwa.ts fills in the
// list of files and writes it as sw.js. src/updates.ts decides when a new version may take over.
const VERSION = 'a700f53fd71d'
/** Everything of this version, relative to this file. The names of assets and content hold their version. */
const FILES = ["assets/BattleEditView-Czg9WcV9.js","assets/BattleEditView-D78CrQTk.css","assets/BattlePassMaker-BpQAf1lO.js","assets/BattlePassMaker-CY5K0J2I.css","assets/BattlePassView-B7eq9iLo.js","assets/BattlePassView-CRZqNR1y.css","assets/BattlePlayView-BDcSrAMo.css","assets/BattlePlayView-D7h0v5zS.js","assets/BattleStickView-Cky380fz.js","assets/BattleStickView-DNaXxBUc.css","assets/BattleView-qvR8-pU4.css","assets/BattleView-sLXH95-x.js","assets/BattleWhoView-pd7ETG_T.js","assets/BattleWhoView-sh4FBRh3.css","assets/BattleWorld-DLBxf_OW.css","assets/BattleWorld-W9A67KxL.js","assets/BeginView-Dd79-9Gy.css","assets/BeginView-Rn2Qhmpu.js","assets/CarefulView-B4sDsu1y.css","assets/CarefulView-CdBS4QoJ.js","assets/ChallengeView-BKrbDwAx.css","assets/ChallengeView-DI7WVPvH.js","assets/ClashArt-CFAVAwp9.css","assets/ClashArt-DlObFhcM.js","assets/ConfettiBurst-C80Zy12d.css","assets/ConfettiBurst-CfA_hNx8.js","assets/CountUp-CjcC9lP3.css","assets/CountUp-DP5NCAXz.js","assets/DailyView-Bbzcx4_K.css","assets/DailyView-DtgPbBg_.js","assets/ExamAnswersView-BHksb16O.css","assets/ExamAnswersView-Ce42DLzY.js","assets/ExamDesk-D12kqb7m.css","assets/ExamDesk-tKlgL23L.js","assets/ExamResultView-BjjqYLS1.js","assets/ExamResultView-C8Nelo3N.css","assets/ExamRunView-Be4NwC2n.js","assets/ExamRunView-BiLk7S6S.css","assets/ExamStartView-Bceq_Uoa.css","assets/ExamStartView-Mrvn09PJ.js","assets/ExamTopicsView-BMUdj9Ms.js","assets/ExamTopicsView-BdDWXxbQ.css","assets/ExamView-CZ_A79-R.js","assets/ExamView-CxKQT0Si.css","assets/FinishParty-CCQKLU2u.js","assets/FinishParty-Do8Q5q51.css","assets/FriendView-D1Gz-G0g.js","assets/FriendView-MteupaHO.css","assets/FriendsView-BNd0oNA9.js","assets/FriendsView-Ce10Gu54.css","assets/GameFoot-D0duuKK5.js","assets/GameFoot-DN4tuCUs.css","assets/GameHud-B5sDp_Xa.js","assets/GameHud-D8sKMsfT.css","assets/LearnView-BLqt2hR0.css","assets/LearnView-CQt77kfw.js","assets/LessonView-CcOhxe7C.css","assets/LessonView-HMcnA3_k.js","assets/LevelMark-BJ5XaUcq.js","assets/LevelMark-L4phWJ3A.css","assets/LevelUp-BiafwlAF.css","assets/LevelUp-Df-JIigC.js","assets/LongView-ClMAGReO.js","assets/LongView-D3q5ldJc.css","assets/MakeGood-BHzjS7yX.js","assets/MakeGood-D9y4BzYw.css","assets/MessageCard-BHuY98Gf.js","assets/MessageCard-DpM69faV.css","assets/MistakeCard-C4SZv5U8.css","assets/MistakeCard-CAmeEXYv.js","assets/ModeIntro-DxxDfF5g.js","assets/ModeIntro-mCXzRmPC.css","assets/NumbersView-CWjszHah.js","assets/NumbersView-D2HxYOrh.css","assets/OutcomeView-DKn-G5_a.js","assets/OutcomeView-DmeDCShL.css","assets/PageHero-BzkibK-z.css","assets/PageHero-CI1TkRSC.js","assets/PageRules-BTVjX5Pp.css","assets/PageRules-S7q92rp8.js","assets/PaidView-D2DOlGKu.js","assets/PaidView-U-Z5OZo4.css","assets/PassFormView-C6AnLKXK.js","assets/PassFormView-H6xvP2EX.css","assets/PassView-ChuQzMya.css","assets/PassView-Coic_Hkk.js","assets/PayView-C-85n7iK.js","assets/PayView-CbsDNHdi.css","assets/PlayView-1RE65ArI.js","assets/PlayView-BsQpPFKk.css","assets/PracticeBlock-CMXh66Qm.js","assets/PracticeBlock-DclpxHVo.css","assets/PriorityView-BstZrXX1.js","assets/PriorityView-D2jzPZpm.css","assets/QuestionClock-CegOQp0U.js","assets/QuestionClock-CiPzvMgx.css","assets/QuestionRun-CfqPeljp.js","assets/QuestionRun-D3CUbuCs.css","assets/RoadTrack-C4fVpIFc.js","assets/RoadTrack-DeQrfA4x.css","assets/RuleTag.vue_vue_type_script_setup_true_lang-BEdcq7Mb.js","assets/ShareButton-BXdWltNT.css","assets/ShareButton-CVgsE2SQ.js","assets/SignList-DB77H6Px.js","assets/SignList-IDklMfN4.css","assets/SignsView-CPIzT56B.css","assets/SignsView-CfzUGQTT.js","assets/SixtyView-D88pGI80.css","assets/SixtyView-DRzwjV9D.js","assets/StickerTools-CzjS2PW0.css","assets/StickerTools-D8xJn9ZO.js","assets/StrengthBar-BL-S4i6Z.js","assets/StrengthBar-OrmAVe7E.css","assets/StudioView-BPnGBAxJ.css","assets/StudioView-CID-yfUm.js","assets/StyleView-Dkyxmlar.js","assets/StyleView-aHUScQm5.css","assets/SurvivalView-BOeQBbM9.js","assets/SurvivalView-C4l38j9t.css","assets/TextCard-D8BUM6MY.js","assets/TextCard-Dnm7LCk4.css","assets/TheoryView-CQ-O2L9V.js","assets/TheoryView-DY-bP7Ld.css","assets/ThickText.vue_vue_type_script_setup_true_lang-xFIPu6gw.js","assets/TimeBar-CVl2rTU5.js","assets/TimeBar-CmoMAbXT.css","assets/TopicView-1_K9jRTO.js","assets/TopicView-B_DZXD85.css","assets/TrophyCase-Cd_j3CI4.css","assets/TrophyCase-CmkyTuf7.js","assets/TryBar-BEVEHaqz.css","assets/TryBar-MBw3KmAO.js","assets/VehicleIcon-8NJUYKxY.js","assets/VehicleIcon-CPy902nj.css","assets/WalletCard-BJUS3dWG.css","assets/WalletCard-DuQcpQho.js","assets/choice-CYhPkNKx.js","assets/clock-BSxX4giV.js","assets/decorate-6oD0SRnV.css","assets/decorate-DlgDG42N.js","assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2","assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2","assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2","assets/geist-latin-wght-normal-BgDaEnEv.woff2","assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2","assets/index-2BL-izUb.css","assets/index-n5PYV_mg.js","assets/invite-picture-BjpkRdFE.js","assets/lesson-scenes-CXVavyft.js","assets/party-DEaZiQky.js","assets/party-DMR2egVs.css","assets/pass-3d-ECPw2iyP.js","assets/pass-size-kZCubYIX.js","assets/result-D_zyCQdy.js","assets/round-CKJ_af41.css","assets/round-C_vPx53Y.js","assets/scores-CYUDgk3z.js","assets/swipe-BjSew-6F.js","assets/swipe-R37MNWDZ.css","assets/time-D813AEaA.js","badge.png","content/auto.f891042f6a.json","content/motor.79a3892ae4.json","content/scooter.bd602479e0.json","icon-192.png","icon-512.png","icon-apple.png","icon-rond.png","icon.svg","manifest.webmanifest"]
/** The script that belongs to this version: an index.html without it is an older one from a cache on the way. */
const MAIN = 'assets/index-n5PYV_mg.js'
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
