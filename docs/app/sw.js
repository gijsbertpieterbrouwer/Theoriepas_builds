// The service worker of Theoriepas: the app works without a connection, and a new version comes in one piece. build/pwa.ts fills in the
// list of files and writes it as sw.js. src/updates.ts decides when a new version may take over.
const VERSION = '036a0176e9db'
/** Everything of this version, relative to this file. The names of assets and content hold their version. */
const FILES = ["assets/BattleEditView-C34kgvtt.css","assets/BattleEditView-D7eOp4U6.js","assets/BattlePassMaker-B_3wg93B.js","assets/BattlePassMaker-NalOp3up.css","assets/BattlePassView-C1yeBQR7.css","assets/BattlePassView-DXxtPwf0.js","assets/BattlePlayView-Bvoabl3T.css","assets/BattlePlayView-DWbqGDlq.js","assets/BattleStickView-B7d711gJ.css","assets/BattleStickView-Beq8UbGR.js","assets/BattleView-BplmIOCC.css","assets/BattleView-DgSU3P9k.js","assets/BattleWhoView-BsmJvVgP.css","assets/BattleWhoView-CbB6RzBt.js","assets/BattleWorld-DAHLzdSm.js","assets/BattleWorld-DLBxf_OW.css","assets/BeginView-C2ePjyzH.js","assets/BeginView-Dd79-9Gy.css","assets/BuySheet-BR5o004B.js","assets/BuySheet-Dj_ujXCw.css","assets/CarefulView-CsMDqATY.js","assets/CarefulView-Dmk7iHhb.css","assets/ChallengeView-BHo-KYt8.js","assets/ChallengeView-_6-F1kd7.css","assets/ClashArt-CFAVAwp9.css","assets/ClashArt-Dx4XUD_D.js","assets/ContentState-BhEc0LaV.js","assets/ContentState-Cyilcide.css","assets/CountUp-CjcC9lP3.css","assets/CountUp-DHfEfyZf.js","assets/DailyView-Cwxh787n.js","assets/DailyView-DF46v_uH.css","assets/ExamAnswersView-BHksb16O.css","assets/ExamAnswersView-D4J055WK.js","assets/ExamDesk-D12kqb7m.css","assets/ExamDesk-qnSpWw8N.js","assets/ExamResultView-C8Nelo3N.css","assets/ExamResultView-Cp4cboW_.js","assets/ExamRunView-BiLk7S6S.css","assets/ExamRunView-CfwFW_5l.js","assets/ExamStartView-Bceq_Uoa.css","assets/ExamStartView-Cd13_xUu.js","assets/ExamTopicsView-BdDWXxbQ.css","assets/ExamTopicsView-BkDYRO3j.js","assets/ExamView-BlzTkZdD.js","assets/ExamView-CvfRiD1h.css","assets/FinishParty-BrdPzcqV.js","assets/FinishParty-Do8Q5q51.css","assets/FlagIcon-CR6U6kac.css","assets/FlagIcon-CmPtpZAK.js","assets/FlagPlayView-BO99BZXj.css","assets/FlagPlayView-CtdOHs1L.js","assets/FlagScene-BL0mrcE3.css","assets/FlagScene-Bylkw3gJ.js","assets/FlagsView-3P6B99-K.js","assets/FlagsView-DvLhn22E.css","assets/FriendInvite.vue_vue_type_script_setup_true_lang-3ZUonc2-.js","assets/FriendView-CUpP8Dbd.css","assets/FriendView-DIw5HGvt.js","assets/FriendsView-Ce10Gu54.css","assets/FriendsView-DKDOQJPV.js","assets/GameFoot-DHPiCEBI.js","assets/GameFoot-DN4tuCUs.css","assets/GameHud-BiAEYRjh.js","assets/GameHud-D8sKMsfT.css","assets/JunctionPlay-46wGLDMf.css","assets/JunctionPlay-DRQdXD7Y.js","assets/LearnView-BLqt2hR0.css","assets/LearnView-BjgtjQRN.js","assets/LessonPicture-0VltfG7n.js","assets/LessonPicture-Bz4DkCxw.css","assets/LessonView-BktYAQpu.css","assets/LessonView-QG7N21F-.js","assets/LevelMark-B2PrYYCg.js","assets/LevelMark-L4phWJ3A.css","assets/LevelUp-BdXNmAau.js","assets/LevelUp-BiafwlAF.css","assets/LongView-D3q5ldJc.css","assets/LongView-FTdYdybH.js","assets/MakeGood-BjyMbOfZ.js","assets/MakeGood-D9y4BzYw.css","assets/MessageCard-D8aROk_0.js","assets/MessageCard-DpM69faV.css","assets/MistakeCard-6U9e4iZc.js","assets/MistakeCard-C4SZv5U8.css","assets/ModeIntro-BRRUj4Ss.css","assets/ModeIntro-BuWQViTu.js","assets/NumbersView-BdqQ8Kzl.css","assets/NumbersView-VHwUsIST.js","assets/OutcomeView-CFfs_gLQ.js","assets/OutcomeView-DmeDCShL.css","assets/PageHero-BzkibK-z.css","assets/PageHero-CN0sKdMV.js","assets/PageRules-BTVjX5Pp.css","assets/PageRules-DiA0-BDr.js","assets/PaidView-CvEO-Yby.js","assets/PaidView-U-Z5OZo4.css","assets/PassFormView-H6xvP2EX.css","assets/PassFormView-HJWdeGVu.js","assets/PassView-B0SXZm-v.css","assets/PassView-CvI9f_i0.js","assets/PayView-CbsDNHdi.css","assets/PayView-r4T_VQHt.js","assets/PlayView-BsQpPFKk.css","assets/PlayView-CwP3Fkmf.js","assets/PracticeBlock-DclpxHVo.css","assets/PracticeBlock-pIcU2-qM.js","assets/PriorityView-1uKhP6AC.css","assets/PriorityView-BCJvj9Kx.js","assets/QuestionCard-BWH8DA4x.js","assets/QuestionCard-DB9Cl9N8.css","assets/QuestionClock-Bm_bXaWA.js","assets/QuestionClock-CiPzvMgx.css","assets/QuestionRun-CNLpib5a.js","assets/QuestionRun-Cw15mYf3.css","assets/RideView-D2UUIPJT.js","assets/RideView-jBXm_VaS.css","assets/RoadMap-DHRo3AjY.js","assets/RoadMap-ncQyvrJV.css","assets/RoadTrack-DeQrfA4x.css","assets/RoadTrack-mjW89jQe.js","assets/RoadView-BFGC8rcS.css","assets/RoadView-BjuHM4RP.js","assets/RuleTag.vue_vue_type_script_setup_true_lang-CU3bUfAF.js","assets/ShareButton-BXdWltNT.css","assets/ShareButton-DuZDBkcG.js","assets/SignList-DkljZSSH.js","assets/SignList-IDklMfN4.css","assets/SignsView-CpNr4HBw.js","assets/SignsView-J2-ET_o-.css","assets/SixtyView-Cg6Rt-l8.js","assets/SixtyView-DiFFHWKn.css","assets/StepHead-DTZdRiFw.js","assets/StepHead-DrzQrrnQ.css","assets/StickerTools-CEEP34CX.js","assets/StickerTools-CuEPQSjJ.css","assets/StreakView-8VQSBi46.js","assets/StreakView-DSq7dy4x.css","assets/StrengthBar-Bn7yVdjj.js","assets/StrengthBar-OrmAVe7E.css","assets/StudioView-DMNBMFCV.css","assets/StudioView-DiLrrJtG.js","assets/StyleView-RjfvDPnC.js","assets/StyleView-aHUScQm5.css","assets/SurvivalView-B4SaBbx5.css","assets/SurvivalView-Db5G3k3u.js","assets/TextCard-7OAHM9RD.js","assets/TextCard-Dnm7LCk4.css","assets/TheoryView-CHBtvdY7.css","assets/TheoryView-ChwZLedF.js","assets/TimeBar-CVOj-t4d.js","assets/TimeBar-CmoMAbXT.css","assets/TopicView-BgECvVdW.js","assets/TopicView-qr42gUzA.css","assets/TrophyCase-CBGxYJo4.js","assets/TrophyCase-DDXliQJm.css","assets/VehicleIcon-C4eaWNa6.js","assets/VehicleIcon-CPy902nj.css","assets/WalletCard-BA5i2RSH.js","assets/WalletCard-BJUS3dWG.css","assets/burst-B9RIF7ux.js","assets/choice-D3Ufyb-O.js","assets/clock-BkegIbRL.js","assets/decorate-B-cdHXff.css","assets/decorate-CTgAE9O9.js","assets/flags-B91nF2la.js","assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2","assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2","assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2","assets/geist-latin-wght-normal-BgDaEnEv.woff2","assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2","assets/index-BCeA-JsH.css","assets/index-CWafTCMP.js","assets/invite-picture-CI_2vtsP.js","assets/lesson-scenes-DRsCb1lw.js","assets/party-DMR2egVs.css","assets/party-DRV7ipTA.js","assets/pass-3d-rTGA_YAy.js","assets/pass-size-kZCubYIX.js","assets/result-D3U9Hgjm.js","assets/round-Dslf0r7B.js","assets/round-T_dlWQHp.css","assets/scene-kit-BdYYJf3U.js","assets/scores-CYUDgk3z.js","assets/swipe-4yslzjke.js","assets/swipe-m-fV8ak3.css","assets/time-D813AEaA.js","badge.png","content/auto.8d52e24a67.json","content/motor.2791a83d31.json","content/scooter.7334b729d0.json","icon-192.png","icon-512.png","icon-apple.png","icon-rond.png","icon.svg","manifest.webmanifest"]
/** The script that belongs to this version: an index.html without it is an older one from a cache on the way. */
const MAIN = 'assets/index-CWafTCMP.js'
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
