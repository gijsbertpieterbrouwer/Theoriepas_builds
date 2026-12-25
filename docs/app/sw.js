// The service worker of Theoriepas: the app works without a connection, and a new version comes in one piece. build/pwa.ts fills in the
// list of files and writes it as sw.js. src/updates.ts decides when a new version may take over.
const VERSION = '91369add26f3'
/** Everything of this version, relative to this file. The names of assets and content hold their version. */
const FILES = ["assets/BattleEditView-0O5ZcRK5.js","assets/BattleEditView-C34kgvtt.css","assets/BattlePassMaker-BqKWCThA.js","assets/BattlePassMaker-NalOp3up.css","assets/BattlePassView-DLf3Q31W.css","assets/BattlePassView-Kh-ibGT4.js","assets/BattlePlayView-BDcSrAMo.css","assets/BattlePlayView-QCbrbh4n.js","assets/BattleStickView-B7d711gJ.css","assets/BattleStickView-C5V-umMs.js","assets/BattleView-Dt3fN2Vi.js","assets/BattleView-GXKSLFbL.css","assets/BattleWhoView-BsmJvVgP.css","assets/BattleWhoView-CH5IyjyS.js","assets/BattleWorld-DLBxf_OW.css","assets/BattleWorld-DWSCrivX.js","assets/BeginView-Dd79-9Gy.css","assets/BeginView-XkH5jb5y.js","assets/BuySheet-B95Wal3z.js","assets/BuySheet-Dj_ujXCw.css","assets/CarefulView-BSKWUXmd.js","assets/CarefulView-Dmk7iHhb.css","assets/ChallengeView-CFi7IQMD.js","assets/ChallengeView-CMdAhmBD.css","assets/ClashArt-CFAVAwp9.css","assets/ClashArt-DhphCYpX.js","assets/ContentState-C_iRS2x3.js","assets/ContentState-Cyilcide.css","assets/CountUp-CjcC9lP3.css","assets/CountUp-Clc5odsN.js","assets/DailyView-DF46v_uH.css","assets/DailyView-ss33TWY0.js","assets/ExamAnswersView-BHksb16O.css","assets/ExamAnswersView-BYNwh2pP.js","assets/ExamDesk-D12kqb7m.css","assets/ExamDesk-DG91ODLD.js","assets/ExamResultView-C-4DIE7W.js","assets/ExamResultView-C8Nelo3N.css","assets/ExamRunView-BiLk7S6S.css","assets/ExamRunView-Bk93ycOs.js","assets/ExamStartView-Bceq_Uoa.css","assets/ExamStartView-Caupn5hX.js","assets/ExamTopicsView-BdDWXxbQ.css","assets/ExamTopicsView-CQ-P-P5k.js","assets/ExamView-C_HFdRh4.js","assets/ExamView-CvfRiD1h.css","assets/FinishParty-Dipct7SM.js","assets/FinishParty-Do8Q5q51.css","assets/FriendInvite.vue_vue_type_script_setup_true_lang-BUkHfmQ4.js","assets/FriendView-CUpP8Dbd.css","assets/FriendView-DYrqdpHC.js","assets/FriendsView-Ce10Gu54.css","assets/FriendsView-Dy3Kxsgi.js","assets/GameFoot-DCam7_T4.js","assets/GameFoot-DN4tuCUs.css","assets/GameHud-BxpvSKB-.js","assets/GameHud-D8sKMsfT.css","assets/LearnView-BLqt2hR0.css","assets/LearnView-C6y6arke.js","assets/LessonView-CcOhxe7C.css","assets/LessonView-HILkQb5A.js","assets/LevelMark-D3EGh38Q.js","assets/LevelMark-L4phWJ3A.css","assets/LevelUp-BiafwlAF.css","assets/LevelUp-DQGLHGIu.js","assets/LongView-C9gtNDI4.js","assets/LongView-D3q5ldJc.css","assets/MakeGood-D9y4BzYw.css","assets/MakeGood-D_Oh9YXW.js","assets/MessageCard-DpM69faV.css","assets/MessageCard-VAGhy0QS.js","assets/MistakeCard-C4SZv5U8.css","assets/MistakeCard-kT8LotXF.js","assets/ModeIntro-BCwaGSJf.js","assets/ModeIntro-BRRUj4Ss.css","assets/NumbersView-BdqQ8Kzl.css","assets/NumbersView-aontLEx-.js","assets/OutcomeView-ChqGnsVZ.js","assets/OutcomeView-DmeDCShL.css","assets/PageHero-BzkibK-z.css","assets/PageHero-DgEXglVA.js","assets/PageRules-BTVjX5Pp.css","assets/PageRules-C-qri3LV.js","assets/PaidView-C6iOx6TB.js","assets/PaidView-U-Z5OZo4.css","assets/PassFormView-BrVnCmSj.js","assets/PassFormView-H6xvP2EX.css","assets/PassView-B0SXZm-v.css","assets/PassView-CMZUZwsz.js","assets/PayView-BrGV3kkJ.js","assets/PayView-CbsDNHdi.css","assets/PlayView-BsQpPFKk.css","assets/PlayView-CYvPLuRO.js","assets/PracticeBlock-BHYYbAkY.js","assets/PracticeBlock-DclpxHVo.css","assets/PriorityView-B61TD0Qz.js","assets/PriorityView-CIiVuwqU.css","assets/QuestionCard-CfI1oNdY.js","assets/QuestionCard-DB9Cl9N8.css","assets/QuestionClock-CEPcgdlU.js","assets/QuestionClock-CiPzvMgx.css","assets/QuestionRun-BNr7RO_0.css","assets/QuestionRun-DP59wQZP.js","assets/RoadTrack-DeQrfA4x.css","assets/RoadTrack-Dt5SNWsF.js","assets/RuleTag.vue_vue_type_script_setup_true_lang-_8ogXdPB.js","assets/ShareButton-B9Co2qeq.js","assets/ShareButton-BXdWltNT.css","assets/SignList-IDklMfN4.css","assets/SignList-o0D86_Ef.js","assets/SignsView-J2-ET_o-.css","assets/SignsView-eU2iz_6_.js","assets/SixtyView-C6ES52zr.js","assets/SixtyView-DiFFHWKn.css","assets/StickerTools-CuEPQSjJ.css","assets/StickerTools-GWK5m5Rj.js","assets/StreakView-Cg80BmWb.js","assets/StreakView-DSq7dy4x.css","assets/StrengthBar-DwLwZOVb.js","assets/StrengthBar-OrmAVe7E.css","assets/StudioView-BYBWbjUV.js","assets/StudioView-DMNBMFCV.css","assets/StyleView-C1RFmT2Z.js","assets/StyleView-aHUScQm5.css","assets/SurvivalView-B4SaBbx5.css","assets/SurvivalView-C-KJwoox.js","assets/TextCard-Dnm7LCk4.css","assets/TextCard-L-wktDuR.js","assets/TheoryView-DUSsqxSs.js","assets/TheoryView-DY-bP7Ld.css","assets/TimeBar-B2uWJrwk.js","assets/TimeBar-CmoMAbXT.css","assets/TopicView-BVxWMcNM.js","assets/TopicView-B_DZXD85.css","assets/TrophyCase-Cd_j3CI4.css","assets/TrophyCase-oDY-hxkt.js","assets/VehicleIcon-1spraDH3.js","assets/VehicleIcon-CPy902nj.css","assets/WalletCard-BJUS3dWG.css","assets/WalletCard-CgRdnjEQ.js","assets/choice-DLd4-8qQ.js","assets/clock-BrFCrHNt.js","assets/decorate-B-cdHXff.css","assets/decorate-cM020-Tk.js","assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2","assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2","assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2","assets/geist-latin-wght-normal-BgDaEnEv.woff2","assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2","assets/index-Bq7SUO3U.css","assets/index-n1IixgOz.js","assets/invite-picture-BhyF5j_Q.js","assets/lesson-scenes-B6NxvHdK.js","assets/party-BRLyJuVl.js","assets/party-DMR2egVs.css","assets/pass-3d-B1-KBAuX.js","assets/pass-size-kZCubYIX.js","assets/result-D77X5Gvq.js","assets/round-CO3XFE39.js","assets/round-T_dlWQHp.css","assets/scores-CYUDgk3z.js","assets/swipe-CsSKvfXH.css","assets/swipe-QXBP2Tj3.js","assets/time-D813AEaA.js","badge.png","content/auto.f891042f6a.json","content/motor.79a3892ae4.json","content/scooter.bd602479e0.json","icon-192.png","icon-512.png","icon-apple.png","icon-rond.png","icon.svg","manifest.webmanifest"]
/** The script that belongs to this version: an index.html without it is an older one from a cache on the way. */
const MAIN = 'assets/index-n1IixgOz.js'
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
