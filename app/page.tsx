"use client";

import { useEffect, useRef } from "react";

const pageMarkup = String.raw`
<header class="topbar">
    <a class="brand" href="#top" aria-label="暖爪宠物洗护店首页">
      <span class="brand-mark">爪</span>
      <span>暖爪宠物洗护店</span>
    </a>
    <nav class="nav" aria-label="主导航">
      <a href="#services">服务</a>
      <a href="#pricing">套餐</a>
      <a href="#why">护理标准</a>
      <a href="#environment">环境</a>
      <a href="#process">流程</a>
      <a href="#faq">须知</a>
    </nav>
    <details class="quick-booking">
      <summary class="call">预约</summary>
      <div class="quick-booking-menu" aria-label="快捷预约方式">
        <a href="tel:4008866120">
          <span>电话预约</span>
          <strong>400-886-6120</strong>
        </a>
        <a href="#booking">
          <span>在线填写</span>
          <strong>提交预约表单</strong>
        </a>
        <a href="#booking">
          <span>到店信息</span>
          <strong>10:00 - 20:00</strong>
        </a>
      </div>
    </details>
  </header>

  <main id="top">
    <section class="hero" aria-label="宠物洗护店介绍">
      <div class="hero-content">
        <span class="eyebrow">犬猫洗护 · 皮毛护理 · 门店寄养</span>
        <h1>暖爪宠物洗护<span class="hero-title-accent">温和护理，安心到店。</span></h1>
        <p class="hero-copy">
          为犬猫提供洗澡、造型修剪、皮毛养护、除结开毛和短时寄养。护理前先评估状态，护理后给到记录反馈，适合怕水、敏感肌和第一次到店的小宠。
        </p>
        <ul class="hero-highlights" aria-label="门店服务亮点">
          <li>一宠一消毒</li>
          <li>玻璃可视护理区</li>
          <li>敏感宠低压流程</li>
        </ul>
        <div class="hero-actions">
          <a class="btn btn-primary" href="#booking">立即预约</a>
          <a class="btn btn-ghost" href="#services">查看套餐</a>
        </div>
      </div>

      <aside class="hero-panel" aria-label="今日门店状态">
        <div class="hero-panel-title">
          <strong>今日门店状态</strong>
          <span>营业中</span>
        </div>
        <div class="status">
          <div>
            <strong>4.9</strong>
            <span>门店评分</span>
          </div>
          <div>
            <strong>30+</strong>
            <span>护理项目</span>
          </div>
          <div>
            <strong>1:1</strong>
            <span>专属护理师</span>
          </div>
        </div>
        <div class="slot-list">
          <div class="slot">
            <span>今日可约</span>
            <b>14:30 / 16:00</b>
          </div>
          <div class="slot">
            <span>小型犬基础洗护</span>
            <b>约 70 分钟</b>
          </div>
          <div class="slot">
            <span>新客礼遇</span>
            <b>首单减 30 元</b>
          </div>
        </div>
      </aside>
    </section>

    <section id="services">
      <div class="section-head">
        <h2>按宠物状态选择护理，不让套餐绑架需求。</h2>
        <p>从基础清洁到造型修剪，每个项目都会先做皮肤、耳道、毛结和情绪评估。</p>
      </div>
      <div class="services">
        <article class="service-card">
          <div class="service-icon">浴</div>
          <h3>基础净护</h3>
          <p>洗澡、吹干、耳眼清洁、指甲修剪、脚底毛修整，适合日常清洁。</p>
          <div class="price"><strong>¥88</strong><span>起</span></div>
        </article>
        <article class="service-card">
          <div class="service-icon">剪</div>
          <h3>精修造型</h3>
          <p>根据品种、季节和主人偏好设计造型，包含基础洗护与细节修整。</p>
          <div class="price"><strong>¥168</strong><span>起</span></div>
        </article>
        <article class="service-card">
          <div class="service-icon">护</div>
          <h3>皮毛养护</h3>
          <p>针对掉毛、打结、干燥和敏感皮肤，搭配低敏浴液与局部护理。</p>
          <div class="price"><strong>¥128</strong><span>起</span></div>
        </article>
      </div>

      <div id="pricing" class="compare-wrap" aria-label="套餐详情对比">
        <table class="compare-table">
          <thead>
            <tr>
              <th>项目</th>
              <th>包含内容</th>
              <th>适合宠物</th>
              <th>参考时长</th>
              <th>价格说明</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>基础净护</td>
              <td>洗澡、吹干、耳眼清洁、指甲修剪、脚底毛修整</td>
              <td>日常清洁、小型犬、短毛犬猫</td>
              <td>约 60-90 分钟</td>
              <td>¥88 起，按体型和毛量确认</td>
            </tr>
            <tr>
              <td>精修造型</td>
              <td>基础洗护、脸部圆修、身体造型、尾部和四肢细节</td>
              <td>贵宾、比熊、雪纳瑞等需要造型的犬种</td>
              <td>约 120-180 分钟</td>
              <td>¥168 起，复杂造型到店评估</td>
            </tr>
            <tr>
              <td>皮毛养护</td>
              <td>低敏浴液、局部护理、开结梳理、毛发柔顺护理</td>
              <td>掉毛、干燥、轻微打结、敏感肌宠物</td>
              <td>约 90-150 分钟</td>
              <td>¥128 起，重度打结需另行沟通</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="note-strip" aria-label="价格与到店说明">
        <div>
          <strong>体型透明</strong>
          小型、中型、大型宠会在到店前确认区间，不临时模糊加价。
        </div>
        <div>
          <strong>特殊情况先沟通</strong>
          严重打结、皮肤异常、攻击性或老年宠，会先说明护理方式和风险。
        </div>
        <div>
          <strong>新客首单礼遇</strong>
          首次到店基础洗护可减 30 元，适合先体验护理节奏。
        </div>
      </div>
    </section>

    <section id="why" class="band">
      <div class="why">
        <div class="photo-stack">
          <img src="/assets/store-interior-reception.png" alt="暖爪宠物店前台接待与用品陈列区" />
          <img src="/assets/store-interior-grooming.png" alt="玻璃隔断内的洗护护理与美容操作区" />
          <img src="/assets/store-interior-boarding.png" alt="短时寄养与宠物放松休息区" />
        </div>
        <div>
          <div class="section-head">
            <h2>安静、可视、卫生，是我们最基本的护理标准。</h2>
            <p>门店不追求快速翻台，更重视宠物情绪和皮肤安全。每只宠物都有独立护理记录，方便下次继续跟进。</p>
          </div>
          <div class="feature-list">
            <div class="feature">
              <mark>1</mark>
              <div>
                <h3>一宠一消毒</h3>
                <p>浴池、吹水台、剪刀梳具按宠物独立清洁，减少交叉接触。</p>
              </div>
            </div>
            <div class="feature">
              <mark>2</mark>
              <div>
                <h3>低压护理节奏</h3>
                <p>怕水、怕吹风、幼宠和老年宠会拆分步骤，降低紧张和挣扎。</p>
              </div>
            </div>
            <div class="feature">
              <mark>3</mark>
              <div>
                <h3>护理后反馈</h3>
                <p>提供耳道、皮肤、毛结、体重变化和下次护理建议。</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="environment">
      <div class="section-head">
        <h2>环境看得见，护理才放心。</h2>
        <p>接待、洗护、寄养分区管理，主人可以清楚了解宠物会在哪些空间完成护理。</p>
      </div>
      <div class="environment-grid">
        <div class="environment-plan" aria-label="暖爪宠物洗护店空间分区示意图">
          <figure class="environment-art">
            <img src="/assets/pet-shop-environment-ai.png" alt="温馨可爱的宠物店空间插画，包含接待区、玻璃洗护间、美容台、用品货架、消毒柜和寄养休息区" />
            <figcaption>AI 绘制的暖爪门店空间示意：接待、洗护、美容、用品陈列与寄养休息区保持分区清晰。</figcaption>
          </figure>
        </div>
        <div class="environment-notes">
          <article class="environment-note">
            <mark>1</mark>
            <div>
              <h3>接待先评估</h3>
              <p>到店先确认体型、过敏史、毛结和情绪状态，再决定洗护节奏。</p>
            </div>
          </article>
          <article class="environment-note">
            <mark>2</mark>
            <div>
              <h3>洗护区可视</h3>
              <p>玻璃隔断减少陌生环境压力，也让主人清楚看到护理空间。</p>
            </div>
          </article>
          <article class="environment-note">
            <mark>3</mark>
            <div>
              <h3>工具独立消毒</h3>
              <p>浴池、美容台、梳剪工具按项目清洁，用品分区收纳。</p>
            </div>
          </article>
          <article class="environment-note">
            <mark>4</mark>
            <div>
              <h3>休息位分隔</h3>
              <p>护理前后等待和短时寄养使用独立休息位，减少宠物直接接触。</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section id="process">
      <div class="section-head">
        <h2>一次到店，从评估到回家都清清楚楚。</h2>
        <p>主人可以提前说明禁忌、过敏史和造型偏好，我们会在护理前逐项确认。</p>
      </div>
      <div class="process">
        <article class="step">
          <b>STEP 01</b>
          <h3>到店评估</h3>
          <p>查看皮肤、耳朵、毛结和情绪状态，确认适合的洗护方式。</p>
        </article>
        <article class="step">
          <b>STEP 02</b>
          <h3>温和清洁</h3>
          <p>按毛质选择浴液，重点清洁脚垫、腹部、尾根等容易藏污部位。</p>
        </article>
        <article class="step">
          <b>STEP 03</b>
          <h3>吹干修整</h3>
          <p>分段吹干，避免潮湿残留，再进行指甲、脚底毛和造型细节处理。</p>
        </article>
        <article class="step">
          <b>STEP 04</b>
          <h3>护理反馈</h3>
          <p>给主人反馈护理记录、异常提醒和下次到店时间建议。</p>
        </article>
      </div>
    </section>

    <section id="reviews" class="band">
      <div class="section-head">
        <h2>附近家长常来的理由。</h2>
        <p>我们把“洗得干净”做成基础，把“宠物愿意再来”当作目标。</p>
      </div>
      <div class="reviews-showcase">
        <aside class="review-summary" aria-label="用户评价概览">
          <span>真实到店反馈</span>
          <strong>4.9</strong>
          <div class="stars">★★★★★</div>
          <p>近 30 天复购与转介绍占比持续提升，评价集中在护理节奏温和、环境干净和反馈细致。</p>
          <div class="review-metrics">
            <div><b>96%</b><small>愿意推荐</small></div>
            <div><b>72%</b><small>老客预约</small></div>
          </div>
        </aside>

        <div class="review-carousel" aria-roledescription="carousel" aria-label="用户评价轮播">
          <div class="reviews-viewport">
            <div class="reviews-track">
              <article class="review-card">
                <div class="stars">★★★★★</div>
                <h3>小柴第一次没发抖</h3>
                <p>护理师会先陪它熟悉环境，吹风也分阶段来。回家毛很蓬，脚底也修得干净。</p>
                <strong>豆豆家长</strong>
              </article>
              <article class="review-card">
                <div class="stars">★★★★★</div>
                <h3>长毛猫开结很细</h3>
                <p>没有硬扯毛，能保留的毛都保留了，还告诉我平时怎么梳背部和腋下。</p>
                <strong>花卷家长</strong>
              </article>
              <article class="review-card">
                <div class="stars">★★★★★</div>
                <h3>护理记录很安心</h3>
                <p>每次都会提醒耳朵和皮肤状态，老年犬来洗也不会赶时间。</p>
                <strong>可乐家长</strong>
              </article>
              <article class="review-card">
                <div class="stars">★★★★★</div>
                <h3>比熊造型很自然</h3>
                <p>没有剪成千篇一律的圆球，会先问平时活动习惯，脸部修得清爽又可爱。</p>
                <strong>年糕家长</strong>
              </article>
              <article class="review-card">
                <div class="stars">★★★★★</div>
                <h3>敏感皮也能放心</h3>
                <p>提前确认浴液和皮肤状况，洗完没有泛红，还给了回家后的观察建议。</p>
                <strong>芋圆家长</strong>
              </article>
              <article class="review-card">
                <div class="stars">★★★★★</div>
                <h3>寄养等待很省心</h3>
                <p>洗护结束后临时多等了半小时，店员会发照片，独立休息位也很干净。</p>
                <strong>布丁家长</strong>
              </article>
              <article class="review-card">
                <div class="stars">★★★★★</div>
                <h3>大型犬也很稳</h3>
                <p>金毛吹干很费时间，护理师没有催，脚垫和尾根这些细节都清理到了。</p>
                <strong>闪电家长</strong>
              </article>
            </div>
          </div>

          <div class="review-controls" aria-label="轮播控制">
            <button class="review-arrow review-prev" type="button" aria-label="上一条评价">‹</button>
            <div class="review-dots" aria-label="选择评价"></div>
            <button class="review-arrow review-next" type="button" aria-label="下一条评价">›</button>
          </div>
        </div>
      </div>
    </section>

    <section id="faq">
      <div class="section-head">
        <h2>到店前常见问题。</h2>
        <p>把时间、价格、健康要求提前说清楚，主人和宠物都会更从容。</p>
      </div>
      <div class="faq-grid">
        <article class="faq-item">
          <h3>需要提前多久预约？</h3>
          <p>建议至少提前 1 天预约。周末和节假日会更满，猫咪和敏感宠可优先安排安静时段。</p>
        </article>
        <article class="faq-item">
          <h3>猫咪可以洗护吗？</h3>
          <p>可以。猫咪会单独评估应激情况，必要时只做基础清洁或局部护理，不强行完成全套项目。</p>
        </article>
        <article class="faq-item">
          <h3>价格会不会到店才变化？</h3>
          <p>预约确认时会先按体型、毛量和毛结程度给出区间；如需额外开结或特殊护理，会先征得同意。</p>
        </article>
        <article class="faq-item">
          <h3>幼宠和老年宠有什么要求？</h3>
          <p>建议疫苗稳定后再到店。老年宠、术后宠或有慢性病的宠物，请提前说明身体状况。</p>
        </article>
      </div>
    </section>

    <section id="booking" class="booking">
      <div>
        <div class="section-head">
          <h2>预约一次舒服的洗护。</h2>
          <p>填写信息后，门店会在营业时间内联系确认体型、毛量、到店时间和预估价格。</p>
        </div>
        <div class="contact-grid">
          <div class="contact-item">
            <span>营业时间</span>
            <strong>10:00 - 20:00</strong>
          </div>
          <div class="contact-item">
            <span>联系电话</span>
            <strong>400-886-6120</strong>
          </div>
          <div class="contact-item address-card">
            <details>
              <summary>
                <span>门店地址</span>
                <strong>幸福路 88 号</strong>
                <em>点击查看地图</em>
              </summary>
              <div class="address-detail">
                <p>幸福路 88 号暖爪宠物洗护店，近幸福路与花园街交叉口，沿街一层。</p>
                <div class="map-card" aria-label="幸福路 88 号门店位置示意图">
                  <svg class="map-illustration" viewBox="0 0 680 360" role="img" aria-labelledby="map-title map-desc">
                    <title id="map-title">幸福路 88 号暖爪宠物洗护店位置示意图</title>
                    <desc id="map-desc">精细地图标出幸福路、花园街、幸福路公交站、步行路线、临停位和暖爪宠物洗护店。</desc>
                    <defs>
                      <pattern id="map-grid" width="34" height="34" patternUnits="userSpaceOnUse">
                        <path d="M 34 0 L 0 0 0 34" fill="none" stroke="#dce9e5" stroke-width="0.8" />
                      </pattern>
                      <linearGradient id="map-paper" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stop-color="#fffdf8" />
                        <stop offset="54%" stop-color="#f4fbf8" />
                        <stop offset="100%" stop-color="#eef7f4" />
                      </linearGradient>
                      <linearGradient id="road-gold" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stop-color="#f6d982" />
                        <stop offset="100%" stop-color="#efb85b" />
                      </linearGradient>
                      <linearGradient id="road-mint" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="#98d4c4" />
                        <stop offset="100%" stop-color="#5eb29f" />
                      </linearGradient>
                      <filter id="soft-shadow" x="-20%" y="-20%" width="140%" height="140%">
                        <feDropShadow dx="0" dy="8" stdDeviation="8" flood-color="#25313b" flood-opacity="0.18" />
                      </filter>
                      <filter id="pin-glow" x="-60%" y="-60%" width="220%" height="220%">
                        <feDropShadow dx="0" dy="0" stdDeviation="9" flood-color="#f18b77" flood-opacity="0.38" />
                        <feDropShadow dx="0" dy="9" stdDeviation="7" flood-color="#25313b" flood-opacity="0.18" />
                      </filter>
                    </defs>

                    <rect width="680" height="360" fill="url(#map-paper)" />
                    <rect width="680" height="360" fill="url(#map-grid)" opacity="0.64" />

                    <g class="map-blocks">
                      <rect x="28" y="30" width="180" height="86" rx="12" fill="#e3f2ec" />
                      <path d="M 52 95 C 70 73, 92 88, 112 61 C 137 88, 162 70, 184 96" fill="none" stroke="#9dcfbd" stroke-width="5" stroke-linecap="round" opacity="0.66" />
                      <text x="56" y="73" class="map-label">花园小区</text>

                      <rect x="448" y="38" width="178" height="92" rx="12" fill="#fff1dc" />
                      <circle cx="486" cy="77" r="16" fill="#9fd5ac" />
                      <circle cx="536" cy="86" r="22" fill="#83c999" />
                      <path d="M 482 106 C 518 88, 560 112, 602 88" fill="none" stroke="#69b984" stroke-width="4" stroke-linecap="round" opacity="0.78" />
                      <text x="484" y="66" class="map-label">花园街公园</text>

                      <rect x="38" y="244" width="200" height="76" rx="12" fill="#eef4f7" />
                      <g opacity="0.7">
                        <rect x="60" y="262" width="30" height="40" rx="5" fill="#ffffff" stroke="#c9d8de" />
                        <rect x="102" y="262" width="30" height="40" rx="5" fill="#ffffff" stroke="#c9d8de" />
                        <rect x="144" y="262" width="30" height="40" rx="5" fill="#ffffff" stroke="#c9d8de" />
                      </g>
                      <text x="62" y="235" class="map-label">社区停车场</text>

                      <rect x="450" y="238" width="172" height="78" rx="12" fill="#f0edf8" />
                      <path d="M 478 260 h116 v34 h-116 z" fill="#fffdf8" stroke="#d4cdea" stroke-width="2" />
                      <path d="M 478 260 h116 l-12 -18 h-92 z" fill="#c9b9ec" />
                      <text x="482" y="286" class="map-label">宠物用品店</text>
                    </g>

                    <path d="M 18 178 C 148 166, 242 154, 354 168 S 574 208, 662 188" fill="none" stroke="#d7b25f" stroke-width="58" stroke-linecap="round" opacity="0.22" />
                    <path d="M 18 178 C 148 166, 242 154, 354 168 S 574 208, 662 188" fill="none" stroke="url(#road-gold)" stroke-width="48" stroke-linecap="round" />
                    <path d="M 18 178 C 148 166, 242 154, 354 168 S 574 208, 662 188" fill="none" stroke="#fff8d8" stroke-width="5" stroke-dasharray="18 16" stroke-linecap="round" />
                    <text x="76" y="151" class="map-road-label">幸福路</text>

                    <path d="M 330 -12 C 348 70, 360 138, 352 214 S 334 314, 350 384" fill="none" stroke="#4d998d" stroke-width="52" stroke-linecap="round" opacity="0.18" />
                    <path d="M 330 -12 C 348 70, 360 138, 352 214 S 334 314, 350 384" fill="none" stroke="url(#road-mint)" stroke-width="42" stroke-linecap="round" />
                    <path d="M 330 -12 C 348 70, 360 138, 352 214 S 334 314, 350 384" fill="none" stroke="#ecfbf6" stroke-width="5" stroke-dasharray="15 13" stroke-linecap="round" />
                    <text x="374" y="54" class="map-road-label">花园街</text>

                    <g class="map-crosswalk" opacity="0.92">
                      <path d="M 322 148 l58 10" />
                      <path d="M 319 160 l58 10" />
                      <path d="M 317 172 l58 10" />
                      <path d="M 314 184 l58 10" />
                    </g>
                    <circle cx="356" cy="174" r="18" fill="#fffdf8" stroke="#2e7f71" stroke-width="4" />
                    <circle cx="356" cy="174" r="6" fill="#2e7f71" />
                    <text x="290" y="222" class="map-small">幸福路与花园街交叉口</text>

                    <path class="map-walk-route" d="M 188 238 C 236 232, 296 220, 344 194 C 388 170, 426 169, 470 201" />
                    <text x="244" y="246" class="map-route-text">步行约 3 分钟</text>

                    <g transform="translate(138 202)" filter="url(#soft-shadow)">
                      <rect x="0" y="0" width="86" height="38" rx="10" fill="#2e7f71" />
                      <path d="M 14 11 h38 q10 0 14 10 l4 9 h-60 l4 -19 z" fill="#ffffff" opacity="0.92" />
                      <circle cx="26" cy="31" r="4" fill="#25313b" />
                      <circle cx="58" cy="31" r="4" fill="#25313b" />
                      <text x="-16" y="60" class="map-small">幸福路公交站</text>
                    </g>

                    <g transform="translate(248 264)" filter="url(#soft-shadow)">
                      <rect x="0" y="0" width="44" height="44" rx="10" fill="#25313b" />
                      <text x="14" y="30" fill="#fff" font-size="24" font-weight="900">P</text>
                      <text x="-10" y="66" class="map-small">临停位</text>
                    </g>

                    <g transform="translate(416 126)" filter="url(#soft-shadow)">
                      <path d="M 14 66 Q 14 24 52 12 Q 86 24 90 66 L 90 110 Q 90 122 78 122 L 26 122 Q 14 122 14 110 Z" fill="#fffdf8" stroke="#25313b" stroke-width="3" />
                      <path d="M 8 66 L 52 28 L 96 66 Z" fill="#f18b77" stroke="#25313b" stroke-width="3" />
                      <rect x="24" y="74" width="56" height="42" rx="8" fill="#6fbda7" />
                      <path d="M 28 78 q 6 12 12 0 q 6 12 12 0 q 6 12 12 0 q 6 12 12 0" fill="none" stroke="#fffdf8" stroke-width="5" stroke-linecap="round" />
                      <circle cx="39" cy="51" r="5" fill="#25313b" />
                      <circle cx="65" cy="51" r="5" fill="#25313b" />
                      <path d="M 45 61 Q 52 68 60 61" fill="none" stroke="#25313b" stroke-width="3" stroke-linecap="round" />
                      <circle cx="30" cy="37" r="10" fill="#fffdf8" stroke="#25313b" stroke-width="3" />
                      <circle cx="74" cy="37" r="10" fill="#fffdf8" stroke="#25313b" stroke-width="3" />
                      <text x="30" y="101" fill="#fff" font-size="22" font-weight="900">爪</text>
                    </g>
                    <path d="M 470 246 C 456 230, 448 213, 454 196 C 459 181, 475 174, 490 180 C 506 187, 512 204, 507 220 C 502 236, 488 247, 470 246 Z" fill="#f18b77" filter="url(#pin-glow)" />
                    <circle cx="480" cy="206" r="18" fill="#ffffff" stroke="#2e7f71" stroke-width="4" />
                    <text x="475" y="213" fill="#2e7f71" font-size="18" font-weight="900">店</text>
                    <text x="516" y="203" class="map-store-text">暖爪宠物洗护店</text>
                    <text x="516" y="226" class="map-small">幸福路 88 号沿街一层</text>
                    <g class="map-legend" transform="translate(510 22)">
                      <rect x="0" y="0" width="118" height="28" rx="14" fill="#ffffff" opacity="0.88" />
                      <circle cx="17" cy="14" r="5" fill="#f18b77" />
                      <text x="30" y="19">门店位置</text>
                    </g>
                  </svg>
                </div>
                <ul class="route-list">
                  <li>步行：幸福路公交站下车约 3 分钟</li>
                  <li>停车：门店东侧临停位，建议提前电话确认</li>
                  <li>导航：搜索“暖爪宠物洗护店 幸福路 88 号”</li>
                </ul>
              </div>
            </details>
          </div>
        </div>
      </div>

      <form class="form">
        <div class="field">
          <label for="name">主人称呼</label>
          <input id="name" name="name" placeholder="例如：王女士" required />
        </div>
        <div class="field">
          <label for="phone">联系方式</label>
          <input id="phone" name="phone" type="tel" inputmode="tel" placeholder="例如：138 0000 0000" pattern="[0-9\\s\\-+]{7,20}" required />
        </div>
        <div class="field">
          <label for="pet">宠物信息</label>
          <input id="pet" name="pet" placeholder="例如：比熊 / 5kg / 有点怕水" required />
        </div>
        <div class="field">
          <label for="service">预约项目</label>
          <select id="service" name="service">
            <option>基础净护</option>
            <option>精修造型</option>
            <option>皮毛养护</option>
            <option>短时寄养</option>
          </select>
        </div>
        <div class="field">
          <label for="arrivalTime">预计到店时间</label>
          <input id="arrivalTime" name="arrivalTime" type="time" value="09:00" aria-label="预计到店时间，默认每天早上九点" />
        </div>
        <div class="field">
          <label for="message">备注</label>
          <textarea id="message" name="message" placeholder="过敏史、造型偏好、补充说明"></textarea>
        </div>
        <button class="btn btn-primary" type="submit">提交预约</button>
        <p class="form-status" role="status" aria-live="polite"></p>
      </form>
    </section>
  </main>

  <footer>
    <span>© 2026 暖爪宠物洗护店</span>
    <span>犬猫洗护 / 造型修剪 / 皮毛护理 / 短时寄养</span>
  </footer>
`;

