# 命名推测依据文档 — simple_content_919.js

> 分析日期: 2026-02-09
> 置信度等级: 高 / 中 / 低 / 不确定

---

## 1. 全局工具函数

### `se` → `mergeDefaults` (高)
- **依据**: 函数体 `Object.assign({}, r, t)` — 将 `r` 作为默认值与 `t` 合并
- **调用上下文**: 几乎所有 Action/Agent 构造函数中用于设置默认 options: `se({ timeout: 3e3, polling: 500, name: "findAll" }, n)`
- **返回值**: 合并后的 Object

### `br` → `resolveValue` (高)
- **依据**: `typeof r == "function" ? r() : r` — 如果是函数则调用，否则直接返回值
- **调用上下文**: 日志格式化 (`gz` 中 `e.map((o) => br(o))`), 用于惰性求值

### `Bf` → `#setDefaultName` (高)
- **依据**: `r.name || (r.name = t.name || "")` — 给 args 设默认 name
- **调用上下文**: BaseAction 构造函数中

### `Az` → `gaussianPdf` (高)
- **依据**: 数学公式 `Math.exp(-((r - t) ** 2) / (2 * e ** 2)) / (e * Math.sqrt(2 * Math.PI))` — 标准高斯概率密度函数
- **参数**: `r` = x值, `t` = mean, `e` = sigma

### `_z` → `binarySearch` (高)
- **依据**: 典型二分查找: `o = (t + e) >>> 1`, `r[o] < n ? t = o + 1 : e = o`
- **调用上下文**: `Lt.cumWeightChoices` 中查找累积权重

### `Fa` → `isVignetteUrl` (高)
- **依据**: 检查 URL 是否包含 `"google_vignette"` 等关键字段
- **调用上下文**: `tn.isVignetteAd(t)` 中调用: `return Fa(t)`
- **返回值**: boolean

### `_C` → `truncateString` (中)
- **依据**: 对字符串进行长度截断处理
- **调用上下文**: 日志和事件上报中用于截断 URL

### `WI` → `promiseWithTimeout` (高)
- **依据**: `Promise.race([e, Au(r).then(() => { throw ... })])` — Promise 超时竞争
- **参数**: `r` = timeout(ms), `e` = promise
- **调用上下文**: `uz` (loadImageFromBase64) 中: `WI(1e4, new Promise(...))`

### `HI` → `getHighEntropyUA` (高)
- **依据**: 调用 `navigator.userAgentData.getHighEntropyValues(["bitness", "architecture", ...])`
- **返回值**: Promise<Object>

### `kt` → `roundNumber` (高)
- **依据**: `Math.round(r * 10 ** t) / 10 ** t` — 四舍五入到 N 位小数
- **调用上下文**: `kt(pe.getTime() / 1e3, 0)` 时间取整, `kt(n.width)` viewport 取整

### `Au` → `sleep` (高)
- **依据**: `new Promise((e) => setTimeout(e, t))` — Promise 化的延时
- **调用上下文**: `WI` (promiseWithTimeout) 中使用

### `Zn` → `randomSleep` (高)
- **依据**: `Au(new Gt.Range(r).randomPick())` — 在范围内随机延时
- **调用上下文**: 广泛用于模拟人类等待: `await Zn([2e3, this.maxWait])`, `await Zn([1e3, 3e3])`

### `Ee` → `formatError` (高)
- **依据**: `r instanceof Error ? r.message + "|" + r.stack : typeof r == "string" ? r : JSON.stringify(r)`
- **调用上下文**: 错误日志: `_.fatal(\`任务执行出错：${Ee(e)}\`)`

### `$z` → `mapReplacer` (高)
- **依据**: JSON.stringify replacer, 识别 Map 并转为 `{ dataType: "Map", value: [...] }`
- **调用上下文**: `Gt.customToString` 中作为 JSON.stringify 第二参数

### `$C` → `mapToObjectReplacer` (高)
- **依据**: JSON.stringify replacer, 将 Map 转为普通 Object
- **对比**: `$z` 保留 Map 元信息，`$C` 仅转为 Object

### `qI` → `mapReviver` (中)
- **依据**: JSON.parse reviver, 将 `{ dataType: "Map" }` 还原为 Map
- **调用上下文**: `Setting.fromString` 中反序列化配置

