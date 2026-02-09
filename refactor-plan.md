# 重构执行计划 — simple_content_919.js → src/

> 源文件: 7263 行
> 拆分为: 18 批次 → 18 个目标文件
> 每批: 300–500 行 (首尾两批因结构原因略有例外)

---

## 依赖拓扑总览

```
Batch 1  (utils)
  ├── Batch 2  (infrastructure)
  │     ├── Batch 3  (dom-helper-1)
  │     │     ├── Batch 4  (dom-helper-2)
  │     │     └── Batch 5  (element-handler)
  │     └── Batch 17 (fingerprint)
  ├── Batch 6  (config)
  │     └── Batch 7  (ad-model)
  │           └── Batch 8  (action-base)
  │                 ├── Batch 9  (detection)
  │                 │     └── Batch 10 (action-primitives)
  │                 │           └── Batch 11 (page-actions)
  │                 └─────────────── Batch 12 (base-agent-core)
  │                                    └── Batch 13 (base-agent-pv)
  │                                          ├── Batch 14 (landing+nav)
  │                                          │     └── Batch 15 (search+web)
  │                                          └── Batch 16 (shadow+mgid)
  └──────────────────────────────────────────────── Batch 18 (main)
```

---

## 目标文件结构

```
src/
├── core/
│   ├── utils.js                 ← Batch 1
│   └── infrastructure.js        ← Batch 2
├── dom/
│   ├── dom-helper-viewport.js   ← Batch 3
│   ├── dom-helper-interaction.js← Batch 4
│   └── element-handler.js       ← Batch 5
├── config/
│   └── config.js                ← Batch 6
├── model/
│   └── ad-model.js              ← Batch 7
├── framework/
│   └── action-base.js           ← Batch 8
├── detection/
│   └── close-btn-detection.js   ← Batch 9
├── actions/
│   ├── action-primitives.js     ← Batch 10
│   └── page-actions.js          ← Batch 11
├── agents/
│   ├── base-agent-core.js       ← Batch 12
│   ├── base-agent-pageview.js   ← Batch 13
│   ├── landing-and-nav.js       ← Batch 14
│   ├── search-and-web.js        ← Batch 15
│   └── shadow-agents.js         ← Batch 16
├── fingerprint/
│   └── fingerprint.js           ← Batch 17
└── main.js                      ← Batch 18
```

---

## Batch 1: 核心工具函数 + Random + 常量 + 几何

- **源：** 第 2–390 行 (~389 行)
- **目标：** `src/core/utils.js`
- **提取项：**
  - `se` mergeDefaults, `br` resolveValue, `Bf` #setDefaultName
  - 数据类: `ci` ActionArgs, `Rg` ScrollIntoViewArgs, `en` ClickResult, `Da` AdClickCoords
  - `Dt` AdConfig 命名空间 (Log, ESCAPE_PAGE_URLs, PAGE_LOADING_TIMEOUT)
  - `Az` gaussianPdf
  - `Lt` Random 命名空间 (random, randomInt, gauss_random, sigma_distribution_rand, choices, cumWeightChoices, shuffleArray, randomBezierMiddlePoint, randomSplineBezierPoints, randomCubicBezier)
  - `_z` binarySearch, `Fa` isVignetteUrl, `_C` truncateString
  - `WI` promiseWithTimeout, `HI` getHighEntropyUA, `kt` roundNumber
  - `Au` sleep, `Zn` randomSleep, `Ee` formatError
  - `$z` mapReplacer, `$C` mapToObjectReplacer, `qI` mapReviver
  - `Gt` Utils 命名空间 (Range, customToString)
  - `RC` euclideanDistance, `zf` ellipsis, `ss` pointDistance
  - `KI` angleBetweenPoints, `DC` rotateLineSegment180
  - `Rz` rotateLineAroundCenter, `Dz` rotateLineByAngle
