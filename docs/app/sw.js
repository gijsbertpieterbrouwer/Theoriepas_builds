// The service worker of Theoriepas: the app works without a connection, and a new version comes in one piece. build/pwa.ts fills in the
// list of files and writes it as sw.js. src/updates.ts decides when a new version may take over.
const VERSION = '8eaa36448cd4'
/** Everything of this version, relative to this file. The names of assets and content hold their version. */
const FILES = ["assets/BattleNewView-CBJ4UtpM.css","assets/BattleNewView-it2lAM-W.js","assets/BattlePlayView-4OGGD49g.css","assets/BattlePlayView-CRpWc7AW.js","assets/BattleView-Ckp5mNl1.js","assets/BattleView-DoO40qQv.css","assets/BattleWorld-BLn0qHwH.js","assets/BattleWorld-DLBxf_OW.css","assets/BeginView-BVY1JqvF.js","assets/BeginView-Dd79-9Gy.css","assets/CarefulView-BrbN6SBh.css","assets/CarefulView-DaNrgvTo.js","assets/ChallengeView-BlOIIay2.css","assets/ChallengeView-DDJMgEW2.js","assets/ClashArt-C45WAx1O.js","assets/ClashArt-CFAVAwp9.css","assets/ConfettiBurst-C80Zy12d.css","assets/ConfettiBurst-CqPSsp4D.js","assets/ConfirmDialog-39JQvn9N.js","assets/ConfirmDialog-Db-sYqJh.css","assets/CountUp-CjcC9lP3.css","assets/CountUp-DJcb0DKx.js","assets/DailyView-DBmDF98N.css","assets/DailyView-HosvkAhF.js","assets/ExamAnswersView-BHksb16O.css","assets/ExamAnswersView-DFQ5aWBo.js","assets/ExamDesk-D12kqb7m.css","assets/ExamDesk-DELAT5sE.js","assets/ExamResultView-C8Nelo3N.css","assets/ExamResultView-y3h2kC_C.js","assets/ExamRunView-BSwWGlSI.js","assets/ExamRunView-BiLk7S6S.css","assets/ExamStartView-Bceq_Uoa.css","assets/ExamStartView-iz-412T4.js","assets/ExamTopicsView-BdDWXxbQ.css","assets/ExamTopicsView-D0QiHH14.js","assets/ExamView-BULaXfvI.css","assets/ExamView-BwQD0DgZ.js","assets/FinishParty-B-kbeVF1.js","assets/FinishParty-Do8Q5q51.css","assets/FlowPanel-1GXkFiTb.js","assets/FlowPanel-CetowJ7M.css","assets/FriendInvite.vue_vue_type_script_setup_true_lang-BTKiK-zl.js","assets/FriendView-BjdCfItC.js","assets/FriendView-MteupaHO.css","assets/FriendsCard-BkRua1BV.js","assets/FriendsCard-Cw2qTeFT.css","assets/FriendsView-CQIEqdzj.css","assets/FriendsView-qJoD0InN.js","assets/GameFoot-CaJtAQeJ.css","assets/GameFoot-ufEJ3CUW.js","assets/GameHud-NJ2Y-iR3.css","assets/GameHud-RypMTnxY.js","assets/LearnView-B_2C0IJM.js","assets/LearnView-C8P8EIc3.css","assets/LessonView-CjipuCrp.js","assets/LessonView-D1hUevgn.css","assets/LevelBadge-Bjy5nGRW.js","assets/LevelBadge-COadzx8L.css","assets/LevelMark-DxV9Ycd3.js","assets/LevelMark-L4phWJ3A.css","assets/LevelUp-CsmnKPCK.js","assets/LevelUp-c5QcNFgf.css","assets/MistakeCard-C4SZv5U8.css","assets/MistakeCard-DgDtRjwQ.js","assets/ModeIntro-9Vv_eeXo.css","assets/ModeIntro-C3EY92Va.js","assets/NumbersView-1X3ZYIEC.js","assets/NumbersView-CTAoOsJ0.css","assets/OutcomeView-DMZdDisd.js","assets/OutcomeView-DmeDCShL.css","assets/PageHero-BzkibK-z.css","assets/PageHero-DFscJwrr.js","assets/PageRules-BTVjX5Pp.css","assets/PageRules-m0le1u3d.js","assets/PaidView-C7WXcfyD.js","assets/PaidView-U-Z5OZo4.css","assets/PassFormView-D6eOklUK.js","assets/PassFormView-H6xvP2EX.css","assets/PassView-CIn6dvSn.js","assets/PassView-Lqkdsj_9.css","assets/PayView-CbsDNHdi.css","assets/PayView-_uCZ322I.js","assets/PlayView-BaAwGrAF.css","assets/PlayView-DHOYRauP.js","assets/PracticeBlock-DclpxHVo.css","assets/PracticeBlock-tJFYYg70.js","assets/PriorityView-CtpXVj4Q.js","assets/PriorityView-Du5invFk.css","assets/QuestionClock-CiPzvMgx.css","assets/QuestionClock-D3jIZKJG.js","assets/QuestionRun-BlQIIbQz.js","assets/QuestionRun-MwuxY93-.css","assets/QuickView-Cve-yrR_.js","assets/QuickView-DdQ0WpPg.css","assets/RoadTrack-DeQrfA4x.css","assets/RoadTrack-MPUPGOyv.js","assets/RuleTag.vue_vue_type_script_setup_true_lang-CQsvaPjq.js","assets/ShareButton-2OXX1jNL.js","assets/ShareButton-CpOHoyZv.css","assets/SignsView-CSM29-4p.css","assets/SignsView-D0DJpRMq.js","assets/StarRow-BXjZvM1N.css","assets/StarRow-xk9IC6wk.js","assets/StickerSheet-BIh9TEMb.js","assets/StickerSheet-CbLiynCp.css","assets/StrengthBar-DnNRetyQ.js","assets/StrengthBar-OrmAVe7E.css","assets/StudioView-Cys5wNIW.css","assets/StudioView-DYfQwPBk.js","assets/StyleView-CeKPjaMA.css","assets/StyleView-DXG1fONI.js","assets/SurvivalView-BMxEnxPx.css","assets/SurvivalView-CTV9tY1o.js","assets/TextCard-4146lUXN.js","assets/TextCard-Dnm7LCk4.css","assets/TheoryView-AOas1IhD.css","assets/TheoryView-BKx9tXKD.js","assets/TopicView-B-tsenWY.js","assets/TopicView-CO8ONM-a.css","assets/TrophyCase-Dw90P3_c.js","assets/TrophyCase-NP5UqZZF.css","assets/VehicleIcon-CPy902nj.css","assets/VehicleIcon-DuCQnI3k.js","assets/WalletCard-BJUS3dWG.css","assets/WalletCard-DJbuIuj-.js","assets/WeekRow-CGRlSE1k.js","assets/WeekRow-Dv4FYNSZ.css","assets/clock-CmoMAbXT.css","assets/clock-DjwIx_s_.js","assets/decorate-B2YO2d1l.css","assets/decorate-DMpby1k8.js","assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2","assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2","assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2","assets/geist-latin-wght-normal-BgDaEnEv.woff2","assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2","assets/index-CA8ns3Ud.css","assets/index-CNx1fkdq.js","assets/invite-picture-DwCtIVQ5.js","assets/lesson-scenes-8w7kyx25.js","assets/party-C2hf8yif.js","assets/party-CeOtb6Mi.css","assets/pass-3d-Dk9U9mP3.js","assets/pass-size-kZCubYIX.js","assets/result-BHZemoA7.js","assets/round-tDvRttTw.js","assets/scores-CYUDgk3z.js","assets/time-D813AEaA.js","badge.png","content/auto.f891042f6a.json","content/motor.79a3892ae4.json","content/scooter.bd602479e0.json","icon-192.png","icon-512.png","icon-apple.png","icon-rond.png","icon.svg","manifest.webmanifest"]
/** The script that belongs to this version: an index.html without it is an older one from a cache on the way. */
const MAIN = 'assets/index-CNx1fkdq.js'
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
self.addEventListener('push', (event) => {
  let said = {}
  try { said = event.data?.json() ?? {} } catch { /* then without words of its own */ }
  event.waitUntil(self.registration.showNotification(said.title || 'Theoriepas', { body: said.body || 'Er is nieuws voor je.', icon: './icon-192.png', badge: './badge.png', tag: said.url || 'nieuws', lang: 'nl', data: { url: said.url || '#/' }, ...(said.act ? { actions: [{ action: 'open', title: said.act }] } : {}) }))
})
self.addEventListener('notificationclick', (event) => {
  event.notification.close()
  // Only a place inside the app.
  const url = /^#\/[\w/-]*$/.test(event.notification.data?.url) ? event.notification.data.url : '#/'
  event.waitUntil((async () => {
    const open = (await self.clients.matchAll({ type: 'window', includeUncontrolled: true }))[0]
    if (!open) return self.clients.openWindow(new URL(url, self.registration.scope).href)
    await open.focus()
    open.postMessage({ open: url.slice(1) })
  })())
})