### `RC` → `euclideanDistance` (高)
- **依据**: `Math.hypot(r, t)` — 计算欧几里得距离
- **调用上下文**: `ss` (pointDistance) 中: `RC(r.x - t.x, r.y - t.y)`

### `zf` → `ellipsis` (高)
- **依据**: 截断字符串并添加省略号标记
- **调用上下文**: 事件上报中截断 URL: `zf(p)`, `zf(i)`

### `ss` → `pointDistance` (高)
- **依据**: `RC(r.x - t.x, r.y - t.y)` — 两点间距离
- **调用上下文**: 触摸/滑动相关计算

### `KI` → `angleBetweenPoints` (高)
- **依据**: `Math.atan2(t.y - r.y, t.x - r.x)` — 两点间角度
- **调用上下文**: 滑动方向计算

### `DC` → `rotateLineSegment180` (高)
- **依据**: 将线段绕中点旋转 180 度 (交换起止点并调整)
- **调用上下文**: 滑动方向生成

### `Rz` → `rotateLineAroundCenter` (高)
- **依据**: 绕中心点旋转线段
- **调用上下文**: 滑动轨迹生成

### `Dz` → `rotateLineByAngle` (高)
- **依据**: 使用弧度旋转线段: `Math.cos(n)`, `Math.sin(n)` 矩阵变换
- **调用上下文**: 滑动轨迹方向调整

### `ce` → `describeElement` (高)
- **依据**: 构建 DOM 元素的可读描述: `<${r.tagName} id="${r.id}" class="${r.className}" ...>`
- **调用上下文**: 日志中大量使用: `ce(s)`, `ce(a)`, `ce(n)` 描述元素

### `fn` → `formatPoint` (高)
- **依据**: 格式化点坐标为字符串: `(${r.x}, ${r.y})`
- **调用上下文**: `_.info(\`random click ${fn(e)}}\`)`, `fn(l)` 日志输出

### `bo` → `formatRect` (高)
- **依据**: 格式化矩形为字符串
- **调用上下文**: `bo(o.getBoundingClientRect())`, `bo(C)` 日志输出

---

## 2. 命名空间

### `Dt` → `AdConfig` (高)
- **依据**: 包含常量:
  - `Dt.Log.ad_click` = 广告点击日志标记
  - `Dt.Log.catch_you` / `Dt.Log.catch_you_result` = 插页广告检测日志
  - `Dt.Log.detect_failed` = 检测失败日志
  - `Dt.Log.unexpected_vignette` / `Dt.Log.unexpected_landing` = 异常页面日志
  - `Dt.ESCAPE_PAGE_URLs` = 异常页面 URL 列表
  - `Dt.PAGE_LOADING_TIMEOUT` = 页面加载超时常量

### `Lt` → `Random` (高)
- **依据**: 所有随机相关方法: `random()`, `randomInt()`, `gauss_random()`, `sigma_distribution_rand()`, `choices()`, `randomShuffleArray()`, `randomBezierMiddlePoint()`
- **调用上下文**: 全局大量使用: `Lt.random() > 0.3`, `Lt.randomInt(0, m.length)`, `Lt.choices([2,3,4,5,6], 1, ...)`

### `Gt` → `Utils` (高)
- **依据**: 包含通用工具类:
  - `Gt.Range` — 数值范围类, 有 `randomPick()` 方法
  - `Gt.customToString` — 自定义序列化
- **调用上下文**: `new Gt.Range([1e3, 3e3]).randomPick()`, `Gt.customToString(this.setting, !0)`

### `H` → `DomHelper` (高)
- **依据**: 所有 DOM 操作工具方法的集合:
  - `H.current_url()` — 获取当前 URL
  - `H.get_visual_viewport()` — 获取可视视口
  - `H.get_html_height()` — 获取页面高度
  - `H.xpathQuerySelectorAll()` — XPath 查询
  - `H.clickElement()` / `H.clickElementByApi()` — 点击元素
  - `H.randomPointsByHeatMap()` — 热力图随机点
  - `H.ShadowRootHelper` — Shadow DOM 工具
  - `H.screenshot()` — 截图
  - `H.discoverPageAds()` — 发现页面广告