- **应用重命名：**
  - `se`→`mergeDefaults`, `br`→`resolveValue`, `Bf`→`setDefaultName`
  - `ci`→`ActionArgs`, `Rg`→`ScrollIntoViewArgs`, `en`→`ClickResult`, `Da`→`AdClickCoords`
  - `Dt`→`AdConfig`, `Az`→`gaussianPdf`, `Lt`→`Random`
  - `_z`→`binarySearch`, `Fa`→`isVignetteUrl`, `_C`→`truncateString`
  - `WI`→`promiseWithTimeout`, `HI`→`getHighEntropyUA`, `kt`→`roundNumber`
  - `Au`→`sleep`, `Zn`→`randomSleep`, `Ee`→`formatError`
  - `$z`→`mapReplacer`, `$C`→`mapToObjectReplacer`, `qI`→`mapReviver`
  - `Gt`→`Utils`, `RC`→`euclideanDistance`, `zf`→`ellipsis`, `ss`→`pointDistance`
  - `KI`→`angleBetweenPoints`, `DC`→`rotateLineSegment180`
  - `Rz`→`rotateLineAroundCenter`, `Dz`→`rotateLineByAngle`
  - 局部: `Random.random` (`r`→`min`, `t`→`max`), `Random.gauss_random` (`r`→`mean`, `t`→`sigma`), `Random.sigma_distribution_rand` (`r`→`sigma`, `t`→`max`), `Random.choices` (`r`→`population`, `t`→`k`)
- **依赖：** 无 (叶节点)

---

## Batch 2: NativeBridge + Logger + MediaMuter + 格式化

- **源：** 第 391–538 行 + 第 1452–1457 行 + 第 6976–7143 行 (~321 行)
- **目标：** `src/core/infrastructure.js`
- **提取项：**
  - `FC` NativeBridge (touch, fling, screenshot, scroll, back, done, getConfig, setConfig, getGAID 等)
  - `Fz`/`pe` nativeBridge 实例, `jI` environment
  - `Dg` WaitOptions, `ce` describeElement
  - `Fg` ScrollResult, `ui` UserHabit
  - `fn` formatPoint, `bo` formatRect
  - `dz` logLevels, `SC` logCollectorInstance
  - `TC` LogCollector (getInstance, recover, getState, push, reportLog)
  - `gz` createLogEntry, `IC` BaseLogger
  - `zI` SilentLogger, `VI` ActiveLogger, `xz` createLogger
  - `GI` MediaMuter (muteWebpage)
- **应用重命名：**
  - `FC`→`NativeBridge`, `Fz`→`NativeBridge_instance`, `pe`→`nativeBridge`, `jI`→`environment`
  - `Dg`→`WaitOptions`, `ce`→`describeElement`, `Fg`→`ScrollResult`, `ui`→`UserHabit`
  - `fn`→`formatPoint`, `bo`→`formatRect`
  - `dz`→`logLevels`, `SC`→`logCollectorInstance`, `TC`→`LogCollector`
  - `gz`→`createLogEntry`, `IC`→`BaseLogger`, `zI`→`SilentLogger`, `VI`→`ActiveLogger`, `xz`→`createLogger`
  - `GI`→`MediaMuter`
  - 局部: `NativeBridge.touch` (`r`→`x`, `t`→`y`), `NativeBridge.fling` (`r`→`startX`, `t`→`startY`, `e`→`endX`, `n`→`endY`, `o`→`duration`), `LogCollector.push` (`t`→`level`, `e`→`args`, `n`→`logEntry`, `o`→`copy`)
- **依赖：** Batch 1

---

## Batch 3: DomHelper 上半部 (视口 / 查询 / 坐标)

- **源：** 第 539–990 行 (~452 行)
- **目标：** `src/dom/dom-helper-viewport.js`
- **提取项：**
  - `H` DomHelper 命名空间前半部分，包含:
    - `H.current_url` getCurrentUrl
    - `H.get_visual_viewport` getVisualViewport
    - `H.get_html_height` getHtmlHeight
    - `H.get_scroll_top` getScrollTop
    - `H.getDpr` getDevicePixelRatio
    - `H.xpathQuerySelectorAll` xpathQuerySelectorAll
    - `H.xpathQueryAll_shadowRoot` xpathQueryAllShadowRoot
    - `H.ShadowRootHelper` ShadowRootHelper
    - `H.isElementClickable` isElementClickable
    - `H.isElementOnVvp` isElementOnViewport
    - `H.elementNotCoveredAtPoint` elementNotCoveredAtPoint
    - `H.randomPointsByHeatMap` randomPointsByHeatMap
    - `H.randomElement` randomElement
    - `H.randomClickableLink` randomClickableLink
    - `H.reportElement` reportElement
    - `H.waitForFunction` waitForFunction
- **应用重命名：**
  - `H`→`DomHelper` (命名空间级别)
  - 所有 `H.xxx` 成员按 function-map.md 表中映射重命名
