// The service worker of Theoriepas: the app works without a connection, and a new version comes in one piece. build/pwa.ts fills in the
// list of files and writes it as sw.js. src/updates.ts decides when a new version may take over.
const VERSION = '862c9dbc37d9'
/** Everything of this version, relative to this file. The names of assets and content hold their version. */
const FILES = ["assets/BattleEditView-B_s7mUSk.js","assets/BattleEditView-C34kgvtt.css","assets/BattlePassMaker-C91vlIm7.js","assets/BattlePassMaker-NalOp3up.css","assets/BattlePassView-DLf3Q31W.css","assets/BattlePassView-YsQQDcMb.js","assets/BattlePlayView-B1L0ePOu.js","assets/BattlePlayView-BDcSrAMo.css","assets/BattleStickView-B7d711gJ.css","assets/BattleStickView-DAY_nDqk.js","assets/BattleView-DtCxNYcu.js","assets/BattleView-GXKSLFbL.css","assets/BattleWhoView-BsmJvVgP.css","assets/BattleWhoView-Burfouhc.js","assets/BattleWorld-DLBxf_OW.css","assets/BattleWorld-KN2oFOTV.js","assets/BeginView-CHpfXgD8.js","assets/BeginView-Dd79-9Gy.css","assets/CarefulView-BDr_TV0X.js","assets/CarefulView-Dmk7iHhb.css","assets/ChallengeView-CMdAhmBD.css","assets/ChallengeView-DvjutIpW.js","assets/ClashArt-CFAVAwp9.css","assets/ClashArt-cFY1QY2h.js","assets/ConfettiBurst-C80Zy12d.css","assets/ConfettiBurst-Ob0h4DWf.js","assets/ContentState-Cyilcide.css","assets/ContentState-Dv-QwuLw.js","assets/CountUp-BWfjetZj.js","assets/CountUp-CjcC9lP3.css","assets/DailyView-B3fMMUUb.js","assets/DailyView-EgekIO6r.css","assets/ExamAnswersView-BHksb16O.css","assets/ExamAnswersView-CiEOTUUI.js","assets/ExamDesk-D12kqb7m.css","assets/ExamDesk-DJKAxLyC.js","assets/ExamResultView-BOZ6IT0r.js","assets/ExamResultView-C8Nelo3N.css","assets/ExamRunView-BiLk7S6S.css","assets/ExamRunView-D5FfvwnW.js","assets/ExamStartView-Bceq_Uoa.css","assets/ExamStartView-D9keZbqW.js","assets/ExamTopicsView-BdDWXxbQ.css","assets/ExamTopicsView-MqUq4RKI.js","assets/ExamView-BH-3Ymmv.js","assets/ExamView-CxKQT0Si.css","assets/FinishParty-Bb65FMK2.js","assets/FinishParty-Do8Q5q51.css","assets/FriendView-CUpP8Dbd.css","assets/FriendView-Dzqto9kg.js","assets/FriendsView-0eLdAl-M.js","assets/FriendsView-Ce10Gu54.css","assets/GameFoot-CtOiGXGY.js","assets/GameFoot-DN4tuCUs.css","assets/GameHud-CYYPv_n8.js","assets/GameHud-D8sKMsfT.css","assets/LearnView-B5LDzkef.js","assets/LearnView-BLqt2hR0.css","assets/LessonView-BGg0fuWu.js","assets/LessonView-CcOhxe7C.css","assets/LevelMark-DwKjnsh6.js","assets/LevelMark-L4phWJ3A.css","assets/LevelUp-BiafwlAF.css","assets/LevelUp-Bw7lEFy6.js","assets/LongView-BOfOIaHZ.js","assets/LongView-D3q5ldJc.css","assets/MakeGood-BUCkaMmE.js","assets/MakeGood-D9y4BzYw.css","assets/MessageCard-CK9xI0t5.js","assets/MessageCard-DpM69faV.css","assets/MistakeCard-BNZ3lYNo.js","assets/MistakeCard-C4SZv5U8.css","assets/ModeIntro-BRRUj4Ss.css","assets/ModeIntro-CYaiwPCr.js","assets/NumbersView-BdqQ8Kzl.css","assets/NumbersView-DpWOmWHx.js","assets/OutcomeView-Bvuxj0F9.js","assets/OutcomeView-DmeDCShL.css","assets/PageHero-BzkibK-z.css","assets/PageHero-GpD1p5SR.js","assets/PageRules-BTVjX5Pp.css","assets/PageRules-D8OoH4pl.js","assets/PaidView-DnPKr5Jg.js","assets/PaidView-U-Z5OZo4.css","assets/PassFormView-F3Y08Q6i.js","assets/PassFormView-H6xvP2EX.css","assets/PassView-ChuQzMya.css","assets/PassView-i-7IKpxM.js","assets/PayView-CbsDNHdi.css","assets/PayView-D6Xo_wEE.js","assets/PlayView-BVUmnckv.js","assets/PlayView-BsQpPFKk.css","assets/PracticeBlock-BjiA3mQA.js","assets/PracticeBlock-DclpxHVo.css","assets/PriorityView-BPPQbxUT.js","assets/PriorityView-CIiVuwqU.css","assets/QuestionCard-DB9Cl9N8.css","assets/QuestionCard-tS_Z2SVM.js","assets/QuestionClock-CiPzvMgx.css","assets/QuestionClock-dLyhji1l.js","assets/QuestionRun-D3CUbuCs.css","assets/QuestionRun-y44Et2ip.js","assets/RoadTrack-CasFA_g3.js","assets/RoadTrack-DeQrfA4x.css","assets/RuleTag.vue_vue_type_script_setup_true_lang-Bf-95cPj.js","assets/ShareButton-BXdWltNT.css","assets/ShareButton-NhPoJE8h.js","assets/SignList-DAEkW2MY.js","assets/SignList-IDklMfN4.css","assets/SignsView-BUirywwo.js","assets/SignsView-J2-ET_o-.css","assets/SixtyView-DMG7aikw.js","assets/SixtyView-DiFFHWKn.css","assets/StickerTools-CI_9wOlv.js","assets/StickerTools-CuEPQSjJ.css","assets/StrengthBar-1XI0gNOi.js","assets/StrengthBar-OrmAVe7E.css","assets/StudioView-CKrTuvzU.js","assets/StudioView-DMNBMFCV.css","assets/StyleView-LxiafAGo.js","assets/StyleView-aHUScQm5.css","assets/SurvivalView-B4SaBbx5.css","assets/SurvivalView-x4ow3UGK.js","assets/TextCard-CDhpOfOm.js","assets/TextCard-Dnm7LCk4.css","assets/TheoryView-C7jSn_AT.js","assets/TheoryView-DY-bP7Ld.css","assets/TimeBar-CmoMAbXT.css","assets/TimeBar-eccu5p5z.js","assets/TopicView-B_DZXD85.css","assets/TopicView-DfY_Z9_R.js","assets/TrophyCase-9OrDMMA1.js","assets/TrophyCase-Cd_j3CI4.css","assets/VehicleIcon-CPy902nj.css","assets/VehicleIcon-CmUgPCQc.js","assets/WalletCard-BJUS3dWG.css","assets/WalletCard-CiMxNpOt.js","assets/choice-DXPzS6q3.js","assets/clock-DUtA8gFX.js","assets/decorate-B0xNd7_m.js","assets/decorate-BAR239pd.css","assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2","assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2","assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2","assets/geist-latin-wght-normal-BgDaEnEv.woff2","assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2","assets/index-BIjv_TCD.js","assets/index-CckOQaHf.css","assets/invite-picture-Cqhkg4kT.js","assets/lesson-scenes-CbzSA1YI.js","assets/party-DMR2egVs.css","assets/party-D_D4Eql4.js","assets/pass-3d-BLuAnIYi.js","assets/pass-size-kZCubYIX.js","assets/result-C7xtvPWJ.js","assets/round-DmoJ98TN.js","assets/round-T_dlWQHp.css","assets/scores-CYUDgk3z.js","assets/sound-DPIZNCrD.js","assets/swipe-B_svqAEO.js","assets/swipe-CsSKvfXH.css","assets/time-D813AEaA.js","badge.png","content/auto.f891042f6a.json","content/motor.79a3892ae4.json","content/scooter.bd602479e0.json","icon-192.png","icon-512.png","icon-apple.png","icon-rond.png","icon.svg","manifest.webmanifest"]
/** The script that belongs to this version: an index.html without it is an older one from a cache on the way. */
const MAIN = 'assets/index-BIjv_TCD.js'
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