- **调用频率**: 文件中使用最多的命名空间

### `Jn` → `ElementHandler` (中)
- **依据**: 包含 `ShadowRootElementHandler` 类, 处理 Shadow DOM 内的元素滚动
- **调用上下文**: `new Jn.ShadowRootElementHandler(this.ad.element, this.boxHeight, o).scroll(e, n)`

### `Fe` → `ActionLevel` (高)
- **依据**: 包含行为级别枚举和内容类型枚举:
  - `Fe.ActionLevel.ZERO / LOW / MIDDLE / HIGH / EXTREMELY_HIGH`
  - `Fe.OfferContentType.GAME / NEWS / ZERO`
  - `Fe.getLevelSigmaValue()` — 获取级别对应的 sigma 值
- **调用上下文**: `this.setting.random_swipe_level !== Fe.ActionLevel.ZERO`, `Fe.ActionLevel.HIGH`

### `yt` → `Config` (高)
- **依据**: 包含所有配置/设置类:
  - `yt.Setting` — 主设置类, 有 `fromString()` 静态方法
  - `yt.AdFormat` — 广告格式枚举: `INTERSTITIAL / FLOATING / REWARD / SWIPER_UP_TOASTER / NEXT_UP_LAZY_ANCHOR / GOOGLE_SEARCH_FEED / SEARCH_FEED_WITHOUT_IFRAME`
  - `yt.OfferType` — 广告网络类型: `WEB_ADX / WEB_ADSENSE / WEB_TABOOLA / WEB_MGID / SEARCH_BING / SEARCH_AFS / SEARCH_AFD / SEARCH_GGRSOC / SEARCH_YHRSOC / SEARCH_YAHOO`
  - `yt.isAnchorAd()`, `yt.isStaticAd()`, `yt.isLazyAd()`, `yt.isSearchOffer()`

### `je` → `AdModel` (高)
- **依据**: 包含广告相关数据模型:
  - `je.Locator` — 定位器 (by + value, e.g., "xpath")
  - `je.Ad` — 基础广告类
  - `je.GoogleAd`, `je.SearchCommonAd`, `je.AfdAd`, `je.AdSenseAd`, `je.TaboolaAd`, `je.MgidAd` — 各广告网络的广告类
  - `je.PageView` — 页面浏览数据 (含 pv, url, ads Map)
- **调用上下文**: `new je.GoogleAd(n.name, n.ctr, n.format, ...)`, `new je.PageView()`

### `fe` → `Event` (高)
- **依据**: 包含事件类:
  - `fe.AdxEvent` — 广告交换事件, 有 `handle()` 和 `time_consuming` 属性
  - `fe.NextAgentCancel` — 取消下一个 Agent 事件标识
- **调用上下文**: `e instanceof fe.AdxEvent`, `new Ce(fe.NextAgentCancel)`

### `kr` → `TrackingEvent` (高)
- **依据**: 包含追踪事件常量:
  - `kr.PVEvent` — 页面浏览事件
  - `kr.UVEvent` — 用户访问事件
  - `kr.ImpressionEvent` / `kr.ImpressionFailedEvent` — 展示/展示失败事件
  - `kr.ImpressionFeedEvent` / `kr.ImpressionFeedFailedEvent` — Feed 展示事件
  - `kr.ClickEvent` — 点击事件
- **调用上下文**: `new Ce(kr.ImpressionEvent, t)`, `new Ce(kr.ClickEvent, this.args.ad)`

### `Qn` → `Analytics` (高)
- **依据**: 包含 `sandEvent` (应为 sendEvent 的拼写错误/混淆) 方法
- **调用上下文**: `Qn.sandEvent("Done", {...})`, `Qn.sandEvent("Init", {...})`, `Qn.sandEvent("WarningRedirect", {...})`
- **事件类型**: "Done", "Init", "InitError", "WarningRedirect", "NormalRedirect"

### `GI` → `MediaMuter` (高)
- **依据**: `GI.muteWebpage` 方法用于静音页面所有 video/audio 元素, 包括 iframe 内的
- **调用上下文**: `GI.muteWebpage()` 在初始化时调用

---

## 3. 核心类