- **依赖：** Batch 1, Batch 2

---

## Batch 4: DomHelper 下半部 (点击 / 滚动 / 广告交互)

- **源：** 第 991–1451 行 (~461 行)
- **目标：** `src/dom/dom-helper-interaction.js`
- **提取项：**
  - `H` DomHelper 命名空间后半部分，包含:
    - `H.justScroll` justScroll
    - `H.clickElement` clickElement
    - `H.clickElementByApi` clickElementByApi
    - `H.getAnchorInsElement` getAnchorInsElement
    - `H.closeAnchor` closeAnchor
    - `H.ClickSearchAdIframe` clickSearchAdIframe
    - `H.clickAdElementWithoutIframe` clickAdWithoutIframe
    - `H.waitForLoading` waitForLoading
    - `H.screenshot` screenshot
    - `H.discoverPageAds` discoverPageAds
    - `H.addBackCallback` addBackCallback
- **应用重命名：**
  - `H`→`DomHelper` (续)
  - `H.ClickSearchAdIframe`→`clickSearchAdIframe`
  - `H.clickAdElementWithoutIframe`→`clickAdWithoutIframe`
- **依赖：** Batch 3 (同一命名空间拆分，需先有 Part 1)

---

## Batch 5: ElementHandler + DOM 工具函数

- **源：** 第 1458–1854 行 (~397 行)
- **目标：** `src/dom/element-handler.js`
- **提取项：**
  - `Jn` ElementHandler 命名空间
    - `Jn.ShadowRootElementHandler` ShadowRootElementHandler (scroll 方法)
  - DOM 工具函数:
    - `ZI` clipRectToDocument, `Oz` clipRectsToDocument
    - `Lz` calculateFlingAngle
    - `XI` isSiblingOrChild, `YI` isRelatedElement
    - `Pz` distanceToViewport, `Mz` isElementHidden
    - `Bz` ancestorIterator
- **应用重命名：**
  - `Jn`→`ElementHandler`
  - `ZI`→`clipRectToDocument`, `Oz`→`clipRectsToDocument`
  - `Lz`→`calculateFlingAngle`, `XI`→`isSiblingOrChild`
  - `YI`→`isRelatedElement`, `Pz`→`distanceToViewport`
  - `Mz`→`isElementHidden`, `Bz`→`ancestorIterator`
- **依赖：** Batch 2, Batch 3

---

## Batch 6: 配置 + ActionLevel + 事件类型

- **源：** 第 1855–1956 行 + 第 1957–2136 行 + 第 2595–2723 行 (~412 行)
- **目标：** `src/config/config.js`
- **提取项：**
  - Agent 参数类: `vr` AgentArgs, `is` LandingPageArgs, `_u` BackPageArgs, `Og` BackToSiteArgs
  - `Fe` ActionLevel 命名空间:
    - `Fe.ActionLevel` 枚举 (ZERO, LOW, MIDDLE, HIGH, EXTREMELY_HIGH)
    - `Fe.OfferContentType` 枚举 (GAME, NEWS, ZERO)
    - `Fe.getLevelSigmaValue` 方法
  - `yt` Config 命名空间:
    - `yt.Setting` (fromString, 序列化/反序列化配置)
    - `yt.AdFormat` 枚举 (INTERSTITIAL, FLOATING, REWARD, SWIPER_UP_TOASTER 等)
    - `yt.OfferType` 枚举 (WEB_ADX, WEB_ADSENSE, WEB_TABOOLA, WEB_MGID, SEARCH_* 等)
    - `yt.LifeCycleFunc`, `yt.isAnchorAd`, `yt.isStaticAd`, `yt.isLazyAd`, `yt.isSearchOffer`, `yt.isWithoutIframeAd`
  - `fe` Event 命名空间 (AdxEvent, NextAgentCancel)
  - `kr` TrackingEvent 命名空间 (PVEvent, UVEvent, ImpressionEvent, ImpressionFailedEvent, ImpressionFeedEvent, ImpressionFeedFailedEvent, ClickEvent)
- **应用重命名：**
  - `vr`→`AgentArgs`, `is`→`LandingPageArgs`, `_u`→`BackPageArgs`, `Og`→`BackToSiteArgs`
  - `Fe`→`ActionLevel`, `yt`→`Config`
  - `fe`→`Event`, `kr`→`TrackingEvent`
