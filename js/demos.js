/**
 * Interactive Product Demo Renderers for Each "Demo Ad" Stage
 * Works identically inline in project cards and inside the Fullscreen Ad Modal.
 */
window.PortfolioDemos = (function () {
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function encodeBase62(num) {
    const alphabet = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let n = Math.max(1, Math.floor(num));
    let out = "";
    while (n > 0) {
      out = alphabet[n % 62] + out;
      n = Math.floor(n / 62);
    }
    return out.padStart(6, "g");
  }

  function simpleHash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return Math.abs(h);
  }

  function renderHealthcareDemo(container) {
    const state = {
      tab: "booking",
      slots: [
        { time: "10:00 AM", status: "free" },
        { time: "10:30 AM", status: "booked" },
        { time: "11:00 AM", status: "free" }
      ],
      heldIndex: null,
      fallbackMode: false,
      log: "SQLite partial unique index active: WHERE status IN ('HELD','CONFIRMED')."
    };

    function draw() {
      container.innerHTML = `
        <div class="demo-tabs">
          <button type="button" class="demo-tab ${state.tab === "booking" ? "active" : ""}" data-tab="booking">Patient Booking</button>
          <button type="button" class="demo-tab ${state.tab === "claude" ? "active" : ""}" data-tab="claude">Claude AI Brief</button>
          <button type="button" class="demo-tab ${state.tab === "cron" ? "active" : ""}" data-tab="cron">Calendar &amp; Cron</button>
        </div>
        <div class="demo-panel" id="hcPanel"></div>
      `;

      const panel = container.querySelector("#hcPanel");

      if (state.tab === "booking") {
        panel.innerHTML = `
          <div class="demo-mini-row">
            <strong style="font-size:0.84rem;">Dr. Sharma · Cardiology Slots</strong>
            <button type="button" class="demo-btn ghost" data-action="reset">Reset Demo</button>
          </div>
          <div class="demo-slot-grid">
            ${state.slots
              .map((s, idx) => {
                const label =
                  s.status === "booked"
                    ? `${s.time} · Booked`
                    : state.heldIndex === idx
                    ? `${s.time} · Held`
                    : `${s.time} · Free`;
                return `<button type="button" class="slot-btn ${
                  s.status === "booked" ? "booked" : state.heldIndex === idx ? "held" : ""
                }" data-slot="${idx}">${label}</button>`;
              })
              .join("")}
          </div>
          <div class="demo-mini-row">
            <span style="font-size:0.75rem;color:var(--text-muted);">
              ${state.heldIndex !== null ? `Slot ${state.slots[state.heldIndex].time} held for 120s.` : "Click a Free slot to acquire a 2-step hold."}
            </span>
            ${
              state.heldIndex !== null
                ? `<button type="button" class="demo-btn" data-action="confirm">Confirm Booking →</button>`
                : ""
            }
          </div>
          <div class="demo-log-box">${state.log}</div>
        `;

        panel.querySelectorAll("[data-slot]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const idx = Number(btn.getAttribute("data-slot"));
            const slot = state.slots[idx];
            if (slot.status === "booked") {
              state.log = `409 Conflict blocked at DB layer: Partial unique index rejected duplicate write for ${slot.time}.`;
            } else {
              state.heldIndex = idx;
              state.log = `Step 1/2: Row inserted with status='HELD' for ${slot.time}. Other concurrent requests are locked out.`;
            }
            draw();
          });
        });

        const confirmBtn = panel.querySelector('[data-action="confirm"]');
        if (confirmBtn) {
          confirmBtn.addEventListener("click", () => {
            const s = state.slots[state.heldIndex];
            s.status = "booked";
            state.log = `Step 2/2: ${s.time} CONFIRMED! Google Calendar synced (OAuth 2.0) & Nodemailer email queued.`;
            state.heldIndex = null;
            draw();
          });
        }

        panel.querySelector('[data-action="reset"]').addEventListener("click", () => {
          state.slots = [
            { time: "10:00 AM", status: "free" },
            { time: "10:30 AM", status: "booked" },
            { time: "11:00 AM", status: "free" }
          ];
          state.heldIndex = null;
          state.log = "Demo reset. SQLite partial unique index ready.";
          draw();
        });
      } else if (state.tab === "claude") {
        panel.innerHTML = `
          <div class="demo-mini-row">
            <strong style="font-size:0.84rem;">Anthropic Claude Clinical Summary</strong>
            <button type="button" class="demo-btn ghost" data-action="toggle-fallback">
              ${state.fallbackMode ? "Use Live Claude Mode" : "Test 15s Timeout Fallback"}
            </button>
          </div>
          <div class="ai-chat-bubble">
            ${
              state.fallbackMode
                ? `<strong>Fallback Template Active (15s Timeout Guard):</strong><br>Booking confirmed safely. Standard pre-visit vitals checklist attached so patient flow is never blocked.`
                : `<strong>Claude Pre-Visit Urgency Brief (Priority: Moderate):</strong><br>Patient reports 3-day recurring migraine + mild photophobia. Recommended: check BP &amp; review sleep history.<br><br><strong>Post-Visit Med Schedule:</strong> Sumatriptan 50mg PRN · Hydrate 2.5L/day.`
            }
          </div>
          <div class="demo-log-box">
            Latency guard: Promise.race([claudeCall, timeout(15000)]) → zero failed bookings on API latency spikes.
          </div>
        `;
        panel.querySelector('[data-action="toggle-fallback"]').addEventListener("click", () => {
          state.fallbackMode = !state.fallbackMode;
          draw();
        });
      } else {
        panel.innerHTML = `
          <div class="demo-mini-row">
            <strong style="font-size:0.84rem;">Automated Follow-up Pipeline</strong>
            <button type="button" class="demo-btn" data-action="run-cron">Run node-cron Tick</button>
          </div>
          <div class="pipeline-steps">
            <div class="pipe-node active">OAuth 2.0<br><small>Google Calendar</small></div>
            <div class="pipe-node active">Nodemailer<br><small>Confirmation Sent</small></div>
            <div class="pipe-node active">node-cron<br><small>Retry Queue: 0</small></div>
          </div>
          <div class="demo-log-box" id="cronLog">${state.log}</div>
        `;
        panel.querySelector('[data-action="run-cron"]').addEventListener("click", () => {
          state.log = `[node-cron @ ${new Date().toLocaleTimeString()}] Dispatched 2 medication reminders · retried 1 transient SMTP failure → 200 OK.`;
          draw();
        });
      }

      container.querySelectorAll(".demo-tab").forEach((t) => {
        t.addEventListener("click", () => {
          state.tab = t.getAttribute("data-tab");
          draw();
        });
      });
    }

    draw();
  }

  function renderMarketflowDemo(container) {
    const catalog = [
      { id: 1, name: "Pulse ANC Headphones", price: 4499, category: "Audio", stock: 14 },
      { id: 2, name: "Aero Mechanical Keyboard", price: 3299, category: "Setup", stock: 9 },
      { id: 3, name: "Lumen LED Desk Bar", price: 1899, category: "Setup", stock: 22 },
      { id: 4, name: "Vertex USB-C Pro Hub", price: 2199, category: "Accessories", stock: 18 }
    ];

    const state = {
      tab: "assistant",
      query: "",
      cart: [catalog[0]],
      aiReply: "Ask Gemini anything—answers stay strictly grounded in the live PostgreSQL catalog.",
      stripeState: "Ready for Checkout",
      generatedCopy: ""
    };

    function answerFromCatalog(q) {
      const lower = q.toLowerCase();
      if (lower.includes("audio") || lower.includes("headphone") || lower.includes("5000")) {
        return "From live inventory: Pulse ANC Headphones (₹4,499, 14 in stock) is our top active-noise-canceling pick under ₹5,000.";
      }
      if (lower.includes("desk") || lower.includes("wfh") || lower.includes("setup")) {
        return "Recommended WFH bundle in stock: Aero Mechanical Keyboard (₹3,299) + Lumen LED Desk Bar (₹1,899) = ₹5,198 total.";
      }
      const match = catalog.find((item) => item.name.toLowerCase().includes(lower) || item.category.toLowerCase().includes(lower));
      if (match) {
        return `In stock: ${match.name} at ₹${match.price.toLocaleString("en-IN")} (${match.stock} units available).`;
      }
      return `Live catalog has ${catalog.length} verified items ranging from ₹1,899 to ₹4,499. Try asking about "audio" or "WFH desk setup"!`;
    }

    function draw() {
      container.innerHTML = `
        <div class="demo-tabs">
          <button type="button" class="demo-tab ${state.tab === "assistant" ? "active" : ""}" data-tab="assistant">Gemini Shopper AI</button>
          <button type="button" class="demo-tab ${state.tab === "stripe" ? "active" : ""}" data-tab="stripe">Stripe Webhook (${state.cart.length})</button>
          <button type="button" class="demo-tab ${state.tab === "admin" ? "active" : ""}" data-tab="admin">Admin AI Copy</button>
        </div>
        <div class="demo-panel" id="mfPanel"></div>
      `;

      const panel = container.querySelector("#mfPanel");

      if (state.tab === "assistant") {
        panel.innerHTML = `
          <div class="demo-mini-row">
            <input type="text" class="demo-input" id="mfQuery" placeholder="Ask Gemini: e.g. Best audio under ₹5,000?" value="${escapeHtml(state.query)}" />
            <button type="button" class="demo-btn" id="mfAskBtn">Ask Gemini</button>
          </div>
          <div class="demo-mini-row" style="gap:0.35rem;">
            <button type="button" class="demo-btn ghost" data-preset="Best audio under 5000?">Best audio &lt; ₹5k</button>
            <button type="button" class="demo-btn ghost" data-preset="WFH desk setup?">WFH desk setup</button>
          </div>
          <div class="ai-chat-bubble">${state.aiReply}</div>
          <div class="catalog-grid">
            ${catalog
              .slice(0, 2)
              .map(
                (item) => `
                <div class="catalog-item">
                  <strong>${item.name}</strong>
                  <small>₹${item.price.toLocaleString("en-IN")} · ${item.stock} left</small>
                  <button type="button" class="demo-btn ghost" data-add="${item.id}">+ Add to Cart</button>
                </div>`
              )
              .join("")}
          </div>
        `;

        const ask = () => {
          const input = panel.querySelector("#mfQuery");
          state.query = input.value.trim();
          state.aiReply = answerFromCatalog(state.query || "audio");
          draw();
        };

        panel.querySelector("#mfAskBtn").addEventListener("click", ask);
        panel.querySelector("#mfQuery").addEventListener("keydown", (e) => {
          if (e.key === "Enter") ask();
        });
        panel.querySelectorAll("[data-preset]").forEach((btn) => {
          btn.addEventListener("click", () => {
            state.query = btn.getAttribute("data-preset");
            state.aiReply = answerFromCatalog(state.query);
            draw();
          });
        });
        panel.querySelectorAll("[data-add]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const id = Number(btn.getAttribute("data-add"));
            const found = catalog.find((c) => c.id === id);
            if (found) {
              state.cart.push(found);
              state.aiReply = `Added "${found.name}" to cart. Open the Stripe Webhook tab to complete fulfillment!`;
              draw();
            }
          });
        });
      } else if (state.tab === "stripe") {
        const total = state.cart.reduce((sum, i) => sum + i.price, 0);
        panel.innerHTML = `
          <div class="demo-mini-row">
            <strong style="font-size:0.84rem;">Cart Total: ₹${total.toLocaleString("en-IN")} (${state.cart.length} items)</strong>
            <button type="button" class="demo-btn" id="mfPayBtn">Trigger Stripe Webhook →</button>
          </div>
          <div class="pipeline-steps">
            <div class="pipe-node ${state.stripeState !== "Ready for Checkout" ? "active" : ""}">1. Stripe<br><small>Checkout Session</small></div>
            <div class="pipe-node ${state.stripeState === "Fulfilled" ? "active" : ""}">2. Webhook<br><small>Sig Verified</small></div>
            <div class="pipe-node ${state.stripeState === "Fulfilled" ? "active" : ""}">3. PostgreSQL<br><small>Order Fulfilled</small></div>
          </div>
          <div class="demo-log-box">Status: ${state.stripeState}</div>
        `;
        panel.querySelector("#mfPayBtn").addEventListener("click", () => {
          state.stripeState = "Fulfilled";
          draw();
        });
      } else {
        panel.innerHTML = `
          <div class="demo-mini-row">
            <strong style="font-size:0.84rem;">Admin Catalog Description Studio</strong>
            <button type="button" class="demo-btn" id="mfGenCopyBtn">Generate Gemini Copy</button>
          </div>
          <div class="ai-chat-bubble">
            ${
              state.generatedCopy ||
              "Click 'Generate Gemini Copy' to draft conversion-focused product specs for Aero Mechanical Keyboard."
            }
          </div>
          <div class="demo-log-box">Grounded admin endpoint: POST /api/admin/products/ai-description (JWT Admin Role required)</div>
        `;
        panel.querySelector("#mfGenCopyBtn").addEventListener("click", () => {
          state.generatedCopy =
            "<strong>Aero Mechanical Keyboard:</strong> Tactile hot-swappable switches, aircraft-grade aluminum deck, and ultra-low-latency wireless connectivity—engineered for deep coding sprints.";
          draw();
        });
      }

      container.querySelectorAll(".demo-tab").forEach((t) => {
        t.addEventListener("click", () => {
          state.tab = t.getAttribute("data-tab");
          draw();
        });
      });
    }

    draw();
  }

  function renderShortenerDemo(container) {
    const state = {
      strategy: "hash",
      counter: 1048576,
      url: "https://github.com/gouri-saxena06/distributed-url-shortener",
      shortCode: "k9X2mP",
      pipelineStep: 3,
      log: "DynamoDB conditional write: attribute_not_exists(shortCode) → 201 Created in 7ms."
    };

    function draw() {
      container.innerHTML = `
        <div class="demo-tabs">
          <button type="button" class="demo-tab ${state.strategy === "hash" ? "active" : ""}" data-strategy="hash">Strategy: Hash-Based</button>
          <button type="button" class="demo-tab ${state.strategy === "counter" ? "active" : ""}" data-strategy="counter">Strategy: Counter + Base62</button>
        </div>
        <div class="demo-panel">
          <div class="demo-mini-row">
            <input type="url" class="demo-input" id="shortUrlInput" value="${escapeHtml(state.url)}" placeholder="Paste long URL..." />
            <button type="button" class="demo-btn" id="shortenNowBtn">Shorten URL</button>
          </div>

          <div class="pipeline-steps">
            <div class="pipe-node ${state.pipelineStep >= 1 ? "active" : ""}">API Gateway<br><small>REST Route</small></div>
            <div class="pipe-node ${state.pipelineStep >= 2 ? "active" : ""}">AWS Lambda<br><small>${state.strategy === "hash" ? "Hash + Base62" : "Counter + Base62"}</small></div>
            <div class="pipe-node ${state.pipelineStep >= 3 ? "active" : ""}">DynamoDB<br><small>Optimistic Lock</small></div>
          </div>

          <div class="demo-mini-row" style="padding:0.6rem 0.75rem;border-radius:10px;background:var(--bg-stage);border:1px solid var(--border);">
            <span style="font-family:var(--font-mono);font-size:0.82rem;color:var(--emerald);">https://gouri.sh/${state.shortCode}</span>
            <button type="button" class="demo-btn ghost" id="collisionBtn">Simulate Collision Retry</button>
          </div>

          <div class="demo-log-box">${state.log}</div>
        </div>
      `;

      container.querySelectorAll("[data-strategy]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.strategy = btn.getAttribute("data-strategy");
          state.log = `Switched KeyGeneratorStrategy -> ${
            state.strategy === "hash" ? "HashKeyStrategy" : "CounterBase62Strategy"
          } (Strategy Design Pattern).`;
          draw();
        });
      });

      const shortenAction = () => {
        const inputVal = container.querySelector("#shortUrlInput").value.trim() || state.url;
        state.url = inputVal;
        if (state.strategy === "hash") {
          state.shortCode = encodeBase62(simpleHash(inputVal));
          state.log = `HashKeyStrategy -> Base62("${state.shortCode}") · DynamoDB PutItem(ConditionExpression: attribute_not_exists) succeeded in 6ms.`;
        } else {
          state.counter += 1;
          state.shortCode = encodeBase62(state.counter);
          state.log = `CounterStrategy (#${state.counter}) -> Base62("${state.shortCode}") · zero collision risk, 5ms Lambda execution.`;
        }
        state.pipelineStep = 3;
        draw();
      };
      container.querySelector("#shortenNowBtn").addEventListener("click", shortenAction);
      container.querySelector("#shortUrlInput").addEventListener("keydown", (e) => {
        if (e.key === "Enter") shortenAction();
      });

      container.querySelector("#collisionBtn").addEventListener("click", () => {
        state.shortCode = encodeBase62(simpleHash(state.url + Date.now()));
        state.log = `ConditionalCheckFailedException caught! Retried with salted Base62("${state.shortCode}") without application-level locking.`;
        draw();
      });
    }

    draw();
  }

  function renderResumeMatcherDemo(container) {
    const state = {
      resume: "Python, Node.js, Express, PostgreSQL, AWS Lambda, Claude API, LangChain",
      jd: "Python, PostgreSQL, AWS Lambda, REST APIs, Docker, LangChain"
    };

    function compute() {
      const rTokens = state.resume.toLowerCase().split(/[\s,]+/).filter(Boolean);
      const jTokens = Array.from(new Set(state.jd.toLowerCase().split(/[\s,]+/).filter((t) => t.length > 1)));
      const matched = jTokens.filter((t) => rTokens.includes(t));
      const missing = jTokens.filter((t) => !rTokens.includes(t));
      const score = jTokens.length ? Math.round((matched.length / jTokens.length) * 100) : 0;
      return { score, matched, missing };
    }

    function draw() {
      const res = compute();
      container.innerHTML = `
        <div class="demo-panel">
          <div class="demo-mini-row">
            <strong style="font-size:0.84rem;">Resume vs Job Description Matcher</strong>
            <span class="ad-badge">Match Score: ${res.score}%</span>
          </div>
          <label style="font-size:0.74rem;color:var(--text-muted);">Candidate Skills</label>
          <input class="demo-input" id="rmResume" value="${escapeHtml(state.resume)}" />
          <label style="font-size:0.74rem;color:var(--text-muted);">Job Description Keywords</label>
          <input class="demo-input" id="rmJd" value="${escapeHtml(state.jd)}" />
          <button type="button" class="demo-btn" id="rmRunBtn">Analyze Fit →</button>
          <div class="demo-log-box">
            <strong>Matched:</strong> ${res.matched.join(", ") || "None"}<br>
            <strong>Missing Gaps:</strong> ${res.missing.join(", ") || "None — 100% covered!"}
          </div>
        </div>
      `;
      container.querySelector("#rmRunBtn").addEventListener("click", () => {
        state.resume = container.querySelector("#rmResume").value;
        state.jd = container.querySelector("#rmJd").value;
        draw();
      });
    }
    draw();
  }

  function renderStressAiDemo(container) {
    const state = { sleep: 7, workload: 6, breaks: 2 };
    function draw() {
      const raw = Math.max(0, Math.min(100, Math.round((10 - state.sleep) * 8 + state.workload * 6 - state.breaks * 5)));
      const level = raw < 35 ? "Low Stress" : raw < 65 ? "Moderate Stress" : "Elevated Stress";
      container.innerHTML = `
        <div class="demo-panel">
          <div class="demo-mini-row">
            <strong style="font-size:0.84rem;">AI Stress Signal Estimator</strong>
            <span class="ad-badge">${level} (${raw}/100)</span>
          </div>
          <label style="font-size:0.75rem;color:var(--text-muted);">Sleep Hours: <strong>${state.sleep}h</strong></label>
          <input type="range" min="3" max="10" value="${state.sleep}" id="stSleep" />
          <label style="font-size:0.75rem;color:var(--text-muted);">Daily Workload Intensity (1–10): <strong>${state.workload}</strong></label>
          <input type="range" min="1" max="10" value="${state.workload}" id="stWork" />
          <label style="font-size:0.75rem;color:var(--text-muted);">Mindful Breaks Taken: <strong>${state.breaks}</strong></label>
          <input type="range" min="0" max="6" value="${state.breaks}" id="stBreaks" />
          <div class="ai-chat-bubble">
            ${
              raw < 35
                ? "Healthy baseline detected. Keep steady hydration and consistent sleep timing."
                : raw < 65
                ? "Moderate cognitive load. Schedule a 10-minute screen-free walk before evening wrap-up."
                : "Elevated stress signal! Prioritize rest, reduce context-switching, and take a breathing reset."
            }
          </div>
        </div>
      `;
      container.querySelector("#stSleep").addEventListener("input", (e) => {
        state.sleep = Number(e.target.value);
        draw();
      });
      container.querySelector("#stWork").addEventListener("input", (e) => {
        state.workload = Number(e.target.value);
        draw();
      });
      container.querySelector("#stBreaks").addEventListener("input", (e) => {
        state.breaks = Number(e.target.value);
        draw();
      });
    }
    draw();
  }

  function renderBondPricingDemo(container) {
    const state = { face: 1000, coupon: 6, yieldRate: 5, years: 5 };
    function calcPrice() {
      const c = (state.face * (state.coupon / 100));
      const y = state.yieldRate / 100;
      let pv = 0;
      for (let t = 1; t <= state.years; t++) {
        pv += c / Math.pow(1 + y, t);
      }
      pv += state.face / Math.pow(1 + y, state.years);
      return pv;
    }

    function draw() {
      const price = calcPrice();
      const status =
        Math.abs(price - state.face) < 1
          ? "Trading at Par"
          : price > state.face
          ? "Trading at Premium"
          : "Trading at Discount";
      container.innerHTML = `
        <div class="demo-panel">
          <div class="demo-mini-row">
            <strong style="font-size:0.84rem;">Discounted Cash Flow Bond Pricer</strong>
            <span class="ad-badge">₹${price.toFixed(2)} · ${status}</span>
          </div>
          <div class="catalog-grid">
            <label style="font-size:0.75rem;color:var(--text-muted);">Face Value (₹)
              <input type="number" class="demo-input" id="bpFace" value="${state.face}" min="100" step="100" style="width:100%;margin-top:4px;" />
            </label>
            <label style="font-size:0.75rem;color:var(--text-muted);">Coupon Rate (%)
              <input type="number" class="demo-input" id="bpCoupon" value="${state.coupon}" min="0" max="25" step="0.5" style="width:100%;margin-top:4px;" />
            </label>
            <label style="font-size:0.75rem;color:var(--text-muted);">Market Yield (%)
              <input type="number" class="demo-input" id="bpYield" value="${state.yieldRate}" min="0.5" max="25" step="0.5" style="width:100%;margin-top:4px;" />
            </label>
            <label style="font-size:0.75rem;color:var(--text-muted);">Years to Maturity
              <input type="number" class="demo-input" id="bpYears" value="${state.years}" min="1" max="30" style="width:100%;margin-top:4px;" />
            </label>
          </div>
          <button type="button" class="demo-btn" id="bpCalcBtn">Recalculate Bond Price</button>
          <div class="demo-log-box">
            Annual Coupon: ₹${((state.face * state.coupon) / 100).toFixed(2)} · Present Value across ${state.years} periods at ${state.yieldRate}% yield = ₹${price.toFixed(2)}.
          </div>
        </div>
      `;
      container.querySelector("#bpCalcBtn").addEventListener("click", () => {
        state.face = Math.max(100, Number(container.querySelector("#bpFace").value) || 1000);
        state.coupon = Math.max(0, Number(container.querySelector("#bpCoupon").value) || 0);
        state.yieldRate = Math.max(0.5, Number(container.querySelector("#bpYield").value) || 5);
        state.years = Math.max(1, Math.min(30, Number(container.querySelector("#bpYears").value) || 5));
        draw();
      });
    }
    draw();
  }

  function renderVotingDemo(container) {
    const state = {
      votes: [14, 11, 8],
      names: ["Proposal A · Open Campus Wi-Fi", "Proposal B · 24/7 Lab Access", "Proposal C · AI Study Credits"],
      receipt: "Ready to cast a verifiable ballot."
    };

    function draw() {
      const total = state.votes.reduce((a, b) => a + b, 0);
      container.innerHTML = `
        <div class="demo-panel">
          <div class="demo-mini-row">
            <strong style="font-size:0.84rem;">Decentralized Ballot Simulator</strong>
            <span class="ad-badge">Total Votes: ${total}</span>
          </div>
          ${state.names
            .map((n, idx) => {
              const pct = total ? Math.round((state.votes[idx] / total) * 100) : 0;
              return `
                <div class="demo-mini-row" style="padding:0.45rem 0.65rem;border-radius:8px;background:var(--bg-stage);border:1px solid var(--border);">
                  <div style="flex:1;">
                    <div style="font-size:0.78rem;font-weight:600;">${n}</div>
                    <div style="font-size:0.7rem;color:var(--text-soft);">${state.votes[idx]} votes (${pct}%)</div>
                  </div>
                  <button type="button" class="demo-btn" data-vote="${idx}">Cast Vote</button>
                </div>
              `;
            })
            .join("")}
          <div class="demo-log-box">${state.receipt}</div>
        </div>
      `;
      container.querySelectorAll("[data-vote]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const i = Number(btn.getAttribute("data-vote"));
          state.votes[i] += 1;
          const hash = encodeBase62(simpleHash(state.names[i] + Date.now()));
          state.receipt = `Ballot recorded for ${state.names[i]} · Receipt Hash: 0x${hash}F9A`;
          draw();
        });
      });
    }
    draw();
  }

  function renderTaskFlowDemo(container) {
    const state = {
      tasks: [
        { text: "Review API endpoints in Postman", status: "Done" },
        { text: "Deploy portfolio demo ads", status: "In Progress" },
        { text: "Practice LeetCode graph problems", status: "To Do" }
      ],
      draft: ""
    };

    function draw() {
      container.innerHTML = `
        <div class="demo-panel">
          <div class="demo-mini-row">
            <input type="text" class="demo-input" id="tfInput" value="${escapeHtml(state.draft)}" placeholder="Add a new task..." />
            <button type="button" class="demo-btn" id="tfAddBtn">+ Add Task</button>
          </div>
          ${state.tasks
            .map(
              (t, idx) => `
            <div class="demo-mini-row" style="padding:0.45rem 0.65rem;border-radius:8px;background:var(--bg-stage);border:1px solid var(--border);">
              <span style="font-size:0.79rem;">${escapeHtml(t.text)}</span>
              <button type="button" class="demo-btn ghost" data-cycle="${idx}">${t.status}</button>
            </div>`
            )
            .join("")}
        </div>
      `;
      const addTask = () => {
        const val = container.querySelector("#tfInput").value.trim();
        if (!val) return;
        state.tasks.unshift({ text: val, status: "To Do" });
        state.draft = "";
        draw();
      };
      container.querySelector("#tfAddBtn").addEventListener("click", addTask);
      container.querySelector("#tfInput").addEventListener("keydown", (e) => {
        if (e.key === "Enter") addTask();
      });
      container.querySelectorAll("[data-cycle]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.getAttribute("data-cycle"));
          const order = ["To Do", "In Progress", "Done"];
          const next = order[(order.indexOf(state.tasks[idx].status) + 1) % order.length];
          state.tasks[idx].status = next;
          draw();
        });
      });
    }
    draw();
  }

  function renderMediGuideDemo(container) {
    const guides = {
      Hydration: "Oral rehydration, steady water intake (2–3L/day), and rest during mild dehydration or fever.",
      FirstAid: "Clean minor cuts with running water, apply sterile dressing, and seek clinical care for deep wounds.",
      Sleep: "Maintain a consistent sleep/wake window and avoid bright blue light 45 minutes before bed."
    };
    const state = { topic: "Hydration" };
    function draw() {
      container.innerHTML = `
        <div class="demo-tabs">
          ${Object.keys(guides)
            .map(
              (k) =>
                `<button type="button" class="demo-tab ${state.topic === k ? "active" : ""}" data-topic="${k}">${k}</button>`
            )
            .join("")}
        </div>
        <div class="demo-panel">
          <strong style="font-size:0.86rem;">My Medi Guide — ${state.topic}</strong>
          <div class="ai-chat-bubble">${guides[state.topic]}</div>
          <div class="demo-log-box">Informational reference guide only — consult a licensed clinician for diagnosis.</div>
        </div>
      `;
      container.querySelectorAll("[data-topic]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.topic = btn.getAttribute("data-topic");
          draw();
        });
      });
    }
    draw();
  }

  function renderJavaFseDemo(container) {
    const modules = [
      { name: "Java OOP & Collections", desc: "Clean classes, Strategy pattern, and data structure problem solving." },
      { name: "Frontend Web UI", desc: "Responsive HTML5, CSS3, and interactive JavaScript DOM state management." },
      { name: "REST & Persistence", desc: "Structured API design, input validation, and relational database queries." }
    ];
    const state = { idx: 0 };
    function draw() {
      container.innerHTML = `
        <div class="demo-tabs">
          ${modules
            .map(
              (m, i) =>
                `<button type="button" class="demo-tab ${state.idx === i ? "active" : ""}" data-mod="${i}">Module ${i + 1}</button>`
            )
            .join("")}
        </div>
        <div class="demo-panel">
          <strong style="font-size:0.86rem;">${modules[state.idx].name}</strong>
          <div class="ai-chat-bubble">${modules[state.idx].desc}</div>
          <div class="demo-log-box">Repo: github.com/gouri-saxena06/Digital-Nurture-JavaFSE</div>
        </div>
      `;
      container.querySelectorAll("[data-mod]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.idx = Number(btn.getAttribute("data-mod"));
          draw();
        });
      });
    }
    draw();
  }

  function renderPortfolioMetaDemo(container) {
    container.innerHTML = `
      <div class="demo-panel">
        <strong style="font-size:0.86rem;">Portfolio Interactive Engine</strong>
        <div class="ai-chat-bubble">
          Zero-build HTML5 + CSS3 + Vanilla JS architecture powering live product demo ads across all 11 GitHub repositories, dark/light theming, and fullscreen interactive modals.
        </div>
        <div class="demo-log-box">Repo: github.com/gouri-saxena06/Portfolio</div>
      </div>
    `;
  }

  function mount(type, container, project) {
    if (project && project.videoUrl) {
      container.innerHTML = `
        <video controls autoplay muted loop playsinline style="width:100%;height:100%;border-radius:12px;object-fit:cover;">
          <source src="${project.videoUrl}" />
        </video>
      `;
      return;
    }
    if (type === "healthcare") renderHealthcareDemo(container);
    else if (type === "marketflow") renderMarketflowDemo(container);
    else if (type === "shortener") renderShortenerDemo(container);
    else if (type === "resume-matcher") renderResumeMatcherDemo(container);
    else if (type === "stress-ai") renderStressAiDemo(container);
    else if (type === "bond-pricing") renderBondPricingDemo(container);
    else if (type === "voting") renderVotingDemo(container);
    else if (type === "taskflow") renderTaskFlowDemo(container);
    else if (type === "medi-guide") renderMediGuideDemo(container);
    else if (type === "java-fse") renderJavaFseDemo(container);
    else renderPortfolioMetaDemo(container);
  }

  return { mount };
})();