### `FC` → `NativeBridge` (高)
- **依据**: 调用 `apicmob` (Android/native SDK) 接口:
  - `apicmob.touch()` — 触摸
  - `apicmob.fling()` — 滑动
  - `apicmob.screenshot()` — 截图
  - `apicmob.scroll()` — 滚动
  - `apicmob.back()` — 返回
  - `pe.setConfig()` / `pe.getConfig()` — 获取/设置配置
  - `pe.done()` — 完成
  - `pe.getGAID()` — 获取 Google Advertising ID
  - `pe.setTime()` / `pe.getTime()` — 时间管理
  - `pe.upload_log()` — 上传日志
- **字符串常量**: `apicmob` 是 Android JS Bridge 名称

### `ui` → `UserHabit` (高)
- **依据**: 包含模拟用户行为的配置:
  - `useLeft` — 是否左手操作
  - `swipeDegree` — 滑动角度偏差
  - `swipeStartY` / `swipeStartX` — 滑动起始位置百分比
- **调用上下文**: `this.setting.userHabit`, 传递给各种点击/滑动 Action

### `$a` → `ContainerStatus` (高)
- **依据**:
  - `status` 属性: "Unknown" / "Opened" / "Toaster"
  - `padding` / `height` 属性
  - `calculate()` 静态方法检查 `data-status` 属性
  - `getContainerTop()` / `getContainerBoundingBox()` 方法
- **调用上下文**: MGID 广告的 Toast 容器状态检测: `$a.calculate(t).status`

---

## 4. Action 类

### `ve` → `BaseAction` (高)
- **依据**: 所有 Action 的基类, 包含:
  - `__call()` — 异步生成器入口 (公开接口)
  - `call()` — 子类实现的异步生成器 (内部接口)
  - `thenDo()` — 链式调用
  - `reset()` — 重置状态
- **调用上下文**: 所有 Action 类的继承基础

### `ut` → `ActionChain` (高)
- **依据**: 包含 `actions` 数组, `call()` 中顺序执行所有 action
- **调用上下文**: `new ut({}, action1, action2, ...)` — 文件中最频繁使用的 Action 类型

### `xt` → `NoopAction` (高)
- **依据**: `call()` 方法为空 — 什么都不做
- **调用上下文**: 作为条件分支的默认返回值: `condition ? someAction : new xt()`

### `xr` → `SuppressAction` (高)
- **依据**: 构造函数接受异常类型数组, 执行 actions 并捕获指定异常
- **调用上下文**: `new xr([Pn], { name: "suppress at vignette" }, ...actions)`
- **返回值**: `.thenDo((result) => result.hasError(result.exc, ExceptionType) ? ... : ...)`

### `Jt` → `SleepAction` (高)
- **依据**: `sleep()` 逻辑, 参数为 time + `{ timeEnd }`, 在范围内随机等待
- **调用上下文**: `new Jt(5e3, { timeEnd: 1e4 })` — 等待 5~10 秒

### `Tu` → `RepeatAction` (高)
- **依据**: 接受重复次数参数, 循环执行 actions
- **调用上下文**: `new Tu(this.args.max_times - ..., { name: "ad_page_random_swipe" }, ...)`

### `Ce` → `EmitEventAction` (高)
- **依据**: 构造函数接受事件类型和数据, 在执行时触发事件
- **调用上下文**: `new Ce(kr.ImpressionEvent, t)`, `new Ce(fe.NextAgentCancel)`, `new Ce(kr.PVEvent, t.url)`

### `ir` → `HibernateAction` (高)
- **依据**: 接受 agent 类型和 args, 将当前 agent "休眠" 并切换到新 agent
- **调用上下文**: `new ir(this.setting.type, new vr())`, `new ir("LandingPageAgent", new is(...))`
- **字符串**: 参数中的 "LandingPageAgent", "BackPageAgent", "BackToSiteAgent", "SearchLandingPageAgent"

### `ge` → `ThrowExceptionAction` (高)
- **依据**: 构造函数接受 exception, `call()` 中 throw
- **调用上下文**: `new ge(new He())` — 抛出 OutSiteJump, `new ge(new as())` — 抛出 InSiteJump

