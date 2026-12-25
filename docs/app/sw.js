// The service worker of Theoriepas: the app works without a connection, and a new version comes in one piece. build/pwa.ts fills in the
// list of files and writes it as sw.js. src/updates.ts decides when a new version may take over.
const VERSION = '5401e163db37'
/** Everything of this version, relative to this file. The names of assets and content hold their version. */
const FILES = ["assets/BattleEditView-BKlnQs9A.css","assets/BattleEditView-CMVUH7-b.js","assets/BattlePassMaker-C4kk__cO.js","assets/BattlePassMaker-Chime46A.css","assets/BattlePassView-CRZqNR1y.css","assets/BattlePassView-TXCrDJFA.js","assets/BattlePlayView-BDcSrAMo.css","assets/BattlePlayView-sfKTnOlt.js","assets/BattleStickView-CJiEnS7q.js","assets/BattleStickView-Cg4OTqBl.css","assets/BattleView-0S_IY-I7.css","assets/BattleView-D0fxzPUs.js","assets/BattleWhoView-Byhb2dWv.js","assets/BattleWhoView-sh4FBRh3.css","assets/BattleWorld-DLBxf_OW.css","assets/BattleWorld-FD4Q0RSN.js","assets/BeginView-Dd79-9Gy.css","assets/BeginView-V4SZrD3_.js","assets/CarefulView-B4sDsu1y.css","assets/CarefulView-BH5UNiw3.js","assets/ChallengeView-BKrbDwAx.css","assets/ChallengeView-Bokq5nqH.js","assets/ClashArt-CFAVAwp9.css","assets/ClashArt-CrFGDfZS.js","assets/ConfettiBurst-C80Zy12d.css","assets/ConfettiBurst-DFr0tZL0.js","assets/CountUp-CXzybUCH.js","assets/CountUp-CjcC9lP3.css","assets/DailyView-Bbzcx4_K.css","assets/DailyView-D1m9GeOs.js","assets/ExamAnswersView-BHKfMSYr.js","assets/ExamAnswersView-BHksb16O.css","assets/ExamDesk-BpWxHx6k.js","assets/ExamDesk-D12kqb7m.css","assets/ExamResultView-C8Nelo3N.css","assets/ExamResultView-D_cqZ5b0.js","assets/ExamRunView-BGZASzKe.js","assets/ExamRunView-BiLk7S6S.css","assets/ExamStartView-Bceq_Uoa.css","assets/ExamStartView-C8AefJ75.js","assets/ExamTopicsView-B5amVlwK.js","assets/ExamTopicsView-BdDWXxbQ.css","assets/ExamView-C84_DQrD.css","assets/ExamView-D5QqkA7j.js","assets/FinishParty-B0VMS1Hh.js","assets/FinishParty-Do8Q5q51.css","assets/FriendView-Dy4yLx3k.js","assets/FriendView-MteupaHO.css","assets/FriendsView-Ce10Gu54.css","assets/FriendsView-DmOokpy3.js","assets/GameFoot-DN4tuCUs.css","assets/GameFoot-DUc2aX7d.js","assets/GameHud-0o6huvmq.js","assets/GameHud-D8sKMsfT.css","assets/LearnView-C3SfQo5q.css","assets/LearnView-XQxNx05B.js","assets/LessonView-D1hUevgn.css","assets/LessonView-Dno2zdWD.js","assets/LevelMark-L4phWJ3A.css","assets/LevelMark-g9VdPEBi.js","assets/LevelUp-BiafwlAF.css","assets/LevelUp-b3Wf84u_.js","assets/LongView-CtV2roZf.js","assets/LongView-D3q5ldJc.css","assets/MakeGood-Cf1R4W73.js","assets/MakeGood-D9y4BzYw.css","assets/MessageCard-DpM69faV.css","assets/MessageCard-xBPpGXpI.js","assets/MistakeCard-C4SZv5U8.css","assets/MistakeCard-C_-Y3voI.js","assets/ModeIntro-BDgoIsj7.js","assets/ModeIntro-mCXzRmPC.css","assets/NumbersView-7vNccDmH.js","assets/NumbersView-D2HxYOrh.css","assets/OutcomeView-CdyzFhue.js","assets/OutcomeView-DmeDCShL.css","assets/PageHero-BzkibK-z.css","assets/PageHero-D8xnMuUV.js","assets/PageRules-BTVjX5Pp.css","assets/PageRules-D5X3iyU1.js","assets/PaidView-DKGDKqnz.js","assets/PaidView-U-Z5OZo4.css","assets/PassFormView-H6xvP2EX.css","assets/PassFormView-vy_k4L7z.js","assets/PassView-ChuQzMya.css","assets/PassView-CkVg0s1e.js","assets/PayView-CbsDNHdi.css","assets/PayView-reWhC6cr.js","assets/PlayView-BsQpPFKk.css","assets/PlayView-MyEv5wme.js","assets/PracticeBlock-CaHYEBhz.js","assets/PracticeBlock-DclpxHVo.css","assets/PriorityView-D6uzlaUE.css","assets/PriorityView-pDfecjen.js","assets/QuestionClock-CiPzvMgx.css","assets/QuestionClock-PZy-BJH_.js","assets/QuestionRun-D3CUbuCs.css","assets/QuestionRun-x-VUF7FD.js","assets/RoadTrack-C0PIrRYs.js","assets/RoadTrack-DeQrfA4x.css","assets/RuleTag.vue_vue_type_script_setup_true_lang-rEt81ovW.js","assets/ShareButton-B7-XAm9q.js","assets/ShareButton-BXdWltNT.css","assets/SignList-DA5I857G.js","assets/SignList-IDklMfN4.css","assets/SignsView-BgVJlhP9.js","assets/SignsView-CPIzT56B.css","assets/SixtyView-BJGbadhX.js","assets/SixtyView-D88pGI80.css","assets/StickerTools-D50rhtRO.css","assets/StickerTools-D64vIWoz.js","assets/StrengthBar-BsuZ4uQo.js","assets/StrengthBar-OrmAVe7E.css","assets/StudioView-BOnPezia.js","assets/StudioView-Cys5wNIW.css","assets/StyleView-aHUScQm5.css","assets/StyleView-y6NP_Az3.js","assets/SurvivalView-C4l38j9t.css","assets/SurvivalView-DN7Pt15s.js","assets/TextCard-CohWEfZj.js","assets/TextCard-Dnm7LCk4.css","assets/TheoryView-D7tdmsoA.js","assets/TheoryView-DQCWHziJ.css","assets/ThickText.vue_vue_type_script_setup_true_lang-Dcy9drlg.js","assets/TimeBar-CmoMAbXT.css","assets/TimeBar-rgzhZ0Fn.js","assets/TopicView-D2VxVJl4.css","assets/TopicView-DYEMrQDY.js","assets/TrophyCase-BoSALF7I.js","assets/TrophyCase-Cd_j3CI4.css","assets/VehicleIcon-CPy902nj.css","assets/VehicleIcon-DxE2HazO.js","assets/WalletCard-BJUS3dWG.css","assets/WalletCard-DIWG1zK7.js","assets/choice-BKt8Lq0p.js","assets/clock-EWGuxG79.js","assets/decorate-CAL2vvwY.js","assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2","assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2","assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2","assets/geist-latin-wght-normal-BgDaEnEv.woff2","assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2","assets/index-BOAa7mgn.css","assets/index-DUko4vfG.js","assets/invite-picture-CceqFSmj.js","assets/lesson-scenes-CcJGbLF3.js","assets/party-BK0-C1yo.js","assets/party-DMR2egVs.css","assets/pass-3d-2xeNko6U.js","assets/pass-size-kZCubYIX.js","assets/result-Cs6z4lQu.js","assets/round-CKJ_af41.css","assets/round-D5MbdFY8.js","assets/scores-CYUDgk3z.js","assets/swipe-Bcv7pL5i.js","assets/swipe-R37MNWDZ.css","assets/time-D813AEaA.js","badge.png","content/auto.f891042f6a.json","content/motor.79a3892ae4.json","content/scooter.bd602479e0.json","icon-192.png","icon-512.png","icon-apple.png","icon-rond.png","icon.svg","manifest.webmanifest"]
/** The script that belongs to this version: an index.html without it is an older one from a cache on the way. */
const MAIN = 'assets/index-DUko4vfG.js'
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
