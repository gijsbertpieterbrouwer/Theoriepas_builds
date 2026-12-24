// The service worker of Theoriepas: the app works without a connection, and a new version comes in one piece. build/pwa.ts fills in the
// list of files and writes it as sw.js. src/updates.ts decides when a new version may take over.
const VERSION = '2066c3df3498'
/** Everything of this version, relative to this file. The names of assets and content hold their version. */
const FILES = ["assets/BattleEditView-BhfACE5K.css","assets/BattleEditView-DkFkWuox.js","assets/BattlePlayView-BWSr5g8f.css","assets/BattlePlayView-Cpud0IeP.js","assets/BattleView-BE9k0rVN.css","assets/BattleView-bTzoAMb1.js","assets/BattleWorld-BCshocKb.js","assets/BattleWorld-DLBxf_OW.css","assets/BeginView-Bqrx1zUV.js","assets/BeginView-Dd79-9Gy.css","assets/CarefulView-B4sDsu1y.css","assets/CarefulView-k5B9_qPs.js","assets/ChallengeView-DTA8_Hot.css","assets/ChallengeView-DkdQUZgd.js","assets/ClashArt-CFAVAwp9.css","assets/ClashArt-Dhy5pUJD.js","assets/ConfettiBurst-BV4wWrgm.js","assets/ConfettiBurst-C80Zy12d.css","assets/ConfirmDialog-Db-sYqJh.css","assets/ConfirmDialog-IboVdZeO.js","assets/CountUp-CjcC9lP3.css","assets/CountUp-DgIDar6b.js","assets/DailyView-Bbzcx4_K.css","assets/DailyView-OX3uOoZH.js","assets/ExamAnswersView-BCEV5dNb.js","assets/ExamAnswersView-BHksb16O.css","assets/ExamDesk-C9Dq6WYv.js","assets/ExamDesk-D12kqb7m.css","assets/ExamResultView-C8Nelo3N.css","assets/ExamResultView-DqwwbZh5.js","assets/ExamRunView-BiLk7S6S.css","assets/ExamRunView-sODzHCE2.js","assets/ExamStartView-Bceq_Uoa.css","assets/ExamStartView-RqsdzFsr.js","assets/ExamTopicsView-AedZrsVq.js","assets/ExamTopicsView-BdDWXxbQ.css","assets/ExamView-C84_DQrD.css","assets/ExamView-DVBRzysQ.js","assets/FinishParty-BCrAExZC.js","assets/FinishParty-Do8Q5q51.css","assets/FriendView-CM5NoY1J.js","assets/FriendView-MteupaHO.css","assets/FriendsView-2UsYI2D6.js","assets/FriendsView-r_ba139l.css","assets/GameFoot-CaJtAQeJ.css","assets/GameFoot-k_xwlnUG.js","assets/GameHud-D3pyNcfX.js","assets/GameHud-D8sKMsfT.css","assets/LearnView-BnAQt8Oj.js","assets/LearnView-C3SfQo5q.css","assets/LessonView-D1hUevgn.css","assets/LessonView-DWvX1StS.js","assets/LevelMark-L4phWJ3A.css","assets/LevelMark-WHge5hC5.js","assets/LevelUp-BiafwlAF.css","assets/LevelUp-DLRpHQ1t.js","assets/LongView-BhDV_OAI.css","assets/LongView-CUb5YKqF.js","assets/MakeGood-D8E0BQmd.js","assets/MakeGood-D9y4BzYw.css","assets/MessageCard-B6t-bXRS.js","assets/MessageCard-DpM69faV.css","assets/MistakeCard-C4SZv5U8.css","assets/MistakeCard-DF_mBt18.js","assets/ModeIntro-CsirDBhK.js","assets/ModeIntro-mCXzRmPC.css","assets/NumbersView-D2HxYOrh.css","assets/NumbersView-caDWy-Nq.js","assets/OutcomeView-C2Q6qiDn.js","assets/OutcomeView-DmeDCShL.css","assets/PageHero-BzkibK-z.css","assets/PageHero-hREnRCcu.js","assets/PageRules-BTVjX5Pp.css","assets/PageRules-CtQDsw7t.js","assets/PaidView-BHcWnZVN.js","assets/PaidView-U-Z5OZo4.css","assets/PassFormView-DR8ExuhP.js","assets/PassFormView-H6xvP2EX.css","assets/PassView-ChuQzMya.css","assets/PassView-Rw67UFqf.js","assets/PayView-CbsDNHdi.css","assets/PayView-rFk6gq9H.js","assets/PlayView-BsQpPFKk.css","assets/PlayView-r4zAQWxj.js","assets/PracticeBlock-DclpxHVo.css","assets/PracticeBlock-j_0JSJ8-.js","assets/PriorityView-C_oSLgjI.js","assets/PriorityView-D6uzlaUE.css","assets/QuestionClock-CiPzvMgx.css","assets/QuestionClock-od6jea_E.js","assets/QuestionRun-BC8hqxe4.js","assets/QuestionRun-Bc8d7B5v.css","assets/RoadTrack-C4nxMHPa.js","assets/RoadTrack-DeQrfA4x.css","assets/RuleTag.vue_vue_type_script_setup_true_lang-BcwRK06H.js","assets/ShareButton-CT-QANpc.js","assets/ShareButton-CpOHoyZv.css","assets/SignList-CH9Az3sO.js","assets/SignList-IDklMfN4.css","assets/SignsView-BpCmCz4J.js","assets/SignsView-CPIzT56B.css","assets/SixtyView-BxKPF8do.css","assets/SixtyView-Ctj-sdH3.js","assets/StickerSheet-43ZcKmjG.js","assets/StickerSheet-CbLiynCp.css","assets/StrengthBar-C8Ti-yJp.js","assets/StrengthBar-OrmAVe7E.css","assets/StudioView-9l8m6fFg.js","assets/StudioView-Cys5wNIW.css","assets/StyleView-DGAAyjar.js","assets/StyleView-aHUScQm5.css","assets/SurvivalView-BH-ottsv.js","assets/SurvivalView-C4l38j9t.css","assets/TextCard-Ce-NjcNH.js","assets/TextCard-Dnm7LCk4.css","assets/TheoryView-CI6S-7d-.js","assets/TheoryView-DQCWHziJ.css","assets/TimeBar-CmoMAbXT.css","assets/TimeBar-K7gxvnNR.js","assets/TopicView-D2VxVJl4.css","assets/TopicView-DkR9zcX5.js","assets/TrophyCase-Cd-IOBjW.js","assets/TrophyCase-DqtdPCgH.css","assets/VehicleIcon-CPy902nj.css","assets/VehicleIcon-D_ryhNaA.js","assets/WalletCard-BJUS3dWG.css","assets/WalletCard-Ddg6rCPP.js","assets/choice-Bo_flbbc.js","assets/clock-CsPnNkta.js","assets/decorate-B2YO2d1l.css","assets/decorate-DllkjONB.js","assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2","assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2","assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2","assets/geist-latin-wght-normal-BgDaEnEv.woff2","assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2","assets/index-BAQsB3t3.css","assets/index-RaKnmWpv.js","assets/invite-picture-9PHBb5zq.js","assets/lesson-scenes-BxHGwwk6.js","assets/party-BlgXu5Jr.js","assets/party-DMR2egVs.css","assets/pass-3d-DXEcvLA3.js","assets/pass-size-kZCubYIX.js","assets/result-BCRBNVvL.js","assets/round-CqefYVAP.js","assets/round-DS14fZ4V.css","assets/scores-CYUDgk3z.js","assets/time-D813AEaA.js","badge.png","content/auto.f891042f6a.json","content/motor.79a3892ae4.json","content/scooter.bd602479e0.json","icon-192.png","icon-512.png","icon-apple.png","icon-rond.png","icon.svg","manifest.webmanifest"]
/** The script that belongs to this version: an index.html without it is an older one from a cache on the way. */
const MAIN = 'assets/index-RaKnmWpv.js'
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
