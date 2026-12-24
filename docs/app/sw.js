// The service worker of Theoriepas: the app works without a connection, and a new version comes in one piece. build/pwa.ts fills in the
// list of files and writes it as sw.js. src/updates.ts decides when a new version may take over.
const VERSION = 'a68b5ec24d20'
/** Everything of this version, relative to this file. The names of assets and content hold their version. */
const FILES = ["assets/BattleEditView--xR1OmLm.js","assets/BattleEditView-BhfACE5K.css","assets/BattlePlayView-B5qBeg4P.js","assets/BattlePlayView-BWSr5g8f.css","assets/BattleView-C3LkBgBg.js","assets/BattleView-DIle8D5K.css","assets/BattleWorld-Cz0aEuuD.js","assets/BattleWorld-DLBxf_OW.css","assets/BeginView-Dd79-9Gy.css","assets/BeginView-oYmhHc4i.js","assets/CarefulView-B4sDsu1y.css","assets/CarefulView-B6k2lMsT.js","assets/ChallengeView-CgrXLxGV.js","assets/ChallengeView-CtERBX-v.css","assets/ClashArt-C66a4uYg.js","assets/ClashArt-CFAVAwp9.css","assets/ConfettiBurst-2bEQ8vwC.js","assets/ConfettiBurst-C80Zy12d.css","assets/ConfirmDialog-C8l-nXR0.js","assets/ConfirmDialog-Db-sYqJh.css","assets/CountUp-CjcC9lP3.css","assets/CountUp-DKiHh18H.js","assets/DailyView-Bbzcx4_K.css","assets/DailyView-BhIwedG1.js","assets/ExamAnswersView-BHksb16O.css","assets/ExamAnswersView-BoBa9x4x.js","assets/ExamDesk-D12kqb7m.css","assets/ExamDesk-DVgp8oBg.js","assets/ExamResultView-C8Nelo3N.css","assets/ExamResultView-DvpQAN22.js","assets/ExamRunView-Bc2vSnPm.js","assets/ExamRunView-BiLk7S6S.css","assets/ExamStartView-Bceq_Uoa.css","assets/ExamStartView-KC_8hA2I.js","assets/ExamTopicsView-BDU6vakK.js","assets/ExamTopicsView-BdDWXxbQ.css","assets/ExamView-BKGvlyDR.js","assets/ExamView-C84_DQrD.css","assets/FinishParty-Do8Q5q51.css","assets/FinishParty-uvEIIbO-.js","assets/FriendView-BfLGfllp.js","assets/FriendView-MteupaHO.css","assets/FriendsView-ktf9PEGm.js","assets/FriendsView-r_ba139l.css","assets/GameFoot-0ZnTf1om.js","assets/GameFoot-CaJtAQeJ.css","assets/GameHud-D8sKMsfT.css","assets/GameHud-W6qNzknT.js","assets/LearnView-C2RudG3Y.js","assets/LearnView-C3SfQo5q.css","assets/LessonView-C3ExATnx.js","assets/LessonView-D1hUevgn.css","assets/LevelMark-DOUkZUZc.js","assets/LevelMark-L4phWJ3A.css","assets/LevelUp-BiafwlAF.css","assets/LevelUp-XmpUMD4J.js","assets/LongView-D3q5ldJc.css","assets/LongView-Dm0q6J4_.js","assets/MakeGood-BaC-7NmR.js","assets/MakeGood-D9y4BzYw.css","assets/MessageCard-DNQIavly.js","assets/MessageCard-DpM69faV.css","assets/MistakeCard-Bw9JnF7M.js","assets/MistakeCard-C4SZv5U8.css","assets/ModeIntro-C_Spc6fH.js","assets/ModeIntro-mCXzRmPC.css","assets/NumbersView-D2HxYOrh.css","assets/NumbersView-DbEz-Ps6.js","assets/OutcomeView-CJVKDZM8.js","assets/OutcomeView-DmeDCShL.css","assets/PageHero-BzkibK-z.css","assets/PageHero-fIQOSNbM.js","assets/PageRules-BTVjX5Pp.css","assets/PageRules-DWpcNW-9.js","assets/PaidView-U-Z5OZo4.css","assets/PaidView-tVAX4Btq.js","assets/PassFormView-Db4qtd6x.js","assets/PassFormView-H6xvP2EX.css","assets/PassView-B2i-n0TH.js","assets/PassView-ChuQzMya.css","assets/PayView-CbsDNHdi.css","assets/PayView-DEGgjIt2.js","assets/PlayView-BsQpPFKk.css","assets/PlayView-D3hjDwa6.js","assets/PracticeBlock-BDdQvFvt.js","assets/PracticeBlock-DclpxHVo.css","assets/PriorityView-BAa3iiCX.js","assets/PriorityView-D6uzlaUE.css","assets/QuestionClock-CiPzvMgx.css","assets/QuestionClock-DNjUDLAz.js","assets/QuestionRun-BBn6087E.js","assets/QuestionRun-Bc8d7B5v.css","assets/RoadTrack-D4I2hCio.js","assets/RoadTrack-DeQrfA4x.css","assets/RuleTag.vue_vue_type_script_setup_true_lang-X-3L11uv.js","assets/ShareButton-CpOHoyZv.css","assets/ShareButton-L_Tu7SuJ.js","assets/SignList-C7TrlB7t.js","assets/SignList-IDklMfN4.css","assets/SignsView-CPIzT56B.css","assets/SignsView-CmbjbjNf.js","assets/SixtyView-CI_Zq5Vb.js","assets/SixtyView-D88pGI80.css","assets/StickerSheet-BTQkKZ8p.js","assets/StickerSheet-CV2Hq08J.css","assets/StrengthBar-CoCGVzi5.js","assets/StrengthBar-OrmAVe7E.css","assets/StudioView-Cys5wNIW.css","assets/StudioView-DBqb6eia.js","assets/StyleView-C0dit1Av.js","assets/StyleView-aHUScQm5.css","assets/SurvivalView-C4l38j9t.css","assets/SurvivalView-C7aiKO17.js","assets/TextCard-CmnE4q2n.js","assets/TextCard-Dnm7LCk4.css","assets/TheoryView-CzlLnC_g.js","assets/TheoryView-DQCWHziJ.css","assets/TimeBar-CmoMAbXT.css","assets/TimeBar-OZ96TXml.js","assets/TopicView-Bm-m0OFQ.js","assets/TopicView-D2VxVJl4.css","assets/TrophyCase-DqtdPCgH.css","assets/TrophyCase-WYyoV040.js","assets/VehicleIcon-CPy902nj.css","assets/VehicleIcon-Cz9Axphk.js","assets/WalletCard-BJUS3dWG.css","assets/WalletCard-DaYfANUV.js","assets/choice-CT2nZ8r2.js","assets/clock-C3kYmR5-.js","assets/decorate-B2YO2d1l.css","assets/decorate-Dvkv6msm.js","assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2","assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2","assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2","assets/geist-latin-wght-normal-BgDaEnEv.woff2","assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2","assets/index-BAQsB3t3.css","assets/index-DD09aD_e.js","assets/invite-picture-Cn2v6yTl.js","assets/lesson-scenes-Cf-i1Qh9.js","assets/party-B2XSGicc.js","assets/party-DMR2egVs.css","assets/pass-3d-BwnvszYa.js","assets/pass-size-kZCubYIX.js","assets/result-BG7av01m.js","assets/round-CKJ_af41.css","assets/round-K7aPIzA_.js","assets/scores-CYUDgk3z.js","assets/time-D813AEaA.js","badge.png","content/auto.f891042f6a.json","content/motor.79a3892ae4.json","content/scooter.bd602479e0.json","icon-192.png","icon-512.png","icon-apple.png","icon-rond.png","icon.svg","manifest.webmanifest"]
/** The script that belongs to this version: an index.html without it is an older one from a cache on the way. */
const MAIN = 'assets/index-DD09aD_e.js'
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