- **依赖：** Batch 1 (Random, Utils 用于 Setting 解析)

---

## Batch 7: 广告数据模型

- **源：** 第 2137–2594 行 (~458 行)
- **目标：** `src/model/ad-model.js`
- **提取项：**
  - `je` AdModel 命名空间:
    - `je.Locator` (by, value, merge 方法)
    - `je.Ad` (name, ctr, format, element, locator, close_locator, container_locator 等)
    - `je.GoogleAd` extends Ad
    - `je.SearchCommonAd` extends Ad (click_locator)
    - `je.AfdAd` extends Ad
    - `je.AdSenseAd` extends Ad
    - `je.TaboolaAd` extends Ad
    - `je.MgidAd` extends Ad (expand_locator, toaster_children_locator, expand_rate)
    - `je.PageView` (pv, url, ads Map, locator, trigger, early_click, set_elements)
- **应用重命名：**
  - `je`→`AdModel`
  - 所有子类名保持: `Locator`, `Ad`, `GoogleAd`, `SearchCommonAd`, `AfdAd`, `AdSenseAd`, `TaboolaAd`, `MgidAd`, `PageView`
- **依赖：** Batch 6 (Config.AdFormat, Config.OfferType)

---

## Batch 8: 异常体系 + Action 基类 + Analytics + 广告点击 Action

- **源：** 第 2724–3111 行 (~388 行)
- **目标：** `src/framework/action-base.js`
- **提取项：**
  - 异常类:
    - `_o` ErrorCollection, `pi` SuppressedException
    - `He` OutSiteJumpException, `as` InSiteJumpException, `$o` ClickCancelException
    - `Lg` ExceptionArgs, `wo` BaseException, `JI` #setDefaultMsg
    - `OC` TimeoutExceptionArgs, `Cn` TimeoutException
    - `fc` CoveredByVignetteException, `rn` NoSuchElementException
    - `Pn` VignetteCloseException, `Rs` RewardCloseException
    - `Pg` WaitingException, `hc` GuardException
    - `$u` TerminateException, `dc` SearchClickFailException
  - Action 基类:
    - `ve` BaseAction (__call, call, thenDo, reset)
    - `Vf` WaitableActionArgs, `mi` WaitableAction
    - `PC` ThenAction, `ut` ActionChain
  - `Qn` Analytics (sandEvent → sendEvent)
  - 广告点击 Action:
    - `Mg` ClickAdIframeAction
    - `Bg` ClickPlainAdAction
    - `Gf` ClickShadowRootAdAction
- **应用重命名：**
  - `_o`→`ErrorCollection`, `pi`→`SuppressedException`, `He`→`OutSiteJumpException`
  - `as`→`InSiteJumpException`, `$o`→`ClickCancelException`
  - `Lg`→`ExceptionArgs`, `wo`→`BaseException`, `JI`→`setDefaultMsg`
  - `Cn`→`TimeoutException`, `fc`→`CoveredByVignetteException`, `rn`→`NoSuchElementException`
  - `Pn`→`VignetteCloseException`, `Rs`→`RewardCloseException`
  - `hc`→`GuardException`, `$u`→`TerminateException`, `dc`→`SearchClickFailException`
  - `ve`→`BaseAction`, `Vf`→`WaitableActionArgs`, `mi`→`WaitableAction`
  - `PC`→`ThenAction`, `ut`→`ActionChain`
  - `Qn`→`Analytics` (内部 `sandEvent`→`sendEvent`)
  - `Mg`→`ClickAdIframeAction`, `Bg`→`ClickPlainAdAction`, `Gf`→`ClickShadowRootAdAction`
- **依赖：** Batch 2 (NativeBridge, Logger), Batch 6 (Event), Batch 7 (AdModel)

---

## Batch 9: 关闭按钮检测 (CV/ML) + CloseVignette/Reward Action

