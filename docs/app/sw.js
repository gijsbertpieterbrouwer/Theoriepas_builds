// The service worker of Theoriepas: the app works without a connection, and a new version comes in one piece. build/pwa.ts fills in the
// list of files and writes it as sw.js. src/updates.ts decides when a new version may take over.
const VERSION = '37552e9fd424'
/** Everything of this version, relative to this file. The names of assets and content hold their version. */
const FILES = ["assets/BattleEditView-Caup1_8p.js","assets/BattleEditView-v1yzeerr.css","assets/BattlePassMaker-BwrId8T8.css","assets/BattlePassMaker-CJRcV8-F.js","assets/BattlePassView-HZ1kB_b6.js","assets/BattlePassView-hTamrHDq.css","assets/BattlePlayView-95mPPWiR.js","assets/BattlePlayView-CKfJOx3R.css","assets/BattleStickView-C5tOxY5Y.css","assets/BattleStickView-DyifPS7M.js","assets/BattleView-Bl6VcQdY.js","assets/BattleView-V9js_t0e.css","assets/BattleWhoView-CFhXbl19.css","assets/BattleWhoView-CGNyXbeX.js","assets/BattleWorld-BrcNDJlL.js","assets/BattleWorld-DLBxf_OW.css","assets/BeginView-B1_m2X14.js","assets/BeginView-Dd79-9Gy.css","assets/CarefulView-B4sDsu1y.css","assets/CarefulView-CkHUpbMe.js","assets/ChallengeView-9uXn-Ahl.js","assets/ChallengeView-MFP3P_H-.css","assets/ClashArt-CFAVAwp9.css","assets/ClashArt-D-oC_nw9.js","assets/ConfettiBurst-Bc8NeaOe.js","assets/ConfettiBurst-C80Zy12d.css","assets/ConfirmDialog-BUtcZX-r.js","assets/ConfirmDialog-Db-sYqJh.css","assets/CountUp-CjcC9lP3.css","assets/CountUp-ov0SH8-N.js","assets/DailyView-Bbzcx4_K.css","assets/DailyView-CjfWlCh2.js","assets/ExamAnswersView-BHksb16O.css","assets/ExamAnswersView-DvVN_ZcO.js","assets/ExamDesk-BnA7Pov6.js","assets/ExamDesk-D12kqb7m.css","assets/ExamResultView-BaAlz6xn.js","assets/ExamResultView-C8Nelo3N.css","assets/ExamRunView-BiLk7S6S.css","assets/ExamRunView-djP5KF17.js","assets/ExamStartView-Bceq_Uoa.css","assets/ExamStartView-CfaQOq0P.js","assets/ExamTopicsView-BdDWXxbQ.css","assets/ExamTopicsView-sQV6m2vh.js","assets/ExamView-C84_DQrD.css","assets/ExamView-CkPvk8Fp.js","assets/FinishParty-Do8Q5q51.css","assets/FinishParty-H87glMRz.js","assets/FriendView-BN5EDh4B.js","assets/FriendView-MteupaHO.css","assets/FriendsView-QOWPvksc.js","assets/FriendsView-r_ba139l.css","assets/GameFoot-2JvAcsfU.js","assets/GameFoot-DN4tuCUs.css","assets/GameHud-BnRLojn4.js","assets/GameHud-D8sKMsfT.css","assets/LearnView-C3SfQo5q.css","assets/LearnView-HcudL0qH.js","assets/LessonView-Bi4_XSaj.js","assets/LessonView-D1hUevgn.css","assets/LevelMark-CK938K2Z.js","assets/LevelMark-L4phWJ3A.css","assets/LevelUp-BiafwlAF.css","assets/LevelUp-Dwwowwqf.js","assets/LongView-BISd9fbt.js","assets/LongView-D3q5ldJc.css","assets/MakeGood-D9y4BzYw.css","assets/MakeGood-DL8Li9kN.js","assets/MessageCard-D-HpCaxo.js","assets/MessageCard-DpM69faV.css","assets/MistakeCard-9j8iKHAs.js","assets/MistakeCard-C4SZv5U8.css","assets/ModeIntro-BtgBND93.js","assets/ModeIntro-mCXzRmPC.css","assets/NumbersView-D2HxYOrh.css","assets/NumbersView-DHTYAq2m.js","assets/OutcomeView-DO05y49B.js","assets/OutcomeView-DmeDCShL.css","assets/PageHero-BzkibK-z.css","assets/PageHero-DrOEdZLG.js","assets/PageRules-BTVjX5Pp.css","assets/PageRules-S9O5BS6g.js","assets/PaidView-CTZBhj-S.js","assets/PaidView-U-Z5OZo4.css","assets/PassFormView-CID0uoqn.js","assets/PassFormView-H6xvP2EX.css","assets/PassView-ChuQzMya.css","assets/PassView-Ds0G-3ed.js","assets/PayView-BXsLv5Fa.js","assets/PayView-CbsDNHdi.css","assets/PlayView-BsQpPFKk.css","assets/PlayView-Bx9wsD4l.js","assets/PracticeBlock-CvpzrxTd.js","assets/PracticeBlock-DclpxHVo.css","assets/PriorityView-4O7H7eK7.js","assets/PriorityView-D6uzlaUE.css","assets/QuestionClock-CiPzvMgx.css","assets/QuestionClock-WI-Y5PJm.js","assets/QuestionRun-D3CUbuCs.css","assets/QuestionRun-DFGsYwkO.js","assets/RoadTrack-ClrhPmAK.js","assets/RoadTrack-DeQrfA4x.css","assets/RuleTag.vue_vue_type_script_setup_true_lang-4y0PJLD3.js","assets/ShareButton-BGD2cYvK.js","assets/ShareButton-CpOHoyZv.css","assets/SignList-IDklMfN4.css","assets/SignList-pE4xke5C.js","assets/SignsView-2Uk0w0GL.js","assets/SignsView-CPIzT56B.css","assets/SixtyView-D88pGI80.css","assets/SixtyView-DD0yzfXj.js","assets/StepHead-5R12w3H-.css","assets/StepHead-BNi2qQvE.js","assets/StickerTools-BTM17Iir.js","assets/StickerTools-BoAsKaKs.css","assets/StrengthBar-OrmAVe7E.css","assets/StrengthBar-g1eyQjt9.js","assets/StudioView-Cys5wNIW.css","assets/StudioView-sO7a2p7c.js","assets/StyleView-aHUScQm5.css","assets/StyleView-eYsmyKoW.js","assets/SurvivalView-1CF1gYU-.js","assets/SurvivalView-C4l38j9t.css","assets/TextCard-C8K6T4b7.js","assets/TextCard-Dnm7LCk4.css","assets/TheoryView-DQCWHziJ.css","assets/TheoryView-OK3c8hLx.js","assets/TimeBar-CmoMAbXT.css","assets/TimeBar-hdD7CmMx.js","assets/TopicView-D2VxVJl4.css","assets/TopicView-XkA1Tljk.js","assets/TrophyCase-DVrmx0LS.js","assets/TrophyCase-DqtdPCgH.css","assets/VehicleIcon-BKM_mNTF.js","assets/VehicleIcon-CPy902nj.css","assets/WalletCard-BJUS3dWG.css","assets/WalletCard-BRE42b89.js","assets/choice-CTUUUQlc.js","assets/clock-DjDmtJFb.js","assets/decorate-mLqulrxS.js","assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2","assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2","assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2","assets/geist-latin-wght-normal-BgDaEnEv.woff2","assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2","assets/index-BAQsB3t3.css","assets/index-BpFPKamj.js","assets/invite-picture-22-sgrCG.js","assets/lesson-scenes-Cx33hR2j.js","assets/party-DMR2egVs.css","assets/party-DoXrcOzV.js","assets/pass-3d-BxeXeHxH.js","assets/pass-size-kZCubYIX.js","assets/result-qS0SedUJ.js","assets/round-B1OOQVa8.js","assets/round-CKJ_af41.css","assets/scores-CYUDgk3z.js","assets/time-D813AEaA.js","badge.png","content/auto.f891042f6a.json","content/motor.79a3892ae4.json","content/scooter.bd602479e0.json","icon-192.png","icon-512.png","icon-apple.png","icon-rond.png","icon.svg","manifest.webmanifest"]
/** The script that belongs to this version: an index.html without it is an older one from a cache on the way. */
const MAIN = 'assets/index-BpFPKamj.js'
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