### `lt` → `LogAction` (高)
- **依据**: 构造函数接受日志级别和消息, `call()` 中写日志
- **调用上下文**: `new lt("info", "landing head, wait for page ready")`, `new lt("error", "test chain error: " + ...)`

### `Fn` → `WaitForConditionAction` (高)
- **依据**: 继承 WaitUntilAction, 轮询条件函数直到返回 true 或超时
- **调用上下文**: `new Fn(() => document.readyState === "complete", { timeout: 3e4 })`

### `ho` → `ClickElementAction` (高)
- **依据**: 接受 DOM 元素, 在 `call()` 中执行点击操作
- **参数选项**: `autoScroll`, `userHabit`, `avoidAdClick`, `clickCenter`
- **调用上下文**: `new ho(a, { name: "in_site_jump", autoScroll: !i, ... })`

### `go` → `RandomSwipeAction` (高)
- **依据**:
  - 构造函数接受: userHabit, maxWait, swipeLevel, contentType
  - `initScrollTimes()` — 基于 sigma 分布初始化滚动次数
  - `until()` — 每次执行一次滚动
  - `swipeDownRate` — 控制向下滑动概率
  - 中文日志: `随机滑动`
- **调用上下文**: `new go(this.setting.userHabit, this.setting.max_wait, Fe.ActionLevel.LOW, ...)`

### `Ag` → `ShadowRootRandomSwipe` (高)
- **依据**: 继承 `go` (RandomSwipeAction), 重写 `setEnvVariables()` 和 `doScroll()` 使用 Shadow DOM 内部的滚动
- **调用上下文**: `new Ag(i, 5e3, Fe.ActionLevel.HIGH, ..., t, d)` — 对 Shadow Root 内广告区域滚动

### `Of` → `CloseAnchorAction` (高)
- **依据**:
  - 检查 `yt.isAnchorAd(i.format)` 判断是否为锚定广告
  - 调用 `H.getAnchorInsElement()` 和 `H.closeAnchor()` 关闭
  - 属性: `closed`, `closePoint`
  - 中文日志: `big anchor, first closed`
- **调用上下文**: `this.close_anchor_action(this.setting.anchor_close_ctr, t)`

### `ku` → `CookiePolicyAction` (高)
- **依据**:
  - `eeaCountryCodes` 数组包含所有 EEA 国家代码
  - XPath 查找 `fc-consent-root` (Funding Choices consent 框架)
  - `closeLandingPageCookiePolicy()` 方法处理自定义 cookie xpath
  - 中文日志: `privacy policy 按钮点击成功/失败, 点击 同意/不同意`
  - 参数: `allowRemove`, `region`, `cookieConfirmXpaths`, `user`

### `Iu` → `CloseVignetteAction` (高)
- **依据**:
  - 构造函数参数: tfjs(是否使用 TensorFlow), sdk_detect, save_img, region
  - 调用 `MI` (detectCloseBtnWithTF) 和 `lz` (detectCloseBtnWithCV) 检测关闭按钮
  - 中文日志: `关闭插页`, `等待插页关闭`
- **调用上下文**: `new Iu(this.setting.tfjs, this.setting.sdk_detect, ...)`

### `es` → `ScrollIntoViewAction` (高)
- **依据**: 继承 WaitUntilAction, 将元素滚动到可视区域
- **参数**: `threshold` (可见度阈值), `maxWait`
- **调用上下文**: `new es(e, { maxWait: 2e3, threshold: 1 })`

### `pc` → `GotoUrlAction` (高)
- **依据**: 接受 URL, 执行页面跳转
- **调用上下文**: `new pc(this.setting.offer.site_url)` — 导航回主站

### `Aa` → `BackAction` (高)
- **依据**: 调用 `history.back()` 或 native back
- **调用上下文**: 返回主站流程中: `new Aa()`, 与 `WaitForUrlChangeAction` 配合

### `Eo` → `FindElementsAction` (高)
- **依据**:
  - 接受 `locator` 参数, `until()` 中通过 XPath 查找元素
  - `elements` 属性存储找到的元素
  - `first()` 返回第一个元素
  - 默认 options: `{ timeout: 3e3, polling: 500, name: "findAll" }`
- **调用上下文**: `new Eo(t.locator, { name: "try find refresh ad" })`

