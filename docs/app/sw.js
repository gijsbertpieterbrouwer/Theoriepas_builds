// The service worker of Theoriepas: the app works without a connection, and a new version comes in one piece. build/pwa.ts fills in the
// list of files and writes it as sw.js. src/updates.ts decides when a new version may take over.
const VERSION = '0b4b15cdbeed'
/** Everything of this version, relative to this file. The names of assets and content hold their version. */
const FILES = ["assets/BattleEditView-D78CrQTk.css","assets/BattleEditView-DLcv1Dk8.js","assets/BattlePassMaker-BnRWWFv1.js","assets/BattlePassMaker-CX1Z9Dzs.css","assets/BattlePassView-CRZqNR1y.css","assets/BattlePassView-CeMBIkjy.js","assets/BattlePlayView-BDcSrAMo.css","assets/BattlePlayView-D4o0PlJA.js","assets/BattleStickView-CoQvzHGm.js","assets/BattleStickView-dJ3h1KfX.css","assets/BattleView-Cq2SfE_L.js","assets/BattleView-qvR8-pU4.css","assets/BattleWhoView-Czr-MrGd.js","assets/BattleWhoView-sh4FBRh3.css","assets/BattleWorld-DLBxf_OW.css","assets/BattleWorld-DvRWKIeQ.js","assets/BeginView-BtCvYcN_.js","assets/BeginView-Dd79-9Gy.css","assets/CarefulView-B4sDsu1y.css","assets/CarefulView-DVqBd5UO.js","assets/ChallengeView-BKrbDwAx.css","assets/ChallengeView-D6UNVVL2.js","assets/ClashArt-CFAVAwp9.css","assets/ClashArt-FItSJB9Z.js","assets/ConfettiBurst-C80Zy12d.css","assets/ConfettiBurst-CYCqssHE.js","assets/ContentState-C9XUGQ__.js","assets/ContentState-Cyilcide.css","assets/CountUp-CjcC9lP3.css","assets/CountUp-DvfkwiSK.js","assets/DailyView-Bbzcx4_K.css","assets/DailyView-DScxcV3v.js","assets/ExamAnswersView--Of8wCiD.js","assets/ExamAnswersView-BHksb16O.css","assets/ExamDesk-D12kqb7m.css","assets/ExamDesk-RpnsQ_44.js","assets/ExamResultView-BfAmZnis.js","assets/ExamResultView-C8Nelo3N.css","assets/ExamRunView-BiLk7S6S.css","assets/ExamRunView-CHMLXfoe.js","assets/ExamStartView-Bceq_Uoa.css","assets/ExamStartView-CySFgDLp.js","assets/ExamTopicsView-BPI4ZvNX.js","assets/ExamTopicsView-BdDWXxbQ.css","assets/ExamView-CcM3G07-.js","assets/ExamView-CxKQT0Si.css","assets/FinishParty-Do8Q5q51.css","assets/FinishParty-yXzu8eT8.js","assets/FriendView-DSFU-gJY.js","assets/FriendView-MteupaHO.css","assets/FriendsView-Ce10Gu54.css","assets/FriendsView-D3u0d3oo.js","assets/GameFoot-BXL6WPqx.js","assets/GameFoot-DN4tuCUs.css","assets/GameHud-B635O0dX.js","assets/GameHud-D8sKMsfT.css","assets/LearnView-BLqt2hR0.css","assets/LearnView-DOGFOyHu.js","assets/LessonView-CcOhxe7C.css","assets/LessonView-CyPRkiJ8.js","assets/LevelMark-DZbBd-pN.js","assets/LevelMark-L4phWJ3A.css","assets/LevelUp-BBiI-tMj.js","assets/LevelUp-BiafwlAF.css","assets/LongView-D3q5ldJc.css","assets/LongView-accjU2sM.js","assets/MakeGood-CRLyaFL1.js","assets/MakeGood-D9y4BzYw.css","assets/MessageCard-DpM69faV.css","assets/MessageCard-nhvFoJuw.js","assets/MistakeCard-C43k8mcm.js","assets/MistakeCard-C4SZv5U8.css","assets/ModeIntro-7dFLqYiR.js","assets/ModeIntro-mCXzRmPC.css","assets/NumbersView-CG9yIVMX.js","assets/NumbersView-D2HxYOrh.css","assets/OutcomeView-CX2GS4t0.js","assets/OutcomeView-DmeDCShL.css","assets/PageHero-BzkibK-z.css","assets/PageHero-EmluD_Fm.js","assets/PageRules-BTVjX5Pp.css","assets/PageRules-CzAPdwH2.js","assets/PaidView-ReVN9rB5.js","assets/PaidView-U-Z5OZo4.css","assets/PassFormView-H6xvP2EX.css","assets/PassFormView-cMU19D3N.js","assets/PassView-ChuQzMya.css","assets/PassView-CrlacMp1.js","assets/PayView-CbsDNHdi.css","assets/PayView-hU-7Kydt.js","assets/PlayView-BsQpPFKk.css","assets/PlayView-Cn7nnAmz.js","assets/PracticeBlock-CgrHKwtl.js","assets/PracticeBlock-DclpxHVo.css","assets/PriorityView-BWLKkcOZ.js","assets/PriorityView-D2jzPZpm.css","assets/QuestionCard-1uTBUjyj.css","assets/QuestionCard-C0EBUPaU.js","assets/QuestionClock-C8bF7t4s.js","assets/QuestionClock-CiPzvMgx.css","assets/QuestionRun-D3CUbuCs.css","assets/QuestionRun-D4HsFdqm.js","assets/RoadTrack-DCF9o1Zn.js","assets/RoadTrack-DeQrfA4x.css","assets/RuleTag.vue_vue_type_script_setup_true_lang-CCEdGZAB.js","assets/ShareButton-0OrMbQD4.js","assets/ShareButton-BXdWltNT.css","assets/SignList-IDklMfN4.css","assets/SignList-uSpO9Kas.js","assets/SignsView-CAjfvyBm.js","assets/SignsView-CPIzT56B.css","assets/SixtyView-D88pGI80.css","assets/SixtyView-v9DjOIQc.js","assets/StickerTools-B4ypMYLK.js","assets/StickerTools-CzjS2PW0.css","assets/StrengthBar-BUuJn6ym.js","assets/StrengthBar-OrmAVe7E.css","assets/StudioView-ByZFkA0a.js","assets/StudioView-Cy36jc68.css","assets/StyleView-Dbfin8OZ.js","assets/StyleView-aHUScQm5.css","assets/SurvivalView-C4l38j9t.css","assets/SurvivalView-CyLayeXw.js","assets/TextCard-D8bm94BT.js","assets/TextCard-Dnm7LCk4.css","assets/TheoryView-BTHDsf8i.js","assets/TheoryView-DY-bP7Ld.css","assets/TimeBar-C7_zrhaS.js","assets/TimeBar-CmoMAbXT.css","assets/TopicView-BLLhj36a.js","assets/TopicView-B_DZXD85.css","assets/TrophyCase-BNbAMUPN.js","assets/TrophyCase-Cd_j3CI4.css","assets/VehicleIcon-CPy902nj.css","assets/VehicleIcon-CRyetaiX.js","assets/WalletCard-BJUS3dWG.css","assets/WalletCard-DEe5iFPU.js","assets/choice-BKap0E-a.js","assets/clock-BJ51K7zy.js","assets/decorate-BVuW7y2S.css","assets/decorate-DJjAr1Y8.js","assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2","assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2","assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2","assets/geist-latin-wght-normal-BgDaEnEv.woff2","assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2","assets/index-7mo7EwG7.js","assets/index-B4F8eDot.css","assets/invite-picture-BwxlOLqd.js","assets/lesson-scenes-BYsNP_L3.js","assets/party-C2w9_0wu.js","assets/party-DMR2egVs.css","assets/pass-3d-DuS2Uhux.js","assets/pass-size-kZCubYIX.js","assets/result-BjWc5BKf.js","assets/round-CKJ_af41.css","assets/round-DvjsJ5bj.js","assets/scores-CYUDgk3z.js","assets/sound-2BS0fdfq.js","assets/swipe-DrEu3DGw.js","assets/swipe-R37MNWDZ.css","assets/time-D813AEaA.js","badge.png","content/auto.f891042f6a.json","content/motor.79a3892ae4.json","content/scooter.bd602479e0.json","icon-192.png","icon-512.png","icon-apple.png","icon-rond.png","icon.svg","manifest.webmanifest"]
/** The script that belongs to this version: an index.html without it is an older one from a cache on the way. */
const MAIN = 'assets/index-7mo7EwG7.js'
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