- **源：** 第 3112–3333 行 + 第 3593–3611 行 + 第 3612–3731 行 (~361 行)
- **目标：** `src/detection/close-btn-detection.js`
- **提取项：**
  - OpenCV 工具:
    - `QI` templateMatchCV, `zz` pyramidScale
    - `tk` multiScaleTemplateMatch, `ek` cropTopThird
    - `rk` matchTwoImages, `Uf` edgeDetect
  - 图片/模板工具:
    - `az` imageIdPrefix, `PI` templatesLoaded
    - `r9` appendImageToDom, `n9` loadCloseBtnTemplates
    - `o9` validateCloseBtnPosition, `s9` drawImageOnCanvas
  - ML 检测:
    - `MI` detectCloseBtnWithTF (TensorFlow.js 模型推理)
    - `lz` detectCloseBtnWithCV (OpenCV 模板匹配)
  - 辅助:
    - `i9` isPointInCorner, `a9` getUserAgentModel
    - `l9` waitForOpenCV, `cz` waitForTFModel
  - 关闭 Action:
    - `Iu` CloseVignetteAction (组合 TF + CV 检测 → 点击关闭)
    - `cC` CloseRewardAdAction
- **应用重命名：**
  - `QI`→`templateMatchCV`, `zz`→`pyramidScale`, `tk`→`multiScaleTemplateMatch`
  - `ek`→`cropTopThird`, `rk`→`matchTwoImages`, `Uf`→`edgeDetect`
  - `az`→`imageIdPrefix`, `PI`→`templatesLoaded`
  - `r9`→`appendImageToDom`, `n9`→`loadCloseBtnTemplates`
  - `o9`→`validateCloseBtnPosition`, `s9`→`drawImageOnCanvas`
  - `MI`→`detectCloseBtnWithTF`, `lz`→`detectCloseBtnWithCV`
  - `i9`→`isPointInCorner`, `a9`→`getUserAgentModel`
  - `l9`→`waitForOpenCV`, `cz`→`waitForTFModel`
  - `Iu`→`CloseVignetteAction`, `cC`→`CloseRewardAdAction`
  - 局部: `CloseVignetteAction.call` (`e`→`screenshotData`, `n`→`closeBtnPoint`)
- **依赖：** Batch 2 (NativeBridge, describeElement), Batch 8 (BaseAction)

---

## Batch 10: Action 原语 (循环/等待/滑动/点击/导航)

- **源：** 第 3334–3592 行 + 第 3732–3918 行 (~446 行)
- **目标：** `src/actions/action-primitives.js`
- **提取项：**
  - Wait/Until 系列:
    - `sC` UntilAction, `Ea` WaitUntilAction
    - `Ng` DoUntilAction, `Ff` ScrollFindAction
    - `ts` WaitForUrlChangeAction
  - 控制流:
    - `xr` SuppressAction, `Jt` SleepAction (`BI` SleepActionArgs)
    - `Tu` RepeatAction, `Eg` ThrowAction
    - `Ce` EmitEventAction, `ir` HibernateAction
    - `ge` ThrowExceptionAction, `xt` NoopAction
    - `iC` GuardAction
  - 输出:
    - `lt` LogAction, `aC` ScreenshotAction
  - 交互:
    - `Fn` WaitForConditionAction, `ho` ClickElementAction
  - 导航:
    - `es` ScrollIntoViewAction, `pc` GotoUrlAction, `Aa` BackAction
  - 滑动:
    - `go` RandomSwipeAction, `Ag` ShadowRootRandomSwipe
    - `uC` RandomClickAction
- **应用重命名：**
  - `sC`→`UntilAction`, `Ea`→`WaitUntilAction`, `Ng`→`DoUntilAction`
  - `Ff`→`ScrollFindAction`, `ts`→`WaitForUrlChangeAction`
  - `xr`→`SuppressAction`, `BI`→`SleepActionArgs`, `Jt`→`SleepAction`
  - `Tu`→`RepeatAction`, `Eg`→`ThrowAction`, `Ce`→`EmitEventAction`
  - `ir`→`HibernateAction`, `ge`→`ThrowExceptionAction`, `xt`→`NoopAction`
  - `iC`→`GuardAction`, `lt`→`LogAction`, `aC`→`ScreenshotAction`
  - `Fn`→`WaitForConditionAction`, `ho`→`ClickElementAction`
  - `es`→`ScrollIntoViewAction`, `pc`→`GotoUrlAction`, `Aa`→`BackAction`
  - `go`→`RandomSwipeAction`, `Ag`→`ShadowRootRandomSwipe`, `uC`→`RandomClickAction`
  - 局部: `RandomSwipeAction.*` 全部映射, `ShadowRootRandomSwipe.constructor` 全部映射
- **依赖：** Batch 8 (BaseAction), Batch 9 (detection 相关)

---

## Batch 11: 页面操作 Action (锚定/Cookie/查找/搜索点击)