### `_a` → `FindInShadowRootAction` (高)
- **依据**: 类似 `Eo` 但在 Shadow Root 内查找: `H.xpathQueryAll_shadowRoot(this.root, ...)`
- **调用上下文**: `new _a(t.element, t.close_locator, { timeout: 1e4 })`

### `ai` → `FindAllOfAction` (高)
- **依据**: 接受多个 locator, 等待所有都找到对应元素
- **返回值**: `this.elements` 是一个 Map<Locator, Element[]>
- **调用上下文**: `new ai([...t.ads.keys()], { name: s, timeout: n })`

---

## 5. 异常类

### `He` → `OutSiteJumpException` (高)
- **依据**: 继承 SuppressedException, 在站外跳转时抛出
- **调用上下文**: `new ge(new He())` 在 click_ad_action 末尾、landing page 末尾等, 表示任务流程跳出站点
- **中文日志**: `无站内跳转，随机滑动后结束 pv`

### `as` → `InSiteJumpException` (高)
- **依据**: 继承 SuppressedException, 在站内跳转完成时抛出
- **调用上下文**: `new ge(new as())` 在 `in_site_jump_action` 和 `vignette_ad_action` 中
- **判断**: `t.exc instanceof as` 判断是否发生了站内跳转

### `$o` → `ClickCancelException` (高)
- **依据**: 在点击被取消时抛出 (广告不可点击、位置不对等)
- **调用上下文**: `new ge(new $o())`, `new ge(new $o("not click toaster ad, close"))`

### `Cn` → `TimeoutException` (高)
- **依据**: `msg: "timeout"`, 在等待操作超时时抛出
- **调用上下文**: scroll into view 超时: `s.hasError(s.exc, Cn)`

### `rn` → `NoSuchElementException` (高)
- **依据**: 在找不到元素时抛出, 参数中含 `locator`
- **调用上下文**: `throw new rn({ locator: new je.Locator("xpath", "--") })`

### `Pn` → `VignetteCloseException` (高)
- **依据**: 关闭插页广告时的异常
- **调用上下文**: `new xr([Pn], ...)` suppress 关闭插页的异常

### `dc` → `SearchClickFailException` (中)
- **依据**: 构造函数接受 `isFeed` 参数, 搜索广告点击失败
- **调用上下文**: `new ge(new dc(o))` — 搜索广告点击失败

---

## 6. Agent 类

### `tn` → `BaseAgent` (高)
- **依据**:
  - `agentType = "base"` (line 4217)
  - 是所有 Agent 的基类
  - 包含完整的生命周期: `parseSetting()` → `genChain()` → `exe()` → `done()`
  - `agentRegistry` 映射表中: `["BaseAgent", tn]`
  - 最大的类 (967 行)

### `Pf` → `LandingPageAgent` (高)
- **依据**:
  - `agentType = "landing"` (line 5208)
  - `agentRegistry` 中: `["LandingPageAgent", Pf]`
  - 处理广告落地页的行为模拟
  - 方法: `headAction()`, `middleActions()`, `tailActions()`, `randomClick()`, `linkClick()`

### `mC` → `BackToSiteAgent` (高)
- **依据**:
  - `agentType = "back_to_site"` (line 5430)
  - `agentRegistry` 中: `["BackToSiteAgent", mC]`
  - 从落地页返回主站

### `fC` → `BackPageAgent` (高)
- **依据**:
  - `agentType = "back"` (line 5483)
  - `agentRegistry` 中: `["BackPageAgent", fC]`
  - 从插页返回

### `hC` → `ErrorPageAgent` (高)
- **依据**:
  - `agentType = "error"` (line 5501)
  - `agentRegistry` 中: `["ErrorPageAgent", hC]`
  - 处理错误页面, 导航回主站

### `li` → `SearchBaseAgent` (高)
- **依据**:
  - `agentType = "search_base"` (line 5581)
  - `agentRegistry` 中: `["SearchBaseAgent", li]`
  - 搜索广告的基础 Agent, 包含 `isFeed()` 方法区分 feed 和 ad

### `xC` → `SearchLandingPageAgent` (高)
- **依据**:
  - `agentType = "search_landing"` (line 5769)
  - `agentRegistry` 中: `["SearchLandingPageAgent", xC]`
  - 继承 LandingPageAgent, 重写搜索场景下的落地页行为

