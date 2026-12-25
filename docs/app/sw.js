// The service worker of Theoriepas: the app works without a connection, and a new version comes in one piece. build/pwa.ts fills in the
// list of files and writes it as sw.js. src/updates.ts decides when a new version may take over.
const VERSION = '2d8c5fa84a6d'
/** Everything of this version, relative to this file. The names of assets and content hold their version. */
const FILES = ["assets/BattleEditView-C34kgvtt.css","assets/BattleEditView-CSSksz2M.js","assets/BattlePassMaker-NalOp3up.css","assets/BattlePassMaker-_5l-u4Zx.js","assets/BattlePassView-C1yeBQR7.css","assets/BattlePassView-CgwRg8dF.js","assets/BattlePlayView-BYrNvKmq.js","assets/BattlePlayView-Bvoabl3T.css","assets/BattleStickView-B0cdC0V1.js","assets/BattleStickView-B7d711gJ.css","assets/BattleView-BMWTROno.js","assets/BattleView-BplmIOCC.css","assets/BattleWhoView-7mNXXTuu.js","assets/BattleWhoView-BsmJvVgP.css","assets/BattleWorld-CrF5HjyI.js","assets/BattleWorld-DLBxf_OW.css","assets/BeginView-ChZIwb4X.js","assets/BeginView-Dd79-9Gy.css","assets/BuySheet-Dj_ujXCw.css","assets/BuySheet-Dy4d9qtD.js","assets/CarefulView-Dmk7iHhb.css","assets/CarefulView-bXnUyYql.js","assets/ChallengeView-_6-F1kd7.css","assets/ChallengeView-hBnz1DQB.js","assets/ClashArt-CFAVAwp9.css","assets/ClashArt-rtYB4SYq.js","assets/ContentState-CBOU-PZk.js","assets/ContentState-Cyilcide.css","assets/CountUp-8WtDSEUd.js","assets/CountUp-CjcC9lP3.css","assets/DailyView-DF46v_uH.css","assets/DailyView-DJVsyzuB.js","assets/ExamAnswersView-BHksb16O.css","assets/ExamAnswersView-DzKHat2s.js","assets/ExamDesk-BRvuPMea.js","assets/ExamDesk-D12kqb7m.css","assets/ExamResultView-C8Nelo3N.css","assets/ExamResultView-JUZbnGmv.js","assets/ExamRunView-BiLk7S6S.css","assets/ExamRunView-CQdMUfeL.js","assets/ExamStartView-Bceq_Uoa.css","assets/ExamStartView-CxDKjOd3.js","assets/ExamTopicsView-BdDWXxbQ.css","assets/ExamTopicsView-l9H6lNzp.js","assets/ExamView-CvfRiD1h.css","assets/ExamView-DW-h8wD9.js","assets/FinishParty-DBZ0Dhh3.js","assets/FinishParty-Do8Q5q51.css","assets/FlagIcon-CR6U6kac.css","assets/FlagIcon-cb_Bqfau.js","assets/FlagPlayView-BO99BZXj.css","assets/FlagPlayView-DNPsfjI4.js","assets/FlagScene-BL0mrcE3.css","assets/FlagScene-CSf4n99c.js","assets/FlagsView-DvLhn22E.css","assets/FlagsView-UnfSww_m.js","assets/FriendInvite.vue_vue_type_script_setup_true_lang-Dn8qMguv.js","assets/FriendView-CGroM_m4.js","assets/FriendView-CUpP8Dbd.css","assets/FriendsView-B5U2Vmv8.js","assets/FriendsView-Ce10Gu54.css","assets/GameFoot-CI6Zf10k.js","assets/GameFoot-DN4tuCUs.css","assets/GameHud-BEBcB1Ok.js","assets/GameHud-D8sKMsfT.css","assets/LearnView-B46BEEo0.js","assets/LearnView-BLqt2hR0.css","assets/LessonView-CcOhxe7C.css","assets/LessonView-D-yedimA.js","assets/LevelMark-K0EgF_hG.js","assets/LevelMark-L4phWJ3A.css","assets/LevelUp-BiafwlAF.css","assets/LevelUp-D1OQx3O0.js","assets/LongView-BhasmcRB.js","assets/LongView-D3q5ldJc.css","assets/MakeGood-BUjvOVGH.js","assets/MakeGood-D9y4BzYw.css","assets/MessageCard-CwyXjQo8.js","assets/MessageCard-DpM69faV.css","assets/MistakeCard-C4SZv5U8.css","assets/MistakeCard-DIQcqaUo.js","assets/ModeIntro-BRRUj4Ss.css","assets/ModeIntro-BlV3iab9.js","assets/NumbersView-BdqQ8Kzl.css","assets/NumbersView-Its18Vxe.js","assets/OutcomeView-DmeDCShL.css","assets/OutcomeView-qosrT2YO.js","assets/PageHero-7ZRZVTgm.js","assets/PageHero-BzkibK-z.css","assets/PageRules-BTVjX5Pp.css","assets/PageRules-BkG8bPnd.js","assets/PaidView-BYpbYCzS.js","assets/PaidView-U-Z5OZo4.css","assets/PassFormView-BvUGkpAs.js","assets/PassFormView-H6xvP2EX.css","assets/PassView-B0SXZm-v.css","assets/PassView-B2QcP7Kf.js","assets/PayView-CbsDNHdi.css","assets/PayView-DoIXKab8.js","assets/PlayView-BsQpPFKk.css","assets/PlayView-cp2TsJb-.js","assets/PracticeBlock-DclpxHVo.css","assets/PracticeBlock-Dk-Y_Y5a.js","assets/PriorityView-CIiVuwqU.css","assets/PriorityView-l5W8ODFQ.js","assets/QuestionCard-AZLF6ZJm.js","assets/QuestionCard-DB9Cl9N8.css","assets/QuestionClock-B248M9DT.js","assets/QuestionClock-CiPzvMgx.css","assets/QuestionRun-Bg2-_7VL.js","assets/QuestionRun-Cw15mYf3.css","assets/RoadTrack-DeQrfA4x.css","assets/RoadTrack-MG42rgSV.js","assets/RuleTag.vue_vue_type_script_setup_true_lang-Cmkb-7KA.js","assets/ShareButton-BXdWltNT.css","assets/ShareButton-Df0Ik_jN.js","assets/SignList-CKfPl7L5.js","assets/SignList-IDklMfN4.css","assets/SignsView-D6NGADyu.js","assets/SignsView-J2-ET_o-.css","assets/SixtyView-CRbrf72I.js","assets/SixtyView-DiFFHWKn.css","assets/StepHead-DrzQrrnQ.css","assets/StepHead-Ds-vE4pE.js","assets/StickerTools-CuEPQSjJ.css","assets/StickerTools-jcIOmAvs.js","assets/StreakView-BR56YKT8.js","assets/StreakView-DSq7dy4x.css","assets/StrengthBar-OrmAVe7E.css","assets/StrengthBar-dv9ROyT4.js","assets/StudioView-CVQCQe6L.js","assets/StudioView-DMNBMFCV.css","assets/StyleView-BjZ9zq9f.js","assets/StyleView-aHUScQm5.css","assets/SurvivalView-B4SaBbx5.css","assets/SurvivalView-DbmLuF3c.js","assets/TextCard-BQFut5CL.js","assets/TextCard-Dnm7LCk4.css","assets/TheoryView-Bg7lhS0U.js","assets/TheoryView-DY-bP7Ld.css","assets/TimeBar-CCRj9hO5.js","assets/TimeBar-CmoMAbXT.css","assets/TopicView-B_DZXD85.css","assets/TopicView-CtWQJ8gR.js","assets/TrophyCase-CXbxEbeV.js","assets/TrophyCase-DDXliQJm.css","assets/VehicleIcon-CPy902nj.css","assets/VehicleIcon-DTCJCEnI.js","assets/WalletCard-BJUS3dWG.css","assets/WalletCard-BweN1B_X.js","assets/burst-B9RIF7ux.js","assets/choice-BR_T4SHn.js","assets/clock-Bubtw7iG.js","assets/decorate-B-cdHXff.css","assets/decorate-Dx4pvhmQ.js","assets/flags-CfyMBwrI.js","assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2","assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2","assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2","assets/geist-latin-wght-normal-BgDaEnEv.woff2","assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2","assets/index-BKHtB85X.js","assets/index-DBDJlqvC.css","assets/invite-picture-CtIvoBr5.js","assets/lesson-scenes-C5rpi_XQ.js","assets/party-BUvZCfas.js","assets/party-DMR2egVs.css","assets/pass-3d-Cx7r_CWx.js","assets/pass-size-kZCubYIX.js","assets/result-DFA7xmPn.js","assets/round-DNqQPEvF.js","assets/round-T_dlWQHp.css","assets/scores-CYUDgk3z.js","assets/swipe-DVbBFT2U.js","assets/swipe-m-fV8ak3.css","assets/time-D813AEaA.js","badge.png","content/auto.f891042f6a.json","content/motor.79a3892ae4.json","content/scooter.bd602479e0.json","icon-192.png","icon-512.png","icon-apple.png","icon-rond.png","icon.svg","manifest.webmanifest"]
/** The script that belongs to this version: an index.html without it is an older one from a cache on the way. */
const MAIN = 'assets/index-BKHtB85X.js'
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