- **源：** 第 3919–4213 行 + 第 5519–5578 行 (~355 行)
- **目标：** `src/actions/page-actions.js`
- **提取项：**
  - 广告关闭:
    - `Of` CloseAnchorAction, `pC` CloseAnchorShadowRoot
  - Cookie 处理:
    - `ku` CookiePolicyAction (EEA 国家代码, Funding Choices 同意框)
  - 工具:
    - `uz` loadImageFromBase64, `Nu` CallFunctionAction
  - 元素查找:
    - `Eo` FindElementsAction, `_a` FindInShadowRootAction, `ai` FindAllOfAction
  - 搜索广告点击:
    - `dC` ClickSearchAdIframeAction, `gC` ClickPlainSearchAdAction
- **应用重命名：**
  - `Of`→`CloseAnchorAction`, `pC`→`CloseAnchorShadowRoot`
  - `ku`→`CookiePolicyAction`, `uz`→`loadImageFromBase64`, `Nu`→`CallFunctionAction`
  - `Eo`→`FindElementsAction`, `_a`→`FindInShadowRootAction`, `ai`→`FindAllOfAction`
  - `dC`→`ClickSearchAdIframeAction`, `gC`→`ClickPlainSearchAdAction`
  - 局部: `CookiePolicyAction.call` 全部映射, `CookiePolicyAction.closeLandingPageCookiePolicy` 全部映射, `CloseAnchorAction.call` 全部映射, `FindElementsAction.until` (`e`→`exception`)
- **依赖：** Batch 8 (BaseAction, 异常), Batch 10 (WaitUntilAction, SuppressAction 等)

---

## Batch 12: BaseAgent 核心 (构造 → 广告点击)

- **源：** 第 4214–4700 行 (~487 行)
- **目标：** `src/agents/base-agent-core.js`
- **提取项：**
  - `Lf` intervalTimerId 全局变量
  - `tn` BaseAgent (前半):
    - `constructor`, `collect_ads`, `parseSetting`, `exe`
    - `find_page_ads_action`, `view_page_action`
    - `showTopElementOnScreen`, `handleUnexpectedVignette`
    - `scrollElementIntoView`, `triggerElement`
    - `randomInSiteJump`, `isVignetteAd`
    - `in_site_jump_action`, `vignette_ad_action`
    - `swipe_ssp_page_action`, `click_ad_action`
- **应用重命名：**
  - `Lf`→`intervalTimerId`, `tn`→`BaseAgent`
  - 局部: `BaseAgent.constructor` (`t`→`configString`, `e`→`args`), `BaseAgent.parseSetting` 全部映射, `BaseAgent.exe` 全部映射, `BaseAgent.find_page_ads_action` 全部映射, `BaseAgent.view_page_action` 全部映射, `BaseAgent.handleUnexpectedVignette` 全部映射, `BaseAgent.randomInSiteJump` 全部映射, `BaseAgent.click_ad_action` 全部映射
- **依赖：** Batch 1–11 (所有基础设施)

---

## Batch 13: BaseAgent 页面视图 (广告逻辑 → 生命周期)

- **源：** 第 4701–5180 行 (~480 行)
- **目标：** `src/agents/base-agent-pageview.js`
- **提取项：**
  - `tn` BaseAgent (后半):
    - `click_page_ad_action`, `close_anchor_action`
    - `click_page_ad_lazy_action`, `impressionLazyAd`
    - `page_ad_action`, `reward_ad_action`
    - `closeFloatingAd`, `should_click_page_ad`
    - `urlChange`, `match_page_config`
    - `early_click_action`, `page_view_start_action`
    - `discoverNewAds`, `page_view_action`
    - `page_view_end_action`, `genChain`
    - `onRecover`, `onDestroy`, `done`, `once`
- **应用重命名：**
  - 局部: `BaseAgent.should_click_page_ad` (`t`→`ad`, `e`→`adIndex`, `n`→`ctr`, `o`→`shouldClick`, `s`→`pvFactor`, `i`→`indexFactor`, `a`→`supplementRate`), `BaseAgent.onDestroy` 全部映射, `BaseAgent.done` 全部映射
- **依赖：** Batch 12 (BaseAgent 前半)

---

## Batch 14: LandingPage + 导航 Agent