### `_g` → `SearchAfdAgent` (高)
- **依据**:
  - `agentRegistry` 中: `["SearchAfdAgent", _g]`, `[yt.OfferType.SEARCH_AFD, _g]`
  - 继承 SearchBaseAgent
  - 使用 `je.AfdAd` 广告类 (Google AdSense for Domains)

### `yC` → `WebAdSenseAgent` (高)
- **依据**:
  - `agentType = "web_adsense"` (line 5809)
  - `agentRegistry` 中: `[yt.OfferType.WEB_ADSENSE, yC]`
  - 使用 `je.AdSenseAd` 广告类

### `bC` → `WebTaboolaAgent` (高)
- **依据**:
  - `agentType = "web_taboola"` (line 5825)
  - `agentRegistry` 中: `[yt.OfferType.WEB_TABOOLA, bC]`
  - 使用 `je.TaboolaAd` 广告类

### `wC` → `TestAgent` (高)
- **依据**:
  - `agentRegistry` 中: `["local_test", wC]`
  - 方法: `testMgidAdFind()`, `testScroll()`, `testHold()`
  - 等待 `window.testDone === true` 退出

### `CC` → `ShadowRootBaseAgent` (高)
- **依据**:
  - `agentType = "shadow_base"` (line 5972)
  - 处理 Shadow DOM 内的广告
  - 额外方法: `should_click_real_ad()`, `swiper_up_toaster_action()`, `click_ad_action()` 的 Shadow Root 版本

### `vC` → `WebMgidAgent` (高)
- **依据**:
  - `agentType = "web_mgid"` (line 6209)
  - `agentRegistry` 中: `[yt.OfferType.WEB_MGID, vC]`
  - 继承 ShadowRootBaseAgent
  - 使用 `je.MgidAd` 广告类
  - 特殊方法: `closeMgidVignetteAd()`, `isVignetteAd()` 检查 `#passage-ads` hash

---

## 7. 数据类

### `en` → `ClickResult` (高)
- **依据**: 包含 `relPoint`, `clickPoint`, `absBox` 属性 — 存储点击结果的相对/绝对坐标

### `Da` → `AdClickCoords` (中)
- **依据**: 存储广告点击坐标数据, 包含 `width`, `height`, `offset` 等几何信息

### `vr` → `AgentArgs` (高)
- **依据**: Agent 基础参数, 可选包含 `ad` 属性
- **调用上下文**: `new vr()`, `new vr(i)` (传入 ad)

### `is` → `LandingPageArgs` (高)
- **依据**: 继承 AgentArgs, 增加 `pageView`, `ad`, `max_times`, `current_times`, `clickMode`, `adPvCount`, `fastBounce` 属性
- **调用上下文**: `new is({ pageView: e, ad: t })`

### `_u` → `BackPageArgs` (中)
- **依据**: 返回页面参数类
- **调用上下文**: `new ir("BackPageAgent", new _u())`

### `Og` → `BackToSiteArgs` (高)
- **依据**: 包含 `maxBackTimes`, `currentBackTimes` 属性
- **调用上下文**: `new ir("BackToSiteAgent", new Og(e))` — e 为最大返回次数

---

## 8. 日志类

### `TC` → `LogCollector` (高)
- **依据**:
  - 单例模式: `getInstance()`
  - 收集日志: `push()`, `reportLog()`
  - 状态恢复: `recover()`
  - 获取状态: `getState()`, `getReportLoggers()`, `getUnreportedLogs()`

### `IC` → `BaseLogger` (高)
- **依据**: 定义接口: `info()`, `error()`, `debug()`, `fatal()`, `getCollector()`

### `zI` → `SilentLogger` (高)
- **依据**: 所有方法为空实现 — 静默日志

### `VI` → `ActiveLogger` (高)
- **依据**: 通过 `shouldLog()` 检查日志级别后调用 `getCollector().push()`

---

## 9. 全局变量

### `pe` → `nativeBridge` (高)
- **依据**: `pe = new FC()` (NativeBridge 实例)
- **调用上下文**: `pe.touch()`, `pe.done()`, `pe.getConfig()`, `pe.setConfig()`, `pe.getGAID()`

