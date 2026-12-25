// The service worker of Theoriepas: the app works without a connection, and a new version comes in one piece. build/pwa.ts fills in the
// list of files and writes it as sw.js. src/updates.ts decides when a new version may take over.
const VERSION = '5aa5b7ae1a49'
/** Everything of this version, relative to this file. The names of assets and content hold their version. */
const FILES = ["assets/BattleEditView-B-F7KHnV.js","assets/BattleEditView-BKlnQs9A.css","assets/BattlePassMaker-BWl1YVly.js","assets/BattlePassMaker-Dmus4veH.css","assets/BattlePassView-CRZqNR1y.css","assets/BattlePassView-iJ-4NgpS.js","assets/BattlePlayView-BDcSrAMo.css","assets/BattlePlayView-CAKycLhO.js","assets/BattleStickView-Cg4OTqBl.css","assets/BattleStickView-D7dxeY2R.js","assets/BattleView-0S_IY-I7.css","assets/BattleView-nU7F4_8F.js","assets/BattleWhoView-2Btr8vGW.js","assets/BattleWhoView-sh4FBRh3.css","assets/BattleWorld-DLBxf_OW.css","assets/BattleWorld-DTYMaBoV.js","assets/BeginView-Cm_EI-r2.js","assets/BeginView-Dd79-9Gy.css","assets/CarefulView-B4sDsu1y.css","assets/CarefulView-CjWa655f.js","assets/ChallengeView-BKrbDwAx.css","assets/ChallengeView-Cu2nJOyr.js","assets/ClashArt-CFAVAwp9.css","assets/ClashArt-DU_q-LNS.js","assets/ConfettiBurst-C80Zy12d.css","assets/ConfettiBurst-DJWT2AYK.js","assets/CountUp-CjcC9lP3.css","assets/CountUp-DT0RWi1p.js","assets/DailyView-Bbzcx4_K.css","assets/DailyView-Cg3Twvxz.js","assets/ExamAnswersView-BHksb16O.css","assets/ExamAnswersView-rq2GmTKu.js","assets/ExamDesk-6CSKnYLv.js","assets/ExamDesk-D12kqb7m.css","assets/ExamResultView-C8Nelo3N.css","assets/ExamResultView-slQawy4z.js","assets/ExamRunView-BiLk7S6S.css","assets/ExamRunView-DaAJrBfx.js","assets/ExamStartView-Bceq_Uoa.css","assets/ExamStartView-NkpmsAOE.js","assets/ExamTopicsView-BdDWXxbQ.css","assets/ExamTopicsView-DgjhC-pW.js","assets/ExamView-BAfkv9na.js","assets/ExamView-C84_DQrD.css","assets/FinishParty-BPECkkDP.js","assets/FinishParty-Do8Q5q51.css","assets/FriendView-DHpQR90w.js","assets/FriendView-MteupaHO.css","assets/FriendsView-Ce10Gu54.css","assets/FriendsView-v0_H_jL-.js","assets/GameFoot-CsOdigZo.js","assets/GameFoot-DN4tuCUs.css","assets/GameHud-BKaOrTvS.js","assets/GameHud-D8sKMsfT.css","assets/LearnView-C3SfQo5q.css","assets/LearnView-DTQhPh7s.js","assets/LessonView-B65qxdLB.js","assets/LessonView-D1hUevgn.css","assets/LevelMark-B6QcLQW1.js","assets/LevelMark-L4phWJ3A.css","assets/LevelUp-7l5Xxj9j.js","assets/LevelUp-BiafwlAF.css","assets/LongView-CNdhVv16.js","assets/LongView-D3q5ldJc.css","assets/MakeGood-B_BSAYt_.js","assets/MakeGood-D9y4BzYw.css","assets/MessageCard-CA7-pPL5.js","assets/MessageCard-DpM69faV.css","assets/MistakeCard-C4SZv5U8.css","assets/MistakeCard-DX9AIvb7.js","assets/ModeIntro-DSiXhz85.js","assets/ModeIntro-mCXzRmPC.css","assets/NumbersView-BGLtoXbi.js","assets/NumbersView-D2HxYOrh.css","assets/OutcomeView-DmeDCShL.css","assets/OutcomeView-bGuAdhzq.js","assets/PageHero-BzkibK-z.css","assets/PageHero-DlMUGWxL.js","assets/PageRules-BTVjX5Pp.css","assets/PageRules-BnXGuyLK.js","assets/PaidView-D6zGOMOY.js","assets/PaidView-U-Z5OZo4.css","assets/PassFormView-DzlPqrpM.js","assets/PassFormView-H6xvP2EX.css","assets/PassView-ChuQzMya.css","assets/PassView-DgG5NfOR.js","assets/PayView-CbsDNHdi.css","assets/PayView-CfdxTbHk.js","assets/PlayView-BsQpPFKk.css","assets/PlayView-C1o-4DmM.js","assets/PracticeBlock-DclpxHVo.css","assets/PracticeBlock-yipjlurT.js","assets/PriorityView-D6uzlaUE.css","assets/PriorityView-guzxdsBd.js","assets/QuestionClock-CiPzvMgx.css","assets/QuestionClock-DiEy1Gw7.js","assets/QuestionRun-D3CUbuCs.css","assets/QuestionRun-uebcRtnR.js","assets/RoadTrack-DD0x6dc5.js","assets/RoadTrack-DeQrfA4x.css","assets/RuleTag.vue_vue_type_script_setup_true_lang-DGR1XOR4.js","assets/ShareButton-BXdWltNT.css","assets/ShareButton-CVQ1J5si.js","assets/SignList-DHcDWW8S.js","assets/SignList-IDklMfN4.css","assets/SignsView-CPIzT56B.css","assets/SignsView-CsaEJe-Y.js","assets/SixtyView-D88pGI80.css","assets/SixtyView-ba72b05l.js","assets/StickerTools-4HXq6qZr.js","assets/StickerTools-ZGaiLNkc.css","assets/StrengthBar-MODe5nwt.js","assets/StrengthBar-OrmAVe7E.css","assets/StudioView-BehAJygg.js","assets/StudioView-EBr3LsSt.css","assets/StyleView-BcSJQpu0.js","assets/StyleView-aHUScQm5.css","assets/SurvivalView-Bz-mOYvo.js","assets/SurvivalView-C4l38j9t.css","assets/TextCard-3WbPKhi6.js","assets/TextCard-Dnm7LCk4.css","assets/TheoryView-DQCWHziJ.css","assets/TheoryView-LfZBg1WT.js","assets/ThickText.vue_vue_type_script_setup_true_lang-B3X9GZ9x.js","assets/TimeBar-CmoMAbXT.css","assets/TimeBar-DLOWUcWu.js","assets/TopicView-BTNp2xqR.js","assets/TopicView-D2VxVJl4.css","assets/TrophyCase-Cd_j3CI4.css","assets/TrophyCase-CpKe1JVo.js","assets/VehicleIcon-CPy902nj.css","assets/VehicleIcon-Ps5WxG-I.js","assets/WalletCard-BJUS3dWG.css","assets/WalletCard-CisWsEmd.js","assets/choice-CESy4pdI.js","assets/clock-D7SaE9Or.js","assets/decorate-ZugHGhZa.js","assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2","assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2","assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2","assets/geist-latin-wght-normal-BgDaEnEv.woff2","assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2","assets/index-BOAa7mgn.css","assets/index-C19wlwvb.js","assets/invite-picture-YvD2A9Sn.js","assets/lesson-scenes-954-x_L4.js","assets/party-DMR2egVs.css","assets/party-Db6MkAis.js","assets/pass-3d-2E-UD5uf.js","assets/pass-size-kZCubYIX.js","assets/result-Br9Bua0Y.js","assets/round-B4rwYovX.js","assets/round-CKJ_af41.css","assets/scores-CYUDgk3z.js","assets/swipe-CwtprCkg.js","assets/swipe-R37MNWDZ.css","assets/time-D813AEaA.js","badge.png","content/auto.f891042f6a.json","content/motor.79a3892ae4.json","content/scooter.bd602479e0.json","icon-192.png","icon-512.png","icon-apple.png","icon-rond.png","icon.svg","manifest.webmanifest"]
/** The script that belongs to this version: an index.html without it is an older one from a cache on the way. */
const MAIN = 'assets/index-C19wlwvb.js'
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
