// The service worker of Theoriepas: the app works without a connection, and a new version comes in one piece. build/pwa.ts fills in the
// list of files and writes it as sw.js. src/updates.ts decides when a new version may take over.
const VERSION = 'e89f8f837f76'
/** Everything of this version, relative to this file. The names of assets and content hold their version. */
const FILES = ["assets/BattleEditView-BhfACE5K.css","assets/BattleEditView-DHGiXSgC.js","assets/BattlePlayView-BWSr5g8f.css","assets/BattlePlayView-D7pJDj7K.js","assets/BattleView-DIle8D5K.css","assets/BattleView-uw3Xt6rn.js","assets/BattleWorld-DBC9H_4Y.js","assets/BattleWorld-DLBxf_OW.css","assets/BeginView-CqJnoVwj.js","assets/BeginView-Dd79-9Gy.css","assets/CarefulView-B4sDsu1y.css","assets/CarefulView-IdgCqfMd.js","assets/ChallengeView-B8emLdMV.css","assets/ChallengeView-BrPFzNHr.js","assets/ClashArt-B7S6geK-.js","assets/ClashArt-CFAVAwp9.css","assets/ConfettiBurst-C80Zy12d.css","assets/ConfettiBurst-DACkZfVM.js","assets/ConfirmDialog-BSMI7_jD.js","assets/ConfirmDialog-Db-sYqJh.css","assets/CountUp-CjcC9lP3.css","assets/CountUp-DW6qImFm.js","assets/DailyView-Bbzcx4_K.css","assets/DailyView-C5wwdO_4.js","assets/ExamAnswersView-BHksb16O.css","assets/ExamAnswersView-DGJEZRcm.js","assets/ExamDesk-BrtPct_8.js","assets/ExamDesk-D12kqb7m.css","assets/ExamResultView-C8Nelo3N.css","assets/ExamResultView-lW-hD0x2.js","assets/ExamRunView-BfL2canR.js","assets/ExamRunView-BiLk7S6S.css","assets/ExamStartView-Bceq_Uoa.css","assets/ExamStartView-J0i9t56h.js","assets/ExamTopicsView-BdDWXxbQ.css","assets/ExamTopicsView-kuW2LMER.js","assets/ExamView-C84_DQrD.css","assets/ExamView-D00_GGzq.js","assets/FinishParty-BbNm5HcQ.js","assets/FinishParty-Do8Q5q51.css","assets/FriendView-43-FeySw.js","assets/FriendView-MteupaHO.css","assets/FriendsView-BhyAAX-O.js","assets/FriendsView-r_ba139l.css","assets/GameFoot-CaJtAQeJ.css","assets/GameFoot-DcgDfYA1.js","assets/GameHud-D8sKMsfT.css","assets/GameHud-y2SQubPV.js","assets/LearnView-B9FDydSl.js","assets/LearnView-C3SfQo5q.css","assets/LessonView-CgwYU9Yp.js","assets/LessonView-D1hUevgn.css","assets/LevelMark-CMADJV-S.js","assets/LevelMark-L4phWJ3A.css","assets/LevelUp-BiafwlAF.css","assets/LevelUp-DYMmujh8.js","assets/LongView-Bu9Mvc2W.js","assets/LongView-D3q5ldJc.css","assets/MakeGood-8D8fnvss.js","assets/MakeGood-D9y4BzYw.css","assets/MessageCard-B0vP-L0J.js","assets/MessageCard-DpM69faV.css","assets/MistakeCard-C4SZv5U8.css","assets/MistakeCard-DjIPqTQs.js","assets/ModeIntro-Dyfa6PuQ.js","assets/ModeIntro-mCXzRmPC.css","assets/NumbersView-BG14nc--.js","assets/NumbersView-D2HxYOrh.css","assets/OutcomeView-BoV_n7Vo.js","assets/OutcomeView-DmeDCShL.css","assets/PageHero-BzkibK-z.css","assets/PageHero-DDMLVkBl.js","assets/PageRules-BTVjX5Pp.css","assets/PageRules-nPOQHbOD.js","assets/PaidView-C5vQFdk5.js","assets/PaidView-U-Z5OZo4.css","assets/PassFormView-BRVdcTo9.js","assets/PassFormView-H6xvP2EX.css","assets/PassView-ChuQzMya.css","assets/PassView-DPwclJKe.js","assets/PayView-CbsDNHdi.css","assets/PayView-SAJU63-F.js","assets/PlayView-BWKVPpWz.js","assets/PlayView-BsQpPFKk.css","assets/PracticeBlock-CHm-uAGj.js","assets/PracticeBlock-DclpxHVo.css","assets/PriorityView-C8oZGjT1.js","assets/PriorityView-D6uzlaUE.css","assets/QuestionClock-CiPzvMgx.css","assets/QuestionClock-DXQN27fq.js","assets/QuestionRun-Bc8d7B5v.css","assets/QuestionRun-sk7Xuf9Z.js","assets/RoadTrack-CZM_ymAU.js","assets/RoadTrack-DeQrfA4x.css","assets/RuleTag.vue_vue_type_script_setup_true_lang-C49IFpvY.js","assets/ShareButton-CpOHoyZv.css","assets/ShareButton-UQXVBaEU.js","assets/SignList-BcY0OmOQ.js","assets/SignList-IDklMfN4.css","assets/SignsView-BPEBJjfP.js","assets/SignsView-CPIzT56B.css","assets/SixtyView-D88pGI80.css","assets/SixtyView-xFVbZtv_.js","assets/StickerSheet-BTCFsyyF.js","assets/StickerSheet-CV2Hq08J.css","assets/StrengthBar-D8eHhHKv.js","assets/StrengthBar-OrmAVe7E.css","assets/StudioView-Cys5wNIW.css","assets/StudioView-Da6s0VzZ.js","assets/StyleView-ZtwYxRVt.js","assets/StyleView-aHUScQm5.css","assets/SurvivalView-C4l38j9t.css","assets/SurvivalView-CPjrBwIL.js","assets/TextCard-D__h1WjG.js","assets/TextCard-Dnm7LCk4.css","assets/TheoryView-D8xaxqLd.js","assets/TheoryView-DQCWHziJ.css","assets/TimeBar-CCnWts3l.js","assets/TimeBar-CmoMAbXT.css","assets/TopicView-D2VxVJl4.css","assets/TopicView-uN3-CKSg.js","assets/TrophyCase-BwNBpHZj.js","assets/TrophyCase-DqtdPCgH.css","assets/VehicleIcon-CPy902nj.css","assets/VehicleIcon-OeNwwC6y.js","assets/WalletCard-B7d4v-xa.js","assets/WalletCard-BJUS3dWG.css","assets/choice-BOWS-gwh.js","assets/clock-CG26cJlQ.js","assets/decorate-B2YO2d1l.css","assets/decorate-BMz7Z9TN.js","assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2","assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2","assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2","assets/geist-latin-wght-normal-BgDaEnEv.woff2","assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2","assets/index-BAQsB3t3.css","assets/index-CNNZTEA9.js","assets/invite-picture-BtaScp12.js","assets/lesson-scenes-DIhAAAht.js","assets/party-8zmEyVkT.js","assets/party-DMR2egVs.css","assets/pass-3d-DeYaGydS.js","assets/pass-size-kZCubYIX.js","assets/result-ZJKylbFN.js","assets/round-CKJ_af41.css","assets/round-ujaflYTl.js","assets/scores-CYUDgk3z.js","assets/time-D813AEaA.js","badge.png","content/auto.f891042f6a.json","content/motor.79a3892ae4.json","content/scooter.bd602479e0.json","icon-192.png","icon-512.png","icon-apple.png","icon-rond.png","icon.svg","manifest.webmanifest"]
/** The script that belongs to this version: an index.html without it is an older one from a cache on the way. */
const MAIN = 'assets/index-CNNZTEA9.js'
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