### `_` → `logger` (高)
- **依据**: `_ = xz(mc.log_level)` (createLogger 返回值)
- **调用上下文**: `_.info(...)`, `_.error(...)`, `_.debug(...)`, `_.fatal(...)`

### `We` → `currentAgent` (高)
- **依据**: `We = mz(bz, yz, v9)` (createAgent 返回值)
- **调用上下文**: `We.exe()`, `We.setting`, `We.agentType`, `We.once()`

### `mc` → `parsedConfig` (高)
- **依据**: `mc = yt.Setting.fromString(yz)` — 从配置字符串解析的 Setting 对象
- **调用上下文**: `mc.agentStates`, `mc.send_request_url`, `mc.offer.job_id`

### `pz` → `agentRegistry` (高)
- **依据**: `new Map([["BaseAgent", tn], ["LandingPageAgent", Pf], ...])` — Agent 类型名到类的映射
- **调用上下文**: `pz.get(r)` 在 `mz` (createAgent) 中

### `Df` → `tfModel` (中)
- **依据**: 由 `ZS(C9)` (loadTFModel) 异步加载赋值
- **调用上下文**: 在 `Iu` (CloseVignetteAction) 中用于 TensorFlow.js 模型推理

### `C9` → `tfModelPath` (高)
- **依据**: `"/apicmob_tf_model/model.json"` — TensorFlow 模型路径

### `w9` → `versionInfo` (高)
- **依据**: `{ version: "20260113193919" }` — 构建版本号

---

## 10. 计算机视觉相关函数

### `QI` → `templateMatchCV` (高)
- **依据**: 调用 `cv.matchTemplate()` — OpenCV 模板匹配
- **调用上下文**: `lz` (detectCloseBtnWithCV) 中

### `zz` → `pyramidScale` (中)
- **依据**: OpenCV 金字塔缩放 `cv.pyrUp()` / `cv.pyrDown()`

### `tk` → `multiScaleTemplateMatch` (高)
- **依据**: 多尺度模板匹配, 循环调用 `QI` (templateMatchCV) 并选最佳匹配

### `rk` → `matchTwoImages` (高)
- **依据**: 比较两张图片的模板匹配, 调用 `Uf` (edgeDetect) + `QI` (templateMatchCV)

### `Uf` → `edgeDetect` (高)
- **依据**: `cv.Canny(r, e, t, n)` — Canny 边缘检测

### `MI` → `detectCloseBtnWithTF` (高)
- **依据**: 使用 TensorFlow.js 模型 (`Df`) 检测关闭按钮位置
- **参数**: 截图 canvas, 返回关闭按钮坐标

### `lz` → `detectCloseBtnWithCV` (高)
- **依据**: 使用 OpenCV 模板匹配检测关闭按钮 ("X" 图标)
- **参数**: 截图 canvas, 模板图片, 返回关闭按钮坐标

### `i9` → `isPointInCorner` (高)
- **依据**: 检查坐标是否在屏幕四角区域 — 关闭按钮通常在角落

---

## 11. 设备指纹收集函数

### `hz` → `collectDeviceFingerprint` (高)
- **依据**: 聚合所有指纹数据: `p9` + WebGL + WebGPU + UA + matchMedia
- **返回值**: JSON 字符串

### `p9` → `collectBasicFingerprint` (高)
- **依据**: 收集: hardwareConcurrency, deviceMemory, screen尺寸, userAgent, maxTouchPoints, timezone, language, colorDepth, mimeTypes, localStorage/sessionStorage 可用性, GAID 等

### `m9` → `getWebGPUInfo` (高)
- **依据**: `navigator.gpu.requestAdapter()`, 收集 GPU adapter info, limits, features

### `f9` → `getWebGLInfo` (高)
- **依据**: 创建 canvas, 获取 WebGL context, 收集所有 GL 参数

### `x9` → `collectMatchMediaInfo` (高)
- **依据**: 使用 `window.matchMedia()` 探测设备特性: 屏幕尺寸 (cm/px), pointer 类型, hover, color-gamut, display-mode, orientation
- **同时**: 收集 `navigator.storage.estimate()` 信息
