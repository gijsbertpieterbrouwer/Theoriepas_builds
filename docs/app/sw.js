// The service worker of Theoriepas: the app works without a connection, and a new version comes in one piece. build/pwa.ts fills in the
// list of files and writes it as sw.js. src/updates.ts decides when a new version may take over.
const VERSION = '3cf16972bc47'
/** Everything of this version, relative to this file. The names of assets and content hold their version. */
const FILES = ["assets/BattleEditView-D78CrQTk.css","assets/BattleEditView-UkVB_hQf.js","assets/BattlePassMaker-C-2mc40R.js","assets/BattlePassMaker-CX1Z9Dzs.css","assets/BattlePassView-CRZqNR1y.css","assets/BattlePassView-VVkFdgSr.js","assets/BattlePlayView-BDcSrAMo.css","assets/BattlePlayView-CQmiM4yq.js","assets/BattleStickView-Ch1ZMtFx.js","assets/BattleStickView-dJ3h1KfX.css","assets/BattleView-CW-GyZtk.js","assets/BattleView-DEAFhoBg.css","assets/BattleWhoView-CG4Xoj4u.js","assets/BattleWhoView-sh4FBRh3.css","assets/BattleWorld-BpbnhWgm.js","assets/BattleWorld-DLBxf_OW.css","assets/BeginView-Dd79-9Gy.css","assets/BeginView-M-y7uQZw.js","assets/CarefulView-B4sDsu1y.css","assets/CarefulView-CCqg4bI9.js","assets/ChallengeView-BKrbDwAx.css","assets/ChallengeView-DPLY29ZZ.js","assets/ClashArt-CFAVAwp9.css","assets/ClashArt-DphLBk9F.js","assets/ConfettiBurst-C80Zy12d.css","assets/ConfettiBurst-Q6fDdmJj.js","assets/ContentState-Cyilcide.css","assets/ContentState-ryKs54wa.js","assets/CountUp-CjcC9lP3.css","assets/CountUp-DeNDrgDi.js","assets/DailyView-Bbzcx4_K.css","assets/DailyView-Dli8rcgp.js","assets/ExamAnswersView-BHksb16O.css","assets/ExamAnswersView-un0w4PsJ.js","assets/ExamDesk-D12kqb7m.css","assets/ExamDesk-e6FwJRj4.js","assets/ExamResultView-BaUV8z2V.js","assets/ExamResultView-C8Nelo3N.css","assets/ExamRunView-BiLk7S6S.css","assets/ExamRunView-DhU6a6pC.js","assets/ExamStartView-Bceq_Uoa.css","assets/ExamStartView-DIQHiTXj.js","assets/ExamTopicsView-BdDWXxbQ.css","assets/ExamTopicsView-DgS0c-8N.js","assets/ExamView-BJZ9mpjC.js","assets/ExamView-CxKQT0Si.css","assets/FinishParty-Do8Q5q51.css","assets/FinishParty-Ufi59byt.js","assets/FriendView-B38jJj1b.js","assets/FriendView-MteupaHO.css","assets/FriendsView-Ce10Gu54.css","assets/FriendsView-DffpvcD0.js","assets/GameFoot-DKXUMbpB.js","assets/GameFoot-DN4tuCUs.css","assets/GameHud-CjgBi1Y9.js","assets/GameHud-D8sKMsfT.css","assets/LearnView-BLqt2hR0.css","assets/LearnView-Bo5ma1ZM.js","assets/LessonView-BTrmxKWd.js","assets/LessonView-CcOhxe7C.css","assets/LevelMark-3zOQYLK8.js","assets/LevelMark-L4phWJ3A.css","assets/LevelUp-BiafwlAF.css","assets/LevelUp-CFBcuDYu.js","assets/LongView-D3q5ldJc.css","assets/LongView-DTcPCpSq.js","assets/MakeGood-D826Q1U_.js","assets/MakeGood-D9y4BzYw.css","assets/MessageCard-7R28ww-F.js","assets/MessageCard-DpM69faV.css","assets/MistakeCard-C4SZv5U8.css","assets/MistakeCard-CjzVGCXB.js","assets/ModeIntro-mCXzRmPC.css","assets/ModeIntro-movrthox.js","assets/NumbersView-D2HxYOrh.css","assets/NumbersView-Dm5HEHt5.js","assets/OutcomeView-CNuAzsQA.js","assets/OutcomeView-DmeDCShL.css","assets/PageHero-BzkibK-z.css","assets/PageHero-C68GDmKd.js","assets/PageRules-BTVjX5Pp.css","assets/PageRules-IK6LC7Yz.js","assets/PaidView-CEm-DIDo.js","assets/PaidView-U-Z5OZo4.css","assets/PassFormView-BSk5whdT.js","assets/PassFormView-H6xvP2EX.css","assets/PassView-BBSpate2.js","assets/PassView-ChuQzMya.css","assets/PayView-CbsDNHdi.css","assets/PayView-DdEAbLBi.js","assets/PlayView-BiNux-W-.js","assets/PlayView-BsQpPFKk.css","assets/PracticeBlock-DclpxHVo.css","assets/PracticeBlock-IrLSWOUp.js","assets/PriorityView-BFwVfgvt.js","assets/PriorityView-D2jzPZpm.css","assets/QuestionCard-1uTBUjyj.css","assets/QuestionCard-CBnnXTXS.js","assets/QuestionClock-CiPzvMgx.css","assets/QuestionClock-DWMXAOOm.js","assets/QuestionRun-D3CUbuCs.css","assets/QuestionRun-mTYMpwQh.js","assets/RoadTrack-C0vjRGaC.js","assets/RoadTrack-DeQrfA4x.css","assets/RuleTag.vue_vue_type_script_setup_true_lang-IhlUCH-s.js","assets/ShareButton-B0gnK5hM.js","assets/ShareButton-BXdWltNT.css","assets/SignList-CGWn7ahG.js","assets/SignList-IDklMfN4.css","assets/SignsView-CPIzT56B.css","assets/SignsView-UdAYxsZp.js","assets/SixtyView-D88pGI80.css","assets/SixtyView-hUVdzN2O.js","assets/StickerTools-CuEPQSjJ.css","assets/StickerTools-x3BAkEwU.js","assets/StrengthBar-B-13pMWr.js","assets/StrengthBar-OrmAVe7E.css","assets/StudioView-CcTezOZA.js","assets/StudioView-Cy36jc68.css","assets/StyleView-B_p-VEzJ.js","assets/StyleView-aHUScQm5.css","assets/SurvivalView-C4l38j9t.css","assets/SurvivalView-CE3kL6-w.js","assets/TextCard-CUo8fZuV.js","assets/TextCard-Dnm7LCk4.css","assets/TheoryView-DY-bP7Ld.css","assets/TheoryView-tNZz1pXr.js","assets/TimeBar-BsT5FMQX.js","assets/TimeBar-CmoMAbXT.css","assets/TopicView-BGpTKYCc.js","assets/TopicView-B_DZXD85.css","assets/TrophyCase-A2idIm3K.js","assets/TrophyCase-Cd_j3CI4.css","assets/VehicleIcon-CPy902nj.css","assets/VehicleIcon-eaGFjBow.js","assets/WalletCard-BJUS3dWG.css","assets/WalletCard-DxHNkOFF.js","assets/choice-CusrP0bT.js","assets/clock-D48cYrac.js","assets/decorate-DP9RFJb7.css","assets/decorate-DtlAfjwi.js","assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2","assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2","assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2","assets/geist-latin-wght-normal-BgDaEnEv.woff2","assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2","assets/index-CWxOu4Tk.css","assets/index-LMsk6Hs7.js","assets/invite-picture-DTvENSIK.js","assets/lesson-scenes-p8c9pW8x.js","assets/party-DMR2egVs.css","assets/party-Xktw6IcK.js","assets/pass-3d-mtp5JgSN.js","assets/pass-size-kZCubYIX.js","assets/result-CSCNL4oH.js","assets/round-9bQF0GJf.js","assets/round-CKJ_af41.css","assets/scores-CYUDgk3z.js","assets/sound-WDbywPFU.js","assets/swipe-DJ2OrbBA.js","assets/swipe-R37MNWDZ.css","assets/time-D813AEaA.js","badge.png","content/auto.f891042f6a.json","content/motor.79a3892ae4.json","content/scooter.bd602479e0.json","icon-192.png","icon-512.png","icon-apple.png","icon-rond.png","icon.svg","manifest.webmanifest"]
/** The script that belongs to this version: an index.html without it is an older one from a cache on the way. */
const MAIN = 'assets/index-LMsk6Hs7.js'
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
