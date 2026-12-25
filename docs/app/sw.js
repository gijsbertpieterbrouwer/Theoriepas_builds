// The service worker of Theoriepas: the app works without a connection, and a new version comes in one piece. build/pwa.ts fills in the
// list of files and writes it as sw.js. src/updates.ts decides when a new version may take over.
const VERSION = '0f1984342c7a'
/** Everything of this version, relative to this file. The names of assets and content hold their version. */
const FILES = ["assets/BattleEditView-BKlnQs9A.css","assets/BattleEditView-OzuBKT2l.js","assets/BattlePassMaker-BMsCwVzM.css","assets/BattlePassMaker-DJqmF32e.js","assets/BattlePassView-B7KmEDSQ.js","assets/BattlePassView-CRZqNR1y.css","assets/BattlePlayView-BDcSrAMo.css","assets/BattlePlayView-BIAQGYXh.js","assets/BattleStickView-B0AvtUPz.js","assets/BattleStickView-Cg4OTqBl.css","assets/BattleView-0S_IY-I7.css","assets/BattleView-C3tyBiN1.js","assets/BattleWhoView-DAffay-u.js","assets/BattleWhoView-sh4FBRh3.css","assets/BattleWorld-BLYE9p0x.js","assets/BattleWorld-DLBxf_OW.css","assets/BeginView-D6qS0fge.js","assets/BeginView-Dd79-9Gy.css","assets/CarefulView-B4sDsu1y.css","assets/CarefulView-D4GEqdbt.js","assets/ChallengeView-BKrbDwAx.css","assets/ChallengeView-Dzbp82EY.js","assets/ClashArt-CFAVAwp9.css","assets/ClashArt-XJ76UwV2.js","assets/ConfettiBurst-C80Zy12d.css","assets/ConfettiBurst-kleT0e24.js","assets/CountUp-BMVh4fVQ.js","assets/CountUp-CjcC9lP3.css","assets/DailyView-Bbzcx4_K.css","assets/DailyView-C3ZHNKKp.js","assets/ExamAnswersView-BHksb16O.css","assets/ExamAnswersView-CK9bhAQB.js","assets/ExamDesk-Bb9sL1WX.js","assets/ExamDesk-D12kqb7m.css","assets/ExamResultView-C8Nelo3N.css","assets/ExamResultView-CT76kZhq.js","assets/ExamRunView-BiLk7S6S.css","assets/ExamRunView-FRpgB1gH.js","assets/ExamStartView-B7fl4zEN.js","assets/ExamStartView-Bceq_Uoa.css","assets/ExamTopicsView-Bc4Jcaim.js","assets/ExamTopicsView-BdDWXxbQ.css","assets/ExamView-C84_DQrD.css","assets/ExamView-no-HmxeP.js","assets/FinishParty-BTwF2AP1.js","assets/FinishParty-Do8Q5q51.css","assets/FriendView-D4Fs-dbw.js","assets/FriendView-MteupaHO.css","assets/FriendsView-Ce10Gu54.css","assets/FriendsView-kpTiCINl.js","assets/GameFoot-DN4tuCUs.css","assets/GameFoot-h_GkWsLl.js","assets/GameHud-D8sKMsfT.css","assets/GameHud-lnmmwFJo.js","assets/LearnView-BExq2MP6.js","assets/LearnView-C3SfQo5q.css","assets/LessonView-C3bynH_C.js","assets/LessonView-D1hUevgn.css","assets/LevelMark-BDang4_3.js","assets/LevelMark-L4phWJ3A.css","assets/LevelUp-6vjFRRzG.js","assets/LevelUp-BiafwlAF.css","assets/LongView-D3q5ldJc.css","assets/LongView-czhWVpqS.js","assets/MakeGood--oWUVHn5.js","assets/MakeGood-D9y4BzYw.css","assets/MessageCard-CI7C0hry.js","assets/MessageCard-DpM69faV.css","assets/MistakeCard-C4SZv5U8.css","assets/MistakeCard-DLZlM2AL.js","assets/ModeIntro-D7BiNx1P.js","assets/ModeIntro-mCXzRmPC.css","assets/NumbersView-D2HxYOrh.css","assets/NumbersView-bPC6L_oe.js","assets/OutcomeView-DmeDCShL.css","assets/OutcomeView-wqff_yBZ.js","assets/PageHero-BzkibK-z.css","assets/PageHero-C0ZWsak9.js","assets/PageRules-BTVjX5Pp.css","assets/PageRules-VhG-WcY0.js","assets/PaidView-DZyqOJRC.js","assets/PaidView-U-Z5OZo4.css","assets/PassFormView-CXMvZO6t.js","assets/PassFormView-H6xvP2EX.css","assets/PassView-ChuQzMya.css","assets/PassView-DZAm1y2V.js","assets/PayView-CbsDNHdi.css","assets/PayView-E9sS8obJ.js","assets/PlayView-BsQpPFKk.css","assets/PlayView-Dc7q4qOz.js","assets/PracticeBlock-DclpxHVo.css","assets/PracticeBlock-DfTsRsnU.js","assets/PriorityView-D6uzlaUE.css","assets/PriorityView-sO2sn6I1.js","assets/QuestionClock-BN77VF1X.js","assets/QuestionClock-CiPzvMgx.css","assets/QuestionRun-D3CUbuCs.css","assets/QuestionRun-DzhfYFMF.js","assets/RoadTrack-BaAPYVBY.js","assets/RoadTrack-DeQrfA4x.css","assets/RuleTag.vue_vue_type_script_setup_true_lang-BVMX7S43.js","assets/ShareButton-BXdWltNT.css","assets/ShareButton-DzFXtwgZ.js","assets/SignList-B5u897Km.js","assets/SignList-IDklMfN4.css","assets/SignsView-BnONUPQS.js","assets/SignsView-CPIzT56B.css","assets/SixtyView-D0DZ2yoz.js","assets/SixtyView-D88pGI80.css","assets/StickerTools-B5JajQZt.css","assets/StickerTools-CwYv6byx.js","assets/StrengthBar-BulV193b.js","assets/StrengthBar-OrmAVe7E.css","assets/StudioView-B1QuOOHZ.js","assets/StudioView-EBr3LsSt.css","assets/StyleView-CAhFu9z6.js","assets/StyleView-aHUScQm5.css","assets/SurvivalView-C4l38j9t.css","assets/SurvivalView-CHqX37Fs.js","assets/TextCard-CcG7mjzU.js","assets/TextCard-Dnm7LCk4.css","assets/TheoryView-CExMmFmI.js","assets/TheoryView-DQCWHziJ.css","assets/ThickText.vue_vue_type_script_setup_true_lang-B7ZA-aOW.js","assets/TimeBar-CmoMAbXT.css","assets/TimeBar-D05kugFM.js","assets/TopicView-D0rBqz4Q.js","assets/TopicView-D2VxVJl4.css","assets/TrophyCase-B30kAIi4.js","assets/TrophyCase-Cd_j3CI4.css","assets/VehicleIcon-B4_7Yh8T.js","assets/VehicleIcon-CPy902nj.css","assets/WalletCard-BJUS3dWG.css","assets/WalletCard-DG908zLp.js","assets/choice-CStHseR_.js","assets/clock-BCqQL6BO.js","assets/decorate-DY1L9wLR.js","assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2","assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2","assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2","assets/geist-latin-wght-normal-BgDaEnEv.woff2","assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2","assets/index-BOAa7mgn.css","assets/index-D6lPPakR.js","assets/invite-picture-C6LheKhE.js","assets/lesson-scenes-C4MaubaZ.js","assets/party-DMR2egVs.css","assets/party-Uf4rMpm4.js","assets/pass-3d-B0osdhg-.js","assets/pass-size-kZCubYIX.js","assets/result-B6So1qRf.js","assets/round-BxJ56bGi.js","assets/round-CKJ_af41.css","assets/scores-CYUDgk3z.js","assets/swipe-BBGMI462.js","assets/swipe-R37MNWDZ.css","assets/time-D813AEaA.js","badge.png","content/auto.f891042f6a.json","content/motor.79a3892ae4.json","content/scooter.bd602479e0.json","icon-192.png","icon-512.png","icon-apple.png","icon-rond.png","icon.svg","manifest.webmanifest"]
/** The script that belongs to this version: an index.html without it is an older one from a cache on the way. */
const MAIN = 'assets/index-D6lPPakR.js'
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
