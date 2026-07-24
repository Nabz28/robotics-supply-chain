/* LBC Robotics Supply Chain — charts + interactions */
(function () {
  var GOLD = "#d4af5f", BLUE = "#5b9bd5", DIM = "#8fa3bd", UP = "#4cc38a", DOWN = "#e5544b";
  var AXIS = { axisLine: { lineStyle: { color: "#1e3a5f" } }, axisLabel: { color: DIM, fontFamily: "Inter", fontSize: 11 }, splitLine: { lineStyle: { color: "rgba(30,58,95,0.5)" } } };
  var TXT = { color: "#e9eef7", fontFamily: "Inter" };

  function mk(id) {
    var el = document.getElementById(id);
    if (!el || typeof echarts === "undefined") return null;
    return echarts.init(el, null, { renderer: "canvas" });
  }
  var charts = [];

  /* ---------- 1. Installations by country ---------- */
  var installs = mk("chart-installs");
  if (installs) {
    installs.setOption({
      textStyle: TXT,
      grid: { left: 8, right: 60, top: 10, bottom: 10, containLabel: true },
      xAxis: Object.assign({}, AXIS, { type: "value", axisLabel: { color: DIM, formatter: function (v) { return v / 1000 + "k"; } } }),
      yAxis: Object.assign({}, AXIS, { type: "category", inverse: true, splitLine: { show: false }, data: ["China", "Japan", "United States", "South Korea", "Germany", "India"] }),
      series: [{
        type: "bar",
        data: [
          { value: 295000, itemStyle: { color: GOLD } },
          { value: 44500, itemStyle: { color: "#2e5788" } },
          { value: 34200, itemStyle: { color: "#2e5788" } },
          { value: 30600, itemStyle: { color: "#2e5788" } },
          { value: 26982, itemStyle: { color: "#2e5788" } },
          { value: 9100, itemStyle: { color: "#2e5788" } }
        ],
        barWidth: "62%",
        label: { show: true, position: "right", color: "#c9d6e8", fontSize: 11, formatter: function (p) { return (p.value / 1000).toFixed(p.value < 20000 ? 1 : 0) + "k"; } }
      }],
      tooltip: { trigger: "item", backgroundColor: "#132747", borderColor: "#1e3a5f", textStyle: { color: "#e9eef7" }, formatter: "{b}: {c} units (2024)" }
    });
    charts.push(installs);
  }

  /* ---------- 2. Humanoid unit forecasts, log scale ---------- */
  var tam = mk("chart-tam");
  if (tam) {
    var pts = [
      { name: "UBS base (today)", xy: [2025, 15000], c: DIM },
      { name: "BofA", xy: [2026, 90000], c: BLUE },
      { name: "BofA", xy: [2030, 1200000], c: BLUE },
      { name: "Goldman Sachs", xy: [2035, 1400000], c: GOLD },
      { name: "UBS", xy: [2050, 86000000], c: BLUE },
      { name: "Citi", xy: [2050, 648000000], c: BLUE },
      { name: "Morgan Stanley", xy: [2050, 1000000000], c: GOLD }
    ];
    tam.setOption({
      textStyle: TXT,
      grid: { left: 10, right: 30, top: 30, bottom: 10, containLabel: true },
      xAxis: Object.assign({}, AXIS, { type: "value", min: 2024, max: 2052, axisLabel: { color: DIM, formatter: function (v) { return v; } }, splitLine: { show: false } }),
      yAxis: Object.assign({}, AXIS, { type: "log", logBase: 10, min: 5000, max: 3000000000, axisLabel: { color: DIM, formatter: function (v) { if (v >= 1e9) return v / 1e9 + "bn"; if (v >= 1e6) return v / 1e6 + "m"; return v / 1e3 + "k"; } } }),
      series: [
        {
          type: "line", symbol: "none", silent: true,
          data: [[2025, 15000], [2030, 1000000], [2040, 40000000], [2050, 700000000]],
          lineStyle: { type: "dashed", color: "rgba(212,175,95,0.35)", width: 2 }
        },
        {
          type: "scatter",
          symbolSize: 14,
          data: pts.map(function (p) { return { name: p.name, value: p.xy, itemStyle: { color: p.c, borderColor: "#081120", borderWidth: 2 } }; }),
          label: { show: true, position: "right", color: "#c9d6e8", fontSize: 11, formatter: function (p) { var v = p.value[1]; var s = v >= 1e9 ? "1bn" : v >= 1e6 ? (v / 1e6) + "m" : (v / 1e3) + "k"; return p.name + "  " + s; } }
        }
      ],
      tooltip: { trigger: "item", backgroundColor: "#132747", borderColor: "#1e3a5f", textStyle: { color: "#e9eef7" }, formatter: function (p) { return p.name + "<br>" + p.value[0] + ": " + p.value[1].toLocaleString() + " humanoids"; } }
    });
    charts.push(tam);
  }

  /* ---------- 3. BOM treemap ---------- */
  var bom = mk("chart-bom");
  if (bom) {
    bom.setOption({
      textStyle: TXT,
      tooltip: { backgroundColor: "#132747", borderColor: "#1e3a5f", textStyle: { color: "#e9eef7" }, formatter: function (p) { return p.name + ": ~" + p.value + "% of BOM"; } },
      series: [{
        type: "treemap",
        roam: false, nodeClick: false, breadcrumb: { show: false },
        left: 0, right: 0, top: 0, bottom: 0,
        label: { show: true, fontFamily: "Inter", fontSize: 12, fontWeight: 600, formatter: "{b}\n{c}%" },
        itemStyle: { borderColor: "#081120", borderWidth: 2, gapWidth: 2 },
        data: [
          {
            name: "Actuation ~50%", value: 50,
            itemStyle: { color: "#a8853d" },
            children: [
              { name: "Roller screws", value: 19, itemStyle: { color: "#d4af5f" } },
              { name: "Dexterous hands", value: 17, itemStyle: { color: "#c19b4e" } },
              { name: "Rotary joints", value: 14, itemStyle: { color: "#a8853d" } }
            ]
          },
          { name: "Sensing", value: 15, itemStyle: { color: "#3d6ea5" } },
          { name: "Compute", value: 12, itemStyle: { color: "#5b9bd5" } },
          { name: "Battery", value: 5, itemStyle: { color: "#2c8c64" } },
          { name: "Structure + other", value: 18, itemStyle: { color: "#31507d" } }
        ]
      }]
    });
    charts.push(bom);
  }

  /* ---------- 4. One-year moves diverging bar ---------- */
  var moves = mk("chart-moves");
  if (moves) {
    var data = [
      ["Hesai (lidar)", 459], ["MP Materials (rare earths)", 230], ["Nippon Thompson (bearings)", 220],
      ["Harmonic Drive (reducers)", 115], ["Sanhua (actuators)", 96], ["Orbbec (3D vision)", 82],
      ["Hengli (roller screws)", 70], ["Leaderdrive (reducers)", 40],
      ["RoboSense (lidar)", -36], ["Intuitive (surgical)", -38], ["Yaskawa (servos)", -47]
    ];
    moves.setOption({
      textStyle: TXT,
      grid: { left: 8, right: 56, top: 6, bottom: 6, containLabel: true },
      xAxis: Object.assign({}, AXIS, { type: "value", axisLabel: { color: DIM, formatter: "{value}%" } }),
      yAxis: Object.assign({}, AXIS, { type: "category", inverse: true, splitLine: { show: false }, data: data.map(function (d) { return d[0]; }), axisLabel: { color: "#c9d6e8", fontSize: 11 } }),
      series: [{
        type: "bar", barWidth: "58%",
        data: data.map(function (d) {
          var highlight = d[0].indexOf("RoboSense") === 0;
          return { value: d[1], itemStyle: { color: d[1] >= 0 ? (d[1] > 200 ? "#e5544b" : "#c98a4a") : (highlight ? UP : "#31507d") } };
        }),
        label: { show: true, position: "right", color: "#c9d6e8", fontSize: 11, formatter: function (p) { return (p.value > 0 ? "+" : "") + p.value + "%"; } }
      }],
      tooltip: { trigger: "item", backgroundColor: "#132747", borderColor: "#1e3a5f", textStyle: { color: "#e9eef7" }, formatter: "{b}: {c}% (12m to Jul 2026)" }
    });
    charts.push(moves);
  }

  /* ---------- 5. P/E gap ---------- */
  var pe = mk("chart-pe");
  if (pe) {
    var peData = [
      { n: "Harmonic Drive", v: 404, c: "#e5544b", note: "TTM" },
      { n: "Cognex", v: 59, c: "#31507d", note: "TTM" },
      { n: "Inovance", v: 39, c: "#31507d", note: "TTM" },
      { n: "Nabtesco", v: 36, c: UP, note: "TTM" },
      { n: "Nippon Thompson", v: 31, c: "#31507d", note: "TTM" },
      { n: "Melexis", v: 24, c: UP, note: "TTM" }
    ];
    pe.setOption({
      textStyle: TXT,
      grid: { left: 8, right: 60, top: 6, bottom: 8, containLabel: true },
      xAxis: Object.assign({}, AXIS, { type: "log", logBase: 10, min: 10, max: 600, axisLabel: { color: DIM, formatter: "{value}x" } }),
      yAxis: Object.assign({}, AXIS, { type: "category", inverse: true, splitLine: { show: false }, data: peData.map(function (d) { return d.n; }), axisLabel: { color: "#c9d6e8", fontSize: 11 } }),
      series: [{
        type: "bar", barWidth: "58%",
        data: peData.map(function (d) { return { value: d.v, itemStyle: { color: d.c } }; }),
        label: { show: true, position: "right", color: "#c9d6e8", fontSize: 11, formatter: "{c}x" }
      }],
      tooltip: { trigger: "item", backgroundColor: "#132747", borderColor: "#1e3a5f", textStyle: { color: "#e9eef7" }, formatter: "{b}: {c}x trailing earnings (Jul 2026, log scale)" }
    });
    charts.push(pe);
  }

  window.addEventListener("resize", function () { charts.forEach(function (c) { c.resize(); }); });

  /* ---------- value chain stack ---------- */
  var LAYERS = [
    {
      no: "1", title: "Applications", tag: "where robots earn revenue · adoption order is strict",
      nodes: [
        { name: "Warehousing (first)", lead: "Amazon: 1m+ robots · Symbotic SYM: $22.7bn backlog", moat: "Structured environments adopt first. 75% of Amazon deliveries are robot-assisted.", chip: ["mid", "SCALING NOW"] },
        { name: "Auto factories (second)", lead: "Fanuc robots +11% on EV lines", moat: "Carmakers are the universal first customer for every humanoid pilot: BMW, Mercedes, BYD, Hyundai.", chip: ["mid", "SCALING NOW"] },
        { name: "Electronics (frontier)", lead: "Foxconn 2317.TW", moat: "Confirmed: humanoids on its Houston Nvidia server line, Q1 2026. The robot-foundry signal.", chip: ["cool", "EARLY"] },
        { name: "Surgery (margin)", lead: "Intuitive ISRG: $10.1bn revenue, +21%", moat: "11,106 systems installed, yet the stock fell 38% YTD 2026. Even great robot stories de-rate.", chip: ["na", "MATURE"] }
      ]
    },
    {
      no: "2", title: "Robot OEMs", tag: "brands assemble · China took majority share at home",
      nodes: [
        { name: "The Big 4 (squeezed)", lead: "Fanuc 6954.T · Yaskawa 6506.T · ABB · KUKA", moat: "Global share fell ~60% to ~45% in a decade. ABB just sold robotics to SoftBank for $5.4bn.", chip: ["na", "SHARE LOSERS"] },
        { name: "China's champions", lead: "Estun 002747.SZ · Inovance 300124.SZ", moat: "Estun is now the #1 brand in China (10.5%). Chinese brands: 52% of the home market.", chip: ["mid", "PARTIAL"] },
        { name: "Humanoid makers", lead: "UBTech 9880.HK · Unitree (IPO) · Figure · Tesla", moat: "China ships thousands, America raises billions. The brand layer is the riskiest place in the chain.", chip: ["hot", "HYPE PRICED"] },
        { name: "Warehouse systems", lead: "Daifuku 6383.T · Symbotic SYM · Geek+ 2590.HK", moat: "Daifuku: world #1, record profit. Symbotic: 84% Walmart-dependent.", chip: ["mid", "PARTIAL"] }
      ]
    },
    {
      no: "3", title: "Actuation", tag: "40-60% of humanoid cost · fewer than 10 qualified suppliers",
      nodes: [
        { name: "Harmonic reducers", lead: "Harmonic Drive 6324.T · Leaderdrive 688017.SS", moat: "Global #1 in strain wave gears, a century of IP. The market noticed: ~400x trailing earnings.", chip: ["hot", "FULLY PRICED"] },
        { name: "RV reducers", lead: "Nabtesco 6268.T", moat: "~60% of RV reducers for big robots, duopoly with Sumitomo above 80%. Only 36x. The relative-value trade.", chip: ["cool", "LAGGING"] },
        { name: "Planetary roller screws", lead: "Rollvis · GSA · Ewellix (Schaeffler)", moat: "~19% of Optimus cost. Four Western firms make ~80% of supply. All capacity constrained, none purely listed.", chip: ["na", "NO PURE PLAY"] },
        { name: "Frameless motors", lead: "Regal Rexnord RRX (Kollmorgen)", moat: "The muscle in all 28 Optimus actuators. $30m/yr humanoid business secured, $200m flagged by JPM.", chip: ["mid", "STARTING"] },
        { name: "Precision bearings", lead: "Nippon Thompson 6480.T · Timken TKR", moat: "Thin crossed-roller bearings win under every joint design. IKO ran +220%; Timken did not move.", chip: ["mid", "SPLIT"] },
        { name: "Dexterous hands", lead: "Maxon · Faulhaber · Orbray (all private)", moat: "Hands are 17% of BOM. Three private firms hold 70-80% of the coreless micro-motor market.", chip: ["na", "NOT LISTED"] }
      ]
    },
    {
      no: "4", title: "Sensing", tag: "10-20% of BOM · the fastest growing slice",
      nodes: [
        { name: "Joint position chips", lead: "Melexis MELE.BR", moat: "Every joint needs one. Top-3 magnetic position IC house at 24x, priced for the auto downturn, robotics at zero.", chip: ["cool", "NOT PRICED"] },
        { name: "Robot lidar", lead: "Hesai HSAI · RoboSense 2498.HK", moat: "Hesai +459%. RoboSense shipped the most robot lidars on earth (+1,142% units) and fell 36%.", chip: ["cool", "SPLIT"] },
        { name: "3D depth cameras", lead: "Orbbec 688322.SS", moat: "Turned profitable, designed into multiple humanoids. +82%: the market found it.", chip: ["hot", "RE-RATED"] },
        { name: "Force/torque sensors", lead: "ATI (Novanta NOVT) · Bota (private)", moat: "Wrists and ankles. 40% CAGR market, but Novanta is too diversified for it to move the stock.", chip: ["mid", "BURIED"] },
        { name: "Machine vision", lead: "Keyence 6861.T · Cognex CGNX", moat: "The incumbent eyes of industry. Robots are one client industry among many.", chip: ["na", "DIVERSIFIED"] }
      ]
    },
    {
      no: "5", title: "Compute + AI", tag: "10-15% of BOM · the platform layer",
      nodes: [
        { name: "The robot brain", lead: "Nvidia NVDA", moat: "Jetson Thor + Isaac GR00T is becoming the standard. Robotics is ~1% of revenue, growing 72%. A free option inside the AI story.", chip: ["mid", "FREE OPTION"] },
        { name: "China compute", lead: "Horizon 9660.HK · Rockchip 603893.SS", moat: "RK3588 is the de facto brain of low-cost Chinese humanoids.", chip: ["mid", "PARTIAL"] },
        { name: "Foundation models", lead: "Skild (&gt;$14bn) · Physical Intelligence · DeepMind", moat: "$2.2bn of 2025 VC went here. No clean public proxy exists.", chip: ["na", "PRIVATE"] }
      ]
    },
    {
      no: "6", title: "Materials + machines", tag: "the physical constraints nobody prices",
      nodes: [
        { name: "Rare earth magnets", lead: "China ~90% · MP Materials MP · Lynas LYC.AX", moat: "2-4 kg per humanoid. 2025 export controls tripled Dy/Tb prices and stalled Optimus. MP re-rated +230%; the rest of the ex-China chain has not.", chip: ["mid", "SPLIT"] },
        { name: "Batteries", lead: "LG Energy 373220.KS · CATL", moat: "High-nickel cells reported into all three top US humanoid programs. Robots are solid state's first market.", chip: ["mid", "PARTIAL"] },
        { name: "PEEK polymer", lead: "Victrex VCT.L", moat: "Half of world capacity for the metal-replacing polymer, at 9.9x EV/EBITDA near multi-year lows. The free option.", chip: ["cool", "NOT PRICED"] },
        { name: "Power semis", lead: "Infineon IFX.DE", moat: "~$500 of chips per humanoid. The most explicit robotics program among power semi makers.", chip: ["mid", "PARTIAL"] },
        { name: "Grinding machines", lead: "Reishauer (private) · Klingelnberg KLIN.SW · Nachi 6474.T", moat: "Every reducer and screw is ground to under 5 microns on their machines, now near capacity. The bottleneck behind the bottleneck.", chip: ["cool", "NOT PRICED"] }
      ]
    }
  ];

  var stack = document.getElementById("chain-stack");
  if (stack) {
    LAYERS.forEach(function (L, i) {
      var layer = document.createElement("div");
      layer.className = "layer" + (i === 2 ? " open" : "");
      layer.innerHTML =
        '<div class="layer-head" role="button" tabindex="0" aria-expanded="' + (i === 2) + '">' +
          '<span class="layer-no">' + L.no + '</span>' +
          '<span class="layer-title">' + L.title + '</span>' +
          '<span class="layer-tag">' + L.tag + '</span>' +
          '<span class="layer-arrow">▾</span>' +
        '</div>' +
        '<div class="layer-body"><div class="node-grid">' +
          L.nodes.map(function (n) {
            return '<div class="node">' +
              '<div class="node-name">' + n.name + '</div>' +
              '<div class="node-lead">' + n.lead + '</div>' +
              '<div class="node-moat">' + n.moat + '</div>' +
              '<span class="chip ' + n.chip[0] + '">' + n.chip[1] + '</span>' +
            '</div>';
          }).join("") +
        '</div></div>';
      var head = layer.querySelector(".layer-head");
      function toggle() {
        layer.classList.toggle("open");
        head.setAttribute("aria-expanded", layer.classList.contains("open"));
      }
      head.addEventListener("click", toggle);
      head.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } });
      stack.appendChild(layer);
    });
  }

  /* ---------- setup cards ---------- */
  var SETUPS = [
    { rank: 1, name: "Melexis", tick: "MELE.BR", node: "Joint position sensor chips", anchor: "24x earnings", why: "Top-3 globally in the chip every robot joint needs. Priced for the auto downturn; consensus target sits below the share price. Robotics valued at zero." },
    { rank: 2, name: "RoboSense", tick: "2498.HK", node: "Robot lidar", anchor: "-36% vs +1,142% units", why: "Shipped the most robot lidars on earth in 2025. The stock fell anyway because car lidar deflation hides the robotics mix shift." },
    { rank: 3, name: "Timken", tick: "TKR", node: "Whole-joint mechanicals", anchor: "Normal industrial multiple", why: "Owns strain wave, cycloidal and micro-gearing businesses plus the bearings. A whole robot joint hiding inside a boring bearing company." },
    { rank: 4, name: "Nabtesco", tick: "6268.T", node: "RV reducers", anchor: "36x vs neighbor's 400x", why: "About 60% of the world's RV reducers, profit up 60%, capacity doubling. One tenth the multiple of the reducer next door." },
    { rank: 5, name: "Victrex", tick: "VCT.L", node: "PEEK lightweighting", anchor: "9.9x EV/EBITDA", why: "Half of global capacity in the polymer that replaces metal in robots, near multi-year lows. The robotics upside costs nothing." },
    { rank: 6, name: "The machine-tool bundle", tick: "KLIN.SW · 6474.T · SHA.DE", node: "Grinding + actuator platforms", anchor: "Earliest of all", why: "Klingelnberg and Nachi grind the gears everyone else is priced on. Schaeffler hides 14% of world roller-screw supply inside an auto parent." }
  ];
  var cardsEl = document.getElementById("setup-cards");
  if (cardsEl) {
    SETUPS.forEach(function (s) {
      var d = document.createElement("div");
      d.className = "setup";
      d.innerHTML = '<span class="rank">' + s.rank + '</span>' +
        '<h4>' + s.name + ' <span class="tick">' + s.tick + '</span></h4>' +
        '<div class="node-tag">' + s.node + '</div>' +
        '<div class="anchor">' + s.anchor + '</div>' +
        '<p>' + s.why + '</p>';
      cardsEl.appendChild(d);
    });
  }
})();
