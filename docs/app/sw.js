// The service worker of Theoriepas: the app works without a connection, and a new version comes in one piece. build/pwa.ts fills in the
// list of files and writes it as sw.js. src/updates.ts decides when a new version may take over.
const VERSION = '87bfd82903c9'
/** Everything of this version, relative to this file. The names of assets and content hold their version. */
const FILES = ["assets/BattleNewView-BiDR2YSJ.js","assets/BattleNewView-CBJ4UtpM.css","assets/BattlePlayView-4OGGD49g.css","assets/BattlePlayView-DIIeS8Zr.js","assets/BattleView-BVdxrpg0.js","assets/BattleView-DoO40qQv.css","assets/BattleWorld-BNphfHdR.js","assets/BattleWorld-DLBxf_OW.css","assets/BeginView-B2g58KnK.js","assets/BeginView-Dd79-9Gy.css","assets/CarefulView-BrbN6SBh.css","assets/CarefulView-C8HGafBc.js","assets/ChallengeView-BlOIIay2.css","assets/ChallengeView-DD-3a3fy.js","assets/ClashArt-CFAVAwp9.css","assets/ClashArt-CiVJ_lmf.js","assets/ConfettiBurst-BdMQvZ6G.js","assets/ConfettiBurst-C80Zy12d.css","assets/ConfirmDialog-ArUyueZz.js","assets/ConfirmDialog-Db-sYqJh.css","assets/CountUp-CjcC9lP3.css","assets/CountUp-DX3DipIE.js","assets/DailyView-Caqgau0m.js","assets/DailyView-DBmDF98N.css","assets/ExamAnswersView-8qrcmwn0.js","assets/ExamAnswersView-BHksb16O.css","assets/ExamDesk-BjRAGI8K.js","assets/ExamDesk-D12kqb7m.css","assets/ExamResultView-C8Nelo3N.css","assets/ExamResultView-D3I315pu.js","assets/ExamRunView-BiLk7S6S.css","assets/ExamRunView-Dfk4z_eB.js","assets/ExamStartView-BYPq71NB.js","assets/ExamStartView-Bceq_Uoa.css","assets/ExamTopicsView-BdDWXxbQ.css","assets/ExamTopicsView-CrT-eU-F.js","assets/ExamView-BB9M-gwn.js","assets/ExamView-XNT8ngpG.css","assets/FinishParty-CeJikUl4.js","assets/FinishParty-Do8Q5q51.css","assets/FlowPanel-CetowJ7M.css","assets/FlowPanel-DBGV91I0.js","assets/FriendInvite.vue_vue_type_script_setup_true_lang-CENlYYdg.js","assets/FriendView-LwuGquqt.js","assets/FriendView-MteupaHO.css","assets/FriendsCard-BbeWlT57.js","assets/FriendsCard-DarShXY3.css","assets/FriendsView-DU4l7y-q.js","assets/FriendsView-DuPZniKk.css","assets/GameFoot-CaJtAQeJ.css","assets/GameFoot-DOrrhw59.js","assets/GameHud-CpnUFeXL.js","assets/GameHud-NJ2Y-iR3.css","assets/LearnView-A2nobuHL.js","assets/LearnView-C8P8EIc3.css","assets/LessonView-CHFG67P0.js","assets/LessonView-D1hUevgn.css","assets/LevelBadge-COadzx8L.css","assets/LevelBadge-DOD40XSa.js","assets/LevelMark-BNtNZfao.js","assets/LevelMark-L4phWJ3A.css","assets/LevelUp-B_7tDUNw.js","assets/LevelUp-c5QcNFgf.css","assets/MessageCard-CsF6TlOm.js","assets/MessageCard-DpM69faV.css","assets/MistakeCard-BGZrRUrE.js","assets/MistakeCard-C4SZv5U8.css","assets/ModeIntro-9Vv_eeXo.css","assets/ModeIntro-DxTVgpEj.js","assets/NumbersView-Br2LsH3Z.js","assets/NumbersView-CTAoOsJ0.css","assets/OutcomeView-BshyqeE8.js","assets/OutcomeView-DmeDCShL.css","assets/PageHero-BzkibK-z.css","assets/PageHero-D3uKAH5W.js","assets/PageRules-BTVjX5Pp.css","assets/PageRules-IhZjeYcP.js","assets/PaidView-BeXD7yoH.js","assets/PaidView-U-Z5OZo4.css","assets/PassFormView-CATpTDdz.js","assets/PassFormView-H6xvP2EX.css","assets/PassView-LuK5QnIZ.js","assets/PassView-M-OoiG8U.css","assets/PayView-CbsDNHdi.css","assets/PayView-CwbNOT6F.js","assets/PlayView-BSfBOJqk.js","assets/PlayView-BaAwGrAF.css","assets/PracticeBlock-B5BzMsV2.js","assets/PracticeBlock-DclpxHVo.css","assets/PriorityView-BBC4IzS8.js","assets/PriorityView-Du5invFk.css","assets/QuestionClock-CbsSDRXQ.js","assets/QuestionClock-CiPzvMgx.css","assets/QuestionRun-G3jXjqqb.js","assets/QuestionRun-MwuxY93-.css","assets/QuickView-CXlSV0Kd.js","assets/QuickView-DdQ0WpPg.css","assets/RoadTrack-DeQrfA4x.css","assets/RoadTrack-Dn8hJSbB.js","assets/RuleTag.vue_vue_type_script_setup_true_lang-CPjr5YSz.js","assets/ShareButton-Ck5XHXH3.js","assets/ShareButton-CpOHoyZv.css","assets/SignsView-BXlfoCZ0.js","assets/SignsView-CSM29-4p.css","assets/StarRow-BXjZvM1N.css","assets/StarRow-UpizdpdO.js","assets/StickerSheet-CbLiynCp.css","assets/StickerSheet-Cch9SMCb.js","assets/StrengthBar-BD-Ea5TM.js","assets/StrengthBar-OrmAVe7E.css","assets/StudioView-CQWAO5fc.js","assets/StudioView-Cys5wNIW.css","assets/StyleView-CeKPjaMA.css","assets/StyleView-CyrFZCzq.js","assets/SurvivalView-BMxEnxPx.css","assets/SurvivalView-cWpMG0O9.js","assets/TextCard-Dnm7LCk4.css","assets/TextCard-Yy6laNM6.js","assets/TheoryView-AOas1IhD.css","assets/TheoryView-Bdvs2BQh.js","assets/TopicView-CO8ONM-a.css","assets/TopicView-DgX_SYu2.js","assets/TrophyCase-BVLYMGir.js","assets/TrophyCase-NP5UqZZF.css","assets/VehicleIcon-By56U8ua.js","assets/VehicleIcon-CPy902nj.css","assets/WalletCard-BJUS3dWG.css","assets/WalletCard-xfhT5kj0.js","assets/WeekRow-9U6n3iko.js","assets/WeekRow-Dv4FYNSZ.css","assets/clock-BPUv1562.js","assets/clock-CmoMAbXT.css","assets/decorate-B2YO2d1l.css","assets/decorate-DtkNHJuj.js","assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2","assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2","assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2","assets/geist-latin-wght-normal-BgDaEnEv.woff2","assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2","assets/index-CrvvlEEp.js","assets/index-jpcF14nw.css","assets/invite-picture-C0bVNqLJ.js","assets/lesson-scenes-B8S71Z1P.js","assets/party-22i8Kyb1.js","assets/party-CeOtb6Mi.css","assets/pass-3d-B7itTI8P.js","assets/pass-size-kZCubYIX.js","assets/result-B1IrQfB6.js","assets/round-Yqg_7kTH.js","assets/scores-CYUDgk3z.js","assets/time-D813AEaA.js","badge.png","content/auto.f891042f6a.json","content/motor.79a3892ae4.json","content/scooter.bd602479e0.json","icon-192.png","icon-512.png","icon-apple.png","icon-rond.png","icon.svg","manifest.webmanifest"]
/** The script that belongs to this version: an index.html without it is an older one from a cache on the way. */
const MAIN = 'assets/index-CrvvlEEp.js'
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
