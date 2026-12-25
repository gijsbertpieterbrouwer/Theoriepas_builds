// The service worker of Theoriepas: the app works without a connection, and a new version comes in one piece. build/pwa.ts fills in the
// list of files and writes it as sw.js. src/updates.ts decides when a new version may take over.
const VERSION = 'bb5f4c6d5df8'
/** Everything of this version, relative to this file. The names of assets and content hold their version. */
const FILES = ["assets/BattleEditView-BKlnQs9A.css","assets/BattleEditView-DmLRYZL7.js","assets/BattlePassMaker-DU7Qpdyb.css","assets/BattlePassMaker-Dbl2tNfO.js","assets/BattlePassView-CRZqNR1y.css","assets/BattlePassView-OFGG9Tf0.js","assets/BattlePlayView-BDcSrAMo.css","assets/BattlePlayView-CGp6BzKP.js","assets/BattleStickView-CTsyqIOp.js","assets/BattleStickView-Cg4OTqBl.css","assets/BattleView-0S_IY-I7.css","assets/BattleView-CBLXvS-_.js","assets/BattleWhoView-NMp_A3bH.js","assets/BattleWhoView-sh4FBRh3.css","assets/BattleWorld-CFNIUPBI.js","assets/BattleWorld-DLBxf_OW.css","assets/BeginView-Dd79-9Gy.css","assets/BeginView-Je4cjWEo.js","assets/CarefulView-B4sDsu1y.css","assets/CarefulView-CiFrpbKS.js","assets/ChallengeView-BKrbDwAx.css","assets/ChallengeView-BpGKNwLm.js","assets/ClashArt-CFAVAwp9.css","assets/ClashArt-tlTmVYUk.js","assets/ConfettiBurst-BsYa-Xpr.js","assets/ConfettiBurst-C80Zy12d.css","assets/CountUp-Ch0K9QZh.js","assets/CountUp-CjcC9lP3.css","assets/DailyView-Bbzcx4_K.css","assets/DailyView-DGVcDcaL.js","assets/ExamAnswersView-BHksb16O.css","assets/ExamAnswersView-Yu1JsT9E.js","assets/ExamDesk-D12kqb7m.css","assets/ExamDesk-Lu47wwW_.js","assets/ExamResultView-C8Nelo3N.css","assets/ExamResultView-FQ61t417.js","assets/ExamRunView-BiLk7S6S.css","assets/ExamRunView-CuBvqMA8.js","assets/ExamStartView-Bceq_Uoa.css","assets/ExamStartView-CpBubu9u.js","assets/ExamTopicsView-B5LYgqRL.js","assets/ExamTopicsView-BdDWXxbQ.css","assets/ExamView-BC-HuAJM.js","assets/ExamView-C84_DQrD.css","assets/FinishParty-C_4bNN8X.js","assets/FinishParty-Do8Q5q51.css","assets/FriendView-MteupaHO.css","assets/FriendView-W-G7jAAx.js","assets/FriendsView-Ce10Gu54.css","assets/FriendsView-xARjNmFc.js","assets/GameFoot-DN4tuCUs.css","assets/GameFoot-MWYksUFd.js","assets/GameHud-D6Z3W2eK.js","assets/GameHud-D8sKMsfT.css","assets/LearnView-C3SfQo5q.css","assets/LearnView-DDgzkRQ1.js","assets/LessonView-Ca7n1C3N.js","assets/LessonView-D1hUevgn.css","assets/LevelMark-BjxrPc_I.js","assets/LevelMark-L4phWJ3A.css","assets/LevelUp-BiafwlAF.css","assets/LevelUp-DcSrR31I.js","assets/LongView-CaUxr597.js","assets/LongView-D3q5ldJc.css","assets/MakeGood-A8eRTHAI.js","assets/MakeGood-D9y4BzYw.css","assets/MessageCard-CEPSP9hK.js","assets/MessageCard-DpM69faV.css","assets/MistakeCard-B_s46rZP.js","assets/MistakeCard-C4SZv5U8.css","assets/ModeIntro-ISJ047jq.js","assets/ModeIntro-mCXzRmPC.css","assets/NumbersView-C7EUMjl3.js","assets/NumbersView-D2HxYOrh.css","assets/OutcomeView-DWm8x7Kx.js","assets/OutcomeView-DmeDCShL.css","assets/PageHero-BzkibK-z.css","assets/PageHero-DncsiZ7_.js","assets/PageRules-BTVjX5Pp.css","assets/PageRules-uwy-YQy-.js","assets/PaidView-CRliVQBe.js","assets/PaidView-U-Z5OZo4.css","assets/PassFormView-CX8pskMg.js","assets/PassFormView-H6xvP2EX.css","assets/PassView-ChuQzMya.css","assets/PassView-Dx52gjqy.js","assets/PayView-Bdj2jZxO.js","assets/PayView-CbsDNHdi.css","assets/PlayView-BsQpPFKk.css","assets/PlayView-DTln3jz1.js","assets/PracticeBlock-C39hlTwR.js","assets/PracticeBlock-DclpxHVo.css","assets/PriorityView-Civnk_c_.js","assets/PriorityView-D6uzlaUE.css","assets/QuestionClock-ChfSOD2b.js","assets/QuestionClock-CiPzvMgx.css","assets/QuestionRun-D3CUbuCs.css","assets/QuestionRun-D48AAGDQ.js","assets/RoadTrack-DeQrfA4x.css","assets/RoadTrack-ufW8S8Id.js","assets/RuleTag.vue_vue_type_script_setup_true_lang-CqVjWHyA.js","assets/ShareButton-BXdWltNT.css","assets/ShareButton-Im3392gA.js","assets/SignList-BAs7pvVH.js","assets/SignList-IDklMfN4.css","assets/SignsView-CPIzT56B.css","assets/SignsView-DuYd1gu7.js","assets/SixtyView-BFLsdG9Y.js","assets/SixtyView-D88pGI80.css","assets/StickerTools-B5JajQZt.css","assets/StickerTools-Br6LasBi.js","assets/StrengthBar-Bk9adMaO.js","assets/StrengthBar-OrmAVe7E.css","assets/StudioView-DBeX3MVh.js","assets/StudioView-EBr3LsSt.css","assets/StyleView-Bfb9iPyx.js","assets/StyleView-aHUScQm5.css","assets/SurvivalView-C4l38j9t.css","assets/SurvivalView-DVeLNOj0.js","assets/TextCard-CKJFxnXe.js","assets/TextCard-Dnm7LCk4.css","assets/TheoryView-Cdzl9Ti6.js","assets/TheoryView-DQCWHziJ.css","assets/ThickText.vue_vue_type_script_setup_true_lang-fIfBUL2T.js","assets/TimeBar-CmoMAbXT.css","assets/TimeBar-H7SqkNKv.js","assets/TopicView-D2VxVJl4.css","assets/TopicView-tdZweLAH.js","assets/TrophyCase-Cd_j3CI4.css","assets/TrophyCase-DFZ8B3Zd.js","assets/VehicleIcon-BJc53Iph.js","assets/VehicleIcon-CPy902nj.css","assets/WalletCard-BJUS3dWG.css","assets/WalletCard-CDdVhPqJ.js","assets/choice-D_9NNWMC.js","assets/clock-Bv-otOBf.js","assets/decorate-nqnWjoqE.js","assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2","assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2","assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2","assets/geist-latin-wght-normal-BgDaEnEv.woff2","assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2","assets/index-6Vj4SsYt.js","assets/index-BOAa7mgn.css","assets/invite-picture-BUe10VY1.js","assets/lesson-scenes-CV5PpjsF.js","assets/party-DMR2egVs.css","assets/party-DZLG7kC6.js","assets/pass-3d-B0fU9Tv5.js","assets/pass-size-kZCubYIX.js","assets/result-Qwb2HeDd.js","assets/round-CKJ_af41.css","assets/round-CXWDf2kn.js","assets/scores-CYUDgk3z.js","assets/swipe-7UM8Maeg.js","assets/swipe-R37MNWDZ.css","assets/time-D813AEaA.js","badge.png","content/auto.f891042f6a.json","content/motor.79a3892ae4.json","content/scooter.bd602479e0.json","icon-192.png","icon-512.png","icon-apple.png","icon-rond.png","icon.svg","manifest.webmanifest"]
/** The script that belongs to this version: an index.html without it is an older one from a cache on the way. */
const MAIN = 'assets/index-6Vj4SsYt.js'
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