- **源：** 第 5181–5518 行 (~338 行)
- **目标：** `src/agents/landing-and-nav.js`
- **提取项：**
  - `Pf` LandingPageAgent (headAction, middleActions, tailActions, updateTimes, genAdPvCount, randomClick, linkClick, genChain)
  - `mC` BackToSiteAgent
  - `fC` BackPageAgent
  - `hC` ErrorPageAgent
- **应用重命名：**
  - `Pf`→`LandingPageAgent`, `mC`→`BackToSiteAgent`, `fC`→`BackPageAgent`, `hC`→`ErrorPageAgent`
  - 局部: `LandingPageAgent.constructor` (`e`→`configString`, `n`→`args`, `o`→`isFirstTime`), `LandingPageAgent.genChain` (`e`→`currentTimes`, `n`→`actions`), `LandingPageAgent.middleActions` (`e`→`maxTimes`, `n`→`currentTimes`), `LandingPageAgent.tailActions` (`e`→`maxTimes`, `n`→`currentTimes`, `o`→`actions`), `LandingPageAgent.genAdPvCount` (`e`→`pvRange`, `n`→`remainingWeight`, `o`→`weights`, `s`→`picked`)
- **依赖：** Batch 13 (BaseAgent 完整)

---

## Batch 15: Search + Web 广告网络 Agent + TestAgent

- **源：** 第 5579–5936 行 (~358 行)
- **目标：** `src/agents/search-and-web.js`
- **提取项：**
  - `li` SearchBaseAgent (collect_ads, genChain, page_view_action, page_view_end_action, click_ad_action, click_page_ad_action, should_click_page_ad, page_ad_action, find_page_ads_action, isFeed)
  - `xC` SearchLandingPageAgent (tailActions, randomClick, linkClick)
  - `_g` SearchAfdAgent (collect_ads → AfdAd)
  - `yC` WebAdSenseAgent (collect_ads → AdSenseAd)
  - `bC` WebTaboolaAgent (collect_ads → TaboolaAd, discoverNewAds noop)
  - `wC` TestAgent (testMgidAdFind, testScroll, testHold)
- **应用重命名：**
  - `li`→`SearchBaseAgent`, `xC`→`SearchLandingPageAgent`, `_g`→`SearchAfdAgent`
  - `yC`→`WebAdSenseAgent`, `bC`→`WebTaboolaAgent`, `wC`→`TestAgent`
  - 局部: `SearchBaseAgent.click_ad_action` (`t`→`ad`, `e`→`pageView`, `n`→`actionName`, `o`→`isFeed`, `s`→`isWithoutIframe`)
- **依赖：** Batch 13 (BaseAgent), Batch 14 (LandingPageAgent — xC extends Pf)

---

## Batch 16: Shadow DOM Agent 体系 (ContainerStatus + ShadowRoot + MGID)