export default function Home() {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const form = pageRef.current?.querySelector<HTMLFormElement>("form.form");
    const button = form?.querySelector<HTMLButtonElement>('button[type="submit"]');
    const status = form?.querySelector<HTMLElement>(".form-status");

    if (!form || !button || !status) {
      return;
    }

    const handleSubmit = async (event: SubmitEvent) => {
      event.preventDefault();
      const formData = new FormData(form);
      button.textContent = "提交中...";
      button.setAttribute("disabled", "true");
      status.textContent = "";

      try {
        const response = await fetch("/api/appointments", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            name: formData.get("name"),
            phone: formData.get("phone"),
            pet: formData.get("pet"),
            service: formData.get("service"),
            arrivalTime: formData.get("arrivalTime"),
            message: formData.get("message")
          })
        });

        if (!response.ok) {
          throw new Error("Failed to submit appointment");
        }

        button.textContent = "已收到预约";
        status.textContent = "预约信息已记录，门店会在营业时间内联系确认。";
        form.reset();
      } catch {
        button.textContent = "提交预约";
        button.removeAttribute("disabled");
        status.textContent = "提交失败，请稍后重试或直接电话预约。";
      }
    };

    form.addEventListener("submit", handleSubmit);
    return () => form.removeEventListener("submit", handleSubmit);
  }, []);

  useEffect(() => {
    const carousel = pageRef.current?.querySelector<HTMLElement>(".review-carousel");
    const track = carousel?.querySelector<HTMLElement>(".reviews-track");
    const slides = Array.from(carousel?.querySelectorAll<HTMLElement>(".review-card") ?? []);
    const dotsWrap = carousel?.querySelector<HTMLElement>(".review-dots");
    const prev = carousel?.querySelector<HTMLButtonElement>(".review-prev");
    const next = carousel?.querySelector<HTMLButtonElement>(".review-next");

    if (!carousel || !track || !dotsWrap || !prev || !next || slides.length === 0) {
      return;
    }

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let current = 0;
    let timer: number | undefined;

    dotsWrap.innerHTML = "";
    const dots = slides.map((_, index) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "review-dot";
      dot.setAttribute("aria-label", `查看第 ${index + 1} 条评价`);
      dotsWrap.appendChild(dot);
      return dot;
    });

    const show = (index: number) => {
      current = (index + slides.length) % slides.length;
      track.style.transform = `translateX(-${current * 100}%)`;
      slides.forEach((slide, slideIndex) => {
        slide.classList.toggle("is-active", slideIndex === current);
        slide.setAttribute("aria-hidden", String(slideIndex !== current));
      });
      dots.forEach((dot, dotIndex) => {
        dot.classList.toggle("is-active", dotIndex === current);
        dot.setAttribute("aria-current", dotIndex === current ? "true" : "false");
      });
    };

    const stop = () => {
      if (timer) {
        window.clearInterval(timer);
        timer = undefined;
      }
    };

    const start = () => {
      if (!prefersReducedMotion && !timer) {
        timer = window.setInterval(() => show(current + 1), 4200);
      }
    };

    const handlePrev = () => {
      show(current - 1);
      stop();
      start();
    };
    const handleNext = () => {
      show(current + 1);
      stop();
      start();
    };

    prev.addEventListener("click", handlePrev);
    next.addEventListener("click", handleNext);
    carousel.addEventListener("mouseenter", stop);
    carousel.addEventListener("mouseleave", start);
    carousel.addEventListener("focusin", stop);
    carousel.addEventListener("focusout", start);
    dots.forEach((dot, index) => {
      dot.addEventListener("click", () => {
        show(index);
        stop();
        start();
      });
    });

    show(0);
    start();

    return () => {
      stop();
      prev.removeEventListener("click", handlePrev);
      next.removeEventListener("click", handleNext);
      carousel.removeEventListener("mouseenter", stop);
      carousel.removeEventListener("mouseleave", start);
      carousel.removeEventListener("focusin", stop);
      carousel.removeEventListener("focusout", start);
    };
  }, []);

  return <div ref={pageRef} dangerouslySetInnerHTML={{ __html: pageMarkup }} />;
}
