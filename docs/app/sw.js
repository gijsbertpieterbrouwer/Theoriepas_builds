// The service worker of Theoriepas: the app works without a connection, and a new version comes in one piece. build/pwa.ts fills in the
// list of files and writes it as sw.js. src/updates.ts decides when a new version may take over.
const VERSION = '73cae0c5f0bd'
/** Everything of this version, relative to this file. The names of assets and content hold their version. */
const FILES = ["assets/BattleEditView-CPg8Q6zR.js","assets/BattleEditView-Dt1Nk1vw.css","assets/BattlePassMaker-DlC1JNmE.js","assets/BattlePassMaker-wdwyuoQc.css","assets/BattlePassView-CrZhAJLV.css","assets/BattlePassView-CsVfUSjs.js","assets/BattlePlayView-Chsk7czW.js","assets/BattlePlayView-DXH68qNV.css","assets/BattleStickView-DmaEq09V.js","assets/BattleStickView-Dx4_eGjH.css","assets/BattleView-UVcJmwRa.css","assets/BattleView-qRNyRoSv.js","assets/BattleWhoView-BLf03Ked.js","assets/BattleWhoView-BS7jfOlg.css","assets/BattleWorld-C9nJCs1w.js","assets/BattleWorld-DLBxf_OW.css","assets/BeginView-Dd79-9Gy.css","assets/BeginView-IvuSbMs_.js","assets/CarefulView-B4sDsu1y.css","assets/CarefulView-Cge1nDR1.js","assets/ChallengeView--Loro2Fz.js","assets/ChallengeView-BlG7fgln.css","assets/ClashArt-CFAVAwp9.css","assets/ClashArt-XLWsuJwj.js","assets/ConfettiBurst-C80Zy12d.css","assets/ConfettiBurst-CwX6QeCY.js","assets/ConfirmDialog-CbJuBbBE.js","assets/ConfirmDialog-Db-sYqJh.css","assets/CountUp-CdLTDRSA.js","assets/CountUp-CjcC9lP3.css","assets/DailyView-Bbzcx4_K.css","assets/DailyView-BcDKgnEf.js","assets/ExamAnswersView-BHksb16O.css","assets/ExamAnswersView-DaQxakxl.js","assets/ExamDesk-D12kqb7m.css","assets/ExamDesk-DGzFNz_U.js","assets/ExamResultView-C8Nelo3N.css","assets/ExamResultView-ORnB_u5E.js","assets/ExamRunView-BMq3KfDv.js","assets/ExamRunView-BiLk7S6S.css","assets/ExamStartView-Bceq_Uoa.css","assets/ExamStartView-Dq0nwtBi.js","assets/ExamTopicsView-BdDWXxbQ.css","assets/ExamTopicsView-CWXJSq1Z.js","assets/ExamView-C84_DQrD.css","assets/ExamView-XO0Nr13E.js","assets/FinishParty-DcUTCkuc.js","assets/FinishParty-Do8Q5q51.css","assets/FriendView-D4jN4zKb.js","assets/FriendView-MteupaHO.css","assets/FriendsView-DFehFS_p.js","assets/FriendsView-r_ba139l.css","assets/GameFoot-Cp0DTwyI.js","assets/GameFoot-DN4tuCUs.css","assets/GameHud-BgdM19lL.js","assets/GameHud-D8sKMsfT.css","assets/LearnView-C3SfQo5q.css","assets/LearnView-CZvgNmd1.js","assets/LessonView-CZwJsYB_.js","assets/LessonView-D1hUevgn.css","assets/LevelMark-BP-UYaBg.js","assets/LevelMark-L4phWJ3A.css","assets/LevelUp-2K84WORh.js","assets/LevelUp-BiafwlAF.css","assets/LongView-CnT49Ii9.js","assets/LongView-D3q5ldJc.css","assets/MakeGood-Bo603yDC.js","assets/MakeGood-D9y4BzYw.css","assets/MessageCard-DpM69faV.css","assets/MessageCard-n22-tHQv.js","assets/MistakeCard-C4SZv5U8.css","assets/MistakeCard-ClNie4ux.js","assets/ModeIntro-CT7YLqHT.js","assets/ModeIntro-mCXzRmPC.css","assets/NumbersView-D2HxYOrh.css","assets/NumbersView-vDHaAx3_.js","assets/OutcomeView-CY1IWt_r.js","assets/OutcomeView-DmeDCShL.css","assets/PageHero-BcyxgKxm.js","assets/PageHero-BzkibK-z.css","assets/PageRules-BTVjX5Pp.css","assets/PageRules-C_zViJ4b.js","assets/PaidView-BiCeCkk9.js","assets/PaidView-U-Z5OZo4.css","assets/PassFormView-DpNqrKVw.js","assets/PassFormView-H6xvP2EX.css","assets/PassView-ChuQzMya.css","assets/PassView-D3x6pXDE.js","assets/PayView-CbsDNHdi.css","assets/PayView-DzWJ2uvR.js","assets/PlayView-BsQpPFKk.css","assets/PlayView-CGzwQtWZ.js","assets/PracticeBlock-DclpxHVo.css","assets/PracticeBlock-c8ekhGvB.js","assets/PriorityView-D6uzlaUE.css","assets/PriorityView-DdyGfrP3.js","assets/QuestionClock-CiPzvMgx.css","assets/QuestionClock-D5Yn_SDM.js","assets/QuestionRun-BFaUxpgj.js","assets/QuestionRun-D3CUbuCs.css","assets/RoadTrack-DTicSNK_.js","assets/RoadTrack-DeQrfA4x.css","assets/RuleTag.vue_vue_type_script_setup_true_lang-CMyt47Nb.js","assets/ShareButton-CcVEcBaN.js","assets/ShareButton-CpOHoyZv.css","assets/SignList-DmwkR1DW.js","assets/SignList-IDklMfN4.css","assets/SignsView-BzQxILqY.js","assets/SignsView-CPIzT56B.css","assets/SixtyView-D88pGI80.css","assets/SixtyView-DFfPsl16.js","assets/StepHead-DfhyhXQZ.css","assets/StepHead-oUFgGg89.js","assets/StickerTools-CVKTxhIc.js","assets/StickerTools-qbeSKOI8.css","assets/StrengthBar-HG5-uFWQ.js","assets/StrengthBar-OrmAVe7E.css","assets/StudioView-B48CdOtc.js","assets/StudioView-Cys5wNIW.css","assets/StyleView-BFDQU5vZ.js","assets/StyleView-aHUScQm5.css","assets/SurvivalView-C4l38j9t.css","assets/SurvivalView-D8B16bC3.js","assets/TextCard-DOwNguJt.js","assets/TextCard-Dnm7LCk4.css","assets/TheoryView-BEGH0ljs.js","assets/TheoryView-DQCWHziJ.css","assets/TimeBar-BMBVO-PW.js","assets/TimeBar-CmoMAbXT.css","assets/TopicView-D2VxVJl4.css","assets/TopicView-Hnh2A_8m.js","assets/TrophyCase-CRKuIEY_.js","assets/TrophyCase-DqtdPCgH.css","assets/VehicleIcon-BAdes8g2.js","assets/VehicleIcon-CPy902nj.css","assets/WalletCard-BJUS3dWG.css","assets/WalletCard-Zdc0cvKi.js","assets/choice-Dnu-btcq.js","assets/clock-uv65zvaW.js","assets/decorate-DDrUygd7.js","assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2","assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2","assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2","assets/geist-latin-wght-normal-BgDaEnEv.woff2","assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2","assets/index-C4a7wbyK.css","assets/index-Cq_00reD.js","assets/invite-picture-BMF3fmAN.js","assets/lesson-scenes-CojtmyOz.js","assets/party-C18-lQRj.js","assets/party-DMR2egVs.css","assets/pass-3d-Bwklup55.js","assets/pass-size-kZCubYIX.js","assets/result-DuasSrmB.js","assets/round-BbQa_OLW.js","assets/round-CKJ_af41.css","assets/scores-CYUDgk3z.js","assets/time-D813AEaA.js","badge.png","content/auto.f891042f6a.json","content/motor.79a3892ae4.json","content/scooter.bd602479e0.json","icon-192.png","icon-512.png","icon-apple.png","icon-rond.png","icon.svg","manifest.webmanifest"]
/** The script that belongs to this version: an index.html without it is an older one from a cache on the way. */
const MAIN = 'assets/index-Cq_00reD.js'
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