- **源：** 第 5937–6453 行 (~517 行，略超上限)
- **目标：** `src/agents/shadow-agents.js`
- **提取项：**
  - `$a` ContainerStatus (calculate, getContainerTop, getContainerBoundingBox)
  - `CC` ShadowRootBaseAgent:
    - should_click_page_ad, should_click_real_ad
    - swiper_up_toaster_action (展开/关闭 Toaster, 点击 Toaster 广告)
    - click_ad_action (Shadow DOM 版本)
    - closeFloatingAd (Shadow DOM 版本)
  - `vC` WebMgidAgent:
    - collect_ads (→ MgidAd)
    - #t getAdLocator (私有), #e hasShadowRoot (私有)
    - find_page_ads_action (MGID 版本)
    - click_page_ad_lazy_action (Toaster/NextUp 检测)
    - isVignetteAd (#passage-ads 检测)
    - vignette_ad_action (MGID 版本)
    - close_anchor_action → CloseAnchorShadowRoot
    - closeMgidVignetteAd
- **应用重命名：**
  - `$a`→`ContainerStatus`, `CC`→`ShadowRootBaseAgent`, `vC`→`WebMgidAgent`
  - 局部: `ContainerStatus.calculate` (`t`→`ad`, `e`→`elements`, `n`→`element`, `o`→`parseFloat_helper`, `s`→`container`, `i`→`status`, `a`→`padding`, `l`→`height`)
- **依赖：** Batch 12–15 (所有 Agent 基类)

---

## Batch 17: 设备指纹收集

- **源：** 第 6523–6975 行 (~453 行)
- **目标：** `src/fingerprint/fingerprint.js`
- **提取项：**
  - `On` tryCatch (通用 try-catch 包装器)
  - `u9` getFullHighEntropyUA
  - `hz` collectDeviceFingerprint (聚合所有指纹)
  - `p9` collectBasicFingerprint (硬件/屏幕/网络/存储)
  - `m9` getWebGPUInfo (GPU adapter, limits, features)
  - `f9` getWebGLInfo (WebGL 参数全集)
  - `fz` getWebGLVersionInfo (WebGL 版本 + unmasked renderer)
  - `h9` getMaxAnisotropy
  - `d9` getUnmaskedRendererInfo
  - `g9` getWebGL2FunctionStatus (WebGL2 函数支持检测)
  - `x9` collectMatchMediaInfo (媒体查询 + 存储配额)
  - `y9` getShaderPrecision
- **应用重命名：**
  - `On`→`tryCatch`, `u9`→`getFullHighEntropyUA`, `hz`→`collectDeviceFingerprint`
  - `p9`→`collectBasicFingerprint`, `m9`→`getWebGPUInfo`, `f9`→`getWebGLInfo`
  - `fz`→`getWebGLVersionInfo`, `h9`→`getMaxAnisotropy`, `d9`→`getUnmaskedRendererInfo`
  - `g9`→`getWebGL2FunctionStatus`, `x9`→`collectMatchMediaInfo`, `y9`→`getShaderPrecision`
  - 局部: `collectBasicFingerprint` (`r`→`performance`, `t`→`connection`)
- **依赖：** Batch 2 (NativeBridge.getGAID)

---

## Batch 18: Agent 注册表 + 启动入口

- **源：** 第 6454–6522 行 + 第 7144–7263 行 (~189 行，入口文件偏小)
- **目标：** `src/main.js`
- **提取项：**
  - `pz` agentRegistry (Map: agent 名称 → agent 类)
  - `Eu` isOnSitePage
  - `mz` createAgent (根据配置和 URL 创建对应 Agent 实例)
  - 全局初始化变量:
    - `b9` addBackCallbackRef, `w9` versionInfo, `C9` tfModelPath
    - `Df` tfModel, `yz` configString, `mc` parsedConfig
    - `_` logger, `We` currentAgent
  - `S9` bootstrap (主入口):
    - 初始化 webview_id, 发送 Init/InitError 事件
    - 注册 click 监听, 加载 TF 模型
    - 执行 device/gaid/test_request 一次性任务
    - 调用 `We.exe()` 启动 agent 执行
- **应用重命名：**
  - `pz`→`agentRegistry`, `Eu`→`isOnSitePage`, `mz`→`createAgent`
  - `b9`→`addBackCallbackRef`, `w9`→`versionInfo`, `C9`→`tfModelPath`
  - `Df`→`tfModel`, `yz`→`configString`, `mc`→`parsedConfig`
  - `_`→`logger`, `We`→`currentAgent`, `S9`→`bootstrap`
  - 局部: `createAgent` (`r`→`agentTypeName`, `t`→`configString`, `e`→`args`, `n`→`setting`, `o`→`isRecovery`, `s`→`isSearchOffer`, `i`→`currentUrl`, `a`→`isOnSite`, `l`→`isUnexpected`, `c`→`AgentClass`), `bootstrap` (`r`→`logClickEvent`, `t`→`logEnvironment`, `e`→`sendTestRequest`)
- **依赖：** 所有 Batch 1–17

---

## 执行注意事项

1. **严格按 Batch 编号顺序执行**，每批完成后验证 import/export 正确性
2. **DomHelper (Batch 3+4)** 是最大的命名空间 (913 行), 拆分点在 ~450 行处, 需确保两个文件共同 export 同一命名空间
3. **BaseAgent (Batch 12+13)** 是最大的类 (967 行), 拆分为"核心方法"和"页面视图方法"两部分, 使用 partial class 模式或在 part2 中给 prototype 追加方法
4. **Batch 16 略超 500 行** (517 行), 因 ShadowRootBaseAgent 和 WebMgidAgent 存在强耦合 (继承 + 私有方法调用), 不宜拆分
5. **Batch 18 不足 300 行** (189 行), 作为入口文件这是正常的 — 只做组装和启动
6. 每批提取后，源文件中对应行应替换为 `import` 语句
7. `rename-map.json` 中 `globals` 部分的重命名应在提取时一次性应用; `类名.方法名` 部分的局部变量重命名在对应 Batch 中应用
