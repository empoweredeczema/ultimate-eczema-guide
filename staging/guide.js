/* The Ultimate Eczema Guide (c) MJ Empowered LLC. Build v261218145437 (staging). The guide data is not in this file. */
(function(){
  var me = document.currentScript;
  var mount = document.getElementById("ee-mount");
  if (!mount){ mount = document.createElement("div"); me.parentNode.insertBefore(mount, me); }
  if (mount.getAttribute("data-ee-loaded")) return; mount.setAttribute("data-ee-loaded", "1");
  window.EE_API_URL = window.EE_API_URL || "https://script.google.com/macros/s/AKfycbyRm6QnL4krIn4M1tavCe3i60U-Z9B6-C9hYZRhDbt7c8CzHRJD-fPQ4ukbGoHXgNIZUg/exec";
  window.EE_CHANNEL = "staging";
  mount.innerHTML = "<style>@import url(\"https://fonts.googleapis.com/css2?family=Josefin+Sans:wght@400;600;700&display=swap\");</style>\n\n<div id=\"ee-tool\" class=\"ee-checking\">\n  <div class=\"ee-head\">\n    <p class=\"ee-kicker\">Empowered Eczema</p>\n    <h2>The Ultimate Eczema Guide</h2>\n    <p class=\"ee-sub\">Look up a food, supplement or skincare product, search by root cause, or scan a label.</p>\n  </div>\n\n  <form class=\"ee-gate\" id=\"ee-gate\" autocomplete=\"on\">\n    <p class=\"ee-gate-title\">Members area</p>\n    <p class=\"ee-help\">Enter the email you used to buy The Ultimate Eczema Guide.</p>\n    <div class=\"ee-gate-row\">\n      <input id=\"ee-gate-email\" type=\"email\" inputmode=\"email\" autocomplete=\"email\" placeholder=\"you@example.com\" aria-label=\"Your purchase email\" required>\n      <button class=\"ee-btn\" type=\"submit\" id=\"ee-gate-btn\">Unlock</button>\n    </div>\n    <p class=\"ee-gate-msg\" id=\"ee-gate-msg\" aria-live=\"polite\"></p>\n  </form>\n\n  <div class=\"ee-tabs\" role=\"tablist\">\n    <button class=\"ee-tab ee-active\" data-panel=\"search\" role=\"tab\">Food</button>\n    <button class=\"ee-tab\" data-panel=\"supp\" role=\"tab\">Supplements</button>\n    <button class=\"ee-tab\" data-panel=\"ingredients\" role=\"tab\">Skincare</button>\n  </div>\n\n  <!-- SEARCH PANEL -->\n  <div class=\"ee-panel\" id=\"ee-panel-search\">\n    <form class=\"ee-searchbar\" id=\"ee-search-form\">\n      <input id=\"ee-q\" type=\"search\" enterkeyhint=\"search\" placeholder=\"Search a food, like salmon or sweet potato\" autocomplete=\"off\" aria-label=\"Search foods or root causes\">\n      <button type=\"submit\" class=\"ee-icon-btn ee-go\" aria-label=\"Search\"><svg viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M10 2a8 8 0 0 1 6.32 12.9l5.39 5.4-1.41 1.4-5.4-5.39A8 8 0 1 1 10 2Zm0 2a6 6 0 1 0 0 12 6 6 0 0 0 0-12Z\"/></svg></button>\n      <label class=\"ee-cam-pill\" for=\"ee-photo-food\" aria-label=\"Scan a food label\" title=\"Scan a food label\"><svg viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M9 3 7.2 5H4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3.2L15 3H9Zm3 5a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z\"/></svg><span>Scan label</span></label>\n      <input id=\"ee-photo-food\" type=\"file\" accept=\"image/*\" class=\"ee-file\">\n    </form>\n    <p class=\"ee-bar-hint\">Search by name, food group or root cause, or tap <strong>Scan label</strong> to take or upload a photo of a package\u2019s ingredients. Checking a recipe? <button type=\"button\" class=\"ee-linkbtn ee-paste-open\">Paste its ingredients</button></p>\n    <div class=\"ee-filters\" data-for=\"food\">\n      <div class=\"ee-frow\">\n      <button type=\"button\" class=\"ee-fbtn\" aria-expanded=\"false\"><span class=\"ee-fbtn-text\">Filters</span><svg viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M7.4 8.6 12 13.2l4.6-4.6L18 10l-6 6-6-6z\"/></svg></button>\n      <div class=\"ee-quick\"></div>\n      </div>\n      <div class=\"ee-fpanel\">\n      <p class=\"ee-filter-label\">Food group</p>\n      <div class=\"ee-ftogs\">\n        <button type=\"button\" class=\"ee-ftog\" data-f=\"grp_veg\" aria-pressed=\"false\">Vegetables</button>\n        <button type=\"button\" class=\"ee-ftog\" data-f=\"grp_fruit\" aria-pressed=\"false\">Fruit</button>\n        <button type=\"button\" class=\"ee-ftog\" data-f=\"grp_grains\" aria-pressed=\"false\">Grains</button>\n        <button type=\"button\" class=\"ee-ftog\" data-f=\"grp_legumes\" aria-pressed=\"false\">Legumes &amp; beans</button>\n        <button type=\"button\" class=\"ee-ftog\" data-f=\"grp_meat\" aria-pressed=\"false\">Meat &amp; dairy</button>\n        <button type=\"button\" class=\"ee-ftog\" data-f=\"grp_seafood\" aria-pressed=\"false\">Fish &amp; seafood</button>\n        <button type=\"button\" class=\"ee-ftog\" data-f=\"grp_nuts\" aria-pressed=\"false\">Nuts</button>\n        <button type=\"button\" class=\"ee-ftog\" data-f=\"grp_seeds\" aria-pressed=\"false\">Seeds</button>\n        <button type=\"button\" class=\"ee-ftog\" data-f=\"grp_spices\" aria-pressed=\"false\">Spices, herbs &amp; sauces</button>\n        <button type=\"button\" class=\"ee-ftog\" data-f=\"grp_oils\" aria-pressed=\"false\">Oils</button>\n        <button type=\"button\" class=\"ee-ftog\" data-f=\"grp_pmilk\" aria-pressed=\"false\">Plant milks</button>\n        <button type=\"button\" class=\"ee-ftog\" data-f=\"grp_flours\" aria-pressed=\"false\">Flours &amp; starches</button>\n        <button type=\"button\" class=\"ee-ftog\" data-f=\"grp_sweet\" aria-pressed=\"false\">Sweeteners</button>\n        <button type=\"button\" class=\"ee-ftog\" data-f=\"grp_drinks\" aria-pressed=\"false\">Drinks</button>\n        <button type=\"button\" class=\"ee-ftog\" data-f=\"grp_misc\" aria-pressed=\"false\">Other</button>\n      </div>\n      <p class=\"ee-filter-label ee-fl2\">Show me foods that are\u2026</p>\n      <div class=\"ee-ftogs\">\n        <button type=\"button\" class=\"ee-ftog\" data-f=\"lowHistamine\" aria-pressed=\"false\">Low histamine</button>\n        <button type=\"button\" class=\"ee-ftog\" data-f=\"noLiberator\" aria-pressed=\"false\">Not a histamine liberator</button>\n        <button type=\"button\" class=\"ee-ftog\" data-f=\"lowSalicylate\" aria-pressed=\"false\">Low salicylate</button>\n        <button type=\"button\" class=\"ee-ftog\" data-f=\"candida\" aria-pressed=\"false\">Candida friendly</button>\n        <button type=\"button\" class=\"ee-ftog\" data-f=\"lowNickel\" aria-pressed=\"false\">Low nickel</button>\n        <button type=\"button\" class=\"ee-ftog\" data-f=\"noTop9\" aria-pressed=\"false\">Not a top 9 allergen</button>\n      </div>\n      <p class=\"ee-filter-label ee-fl2\">Foods that help with\u2026</p>\n      <div class=\"ee-ftogs\">\n        <button type=\"button\" class=\"ee-ftog\" data-f=\"fSkin\" aria-pressed=\"false\">Skin repair</button>\n        <button type=\"button\" class=\"ee-ftog\" data-f=\"fGut\" aria-pressed=\"false\">Gut healing</button>\n        <button type=\"button\" class=\"ee-ftog\" data-f=\"fImmune\" aria-pressed=\"false\">Calming the immune system</button>\n        <button type=\"button\" class=\"ee-ftog\" data-f=\"fInflam\" aria-pressed=\"false\">Reducing inflammation</button>\n      </div>\n      <p class=\"ee-filter-label ee-fl2\">High in\u2026</p>\n      <div class=\"ee-ftogs\">\n        <button type=\"button\" class=\"ee-ftog\" data-f=\"hi_omega3\" aria-pressed=\"false\">Omega-3</button>\n        <button type=\"button\" class=\"ee-ftog\" data-f=\"hi_zinc\" aria-pressed=\"false\">Zinc</button>\n        <button type=\"button\" class=\"ee-ftog\" data-f=\"hi_vitD\" aria-pressed=\"false\">Vitamin D</button>\n        <button type=\"button\" class=\"ee-ftog\" data-f=\"hi_vitA\" aria-pressed=\"false\">Vitamin A</button>\n        <button type=\"button\" class=\"ee-ftog\" data-f=\"hi_vitC\" aria-pressed=\"false\">Vitamin C</button>\n        <button type=\"button\" class=\"ee-ftog\" data-f=\"hi_vitE\" aria-pressed=\"false\">Vitamin E</button>\n        <button type=\"button\" class=\"ee-ftog\" data-f=\"hi_magnesium\" aria-pressed=\"false\">Magnesium</button>\n        <button type=\"button\" class=\"ee-ftog\" data-f=\"hi_selenium\" aria-pressed=\"false\">Selenium</button>\n        <button type=\"button\" class=\"ee-ftog\" data-f=\"hi_fiber\" aria-pressed=\"false\">Fiber</button>\n        <button type=\"button\" class=\"ee-fclear\" hidden>Clear</button>\n      </div>\n      </div>\n    </div>\n    <div id=\"ee-scan-status-food\" aria-live=\"polite\"></div>\n    <div id=\"ee-review-food\"></div>\n    <div id=\"ee-food-label-results\" aria-live=\"polite\"></div>\n    <div id=\"ee-results\" aria-live=\"polite\"></div>\n  </div>\n\n  <!-- SUPPLEMENTS PANEL -->\n  <div class=\"ee-panel ee-hidden\" id=\"ee-panel-supp\">\n    <form class=\"ee-searchbar\" id=\"ee-search-form-supp\">\n      <input id=\"ee-q-supp\" type=\"search\" enterkeyhint=\"search\" placeholder=\"Search supplements\u2026\" autocomplete=\"off\" aria-label=\"Search supplements or root causes\">\n      <button type=\"submit\" class=\"ee-icon-btn ee-go\" aria-label=\"Search\"><svg viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M10 2a8 8 0 0 1 6.32 12.9l5.39 5.4-1.41 1.4-5.4-5.39A8 8 0 1 1 10 2Zm0 2a6 6 0 1 0 0 12 6 6 0 0 0 0-12Z\"/></svg></button>\n      <label class=\"ee-cam-pill\" for=\"ee-photo-supp\" aria-label=\"Scan a supplement label\" title=\"Scan a supplement label\"><svg viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M9 3 7.2 5H4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3.2L15 3H9Zm3 5a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z\"/></svg><span>Scan label</span></label>\n      <input id=\"ee-photo-supp\" type=\"file\" accept=\"image/*\" class=\"ee-file\">\n    </form>\n    <p class=\"ee-bar-hint\">Search by name or root cause, or tap <strong>Scan label</strong> to take or upload a photo of a package\u2019s ingredients.</p>\n    <div class=\"ee-filters\" data-for=\"supp\">\n      <div class=\"ee-frow\">\n      <button type=\"button\" class=\"ee-fbtn\" aria-expanded=\"false\"><span class=\"ee-fbtn-text\">Filters</span><svg viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M7.4 8.6 12 13.2l4.6-4.6L18 10l-6 6-6-6z\"/></svg></button>\n      <div class=\"ee-quick\"></div>\n      </div>\n      <div class=\"ee-fpanel\">\n      <p class=\"ee-filter-label\">Show me supplements that\u2026</p>\n      <div class=\"ee-ftogs\">\n        <button type=\"button\" class=\"ee-ftog\" data-f=\"mast\" aria-pressed=\"false\">Calm mast cells</button>\n        <button type=\"button\" class=\"ee-ftog\" data-f=\"gut\" aria-pressed=\"false\">Help gut healing</button>\n        <button type=\"button\" class=\"ee-ftog\" data-f=\"skin\" aria-pressed=\"false\">Help skin repair</button>\n        <button type=\"button\" class=\"ee-ftog\" data-f=\"immune\" aria-pressed=\"false\">Calm the immune system</button>\n        <button type=\"button\" class=\"ee-ftog\" data-f=\"liver\" aria-pressed=\"false\">Support the liver</button>\n        <button type=\"button\" class=\"ee-ftog\" data-f=\"inflam\" aria-pressed=\"false\">Reduce inflammation</button>\n        <button type=\"button\" class=\"ee-ftog\" data-f=\"sleep\" aria-pressed=\"false\">Help sleep</button>\n        <button type=\"button\" class=\"ee-ftog\" data-f=\"noHistamine\" aria-pressed=\"false\">Contain no histamine</button>\n        <button type=\"button\" class=\"ee-ftog\" data-f=\"breastfeeding\" aria-pressed=\"false\">Likely safe while breastfeeding</button>\n        <button type=\"button\" class=\"ee-ftog\" data-f=\"pregnancy\" aria-pressed=\"false\">Likely safe in pregnancy</button>\n        <button type=\"button\" class=\"ee-fclear\" hidden>Clear</button>\n      </div>\n      </div>\n    </div>\n    <div id=\"ee-scan-status-supp\" aria-live=\"polite\"></div>\n    <div id=\"ee-review-supp\"></div>\n    <div id=\"ee-supp-label-results\" aria-live=\"polite\"></div>\n    <div id=\"ee-results-supp\" aria-live=\"polite\"></div>\n  </div>\n\n  <!-- INGREDIENT PANEL -->\n  <div class=\"ee-panel ee-hidden\" id=\"ee-panel-ingredients\">\n    <label class=\"ee-btn ee-scan-wide\" for=\"ee-photo\"><svg viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M9 3 7.2 5H4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3.2L15 3H9Zm3 5a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z\"/></svg> Scan an ingredient label</label>\n    <input id=\"ee-photo\" type=\"file\" accept=\"image/*\" class=\"ee-file\">\n    <div id=\"ee-scan-status\" aria-live=\"polite\"></div>\n    <div id=\"ee-review\"></div>\n    <p class=\"ee-help\" id=\"ee-type-help\">Or paste a product's ingredient list (separated by commas):</p>\n    <textarea id=\"ee-ing\" rows=\"4\" placeholder=\"Water, Glycerin, Cocamidopropyl Betaine, Parfum\"></textarea>\n    <button class=\"ee-btn\" id=\"ee-ing-btn\">Check ingredients</button>\n    <div id=\"ee-ing-results\" aria-live=\"polite\"></div>\n  </div>\n\n  <p class=\"ee-disclaimer\">For education only, not medical advice. Always check with your healthcare provider before changing your diet or starting a supplement. See our <a href=\"https://www.empoweredeczema.com/terms-and-conditions\" target=\"_blank\" rel=\"noopener\">Terms &amp; Conditions</a>.</p>\n</div>\n\n<style>\n  #ee-tool .ee-dish{background:#f4f7f1; border-radius:16px; padding:16px 18px; margin:6px 0 14px;}\n  #ee-tool .ee-dish p{margin:0 0 10px;}\n  #ee-tool .ee-dish-btns{display:flex; flex-wrap:wrap; gap:10px; margin-bottom:6px;}\n  #ee-tool .ee-dish-btns .ee-btn{display:inline-flex; align-items:center; gap:8px;}\n  #ee-tool .ee-dish-btns svg{width:18px; height:18px;}\n  #ee-tool .ee-made{margin:12px 0 4px; font-size:15px; line-height:1.5;}\n  #ee-tool .ee-linkbtn{background:none; border:0; padding:0; color:#5f7f57; text-decoration:underline; font:inherit; cursor:pointer;}\n  #ee-tool .ee-paste{display:flex; flex-direction:column; gap:10px; margin:14px 0;}\n  #ee-tool .ee-paste label{font-weight:600;}\n  #ee-tool .ee-paste textarea{width:100%; box-sizing:border-box; border:1.5px solid #cfdcc8; border-radius:14px; padding:12px 14px; font:inherit; font-size:16px; resize:vertical;}\n  #ee-tool .ee-paste .ee-btn{align-self:flex-start;}\n  .ee-frame{background:#fff; max-width:1120px; margin:0 auto; min-height:100vh; box-shadow:0 0 40px rgba(0,0,0,.08);}\n  .ee-frame .ee-banner{height:190px; background:url(\"https://empoweredeczema.github.io/ultimate-eczema-guide/photos/banner.jpg\") center 6%/cover no-repeat;}\n  @media (max-width:560px){ .ee-frame .ee-banner{height:110px;} }\n  #ee-tool{\n    --sage:#92B17E; --sage-dark:#6F8D69; --sage-light:#D4E1D3; --sage-soft:#EEF4ED;\n    --ink:#161E2A; --text:#595959; --amber:#C99A3B; --amber-soft:#FBF3E2; --rose:#B5655B; --rose-soft:#F8E9E6;\n    font-family:\"Josefin Sans\",sans-serif; color:var(--text); max-width:760px; margin:0 auto; padding:40px 20px; line-height:1.55; box-sizing:border-box;\n  }\n  #ee-tool *{box-sizing:border-box; font-family:inherit;}\n  #ee-tool .ee-head{text-align:center; margin-bottom:28px;}\n  #ee-tool .ee-kicker{color:var(--sage-dark); letter-spacing:.12em; text-transform:uppercase; font-size:13px; font-weight:700; margin:0 0 10px;}\n  #ee-tool h2{color:var(--ink); font-size:30px; font-weight:700; margin:0 0 12px; line-height:1.25;}\n  #ee-tool .ee-sub{margin:0 auto; font-size:17px; max-width:520px;}\n  #ee-tool .ee-tabs{display:flex; gap:10px; justify-content:center; flex-wrap:wrap; margin:0 0 28px;}\n  #ee-tool .ee-tab{background:var(--sage-soft); color:var(--sage-dark); border:none; border-radius:30px; padding:11px 22px; font-size:15px; font-weight:700; cursor:pointer;}\n  #ee-tool .ee-tab.ee-active{background:var(--sage-dark); color:#fff;}\n  #ee-tool .ee-hidden{display:none;}\n  #ee-tool .ee-row{display:flex; gap:10px;}\n  #ee-tool .ee-searchbar{display:flex; align-items:center; gap:6px; background:#fff; border:2px solid var(--sage-light); border-radius:30px; padding:5px 5px 5px 16px;}\n  #ee-tool .ee-searchbar:focus-within{border-color:var(--sage);}\n  #ee-tool .ee-searchbar input[type=search]{flex:1; min-width:0; border:0; padding:10px 0; background:transparent; -webkit-appearance:none; appearance:none;}\n  #ee-tool .ee-searchbar input[type=search]::-webkit-search-cancel-button{-webkit-appearance:none;}\n  #ee-tool .ee-icon-btn{flex:0 0 auto; display:inline-flex; align-items:center; justify-content:center; width:44px; height:44px; border-radius:50%; border:0; cursor:pointer; padding:0;}\n  #ee-tool .ee-go{background:var(--sage-soft); color:var(--sage-dark);}\n  #ee-tool .ee-cam-pill{flex:0 0 auto; display:inline-flex; align-items:center; gap:6px; height:44px; padding:0 14px 0 12px; border-radius:30px; background:var(--sage-dark); color:#fff; font-size:15px; font-weight:700; cursor:pointer; white-space:nowrap;}\n  #ee-tool .ee-cam-pill svg{width:20px; height:20px;}\n  #ee-tool .ee-actions{display:flex; flex-direction:column; gap:10px; margin:22px 0 0;}\n  #ee-tool .ee-actions .ee-btn{width:100%; display:inline-flex; align-items:center; justify-content:center; gap:8px; padding:14px;}\n  #ee-tool .ee-btn.ee-btn-ghost{background:#fff; color:var(--sage-dark); border:2px solid var(--sage);}\n  #ee-tool .ee-btn.ee-btn-ghost:hover{background:var(--sage-soft);}\n  #ee-tool .ee-btn.ee-grocery-btn{background:var(--sage-dark);}\n  #ee-tool .ee-grocery{background:#fff; border:1px solid var(--sage-light); border-radius:18px; padding:18px 20px; margin-top:18px;}\n  #ee-tool .ee-grocery h3{margin:6px 0 4px; color:var(--ink);}\n  #ee-tool .ee-back{background:none; border:0; padding:0; color:var(--sage-dark); font:inherit; font-weight:700; cursor:pointer;}\n  #ee-tool .ee-gl-tools{display:grid; grid-template-columns:1fr 1fr; gap:8px; margin:14px 0 4px;}\n  #ee-tool .ee-gl-tools .ee-btn{padding:10px; font-size:15px;}\n  #ee-tool .ee-gl-msg{min-height:1.2em; margin:4px 0; font-size:14px; color:var(--sage-dark);}\n  #ee-tool .ee-gl-group h4{margin:16px 0 6px; font-size:13px; letter-spacing:.08em; text-transform:uppercase; color:var(--sage-dark);}\n  #ee-tool .ee-gl-group ul{list-style:none; margin:0; padding:0; display:grid; grid-template-columns:1fr 1fr; column-gap:14px;}\n  #ee-tool .ee-gl-group li{display:flex; align-items:center; justify-content:space-between; gap:6px; padding:8px 0; border-bottom:1px solid var(--sage-soft); min-width:0; font-size:15px;}\n  #ee-tool .ee-gl-group label{display:flex; align-items:center; gap:8px; cursor:pointer; color:var(--ink); min-width:0; line-height:1.3;}\n  #ee-tool .ee-gl-group label span{overflow-wrap:break-word; min-width:0;}\n  #ee-tool .ee-gl-group input{padding:0; border:0; border-radius:4px; width:20px; height:20px; accent-color:var(--sage-dark); flex:0 0 auto;}\n  #ee-tool .ee-gl-group input:not(:checked) + span{color:#aaa; text-decoration:line-through;}\n  #ee-tool .ee-gl-score{font-size:13px; color:#888; white-space:nowrap;}\n  #ee-tool .ee-learn-wrap{margin:14px 0 4px;}\n  #ee-tool .ee-learn{margin-top:8px; background:var(--sage-soft); border-radius:14px; padding:12px 16px; font-size:15px; line-height:1.6; color:var(--ink);}\n  #ee-tool .ee-learn summary{justify-content:space-between; width:100%;}\n  #ee-tool .ee-learn summary{cursor:pointer; color:var(--sage-dark); font-weight:700; list-style:none; display:inline-flex; align-items:center; gap:6px;}\n  #ee-tool .ee-learn summary::-webkit-details-marker{display:none;}\n  #ee-tool .ee-learn summary::after{content:\"\u203a\"; font-size:20px; line-height:1; transition:transform .2s;}\n  #ee-tool .ee-learn[open] summary::after{transform:rotate(90deg);}\n  #ee-tool .ee-learn p{margin:10px 0 0;}\n  #ee-tool .ee-bar-hint{margin:8px 4px 0; font-size:13px; color:#888;}\n  #ee-tool .ee-scan-wide{display:flex; align-items:center; justify-content:center; gap:10px; width:100%; padding:14px; margin-bottom:6px;}\n\n  #ee-tool input, #ee-tool textarea{width:100%; border:2px solid var(--sage-light); border-radius:14px; padding:14px 16px; font-size:16px; color:var(--ink); background:#fff; outline:none;}\n  #ee-tool input:focus, #ee-tool textarea:focus{border-color:var(--sage);}\n  #ee-tool .ee-btn{background:var(--sage); color:#fff; border:none; border-radius:30px; padding:12px 26px; font-size:16px; font-weight:700; cursor:pointer; white-space:nowrap;}\n  #ee-tool .ee-btn:hover{background:var(--sage-dark);}\n  #ee-tool #ee-ing-btn{margin-top:14px;}\n  #ee-tool .ee-filters{margin:12px 0 10px;}\n  #ee-tool .ee-safe-ok{color:var(--sage-dark); font-weight:700;} #ee-tool .ee-safe-mid{color:#8A6420; font-weight:700;} #ee-tool .ee-safe-no{color:var(--rose); font-weight:700;}\n  #ee-tool .ee-frow{display:flex; align-items:center; gap:8px;}\n  #ee-tool .ee-frow .ee-fbtn{flex:0 0 auto;}\n  #ee-tool .ee-quick{display:flex; flex-wrap:nowrap; gap:8px; overflow-x:auto; -webkit-overflow-scrolling:touch; scrollbar-width:none; padding:2px 0;\n    -webkit-mask-image:linear-gradient(to right,#000 85%,transparent); mask-image:linear-gradient(to right,#000 85%,transparent);}\n  #ee-tool .ee-quick::-webkit-scrollbar{display:none;}\n  #ee-tool .ee-quick .ee-ftog{flex:0 0 auto; white-space:nowrap;}\n  #ee-tool .ee-fbtn{display:inline-flex; align-items:center; gap:6px; background:#fff; border:1px solid var(--sage); color:var(--sage-dark); border-radius:30px; padding:8px 16px; font:inherit; font-size:15px; font-weight:600; cursor:pointer;}\n  #ee-tool .ee-fbtn svg{transition:transform .2s;}\n  #ee-tool .ee-filters.ee-fopen .ee-fbtn svg{transform:rotate(180deg);}\n  #ee-tool .ee-fbtn.ee-on{background:var(--sage-dark); border-color:var(--sage-dark); color:#fff;}\n  #ee-tool .ee-filters:not(.ee-fopen) .ee-fpanel{display:none;}\n  #ee-tool .ee-fpanel{margin-top:12px; border:1px solid var(--sage-light); border-radius:16px; background:#fff; padding:14px 16px 10px; box-shadow:0 4px 16px rgba(22,30,42,.06);}\n  #ee-tool .ee-fpanel .ee-ftogs{display:grid; grid-template-columns:1fr; gap:0;}\n  @media (min-width:560px){ #ee-tool .ee-fpanel .ee-ftogs{grid-template-columns:1fr 1fr; column-gap:16px;} }\n  #ee-tool .ee-fpanel .ee-ftog{display:flex; align-items:center; gap:10px; width:100%; background:none; border:0; border-radius:0; padding:10px 2px; color:var(--ink); text-align:left; font-size:15px;}\n  #ee-tool .ee-fpanel .ee-ftog:before, #ee-tool .ee-fpanel .ee-ftog[aria-pressed=\"true\"]:before{content:\"\"; flex:0 0 20px; width:20px; height:20px; border:2px solid var(--sage); border-radius:5px; box-sizing:border-box; background:#fff;}\n  #ee-tool .ee-fpanel .ee-ftog[aria-pressed=\"true\"]{background:none; color:var(--ink);}\n  #ee-tool .ee-fpanel .ee-ftog[aria-pressed=\"true\"]:before{background:var(--sage-dark) url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='white' d='M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z'/%3E%3C/svg%3E\") center/16px no-repeat; border-color:var(--sage-dark);}\n  #ee-tool .ee-fpanel .ee-fclear{grid-column:1/-1; justify-self:start; padding:10px 2px 4px;}\n  #ee-tool button.ee-tag{font-family:inherit; font-size:13px; font-weight:600; border-width:0; cursor:pointer; text-align:left;}\n  #ee-tool .ee-tip:after{content:\"\u24d8\"; margin-left:5px; opacity:.6; font-size:.95em;}\n  #ee-tool .ee-tipbox .ee-tipcard{position:relative; background:#fff; border-radius:20px; max-width:520px; width:100%; max-height:88vh; overflow:auto; padding:22px 22px 18px; color:var(--ink); font-size:15px; line-height:1.55;}\n  #ee-tool .ee-tipcard h3{margin:0 40px 10px 0; font-size:20px;}\n  #ee-tool .ee-tipcard p{margin:0 0 10px;}\n  #ee-tool .ee-tiplevels{list-style:none; padding:0; margin:4px 0 12px;}\n  #ee-tool .ee-tiplevels li{padding:8px 10px; border-radius:10px; margin-bottom:4px;}\n  #ee-tool .ee-tiplevels li.ee-cur{background:var(--sage-soft);}\n  #ee-tool .ee-this{display:inline-block; margin-left:6px; background:var(--sage-dark); color:#fff; border-radius:20px; padding:1px 8px; font-size:12px; font-weight:700;}\n  #ee-tool .ee-tip-close{position:absolute; top:12px; right:12px; width:38px; height:38px; border-radius:50%; border:0; background:var(--sage-pale); font-size:22px; cursor:pointer;}\n\n  #ee-tool .ee-filter-label{font-size:14px; font-weight:600; color:var(--ink); margin:0 2px 8px;}\n  #ee-tool .ee-ftogs{display:flex; flex-wrap:wrap; gap:8px;}\n  #ee-tool .ee-ftog{background:#fff; border:1px solid var(--sage); color:var(--sage-dark); border-radius:30px; padding:8px 14px; font:inherit; font-size:14px; cursor:pointer; line-height:1.2;}\n  #ee-tool .ee-ftog[aria-pressed=\"true\"]{background:var(--sage-dark); border-color:var(--sage-dark); color:#fff;}\n  #ee-tool .ee-ftog[aria-pressed=\"true\"]:before{content:\"\u2713 \";}\n  #ee-tool .ee-fclear{background:none; border:0; color:var(--sage-dark); text-decoration:underline; font:inherit; font-size:14px; cursor:pointer; padding:8px 6px;}\n  #ee-tool .ee-fl2{margin-top:14px !important;}\n  #ee-tool .ee-filter-note{font-size:13px; color:#888; margin:6px 2px 0;}\n  #ee-tool .ee-chips{display:flex; flex-wrap:nowrap; gap:8px; margin:16px -4px 8px; padding:2px 4px 8px; overflow-x:auto; -webkit-overflow-scrolling:touch; scroll-snap-type:x proximity; scrollbar-width:none;\n    -webkit-mask-image:linear-gradient(to right,#000 88%,transparent); mask-image:linear-gradient(to right,#000 88%,transparent);}\n  #ee-tool .ee-chips::-webkit-scrollbar{display:none;}\n  #ee-tool .ee-chip{flex:0 0 auto; white-space:nowrap; scroll-snap-align:start; background:#fff; border:1px solid var(--sage); color:var(--sage-dark); border-radius:30px; padding:7px 15px; font-size:14px; cursor:pointer;}\n  #ee-tool .ee-chip:hover{background:var(--sage-soft);}\n  #ee-tool .ee-help{margin:0 0 14px;}\n  #ee-tool .ee-intro{background:var(--sage-soft); border-radius:14px; padding:16px 20px; margin:24px 0 8px; color:var(--ink); font-size:15px; line-height:1.6;}\n  #ee-tool .ee-card{background:#fff; border:1px solid var(--sage-light); border-radius:18px; padding:22px 24px; margin-top:18px; box-shadow:0 2px 10px rgba(22,30,42,.05);}\n  #ee-tool .ee-card.ee-fold .ee-card-top{cursor:pointer;}\n  #ee-tool .ee-toggle{display:flex; align-items:center; justify-content:center; gap:6px; width:100%; margin:14px 0 0; padding:8px 0 0; border:0; border-top:1px solid var(--sage-light); background:none; color:var(--sage-dark); font:inherit; font-size:14px; font-weight:600; cursor:pointer;}\n  #ee-tool .ee-toggle svg{transition:transform .2s;}\n  #ee-tool .ee-card.ee-open .ee-toggle svg{transform:rotate(180deg);}\n  #ee-tool .ee-card.ee-fold:not(.ee-open) .ee-fold-body{display:none;}\n  #ee-tool .ee-card-head{display:flex; align-items:center; gap:12px; min-width:0;}\n  #ee-tool .ee-card h3, #ee-tool .ee-card .ee-type{text-align:left;}\n  #ee-tool .ee-card-head > div:last-child{flex:1 1 auto; min-width:0;}\n  #ee-tool .ee-ph{flex:0 0 58px; width:58px; height:58px; border-radius:14px; overflow:hidden; border:0; padding:0; background:var(--sage-pale); cursor:zoom-in;}\n  #ee-tool .ee-ph img{width:100%; height:100%; object-fit:cover; display:block; opacity:0; transition:opacity .2s;}\n  #ee-tool .ee-ph img.ee-ok{opacity:1;}\n  #ee-tool .ee-lightbox{position:fixed; inset:0; background:rgba(22,30,42,.82); z-index:99999; display:flex; align-items:center; justify-content:center; padding:18px;}\n  #ee-tool .ee-lightbox figure{margin:0; background:#fff; border-radius:20px; overflow:hidden; max-width:560px; width:100%; max-height:92vh; display:flex; flex-direction:column;}\n  #ee-tool .ee-lightbox img{width:100%; max-height:70vh; object-fit:contain; background:#f4f4f2; display:block;}\n  #ee-tool .ee-lightbox figcaption{padding:14px 18px 16px; font-size:15px;}\n  #ee-tool .ee-lightbox figcaption strong{display:block; font-size:18px; margin-bottom:4px;}\n  #ee-tool .ee-lightbox .ee-credit{font-size:12px; color:#666;}\n  #ee-tool .ee-lightbox .ee-credit a{color:var(--sage-dark);}\n  #ee-tool .ee-lb-close{position:absolute; top:14px; right:16px; width:42px; height:42px; border-radius:50%; border:0; background:#fff; font-size:22px; cursor:pointer;}\n  #ee-tool .ee-card-top{display:flex; justify-content:space-between; align-items:flex-start; gap:10px; flex-wrap:wrap;}\n  #ee-tool .ee-card h3{margin:4px 0 0; color:var(--ink); font-size:22px; line-height:1.25;}\n  #ee-tool .ee-type{font-size:12px; text-transform:uppercase; letter-spacing:.1em; color:var(--sage-dark); font-weight:700;}\n  #ee-tool .ee-score{background:var(--sage-dark); color:#fff; border-radius:30px; padding:5px 12px; font-size:14px; font-weight:700;}\n  #ee-tool .ee-tags{display:flex; flex-wrap:wrap; gap:8px; margin:16px 0;}\n  #ee-tool .ee-tag{border-radius:30px; padding:6px 12px; font-size:13px; font-weight:600; line-height:1.3;}\n  #ee-tool .ee-good{background:var(--sage-soft); color:var(--sage-dark);}\n  #ee-tool .ee-mid{background:var(--amber-soft); color:#8A6420;}\n  #ee-tool .ee-bad{background:var(--rose-soft); color:var(--rose);}\n  #ee-tool .ee-na{background:#F2F2F2; color:#777;}\n  #ee-tool .ee-label{margin:18px 0 0; padding-top:16px; border-top:1px solid var(--sage-soft); font-size:12px; text-transform:uppercase; letter-spacing:.1em; color:var(--sage-dark); font-weight:700;}\n  #ee-tool .ee-label + .ee-tags{margin-top:10px;}\n  #ee-tool .ee-note{margin:12px 0 0; font-size:15px; line-height:1.6;}\n  #ee-tool .ee-note strong{color:var(--ink);}\n  #ee-tool .ee-link{display:inline-block; margin-top:14px; color:var(--sage-dark); font-weight:700;}\n  #ee-tool .ee-empty{margin-top:24px; text-align:center; font-size:15px;}\n  #ee-tool .ee-verdict{border-radius:30px; padding:5px 12px; font-size:14px; font-weight:700;}\n  #ee-tool .ee-caution{margin:2px 0 0; font-size:14px; font-style:italic; color:#8A6420;}\n  #ee-tool .ee-foot{margin-top:18px; padding-top:14px; border-top:1px solid var(--sage-soft); display:flex; flex-wrap:wrap; gap:8px 16px; justify-content:space-between; align-items:baseline;}\n  #ee-tool .ee-sources{margin:0; font-size:12.5px; color:#888; line-height:1.5; flex:1 1 300px;}\n  #ee-tool .ee-sources strong{color:#777;}\n  #ee-tool .ee-sources a{color:var(--sage-dark); font-weight:600;}\n  #ee-tool .ee-src-group{white-space:nowrap;}\n  #ee-tool .ee-fix{font-size:12.5px; color:var(--sage-dark); font-weight:700; white-space:nowrap; background:none; border:0; padding:0; font-family:inherit; text-decoration:underline; cursor:pointer;}\n  #ee-tool .ee-exp{font-size:12.5px; color:var(--sage-dark); font-weight:700; background:var(--sage-soft); border:0; border-radius:20px; padding:6px 12px; font-family:inherit; cursor:pointer; margin-right:12px;}\n  #ee-tool .ee-members{background:var(--sage-soft); border-radius:14px; padding:12px 14px; margin:14px 0 0; font-size:14px; line-height:1.5;}\n  #ee-tool .ee-members strong{display:block; margin-bottom:4px;}\n  #ee-tool .ee-members q{display:block; font-style:italic; margin-top:6px;}\n  #ee-tool .ee-report .ee-chk{display:inline-flex; align-items:center; gap:6px; margin:4px 12px 4px 0; font-size:15px; cursor:pointer;}\n  #ee-tool .ee-report .ee-chk input{width:18px; height:18px; margin:0; accent-color:var(--sage-dark);}\n  #ee-tool .ee-report select{width:100%; font-size:16px; padding:10px 12px; border:2px solid var(--sage-light); border-radius:14px; background:#fff; font-family:inherit;}\n  #ee-tool .ee-report label.ee-rl{display:block; font-weight:700; font-size:15px; margin:14px 0 6px;}\n  #ee-tool .ee-report .ee-opt{display:flex; align-items:center; gap:10px; font-size:15px; padding:6px 0; cursor:pointer;}\n  #ee-tool .ee-report .ee-opt input{width:20px; height:20px; margin:0; accent-color:var(--sage-dark); flex:0 0 20px;}\n  #ee-tool .ee-report textarea{min-height:90px; font-size:16px; padding:10px 12px;}\n  #ee-tool .ee-report input[type=url]{font-size:16px; padding:10px 12px;}\n  #ee-tool .ee-report .ee-btn{margin-top:16px; width:100%;}\n  #ee-tool .ee-report .ee-small{font-size:13px; color:#777; margin:10px 0 0;}\n  #ee-tool .ee-report .ee-rmsg{font-size:14px; color:var(--rose); margin:10px 0 0;}\n  #ee-tool .ee-scan{background:var(--sage-soft); border-radius:18px; padding:22px; text-align:center; margin-bottom:22px;}\n  #ee-tool .ee-scan-btn{display:inline-flex; align-items:center; gap:10px; padding:14px 26px; font-size:17px;}\n  #ee-tool .ee-file{position:absolute; width:1px; height:1px; opacity:0; pointer-events:none;}\n  #ee-tool .ee-scan-tip{margin:12px 0 0; font-size:14px;}\n  #ee-tool .ee-progress{margin:0 0 18px; background:#fff; border:1px solid var(--sage-light); border-radius:14px; padding:14px 16px; display:flex; gap:14px; align-items:center;}\n  #ee-tool .ee-progress img{width:56px; height:56px; object-fit:cover; border-radius:10px; flex:none;}\n  #ee-tool .ee-bar{height:8px; background:var(--sage-soft); border-radius:8px; overflow:hidden; margin-top:8px;}\n  #ee-tool .ee-bar i{display:block; height:100%; background:var(--sage); width:0; transition:width .2s;}\n  #ee-tool .ee-review{background:#fff; border:1px solid var(--sage-light); border-radius:18px; padding:20px 22px; margin-bottom:22px;}\n  #ee-tool .ee-review h3{margin:0 0 4px; color:var(--ink); font-size:20px;}\n  #ee-tool .ee-review .ee-help{margin:0 0 14px; font-size:15px;}\n  #ee-tool .ee-items{display:flex; flex-direction:column; gap:8px;}\n  #ee-tool .ee-item{display:flex; flex-wrap:wrap; align-items:center; gap:8px; border-radius:14px; padding:8px 8px 8px 14px; font-size:15px;}\n  #ee-tool .ee-item.ok{background:var(--sage-soft); color:var(--sage-dark); font-weight:600;}\n  #ee-tool .ee-item.maybe{background:var(--amber-soft); color:#7a5a1c;}\n  #ee-tool .ee-item.unknown{background:#F4F4F4; color:#555;}\n  #ee-tool .ee-item .ee-name{flex:1 1 140px;}\n  #ee-tool .ee-item input{flex:1 1 160px; padding:8px 10px; font-size:16px; border-radius:10px;}\n  #ee-tool .ee-ask{flex-basis:100%; font-size:14px; margin:2px 0 0;}\n  #ee-tool .ee-sug{display:flex; flex-wrap:wrap; gap:6px; flex-basis:100%;}\n  #ee-tool .ee-mini{border:1px solid var(--sage); background:#fff; color:var(--sage-dark); border-radius:30px; padding:8px 14px; font-size:14px; font-weight:700; cursor:pointer; min-height:38px;}\n  #ee-tool .ee-mini.ee-plain{border-color:#d9d9d9; color:#666; font-weight:600;}\n  #ee-tool .ee-x{border:none; background:transparent; color:#999; font-size:22px; line-height:1; width:38px; height:38px; border-radius:50%; cursor:pointer; margin-left:auto;}\n  #ee-tool .ee-x:hover{background:rgba(0,0,0,.06);}\n  #ee-tool .ee-add{display:flex; gap:8px; margin-top:14px;}\n  #ee-tool .ee-add input{padding:10px 12px; font-size:16px;}\n  #ee-tool .ee-pending{background:var(--sage-pale,#EEF4ED);color:#6F8D69;}\n  #ee-tool .ee-draft{font-size:13px;color:#7a7f87;font-style:italic;margin:10px 0 0;}\n  #ee-tool .ee-scan-food{margin-top:18px;}\n  #ee-tool .ee-orient{background:#fff; border:1px solid var(--sage-soft); border-radius:18px; padding:20px; margin-top:16px; text-align:center;}\n  #ee-tool .ee-orient h3{margin:0 0 6px; color:var(--ink);}\n  #ee-tool .ee-orient-img{display:block; max-width:100%; max-height:420px; margin:14px auto; border-radius:10px; border:1px solid var(--sage-soft);}\n  #ee-tool .ee-orient-btns{display:flex; gap:10px; justify-content:center; flex-wrap:wrap;}\n  #ee-tool .ee-confirm{margin-top:18px; padding-top:16px; border-top:1px solid var(--sage-soft); display:flex; flex-wrap:wrap; gap:10px; align-items:center;}\n  #ee-tool .ee-confirm strong{flex-basis:100%; color:var(--ink); font-size:16px;}\n  #ee-tool .ee-retake{color:var(--sage-dark); font-weight:700; cursor:pointer; text-decoration:underline; font-size:15px;}\n  #ee-tool .ee-facts{display:grid; grid-template-columns:minmax(0,auto) minmax(0,1fr); gap:6px 14px; margin:14px 0 0; font-size:14px;}\n  #ee-tool .ee-facts dt{color:#888; font-weight:600;}\n  #ee-tool .ee-facts dd{margin:0; color:var(--ink);}\n  @media (max-width:560px){ #ee-tool .ee-facts{grid-template-columns:1fr; gap:2px;} #ee-tool .ee-facts dd{margin-bottom:8px;} }\n  #ee-tool .ee-disclaimer{margin-top:40px; padding-top:20px; border-top:1px solid var(--sage-soft); font-size:13px; line-height:1.5; text-align:center; color:#888;}\n  #ee-tool .ee-disclaimer a{color:var(--sage-dark);}\n  @media (max-width:560px){ #ee-tool{padding:16px 14px;} #ee-tool .ee-row{flex-direction:column;} #ee-tool h2{font-size:23px; margin-bottom:0;} #ee-tool .ee-sub{display:none;} #ee-tool .ee-head{margin-bottom:16px;} #ee-tool .ee-tabs{margin-bottom:16px; gap:6px;} #ee-tool .ee-tab{padding:10px 6px; font-size:15px;} #ee-tool .ee-chips{margin-top:12px;} #ee-tool .ee-card{padding:18px;} #ee-tool .ee-tab{flex:1;} }\n  #ee-tool .ee-gate{display:none; max-width:460px; margin:8px auto 28px; padding:22px 20px; border:1px solid var(--sage-soft); border-radius:22px; text-align:center;}\n  #ee-tool.ee-locked .ee-gate{display:block;}\n  #ee-tool.ee-locked .ee-tabs, #ee-tool.ee-locked .ee-panel{display:none !important;}\n  #ee-tool.ee-checking .ee-tabs, #ee-tool.ee-checking .ee-panel{opacity:.5; pointer-events:none;}\n  #ee-tool .ee-gate-title{font-weight:700; font-size:18px; margin:0 0 6px; color:var(--ink);}\n  #ee-tool .ee-gate-row{display:flex; gap:10px; margin-top:12px;}\n  #ee-tool .ee-gate-row input{flex:1; min-width:0; font:inherit; font-size:16px; padding:12px 16px; border:2px solid var(--sage-soft); border-radius:999px; background:#fff; color:var(--ink);}\n  #ee-tool .ee-gate-msg{margin:10px 0 0; font-size:14px; color:#a14b3c; min-height:1em;}\n  #ee-tool .ee-loading{text-align:center; padding:18px 0;}\n  @media (max-width:560px){ #ee-tool .ee-gate-row{flex-direction:column;} }\n</style>\n\n";
})();
(function(){
  /* ============ PRIVATE SERVER ============
     The guide's data lives on Michelle's private server (Google Apps Script), never in this code.
     Members unlock once with their purchase email; the server answers each search or scan. */
  var API_URL = window.EE_API_URL || "";
  var ENGINE_V = "v261218145437";
  var TOK_KEY = "ee_member_v1";
  function getTok(){ try { return localStorage.getItem(TOK_KEY) || ""; } catch(e){ return window.__eeTok || ""; } }
  function setTok(t){ window.__eeTok = t; try { if (t) localStorage.setItem(TOK_KEY, t); else localStorage.removeItem(TOK_KEY); } catch(e){} }
  function api(action, p){
    var body = { action:action, token:getTok(), v:ENGINE_V, ch:window.EE_CHANNEL || "live", p:p || {} };
    var call = window.EE_API_MOCK ? Promise.resolve().then(function(){ return window.EE_API_MOCK(body); })
      : fetch(API_URL, { method:"POST", headers:{ "Content-Type":"text/plain;charset=utf-8" }, body:JSON.stringify(body) }).then(function(r){ return r.json(); });
    return call.then(function(res){
      if (res && res.error === "auth"){ setTok(""); lockTool(res.message); throw new Error("auth"); }
      if (res && res.error) throw new Error(res.message || res.error);
      return res;
    });
  }
  function busy(out, msg){ out.innerHTML = '<p class="ee-help ee-loading">'+msg+'</p>'; }
  function apiFail(out, e){
    if (e && e.message === "auth") { out.innerHTML = ""; return; }
    out.innerHTML = '<p class="ee-empty">'+(e && /limit/i.test(e.message) ? esc(e.message) : 'We couldn\'t reach the guide just now. Check your connection and try again.')+'</p>';
  }
  function lockTool(msg){
    var t = document.getElementById("ee-tool"); t.classList.add("ee-locked"); t.classList.remove("ee-checking");
    document.getElementById("ee-gate-msg").textContent = msg || "";
  }
  function unlockTool(){
    var t = document.getElementById("ee-tool");
    t.classList.add("ee-checking");
    return api("vocab").then(function(v){
      INGREDIENTS = v.ings || []; ADDITIVES = v.adds || []; EXTRA_VOCAB = v.words || []; VOCAB = null; buildDict();
      api("stats").then(function(st){ window.EE_STATS = st; }).catch(function(){});
      t.classList.remove("ee-locked"); t.classList.remove("ee-checking");
    }).catch(function(e){ if (e.message !== "auth") lockTool("We couldn't reach the guide just now. Check your connection and try again."); });
  }
  function startGate(){
    var form = document.getElementById("ee-gate");
    form.addEventListener("submit", function(e){
      e.preventDefault();
      var email = document.getElementById("ee-gate-email").value.trim(), btn = document.getElementById("ee-gate-btn"), msg = document.getElementById("ee-gate-msg");
      if (!email) return;
      btn.disabled = true; msg.textContent = "Checking…";
      api("login", { email:email }).then(function(r){
        setTok(r.token); msg.textContent = ""; return unlockTool();
      }).catch(function(err){
        if (err.message !== "auth") msg.textContent = err.message && !/fetch|network|json/i.test(err.message) ? err.message : "We couldn't reach the guide just now. Check your connection and try again.";
      }).then(function(){ btn.disabled = false; });
    });
    if (getTok()) unlockTool(); else lockTool("");
  }
  /* =========================== DATA ===========================
     Food + supplement values come from the Ultimate Eczema Guide sheet.
     Ingredient entry is a DRAFT for Michelle to review.
     Rating words: use the same words as the sheet.            */
  /* Root-cause columns, in the SAME order as the supplement sheet:
     b(Skin repair, Gut healing, Calms mast cells, Calms immune system,
       Liver support, Helps sleep, Reduces inflammation, Reduces oozing)
     Values: "Yes", "Strongly", "Mildly", "No", "Not specifically", "(No Data)" */
  function b(skin,gut,mast,immune,liver,sleep,inflam,ooze){
    return { "Skin repair":skin, "Gut healing":gut, "Calms mast cells":mast, "Calms immune system":immune,
             "Liver support":liver, "Helps sleep":sleep, "Reduces inflammation":inflam, "Reduces oozing":ooze };
  }

  /* SOURCES: add a source once here, then list its key wherever it applies. */
  var SOURCES = {
    mastcell360: { title:"Mast Cell 360 — Low histamine foods list", url:"https://mastcell360.com/low-histamine-foods-list/" },
    sighi:       { title:"SIGHI — Food compatibility list (histamine)", url:"https://www.mastzellaktivierung.info/downloads/foodlist/21_FoodList_EN_alphabetic_withCateg.pdf" },
    duelo:       { title:"Histamine intolerance and dietary management (2016)", url:"https://adrianaduelo.com/wp-content/uploads/2016/09/2016_Histamine-intolerance-and-dietary-management.pdf" },
    swain:       { title:"Swain et al. 1985 — Salicylates in foods (J Am Diet Assoc)", url:"https://doi.org/10.1016/S0002-8223(21)03743-3" },
    malakar:     { title:"Malakar et al. 2017 — Naturally occurring dietary salicylates", url:"https://agris.fao.org/search/en/records/65dfd3790f3e94b9e5dc91e4" },
    wood:        { title:"Wood et al. 2011 — Systematic review of salicylates in foods", url:"https://pubmed.ncbi.nlm.nih.gov/21351247/" },
    nhs:         { title:"NHS — Food labelling terms (sugar cutoffs)", url:"https://www.nhs.uk/live-well/eat-well/food-labelling-terms/" }
  };
  /* Which sources back which part of a food card */
  var NICKEL_SRC = [
    { title:"Nickel Institute (NiPERA) 2023, Low nickel diet: nickel amounts of common foods (Fact Sheet 6, Annex I)", url:"https://www.nickelinstitute.org/media/eg1hbpyq/human-health-fact-sheet-6-december-2023-annex-1.pdf" },
    { title:"EFSA 2020, Update of the risk assessment of nickel in food and drinking water", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC7643711/" },
    { title:"Sharma 2013, Low nickel diet in dermatology (Indian J Dermatol)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC3667300/" }
  ];
  function foodSources(f){
    var groups = foodSources0(f);
    if (f.nickel) groups.push({ label:"Nickel", list:NICKEL_SRC });
    (f.shop || []).forEach(function(t){ groups.push(SHOP_SRC[t.k]); });
    return groups;
  }
  var SHOP_SRC = {
    organic: { label:"Pesticides", list:[{ title:"EWG 2026 Shopper's Guide to Pesticides in Produce", url:"https://www.ewg.org/foodnews/" }] },
    fish: { label:"Mercury", list:[{ title:"FDA/EPA Advice about Eating Fish (2021)", url:"https://www.fda.gov/food/consumers/advice-about-eating-fish" }] },
    allergen: { label:"Allergens", list:[{ title:"FDA, Food Allergies: What You Need to Know", url:"https://www.fda.gov/food/buy-store-serve-safe-food/food-allergies-what-you-need-know" }, { title:"FDA 2025, Questions and Answers Regarding Food Allergens (Edition 5)", url:"https://www.fda.gov/media/117410/download" }] }
  };
  var SAL_SRC = {
    bda: { title:"British Dietetic Association 2022, Salicylate sensitivity (food tables)", url:"https://bda.uk.com/static/5284c6c5-ee49-43f5-a50cede11ba44e85/Salicylate-Sensitivity-2022.pdf" },
    failsafe: { title:"Food chemical intolerance list (RPAH-based failsafe diet), Diet vs Disease 2021", url:"https://www.dietvsdisease.org/wp-content/uploads/2021/10/Food-Chemical-Intolerance-List-Failsafe-Diet.pdf" }
  };
  function draftSources(f){
    var sal = [];
    if (/BDA/.test(f.salBasis||"")) sal.push(SAL_SRC.bda);
    if (/Failsafe/i.test(f.salBasis||"")) sal.push(SAL_SRC.failsafe);
    if (/Swain/.test(f.salBasis||"")) sal.push(SOURCES.swain);
    var g = [];
    if (!/not listed/.test(f.sighi||"")) g.push({ label:"Histamine", list:[SOURCES.sighi] });
    if (sal.length && !/\(No Data\)/.test(f.salicylate)) g.push({ label:"Salicylates", list:sal });
    if (f.usda) g.push({ label:"Sugar", list:[{ title:"USDA FoodData Central: "+f.name, url:"https://fdc.nal.usda.gov/food-details/"+f.usda+"/nutrients" }, SOURCES.nhs] });
    return g;
  }
  function foodSources0(f){
    if (f.draft) return draftSources(f);
    /* Foods imported from the guide: Michelle cross-referenced histamine with these lists. Salicylate and sugar sources are added food by food. */
    if (f.fromSheet) return [{ label:"Histamine", list:[SOURCES.mastcell360, SOURCES.sighi, SOURCES.duelo] }];
    var usda = f.usda ? { title:"USDA FoodData Central — "+f.name+", raw", url:"https://fdc.nal.usda.gov/food-details/"+f.usda+"/nutrients" }
             : f.usdaSearch ? { title:"USDA FoodData Central — "+f.name, url:"https://fdc.nal.usda.gov/food-search?query="+encodeURIComponent(f.usdaSearch) } : null;
    return [
      { label:"Histamine", list:[SOURCES.mastcell360, SOURCES.sighi, SOURCES.duelo] },
      { label:"Salicylates", list:[SOURCES.swain, SOURCES.malakar, SOURCES.wood] },
      { label:"Sugar", list:[usda, SOURCES.nhs].filter(Boolean) }
    ];
  }

  var FOODS = [], SUPPLEMENTS = [], INGREDIENTS = [], ADDITIVES = [];   /* filled from the private server */

  /* ================= LABEL SCANNER =================
     OCR runs in the phone's browser with Tesseract.js (free, no uploads).
     OCR_LANG_PATH: folder holding eng.traineddata. Leave "" to use Tesseract's own CDN. */
  var OCR_LANG_PATH = (window.EE_OCR_LANG_PATH !== undefined) ? window.EE_OCR_LANG_PATH : "";
  /* Optional: same-site worker file (ee-ocr-worker.js) that serves eng.traineddata from a base64 .txt beside it.
     Needed on hosts that block downloads from outside sites. Leave "" to use Tesseract's own CDN. */
  var OCR_WORKER = window.EE_OCR_WORKER || "";
  var TESSERACT_JS = "https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js";

  /* Common ingredient names, used only to recognize words and suggest fixes (not ratings) */
  var COMMON = ["Water","Aqua","Glycerin","Butyrospermum Parkii (Shea) Butter","Shea Butter","Cetearyl Alcohol","Cetyl Alcohol","Stearyl Alcohol",
    "Caprylic/Capric Triglyceride","Dimethicone","Petrolatum","Mineral Oil","Paraffinum Liquidum","Squalane","Niacinamide","Ceramide NP","Ceramide AP",
    "Ceramide EOP","Cholesterol","Phytosphingosine","Hyaluronic Acid","Sodium Hyaluronate","Panthenol","Allantoin","Tocopherol","Tocopheryl Acetate",
    "Colloidal Oatmeal","Avena Sativa (Oat) Kernel Flour","Aloe Barbadensis Leaf Juice","Simmondsia Chinensis (Jojoba) Seed Oil","Cocos Nucifera (Coconut) Oil",
    "Helianthus Annuus (Sunflower) Seed Oil","Olea Europaea (Olive) Fruit Oil","Ricinus Communis (Castor) Seed Oil","Beeswax","Cera Alba","Candelilla Wax",
    "Zinc Oxide","Titanium Dioxide","Xanthan Gum","Carbomer","Sodium Hydroxide","Citric Acid","Lactic Acid","Sodium Citrate","Sodium Chloride","Phenoxyethanol",
    "Ethylhexylglycerin","Caprylyl Glycol","Benzyl Alcohol","Sodium Benzoate","Potassium Sorbate","Sorbic Acid","Methylparaben","Propylparaben",
    "DMDM Hydantoin","Disodium EDTA","Tetrasodium EDTA","Polysorbate 20","Polysorbate 80","Glyceryl Stearate","PEG-100 Stearate","Ceteareth-20","Stearic Acid",
    "Isopropyl Myristate","Isopropyl Palmitate","Butylene Glycol","Pentylene Glycol","1,2-Hexanediol","Sodium Laureth Sulfate","Decyl Glucoside",
    "Coco-Glucoside","Lauryl Glucoside","Sodium Cocoyl Isethionate","Urea","Salicylic Acid","Glycolic Acid","Retinol","Ascorbic Acid","Limonene","Linalool",
    "Citral","Geraniol","Citronellol","Eugenol","Benzyl Benzoate","Calendula Officinalis Flower Extract","Chamomilla Recutita (Matricaria) Flower Extract",
    "Lavandula Angustifolia (Lavender) Oil","Melaleuca Alternifolia (Tea Tree) Leaf Oil","Bisabolol","Kaolin","Bentonite","Silica","Mica","Iron Oxides",
    "Triethanolamine","Cyclopentasiloxane","Behentrimonium Methosulfate","Glyceryl Caprylate","Sodium Phytate","Gluconolactone","Cetearyl Glucoside",
    "Sodium Stearoyl Glutamate","Hydroxyethylcellulose","Magnesium Sulfate","Caprylhydroxamic Acid","Sodium Gluconate","Arachidyl Alcohol","Behenyl Alcohol","Tallow","Beef Tallow","Mangifera Indica (Mango) Seed Butter","Mango Butter","Cera Alba (Beeswax)","Euphorbia Cerifera (Candelilla) Wax","Calophyllum Inophyllum (Tamanu) Seed Oil","Nigella Sativa (Blackseed) Seed Oil","Nigella Sativa (Black Cumin) Seed Oil","Rubus Idaeus (Raspberry) Seed Oil","Hippophae Rhamnoides (Sea Buckthorn) Fruit Oil","Azadirachta Indica (Neem) Seed Oil","D-Alpha Tocopherol","Tocopherol D-Alpha"];

  function norm(s){ return (s||"").toLowerCase().replace(/[^a-z0-9/ -]+/g," ").replace(/\s+/g," ").trim(); }
  var DICT = [];
  function buildDict(){
    var out = [], seen = {};
    function add(display, rated){ var k = norm(display); if (!k || seen[k]) return; seen[k] = 1; out.push({ name:display, key:k, rated:rated }); }
    INGREDIENTS.forEach(function(i){ add(i.name, true); i.aka.forEach(function(a){ if (a.length > 3) add(a.replace(/\b\w/g, function(c){ return c.toUpperCase(); }), true); }); });
    COMMON.forEach(function(n){ add(n, false); });
    DICT = out; FOOD_DICT = null;
  }
  function lev(a, b){
    var m = a.length, n = b.length, d = [], i, j;
    for (i = 0; i <= m; i++){ d[i] = [i]; }
    for (j = 1; j <= n; j++){ d[0][j] = j; }
    for (i = 1; i <= m; i++) for (j = 1; j <= n; j++)
      d[i][j] = Math.min(d[i-1][j]+1, d[i][j-1]+1, d[i-1][j-1] + (a[i-1]===b[j-1] ? 0 : 1));
    return d[m][n];
  }
  /* -> {status:"ok"|"maybe"|"unknown", match, suggestions[]} */
  function classify(text){
    if (MODE === "food" || MODE === "supp") return classifyFood(text);
    var k = norm(text);
    if (!k) return { status:"unknown", suggestions:[] };
    var exact = DICT.filter(function(d){ return d.key === k; })[0];
    if (exact) return { status:"ok", match:exact.name, suggestions:[] };
    /* "Water (Aqua)", "Parfum (Fragrance)": accept if either part is a known name */
    var parts = (text||"").split(/[()\/]/).map(norm).filter(function(x){ return x.length > 2; });
    if (parts.length > 1 && parts.some(function(pt){ return DICT.some(function(d){ return d.key === pt; }); }))
      return { status:"ok", match:text.trim(), suggestions:[] };
    var scored = DICT.map(function(d){
      var s = 1 - lev(k, d.key) / Math.max(k.length, d.key.length);
      if (k.length >= 5 && d.key.indexOf(k) === 0) s = Math.max(s, 0.8);   /* cut-off word: "glyce" */
      return { name:d.name, score:s };
    }).filter(function(x){ return x.score >= 0.6; }).sort(function(a,b){ return b.score - a.score; });
    if (scored.length && scored[0].score >= 0.93) return { status:"ok", match:scored[0].name, suggestions:[] };
    var names = [];
    scored.forEach(function(x){ if (names.indexOf(x.name) < 0 && names.length < 3) names.push(x.name); });
    return names.length ? { status:"maybe", suggestions:names } : { status:"unknown", suggestions:[] };
  }

  /* Food labels use plain words ("sugar", "sea salt"), so only flag a word when it's close to an additive we rate */
  var FOOD_DICT = null;
  function classifyFood(text){
    if (!FOOD_DICT){
      FOOD_DICT = [];
      ADDITIVES.forEach(function(a){ a.aka.forEach(function(x){ if (x.length > 4 && !/^e\d/.test(x)) FOOD_DICT.push({ name: x.replace(/\b\w/g, function(c){ return c.toUpperCase(); }), key: norm(x) }); }); });
    }
    var k = norm(text);
    if (!k) return { status:"unknown", suggestions:[] };
    if (FOOD_DICT.some(function(d){ return d.key === k; })) return { status:"ok", match:text.trim(), suggestions:[] };
    var best = null;
    FOOD_DICT.forEach(function(d){
      var sc = 1 - lev(k, d.key) / Math.max(k.length, d.key.length);
      if (!best || sc > best.score) best = { name:d.name, score:sc };
    });
    if (best && best.score >= 0.75 && best.score < 1) return { status:"maybe", suggestions:[best.name] };
    var letters = (text.match(/[a-z]/ig) || []).length;
    if (!(letters >= 3 && letters / text.replace(/\s/g,"").length > 0.7)) return { status:"unknown", suggestions:[] };
    /* every word should be one we know; a misread word ("Organic tet") gets a question instead of a tick */
    vocabScore("");
    var bad = (text.toLowerCase().match(/[a-zà-ÿ]+/g) || []).filter(function(w){
      if (w.length < 3 || w.length > 5) return false;   /* misreads are short scraps ("tet", "qil"); long unknown words are usually real (microcrystalline) */
      return !(VOCAB[w] || VOCAB[w.replace(/(es|s)$/, "")] || VOCAB[w + "s"]);
    });
    if (!bad.length) return { status:"ok", match:text.trim(), suggestions:[] };
    var fixed = text.trim(), allFixed = true;
    bad.forEach(function(w){
      var best = null, bs = 99, lim = w.length <= 4 ? 1 : 2;
      for (var v in VOCAB){ if (Math.abs(v.length - w.length) > lim || v.length < 3) continue; var d = lev(w, v); if (d < bs){ bs = d; best = v; } }
      if (best && bs <= lim) fixed = fixed.replace(new RegExp("\\b" + w + "\\b", "i"), function(m){ return m[0] === m[0].toUpperCase() ? best[0].toUpperCase() + best.slice(1) : best; });
      else allFixed = false;
    });
    var sug = [];
    if (bad.length === 1){
      /* one unclear word: offer the closest few ("tet" -> beet, tea, teff) */
      var w1 = bad[0], lim1 = w1.length <= 4 ? 2 : 2, cands = [];
      var foodWord = {}; EXTRA_VOCAB.forEach(function(x){ foodWord[x] = 1; });
      for (var v1 in VOCAB){
        if (Math.abs(v1.length - w1.length) > lim1 || v1.length < 3 || /^(all|and|the|for|with|not|per|may|can|are|has|its|than|less|from|this|that)$/.test(v1)) continue;
        var d1 = lev(w1, v1); if (d1 <= lim1) cands.push({ v:v1, d:d1, f:foodWord[v1] ? 0 : 1 });
      }
      /* closest first, then words from the guide's own foods, then longer words */
      cands.sort(function(a, b){ return a.d - b.d || a.f - b.f || b.v.length - a.v.length; });
      cands.slice(0, 3).forEach(function(c){
        var t2 = text.trim().replace(new RegExp("\\b" + w1 + "\\b", "i"), function(m){ return m[0] === m[0].toUpperCase() ? c.v[0].toUpperCase() + c.v.slice(1) : c.v; });
        if (sug.indexOf(t2) < 0) sug.push(t2);
      });
      if (sug.length) allFixed = true;
    } else if (fixed.toLowerCase() !== text.trim().toLowerCase()) sug.push(fixed);
    if (!allFixed){
      var kept = text.trim().split(/\s+/).filter(function(w){ return bad.indexOf(w.toLowerCase().replace(/[^a-zà-ÿ]/g, "")) < 0; }).join(" ");
      if (kept && sug.indexOf(kept) < 0 && kept.toLowerCase() !== text.trim().toLowerCase()) sug.push(kept);
    }
    return { status:"maybe", suggestions:sug.slice(0, 3) };
  }
  /* Raw OCR text -> list of ingredient strings */
  function parseLabel(raw){
    var t = (raw||"").replace(/\r/g,"");
    /* Find the real "Ingredients:" heading. OCR often misreads it (lngredients, INGREDlENTS, 1NGREDIENTS),
       and labels use the word in sentences too ("no refined sugar is added as an ingredient;"), so prefer a heading with a colon */
    var HEAD = /(?:[il1|!]\s?)?[nm]\s?g\s?r\s?[eé3]\s?d\s?[il1|!]\s?e\s?n\s?[ts]\s?s?/i, start = -1, m, re;
    re = new RegExp(HEAD.source + "\\s*[:;]", "ig");
    while ((m = re.exec(t))){ if (!/\b(an|as an|one|any|no)\s*$/i.test(t.slice(Math.max(0, m.index - 8), m.index))){ start = m.index; break; } }
    if (start < 0){ re = new RegExp("(^|\\n)\\s*" + HEAD.source, "ig"); if ((m = re.exec(t))) start = m.index + m[1].length; }
    if (start < 0){ re = new RegExp(HEAD.source, "ig");
      while ((m = re.exec(t))){ if (!/\b(an|as an|one|any|no)\s*$/i.test(t.slice(Math.max(0, m.index - 8), m.index))){ start = m.index; break; } } }
    if (start > -1) t = t.slice(start).replace(new RegExp("^\\s*" + HEAD.source + "\\s*[:;.\\-]?", "i"), "");
    var stop = t.search(/\n\s*(directions|how to use|warning|warnings|caution|cautions|nutrition facts|supplement facts|allergen|contains\s*:?\s*(?:milk|wheat|soy|eggs?|peanuts?|tree nuts?|fish|shellfish|sesame|almonds?|coconut)|other information|storage|store at|contact|made in|distributed|manu\w{0,3}ctured|keep out|for external|net wt|net\.? ?wt|www\.|questions|suitable for|serving size|serving suggestion|batch|lot\b|expiry|exp\.? date|best before|use by|this is a|this product|recommended (use|dose|daily)|suggested use|dosage|do not exceed|take (one|two|1|2|\d)|store in|keep (in|away|the)|email|tel\b|phone)\b/i);
    if (stop > -1) t = t.slice(0, stop);
    /* the list ends at a full stop: if the next lines don't read like more ingredients (an address, a slogan), stop there */
    var lines = t.split("\n"), commas = 0;
    for (var li = 0; li < lines.length - 1; li++){
      commas += (lines[li].match(/,/g) || []).length;
      var next = lines[li+1].trim();
      if (commas >= 2 && /\.\s*[^a-z0-9]{0,2}$/i.test(lines[li].trim()) && !/,\s*$/.test(next) && (next.match(/,/g) || []).length < 2 && !/^(contains|less than|\d+%|and )/i.test(next)){
        lines = lines.slice(0, li + 1); break;
      }
    }
    t = lines.join("\n");
    t = t.replace(/-\n\s*/g,"").replace(/([a-z]{3,})\n([a-z]{1,2})(?=[,.;)]|\s|$)/g,"$1$2").replace(/\n+/g," ");
    t = t.replace(/\(?\s*\d+(\.\d+)?\s*%\s*\)?/g, " ");   /* "(67%)" */
    t = t.replace(/\bmay contain\s*\(?\+\/-\)?\s*:?/ig,",");
    return t.split(/[,;•·*]|\.\s+|\.$/).map(function(x){
      x = x.replace(/\b(for external use|keep (out|away|the|in)|per label|to use (the )?wipes?|close (the )?(pack|bag|lid|pouch)|reseal|discard|do not (use|flush)|avoid contact)\b.*$/i, "");
      x = x.replace(/^[^a-z0-9(]+/i, "").replace(/^[a-z]{2,12}:\s*/i, "");   /* stray symbols, a misread "Ingredients:" */
      return x.replace(/\(\s*\)/g,"").replace(/^[\s:.\-–—_|'"`\\{}]+|[\s:.\-–—_|'"`\\{}]+$/g,"").replace(/\s{2,}/g," ");
    }).filter(function(x){ return x.length >= 2 && x.length <= 70 && /[a-z]/i.test(x); });
  }

  /* Which scanner is in use: "product" (skincare tab) or "food" (foods & supplements tab) */
  var MODE = "product", PASTED = false;
  var MODE_IDS = {
    food: { "ee-scan-status":"ee-scan-status-food", "ee-review":"ee-review-food", "ee-ing-results":"ee-food-label-results", "ee-photo":"ee-photo-food" },
    supp: { "ee-scan-status":"ee-scan-status-supp", "ee-review":"ee-review-supp", "ee-ing-results":"ee-supp-label-results", "ee-photo":"ee-photo-supp" }
  };
  function E(id){ var m = MODE_IDS[MODE]; return document.getElementById(m && m[id] ? m[id] : id); }
  function photoId(){ return E("ee-photo").id; }
  var scanItems = [];
  /* Food labels: drop filler phrases and specks, fix one-letter misreads, and turn ALL CAPS into normal capitals */
  function cleanFoodItem(t){
    t = t.replace(/^(and\s+)?(contains\s+)?(less than|2%\s+or\s+less\s+of|or less of)?\s*\d*\s*%?\s*(or less|of)?\s*(of)?\s*:?\s*/i, function(m){ return /\d|less|contains/i.test(m) ? "" : m; });
    t = t.replace(/^(and|or)\s+/i, "");
    /* allergen and facility statements aren't ingredients */
    if (/facility|shared equipment|same equipment|may contain|produced in|manufactured on|processed (in|on)/i.test(t)) return "";
    /* brackets left over from the line above or below */
    if (t.indexOf("(") < 0) t = t.replace(/\)/g, "");
    if (t.indexOf(")") < 0) t = t.replace(/\(/g, "");
    vocabScore("");
    var mostlyCaps = (t.match(/[A-Z]/g) || []).length > 0.7 * (t.match(/[a-z]/ig) || []).length;
    var words0 = t.split(/\s+/).length;
    var words = t.split(/\s+/).filter(function(w){
      /* keep real words and plain numbers; drop specks like '0| or =) */
      if (/[{}|\[\]=<>\\_~^]/.test(w)) return false;                       /* specks like Hae} or |'0 */
      if (/["“”„«»]/.test(w) || /^[a-z]$/i.test(w) && !/^[&+]$/.test(w)) return false;   /* glare specks: stray quotes, lone letters ("Q", "2 \"aot") */
      if (/^\d+$/.test(w) && words0 > 1) return false;                                   /* a lone number inside a name */
      if (mostlyCaps && /^[a-z]{1,3}$/.test(w) && !/^(and|of|or|as|in|for|with|the|to)$/.test(w)) return false;   /* stray lowercase bits in a CAPS label */
      return /[a-z]/i.test(w) || /^\d+%?$/.test(w);
    }).map(function(w){
      var core = w.replace(/[^a-z]/ig, "").toLowerCase();
      if (/^[(]?[a-z]+[),.;:]*$/i.test(w) && core.length >= 5 && !VOCAB[core] && !VOCAB[core.replace(/e?s$/, "")]){   /* plain words only, never d-alpha or B12 */
        var fix = null;
        for (var v in VOCAB){ if (Math.abs(v.length - core.length) <= 1 && v.length >= 5 && lev(core, v) === 1){ fix = v; break; } }
        if (fix){ var up = w === w.toUpperCase(); w = w.replace(/[a-z]+/i, up ? fix.toUpperCase() : fix); }
      }
      return w;
    });
    t = words.join(" ").replace(/\s{2,}/g, " ").trim();
    if (t && (t === t.toUpperCase() || mostlyCaps)) t = t.toLowerCase().replace(/(^|[\s(\/-])([a-z])/g, function(m, a, b){ return a + b.toUpperCase(); });
    return t;
  }
  function setItems(list){
    if (MODE === "food" || MODE === "supp") list = list.map(cleanFoodItem).filter(function(x){ return x.length >= 2; });
    scanItems = list.map(function(text){ var c = classify(text); return { text: c.match || text, raw:text, status:c.status, suggestions:c.suggestions }; });
    renderReview();
  }
  function renderReview(){
    var box = E("ee-review");
    if (!scanItems.length){ box.innerHTML = ""; return; }
    var nMaybe = scanItems.filter(function(i){ return i.status==="maybe"; }).length;
    var html = '<div class="ee-review"><h3>'+(PASTED ? 'Your ingredients' : 'Here\'s what we read')+'</h3>'+
      '<p class="ee-help">'+(nMaybe ? 'Tap a suggestion to fix any word we weren\'t sure about. ' : '')+'Tap × to remove anything that isn\'t an ingredient.</p><div class="ee-items">';
    scanItems.forEach(function(it, i){
      if (it.status === "ok"){
        html += '<div class="ee-item ok"><span class="ee-name">✓ '+esc(it.text)+'</span><button class="ee-x" data-act="del" data-i="'+i+'" aria-label="Remove">×</button></div>';
      } else if (it.status === "maybe"){
        html += '<div class="ee-item maybe"><span class="ee-name">“'+esc(it.text)+'”</span><button class="ee-x" data-act="del" data-i="'+i+'" aria-label="Remove">×</button>'+
          '<p class="ee-ask">'+(it.suggestions.length ? 'We couldn\'t read this clearly. Did you mean…' : 'We couldn\'t read this clearly. Keep it, edit it, or tap × to remove it.')+'</p><div class="ee-sug">'+
          it.suggestions.map(function(sg, j){ return '<button class="ee-mini" data-act="pick" data-i="'+i+'" data-j="'+j+'">'+esc(sg)+'</button>'; }).join("")+
          '<button class="ee-mini ee-plain" data-act="keep" data-i="'+i+'">Keep as is</button><button class="ee-mini ee-plain" data-act="edit" data-i="'+i+'">Edit</button></div></div>';
      } else {
        html += '<div class="ee-item unknown"><input value="'+esc(it.text)+'" data-act="input" data-i="'+i+'" aria-label="Edit ingredient">'+
          '<button class="ee-x" data-act="del" data-i="'+i+'" aria-label="Remove">×</button></div>';
      }
    });
    html += '</div><form class="ee-add" id="ee-add-form"><input id="ee-add-input" placeholder="Add a missing ingredient"><button class="ee-mini" type="submit">Add</button></form>'+
      '<div class="ee-confirm"><strong>Does this list look right?</strong><button class="ee-btn" data-act="go">Yes, check it</button>'+
      (PASTED ? '' : '<label class="ee-retake" for="'+photoId()+'">Retake photo</label>')+'</div></div>';
    box.innerHTML = html;
  }
  function onReviewClick(e){
    var b = e.target.closest("[data-act]"); if (!b || b.tagName === "INPUT") return;
    var i = +b.dataset.i, it = scanItems[i], act = b.dataset.act;
    if (act === "del") scanItems.splice(i, 1);
    else if (act === "pick"){ it.text = it.suggestions[+b.dataset.j]; it.status = "ok"; }
    else if (act === "keep"){ it.status = "unknown"; }
    else if (act === "edit"){ it.status = "unknown"; renderReview(); var inp = E("ee-review").querySelector('input[data-i="'+i+'"]'); if (inp) inp.focus(); return; }
    else if (act === "go"){
      var list = scanItems.map(function(x){ return x.text.trim(); }).filter(Boolean);
      if (MODE === "food") checkFoodLabel(list);
      else if (MODE === "supp") checkSuppLabel(list);
      else { document.getElementById("ee-ing").value = list.join(", "); checkIngredients(list.join(", ")); }
      E("ee-ing-results").scrollIntoView({ behavior:"smooth", block:"start" });
      return;
    }
    renderReview();
  }
  function onReviewChange(e){
    var t = e.target; if (t.dataset.act !== "input") return;
    var i = +t.dataset.i, c = classify(t.value);
    scanItems[i] = { text: c.match || t.value, raw:t.value, status: c.status==="ok" ? "ok" : (c.status==="maybe" ? "maybe" : "unknown"), suggestions:c.suggestions };
    renderReview();
  }
  function onReviewSubmit(e){
    if (e.target.id !== "ee-add-form") return;
    e.preventDefault();
    var v = E("ee-review").querySelector("#ee-add-input").value.trim(); if (!v) return;
    var c = classify(v); scanItems.push({ text: c.match || v, raw:v, status:c.status, suggestions:c.suggestions });
    renderReview();
  }

  /* Counts words that look like real ingredient words. Used to tell an upright reading from a sideways one. */
  var VOCAB = null, EXTRA_VOCAB = [];   /* EXTRA_VOCAB: food, supplement and additive names from the server */
  var LABEL_WORDS = "organic free range natural flavor flavors flavour flavours concentrate concentrated extract extracts juice puree purée paste powder dried fresh raw pink himalayan sea cane whole ground roasted toasted filtered carbonated purified enriched unbleached bleached cultured cultures pasteurized pasteurised grass fed wild caught virgin extra cold pressed refined unrefined sprouted gluten non gmo fat free low reduced sodium unsweetened sweetened plain greek style live active vegetable vegetables fruit fruits leaf leaves root roots seed seeds flower flowers bark peel rind zest pulp fibre fiber oil oils butter cream milk skim skimmed semi whey water spring mineral distilled vinegar wine cider syrup nectar honey sugar sugars sea salt kosher spices spice herbs herb seasoning colour color added vitamin vitamins mineral minerals acid acids gum gums starch modified natural less than contains preservative preservatives freshness maintain retain color stabilizer emulsifier thickener sweetener antioxidant kudzu nopal inulin chicory calendula marshmallow stevia malic monk agar pectin lecithin tapioca arrowroot cassava jicama yacon moringa spirulina turmeric curcumin quercetin beet beets teff tea teas yeast whey soy oat oats rye corn pea peas bean beans kale leek leeks fig figs date dates lime plum plums kiwi nut nuts cocoa cacao carob sago maca acai amla neem tulsi ghee lard suet tallow".split(" ");
  function vocabScore(text){
    if (!VOCAB){
      VOCAB = {};
      (COMMON.join(" ") + " ingredients inactive active seed oil extract leaf root flower fruit butter wax acid water aqua sodium potassium glycol alcohol gum powder juice kernel vitamin sulfate chloride oxide zinc tallow beeswax oat oatmeal fragrance parfum citrate benzoate sorbate glyceryl stearate peel bark herb essential sunflower jojoba coconut olive shea castor mango almond avocado rosemary lavender chamomile calendula aloe honey tocopherol sugar salt flour wheat corn syrup milk cream cheese whey soy lecithin starch vinegar natural flavor flavors color colors spices spice garlic onion tomato rice oats cane cocoa butter egg eggs yeast baking soda powder dextrose maltodextrin protein fiber pepper paste puree concentrate gum xanthan guar enriched niacin iron riboflavin thiamine folic preservative benzoate sorbate citric ascorbic lactic mustard dill yolk yolks juice lemon lime organic citrus acacia olive sunflower safflower canola apple cider paprika turmeric maple oregano basil parsley thyme cumin chili celery carrot potato sea black white brown whole grain sauce seed seeds vegetable vanilla cinnamon ginger almonds almond peanut cashew coconut chicken beef broth stock barley rye malt molasses agave pea lentil bean beans chickpea quinoa sesame tapioca arrowroot cassava capsule capsules softgel gelatin cellulose hypromellose vegetable magnesium stearate silicon dioxide rice extract standardized supplement facts serving vitamin mineral zinc calcium selenium chromium thistle berberine theanine fish omega acetyl cysteine")
        .toLowerCase().split(/[^a-z]+/).forEach(function(t){ if (t.length >= 3) VOCAB[t] = 1; });
      LABEL_WORDS.concat(EXTRA_VOCAB).forEach(function(t){ if (t && t.length >= 3) VOCAB[t] = 1; });
    }
    return (text.toLowerCase().match(/[a-z]{3,}/g) || []).filter(function(t){ return VOCAB[t]; }).length;
  }
  /* Rotate a canvas by any angle (degrees, clockwise), white background */
  function rotateCanvas(src, deg){
    deg = ((deg % 360) + 360) % 360;
    if (deg === 0) return src;
    var t = deg*Math.PI/180, cs = Math.abs(Math.cos(t)), sn = Math.abs(Math.sin(t));
    var c = document.createElement("canvas");
    c.width = Math.round(src.width*cs + src.height*sn); c.height = Math.round(src.width*sn + src.height*cs);
    var g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height);
    g.translate(c.width/2, c.height/2); g.rotate(t); g.drawImage(src, -src.width/2, -src.height/2); return c;
  }
  /* Measure how tilted the text lines are, from a small grayscale copy */
  /* Find text-line angle (degrees, y-down). gray: Uint8Array w*h, already small (~600px) */
  function findSkew(gray, w, h){
    /* integral image for local mean threshold */
    var I = new Float64Array((w+1)*(h+1));
    for (var y=0;y<h;y++){ var row=0; for (var x=0;x<w;x++){ row+=gray[y*w+x]; I[(y+1)*(w+1)+x+1]=I[y*(w+1)+x+1]+row; } }
    var r=7, xs=[], ys=[];
    for (var y=0;y<h;y++) for (var x=0;x<w;x++){
      var x0=Math.max(0,x-r), y0=Math.max(0,y-r), x1=Math.min(w,x+r+1), y1=Math.min(h,y+r+1);
      var sum=I[y1*(w+1)+x1]-I[y0*(w+1)+x1]-I[y1*(w+1)+x0]+I[y0*(w+1)+x0], n=(x1-x0)*(y1-y0);
      if (gray[y*w+x] < sum/n - 10){ xs.push(x); ys.push(y); }
    }
    var D = Math.ceil(Math.sqrt(w*w+h*h)), bins = new Float64Array(2*D+2);
    function score(deg){
      var t=deg*Math.PI/180, s=Math.sin(t), c=Math.cos(t); bins.fill(0);
      for (var i=0;i<xs.length;i++){ var v=-xs[i]*s + ys[i]*c + D, k=Math.floor(v), f=v-k; bins[k]+=1-f; bins[k+1]+=f; }
      var sc=0; for (var k=1;k<bins.length;k++){ var d=bins[k]-bins[k-1]; sc+=d*d; } return sc;
    }
    var best=0, bs=-1;
    /* Labels are photographed roughly upright or sideways, never at 45°. Skipping the diagonals stops
       patterned backgrounds (plaid, tiles, granite) from winning over the text lines. */
    /* Most photos are taken upright, so a near-level angle wins unless sideways text is clearly stronger
       (table borders, barcodes and side text would otherwise turn an upright photo sideways). */
    var bh=0, sh=-1, bv=90, sv=-1;
    for (var a=-89;a<=90;a+=2){
      var m=((a%90)+90)%90; if (m>35 && m<55) continue;
      var v=score(a), level = Math.abs(a) <= 35;
      if (level){ if (v>sh){ sh=v; bh=a; } } else if (v>sv){ sv=v; bv=a; }
    }
    if (sv > sh*1.35){ best=bv; bs=sv; } else { best=bh; bs=sh; }
    var fine=best; for (var a=best-2;a<=best+2;a+=0.5){ var v=score(a); if (v>bs){ bs=v; fine=a; } }
    window.__eeSkewDbg = { level:bh, levelScore:Math.round(sh), side:bv, sideScore:Math.round(sv) };
    return fine;
  }
  function photoSkew(canvas){
    var sc = Math.min(1, 600 / Math.max(canvas.width, canvas.height));
    var w = Math.max(1, Math.round(canvas.width*sc)), h = Math.max(1, Math.round(canvas.height*sc));
    var c = document.createElement("canvas"); c.width = w; c.height = h;
    var g = c.getContext("2d"); g.drawImage(canvas, 0, 0, w, h);
    var d = g.getImageData(0, 0, w, h).data, gray = new Uint8Array(w*h);
    for (var i = 0; i < w*h; i++) gray[i] = (d[i*4]*299 + d[i*4+1]*587 + d[i*4+2]*114) / 1000;
    return findSkew(gray, w, h);
  }
  /* Keep only the ingredient box: lines under the "Ingredients" heading, inside its column,
     cut where a big gap shows text from a neighboring panel, and stop at the next section heading. */
  var STOP_HEAD = /^(nutrition facts|supplement facts|allergen|contains\s*:?\s*(?:milk|wheat|soy|eggs?|peanuts?|tree nuts?|fish|shellfish|sesame|almonds?|coconut)|other information|directions|how to use|warnings?|cautions?|questions|store |storage|keep out|for external|made in|distributed|manufactured|net wt|contact|suitable for|serving size|serving suggestion|batch|lot\b|expiry|exp\.? date|best before|use by|this is a|this product|recommended (use|dose|daily)|suggested use|dosage|do not exceed|take (one|two|1|2|\d)|store in|keep (in|away|the)|email|tel\b|phone)/i;
  function ingredientColumn(lines, keepWord){
    var hi = -1, hw = -1;
    for (var i = 0; i < lines.length && hi < 0; i++){
      var ws = lines[i].words || [];
      for (var j = 0; j < ws.length; j++) if (/ingr[eé]dien/i.test(ws[j].text) && ws[j].bbox){ hi = i; hw = j; break; }
    }
    if (hi < 0) return null;
    var hl = lines[hi].words, hs = hl.map(function(w){ return w.bbox.y1 - w.bbox.y0; }).sort(function(a,b){ return a-b; });
    var lh = Math.max(8, hs[Math.floor(hs.length/2)]), left = hl[0].bbox.x0;
    function sorted(l){ return (l.words || []).filter(function(w){ return w.bbox; }).sort(function(a,b){ return a.bbox.x0 - b.bbox.x0; }); }
    function firstSeg(ws){
      var seg = [ws[0]];
      for (var k = 1; k < ws.length; k++){ if (ws[k].bbox.x0 - ws[k-1].bbox.x1 > 2.5*lh) break; seg.push(ws[k]); }
      return seg;
    }
    /* Pass 1: how wide is the box? (lines that start at its left edge) */
    var right = hl[hl.length-1].bbox.x1;
    for (var i = hi + 1; i < lines.length; i++){
      var ws = sorted(lines[i]).filter(function(w){ return w.bbox.x0 >= left - 2*lh; });
      if (!ws.length || Math.abs(ws[0].bbox.x0 - left) > 2*lh) continue;
      var seg = firstSeg(ws); right = Math.max(right, seg[seg.length-1].bbox.x1);
    }
    /* Pass 2: collect every line's words that sit inside the box */
    var out = [], lastY = hl[0].bbox.y1;
    var tail = hl.length > hw+1 ? firstSeg(hl.slice(hw+1)).filter(keepWord) : [];
    if (tail.length) out.push(tail.map(function(w){ return w.text; }).join(" "));
    for (var i = hi + 1; i < lines.length; i++){
      var ws = sorted(lines[i]).filter(function(w){ return w.bbox.x0 >= left - 2*lh && w.bbox.x0 < right && w.bbox.x1 <= right + 3*lh; });
      if (!ws.length) continue;
      if (ws[0].bbox.y0 - lastY > 4*lh) break;              /* big empty space: the box has ended */
      var text = firstSeg(ws).filter(keepWord).map(function(w){ return w.text; }).join(" ");
      if (STOP_HEAD.test(text.replace(/^[^a-z]+/i, ""))) break;
      if (text) out.push(text);
      lastY = ws[0].bbox.y1;
    }
    return out.join("\n");
  }
  /* Rebuild the text from words the reader was reasonably sure of.
     Drops stray low-confidence bits (box art, neighboring panels). Score = average confidence of real-looking words. */
  /* Where on the photo is the ingredient list? The heading, or else the tightest group of comma-filled lines.
     Reading just that area a second time (as one block of text) recovers words the full-photo read skips. */
  function focusRect(data, W, H){
    var lines = (data.lines || []).filter(function(l){ return l.bbox && l.text; });
    if (!lines.length) return null;
    var lh = lines.map(function(l){ return l.bbox.y1 - l.bbox.y0; }).sort(function(a,b){ return a-b; })[Math.floor(lines.length/2)] || 20;
    function isIng(l){ var t = l.text; return /ingr[eé]dien/i.test(t) || ((t.match(/,/g) || []).length >= 1 && (t.match(/[a-z]{3,}/ig) || []).length >= 2); }
    lines = lines.slice().sort(function(a,b){ return a.bbox.y0 - b.bbox.y0; });
    var groups = [], cur = null;
    lines.forEach(function(l){
      if (!isIng(l)) return;
      if (cur && l.bbox.y0 - cur.y1 < lh * 2.5){ cur.ls.push(l); cur.y1 = Math.max(cur.y1, l.bbox.y1); }
      else { cur = { ls:[l], y1:l.bbox.y1 }; groups.push(cur); }
    });
    if (!groups.length) return null;
    function weight(g){ return g.ls.reduce(function(s, l){ return s + (l.text.match(/,/g) || []).length + (/ingr[eé]dien/i.test(l.text) ? 4 : 0); }, 0); }
    groups.sort(function(a,b){ return weight(b) - weight(a); });
    var g = groups[0].ls, x0 = 1e9, y0 = 1e9, x1 = 0, y1 = 0, head = false;
    g.forEach(function(l){ x0 = Math.min(x0, l.bbox.x0); y0 = Math.min(y0, l.bbox.y0); x1 = Math.max(x1, l.bbox.x1); y1 = Math.max(y1, l.bbox.y1); if (/ingr[eé]dien/i.test(l.text)) head = true; });
    var wpad = (x1 - x0) * 0.12;
    var r = { left: Math.max(0, Math.round(x0 - wpad)), top: Math.max(0, Math.round(y0 - lh * (head ? 1.2 : 2.6))) };
    r.width = Math.min(W, Math.round(x1 + wpad)) - r.left;
    r.height = Math.min(H, Math.round(y1 + lh * 1.6)) - r.top;
    if (r.width < 40 || r.height < lh * 1.5 || r.width * r.height > W * H * 0.6) return null;
    return r;
  }
  function cleanOcr(data){
    var raw = data.text || "", lines = data.lines || [];
    var header = /ingr[eé]dien/i.test(raw);
    if (!lines.length || !lines[0].words) return { text: raw, score: data.confidence || 0, header: header };
    var keep = [], kept = [], sum = 0, n = 0;
    lines.forEach(function(line){
      var ws = (line.words || []).filter(function(wd){
        var t = wd.text || "", letters = (t.match(/[a-z]/ig) || []).length;
        if (letters >= 3){ sum += wd.confidence; n++; }
        if (/ingr[eé]dien/i.test(t)) return true;
        if (wd.confidence >= 60) return true;
        /* keep medium-confidence words that look like real words (letters, maybe brackets/punctuation) */
        return wd.confidence >= 40 && letters >= 4 && /^[(\[]?[a-z][a-z\-'/]*[)\],.;:]*$/i.test(t);
      });
      if (ws.length){ keep.push(ws.map(function(wd){ return wd.text; }).join(" ")); kept.push({ words: ws }); }
    });
    var box = null;
    try { box = ingredientColumn(lines, function(wd){
      var t = wd.text || "";
      return wd.confidence >= 30 || (t.match(/[a-z]/ig) || []).length >= 3;   /* inside the box, only drop obvious specks */
    }); } catch(e){}
    if (box) return { text: box, full: keep.join("\n"), score: n ? sum / n : 0, header: true };
    return { text: keep.join("\n"), full: keep.join("\n"), score: n ? sum / n : 0, header: header };
  }
  var tessLoading = null;
  function loadTesseract(){
    if (window.Tesseract) return Promise.resolve();
    if (tessLoading) return tessLoading;
    tessLoading = new Promise(function(res, rej){
      var sc = document.createElement("script"); sc.src = TESSERACT_JS; sc.onload = res;
      sc.onerror = function(){ tessLoading = null; rej(new Error("load")); };
      document.head.appendChild(sc);
    });
    return tessLoading;
  }
  /* Shrink big phone photos and boost contrast: faster and more accurate */
  /* Flatten the lighting: estimate the paper brightness in a coarse grid (bright 90th percentile, so text doesn't count),
     smooth it, then divide each pixel by it. Shadows, gradients and dim corners become plain white. Output is grayscale. */
  function evenLight(c){
    var w = c.width, h = c.height, g = c.getContext("2d"), id = g.getImageData(0, 0, w, h), d = id.data;
    var cs = Math.max(16, Math.round(Math.max(w, h) / 48)), gw = Math.ceil(w / cs), gh = Math.ceil(h / cs);
    var gray = new Uint8ClampedArray(w*h);
    for (var i = 0, n = w*h; i < n; i++) gray[i] = (d[i*4]*299 + d[i*4+1]*587 + d[i*4+2]*114) / 1000;
    var bg = new Float32Array(gw*gh), hist = new Uint32Array(256);
    for (var cy = 0; cy < gh; cy++) for (var cx = 0; cx < gw; cx++){
      hist.fill(0); var cnt = 0;
      for (var y = cy*cs; y < Math.min(h, (cy+1)*cs); y += 2) for (var x = cx*cs; x < Math.min(w, (cx+1)*cs); x += 2){ hist[gray[y*w+x]]++; cnt++; }
      var target = cnt * 0.9, acc = 0, v = 0;
      for (; v < 256; v++){ acc += hist[v]; if (acc >= target) break; }
      bg[cy*gw+cx] = Math.max(v, 1);
    }
    for (var pass = 0; pass < 2; pass++){               /* smooth the grid so cell edges don't show */
      var nb = new Float32Array(gw*gh);
      for (var cy = 0; cy < gh; cy++) for (var cx = 0; cx < gw; cx++){
        var s = 0, k = 0;
        for (var dy = -1; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++){
          var yy = cy+dy, xx = cx+dx; if (yy < 0 || xx < 0 || yy >= gh || xx >= gw) continue; s += bg[yy*gw+xx]; k++;
        }
        nb[cy*gw+cx] = s / k;
      }
      bg = nb;
    }
    for (var y = 0; y < h; y++){
      var fy = Math.min(gh-1, Math.max(0, y/cs - 0.5)), y0 = Math.floor(fy), y1 = Math.min(gh-1, y0+1), ty = fy - y0;
      for (var x = 0; x < w; x++){
        var fx = Math.min(gw-1, Math.max(0, x/cs - 0.5)), x0 = Math.floor(fx), x1 = Math.min(gw-1, x0+1), tx = fx - x0;
        var b = (bg[y0*gw+x0]*(1-tx) + bg[y0*gw+x1]*tx)*(1-ty) + (bg[y1*gw+x0]*(1-tx) + bg[y1*gw+x1]*tx)*ty;
        var v = Math.min(255, gray[y*w+x] * 235 / b), o = (y*w+x)*4;
        d[o] = d[o+1] = d[o+2] = v;
      }
    }
    g.putImageData(id, 0, 0);
  }
  function prepImage(file){
    return new Promise(function(res, rej){
      var img = new Image(), url = URL.createObjectURL(file);
      img.onload = function(){
        var max = 2400, sc = Math.min(1, max / Math.max(img.width, img.height));
        var c = document.createElement("canvas"); c.width = Math.round(img.width*sc); c.height = Math.round(img.height*sc);
        var g = c.getContext("2d"); g.drawImage(img, 0, 0, c.width, c.height);
        /* Even out shadows and uneven light (a dark corner or a gradient across the label makes the reader skip whole boxes) */
        var raw = document.createElement("canvas"); raw.width = c.width; raw.height = c.height; raw.getContext("2d").drawImage(c, 0, 0);
        try { evenLight(c); } catch(e){}
        res({ canvas:c, raw:raw, url:url });
      };
      img.onerror = function(){ rej(new Error("image")); };
      img.src = url;
    });
  }
  function status(html){ E("ee-scan-status").innerHTML = html; }
  function progress(thumb, label, pct){
    status('<div class="ee-progress">'+(thumb ? '<img src="'+thumb+'" alt="">' : '')+'<div style="flex:1"><div>'+esc(label)+'</div>'+
      '<div class="ee-bar"><i style="width:'+Math.round(pct*100)+'%"></i></div></div></div>');
  }
  var lastFile = null, lastCanvas = null, lastThumb = null, lastDeg = 0, lastRaw = null;
  function scanFile(file){
    if (!file) return;
    lastFile = file;
    E("ee-review").innerHTML = "";
    E("ee-ing-results").innerHTML = "";
    if (MODE === "food") document.getElementById("ee-results").innerHTML = "";
    if (MODE === "supp") document.getElementById("ee-results-supp").innerHTML = "";
    progress(null, "Getting your photo ready…", 0.05);
    loadTesseract().catch(function(){});   /* start loading the reader while they check the photo */
    prepImage(file).then(function(r){
      lastCanvas = r.canvas; lastThumb = r.url; lastRaw = r.raw;
      readPhoto(r.canvas);
    }).catch(function(){
      status('<div class="ee-intro">We couldn\'t open that photo. Try taking it again, or type the ingredients below.</div>');
    });
  }
  /* Straighten the photo automatically, then read it */
  function readPhoto(canvas){
    var thumb = lastThumb, done = false, stage = "loading the reader script";
    
    progress(thumb, "Loading the label reader (first time takes a few seconds)…", 0.1);
    var watchdog = setTimeout(function(){
      if (done) return;
      status('<div class="ee-intro">The label reader got stuck while '+esc(stage)+'. For now, type or paste the ingredients below.</div>');
    }, 55000);
    loadTesseract().then(function(){
      stage = "starting the reader";
      var opts = { cacheMethod:"none",
        corePath:"https://cdn.jsdelivr.net/npm/tesseract.js-core@5.1.1",
        logger:function(m){
          stage = m.status + " (" + Math.round((m.progress||0)*100) + "%)";
          if (m.status === "recognizing text") progress(thumb, "Reading the label…", 0.3 + 0.7*m.progress);
          else if (/load|initializ/.test(m.status)) progress(thumb, "Loading the label reader…", 0.1 + 0.2*(m.progress||0));
        }};
      if (OCR_WORKER){
        /* Same-site worker file that serves the language data itself (works on hosts that block outside downloads) */
        opts.workerPath = new URL(OCR_WORKER, location.href).href;
        opts.workerBlobURL = false;
        opts.langPath = new URL(".", opts.workerPath).href.replace(/\/$/,"");
        opts.gzip = false;
      } else {
        opts.workerPath = "https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/worker.min.js";
        if (OCR_LANG_PATH){ opts.langPath = new URL(OCR_LANG_PATH, location.href).href.replace(/\/$/,""); opts.gzip = false; }
      }
      var made = Tesseract.createWorker("eng", 1, opts);
      var limit = new Promise(function(_, rej){ setTimeout(function(){ rej(new Error("the reader didn't start in 40 seconds")); }, 40000); });
      return Promise.race([made, limit]).then(function(w){
        var tilt = 0; try { tilt = photoSkew(canvas); } catch(e){}
        var first = -tilt, best = null;
        console.log("[EE-OCR] v8 tilt", tilt);
        function readAt(deg, src){
          var rc = rotateCanvas(src || canvas, deg);
          return w.recognize(rc).then(function(res){
            var r = cleanOcr(res.data); r.words = vocabScore(r.text); r.data = res.data; r.rc = rc;
            console.log("[EE-OCR] read at", deg, "known words", r.words);
            if (!best || r.words > best.words) best = r;
            return r;
          });
        }
        /* Straightened text can still be upside down: if the first read doesn't look like ingredients, flip it */
        return readAt(first).then(function(r){
          if (r.words >= 4) return best;
          progress(thumb, "Almost there, checking the photo the other way up…", 0.5);
          return readAt(first + 180).then(function(){
            if (best.words >= 3) return best;
            /* still garbage: the tilt guess may be off by a quarter turn (barcodes and nutrition-panel lines can fool it) */
            progress(thumb, "Trying the photo sideways…", 0.6);
            return readAt(first + 90).then(function(){
              if (best.words >= 3) return best;
              return readAt(first + 270).then(function(){
                if (best.words >= 3 || !lastRaw || lastRaw.width !== canvas.width) return best;
                /* last try: the photo without the lighting fix (helps light text on a dark label) */
                progress(thumb, "One more try…", 0.9);
                return readAt(first, lastRaw).then(function(){ return best; });
              });
            });
          });
        }).then(function(r){
          /* second, closer look at just the ingredient area */
          var rect = null; try { rect = focusRect(r.data, r.rc.width, r.rc.height); } catch(e){}
          if (!rect) return r;
          progress(thumb, "Taking a closer look at the ingredients…", 0.95);
          return w.setParameters({ tessedit_pageseg_mode: "4" }).then(function(){
            return w.recognize(r.rc, { rectangle: rect });
          }).then(function(res){
            var r2 = cleanOcr(res.data);
            var n1 = parseLabel(r.text).length, n2 = parseLabel(r2.text).length;
            console.log("[EE-OCR] close look", n1, "->", n2, "items");
            if (n2 > n1 && n2 >= 2){ r2.full = (r2.full || r2.text) + "\n" + (r.full || ""); return r2; }
            return r;
          }).catch(function(){ return r; });
        }).then(function(r){ w.terminate(); return r; }, function(e){ w.terminate(); throw e; });
      });
    }).then(function(r){
      done = true; clearTimeout(watchdog);
      var list = parseLabel(r.text);
      if (MODE === "supp"){
        /* add the main ingredients from the Supplement Facts panel, which sits above "Other ingredients" */
        var actives = suppFacts(r.full || r.text);
        list = actives.concat(list.filter(function(x){ return actives.indexOf(x) < 0; }));
      }
      if (!list.length){
        status('<div class="ee-intro">We couldn\'t find an ingredient list in that photo. Try again closer up, in brighter light, with the label as flat as possible, or type the ingredients below.</div>');
        return;
      }
      status("");
      setItems(list);
      E("ee-review").scrollIntoView({ behavior:"smooth", block:"start" });
    }).catch(function(err){
      done = true; clearTimeout(watchdog);
      console.error("[EE-OCR] failed", err && (err.message || err));
      status('<div class="ee-intro">Sorry, the label reader couldn\'t load or read that photo ('+esc(String(err && (err.message||err)).slice(0,120))+'). You can type or paste the ingredients below instead.</div>');
    });
  }

  /* ====================== SEARCH LOGIC ====================== */
  var TOPICS = [
    { key:"histamine", words:["histamine","histamines","antihistamine"] },
    { key:"mast",      words:["mast cell","mast cells","mast"] },
    { key:"salicylate",words:["salicylate","salicylates","sals"] },
    { key:"candida",   words:["candida","yeast","overgrowth","microbe","microbes","sibo"] },
    { key:"sugar",     words:["sugar","sugary","sweet"] },
    { key:"nickel",    words:["nickel"] },
    { key:"prebiotic", words:["prebiotic","prebiotics"] },
    { key:"liver",     words:["liver","detox"] },
    { key:"immune",    words:["immune","immunity"] },
    { key:"inflam",    words:["inflammation","inflammatory","anti-inflammatory"] },
    { key:"sleep",     words:["sleep","itchy at night","insomnia"] },
    { key:"ooze",      words:["ooze","oozing","weeping","nitric oxide","tsw"] },
    { key:"gut",       words:["gut","digestion","leaky gut"] },
    { key:"skin",      words:["skin repair","skin barrier","barrier"] }
  ];
  var BENEFIT_FOR = { mast:"Calms mast cells", immune:"Calms immune system", liver:"Liver support", inflam:"Reduces inflammation", ooze:"Reduces oozing", gut:"Gut healing", skin:"Skin repair", sleep:"Helps sleep", histamine:"Calms mast cells" };

  var POS = /^(yes|strongly|mildly)/i;
  /* UK NHS front-of-pack cutoffs, total sugars per 100 g */
  function sugarLevel(g){ if (g==null) return null; return g <= 5 ? "Low" : g <= 22.5 ? "Medium" : "High"; }
  var MICROBES = {
    "no":    { text:"Unlikely to feed sugar-loving microbes", cls:"ee-good" },
    "maybe": { text:"May feed sugar-loving microbes if you have an overgrowth", cls:"ee-mid" },
    "yes":   { text:"Can feed sugar-loving microbes", cls:"ee-bad" }
  };
  function microbeInfo(v){ v=(v||"").toLowerCase(); return /^yes/.test(v) ? MICROBES.yes : /^maybe/.test(v) ? MICROBES.maybe : /^no/.test(v) ? MICROBES.no : null; }
  function safetyLine(v, note, when){
    v = String(v || ""); note = note ? " "+esc(note) : "";
    if (/^likely safe/i.test(v)) return '<span class="ee-safe-ok">Likely safe at usual doses.</span>'+note+' Confirm with your doctor.';
    if (/^avoid/i.test(v)) return '<span class="ee-safe-no">Avoid.</span>'+note;
    if (/^caution/i.test(v)) return '<span class="ee-safe-mid">'+(note ? "Caution." : "Not studied "+when+".")+'</span>'+(note || "")+' Ask your doctor before using.';
    return esc(safety(v));
  }
  function safety(v){ v=(v||"").replace(/[()]/g,"").trim(); if(/^no data$/i.test(v)) v="No data"; return v+" (confirm with your doctor)"; }
  function lvl(v){
    v = (v||"").toLowerCase();
    if (/^(low|lowest|no)\b/.test(v)) return "low";
    if (/moderate|medium|maybe|depends|mixed/.test(v)) return "mid";
    if (/high/.test(v)) return "high";
    return "na";
  }
  function tagClass(v, goodWhenLow){
    var l = lvl(v);
    if (goodWhenLow && /^yes/i.test(v||"")) return /in theory|weak/i.test(v) ? "ee-mid" : "ee-bad";   /* liberator "Yes" is a warning */
    if (goodWhenLow && /^weak evidence/i.test(v||"")) return "ee-mid";
    if (l==="na") return "ee-na";
    if (l==="mid") return "ee-mid";
    if (goodWhenLow) return l==="low" ? "ee-good" : "ee-bad";
    return /^yes/i.test(v) ? "ee-good" : "ee-na";
  }
  function esc(s){ return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c];}); }

  /* "Learn more" dropdowns for the topics the server found in the question */
  function learnIntro(r){
    var intro = "", shown = {};
    (r.topics || []).forEach(function(t){
      var key = t === "sugar" ? "candida" : t;
      if (key === "histamine" && r.wantHelp) key = "histamineHelp";
      if (LEARN[key] && !shown[key]){ shown[key] = 1; intro += learnBox(LEARN[key]); }
    });
    return intro;
  }

  function benefitTags(obj, why){
    return Object.keys(obj||{}).filter(function(k){ return POS.test(obj[k]); })
      .map(function(k){
        var label = '✓ '+esc(k)+(/^mildly/i.test(obj[k])?' (mild)':/^strongly/i.test(obj[k])?' (strong)':'')+(why && why[k] ? ' · '+(k === "Gut healing" ? "" : "high in ")+esc(why[k].join(" and ")) : '');
        return k === "Gut healing" ? tipTag("gut", "", "ee-good", label) : '<span class="ee-tag ee-good">'+label+'</span>';
      }).join("");
  }
  /* ============ TAG EXPLANATIONS (copy approved by Michelle, Dec 17 2026) ============ */
  function isLiberator(v){ return /^(yes|weak)/i.test(v || ""); }
  function tipTag(key, level, cls, label){
    return '<button type="button" class="ee-tag ee-tip '+cls+'" data-tip="'+key+'" data-lv="'+esc(level || "")+'" aria-label="'+label.replace(/<[^>]+>/g,"")+'. Tap to learn what this means.">'+label+'</button>';
  }
  var TIPS = {
    histamine: { title:"Histamine", body:[
      "Histamine is a chemical that’s naturally in foods and also made by your body (by mast cells). Some foods contain more histamine than others. If histamine comes in faster than your body can break it down, it builds up, and that can make your skin itchier and flare more."],
      levels:[["Low","very little histamine.",/^(low|lowest)/],["Moderate","some histamine. Small amounts are often fine, even for people who are sensitive.",/^moderate/],
              ["High","a lot of histamine. Often one of the first foods people cut when they think histamine is a problem for them.",/^high/],["Very High","among the highest in the guide.",/^very high/]],
      after:["How fresh a food is matters too. Leftovers and aged, fermented or canned foods build up histamine as they sit, so a food marked low here can be higher if it’s fermented or has been stored for a while."] },
    salicylate: { title:"Salicylates", body:[
      "Salicylates are natural chemicals plants make to protect themselves from bugs and disease. They’re related to aspirin, and they’re in many fruits, vegetables, herbs and spices. Most people handle them fine. People who are sensitive can get itching, hives or a flare once they eat more than their body can process in a day, so the total for the day matters more than any one food. Your liver does most of the work of breaking salicylates down, so many practitioners see salicylate sensitivity as a sign that the liver is overloaded and needs support."],
      levels:[["Lowest or Low","usually fine, even if you’re sensitive.",/^(low|lowest)/],["Moderate","fine for many people in small amounts.",/^moderate/],
              ["High or Very High","the foods to cut back on first if you think salicylates bother you.",/^(high|very high)/]] },
    candida: { title:"Candida and sugar-loving microbes", body:[
      "Studies have found more of certain sugar-loving microbes in the guts of people with eczema. These include Candida (a yeast) and bacteria like Klebsiella, Enterobacter and E. coli, which all feed easily on sugar and on starches your body breaks down quickly. SIBO (too many bacteria in the small intestine) may also play a part, but that research is still early. When these microbes overgrow, they can irritate the gut lining and cause inflammation, which can make eczema worse."],
      levels:[["Unlikely to feed","low in sugar and starch.",/^no/],["May feed if overgrowth is severe","fine for most people, but worth limiting if you’re working on a Candida overgrowth.",/^maybe/],
              ["Can feed","high in sugar or starch.",/^yes/]] },
    nickel: { title:"Nickel", body:[
      "<strong>This mostly matters if you’re allergic to nickel. A patch test can show it, and rashes from jewelry or jean buttons can be a clue. Many people with a nickel allergy don’t react to the amounts in a normal diet, but some do, so many naturopaths and functional doctors suggest trying a low-nickel diet if you keep flaring.</strong>",
      "Nickel is a metal found naturally in soil, so plants take it up as they grow. Beans, nuts, whole grains, soy and chocolate tend to be higher. If you’re allergic to nickel, eating a lot of it can trigger flares, often as itchy blisters on the hands."],
      levels:[["Low","under 100 micrograms per kilogram of food.",/^low/],["Medium","100 to 500.",/^medium/],["High","over 500.",/^high/],
              ["Varies","studies measured different amounts.",/^varies/],["No data","we haven’t found a reliable measurement for this food yet.",/no data/]] },
    hi: { title:"High in", body:[], dyn:true },
    gut: { title:"Gut healing", body:[
      "These foods support the gut lining. Prebiotic fiber and resistant starch feed good gut bacteria, which turn them into butyrate, the main fuel for the cells that line your gut. Butter and ghee contain some butyrate already. Glycine and collagen (in bone broth and gelatin) are building blocks the gut uses to repair itself.",
      "If you have SIBO or IBS, prebiotic foods can make bloating worse at first. Start small."] },
    lib: { title:"Histamine liberator", body:[
      "Some foods seem to make your body release more of its own histamine, even when the food itself isn’t high in histamine. Researchers are still debating how this happens, and most of what we know comes from what people with histamine problems report, not from lab proof. Many people still find these foods make them itchy or flare.",
      "If you’re working on lowering histamine, it can help to go easy on these foods and bring them back slowly once your gut and skin have calmed down.",
      "<em>From Michelle: even now, I struggle to eat many of these foods.</em>"] }
  };
  var HI_COPY = {
    omega3: { title:"Omega-3", body:["Omega-3s are healthy fats that help calm inflammation. Fish like salmon, sardines and mackerel have the kinds your body uses directly (EPA and DHA). Walnuts, chia, flax and hemp have the plant kind (ALA), and your body only turns a small amount of that into EPA and DHA. So plant sources are still good for you, but they don’t replace fish. A food is marked high in omega-3 when one serving has at least 320 mg, the level the FDA uses for “high in” omega-3 on labels."] }
  };
  var HI_RULE = "A food is marked high in a nutrient when one serving gives at least 20% of the daily value, the same rule the FDA uses for “high in” on food labels. The percentage shows how much of the daily value one serving gives. Serving sizes follow the FDA’s reference amounts, for example 85 g of vegetables or meat and 30 g of nuts. Nutrient amounts come from the USDA.";
  function openTip(key, level){
    if (key === "hi") return openTipBox(HI_COPY[level] || { title:"High in "+({zinc:"zinc",vitD:"vitamin D",vitA:"vitamin A",vitC:"vitamin C",vitE:"vitamin E",magnesium:"magnesium",selenium:"selenium",fiber:"fiber"}[level] || level), body:[HI_RULE] }, "");
    return openTipBox(TIPS[key], level);
  }
  function openTipBox(t, level){
    if (!t) return;
    var lv = (level || "").toLowerCase().replace(/[()]/g, "").trim(), found = false;
    var levels = (t.levels || []).map(function(L){
      var cur = !found && L[2].test(lv); if (cur) found = true;
      return '<li'+(cur ? ' class="ee-cur"' : '')+'><strong>'+L[0]+':</strong> '+L[1]+(cur ? ' <span class="ee-this">This food</span>' : '')+'</li>';
    }).join("");
    var box = document.createElement("div"); box.className = "ee-lightbox ee-tipbox"; box.setAttribute("role", "dialog"); box.setAttribute("aria-label", t.title);
    box.innerHTML = '<div class="ee-tipcard"><button type="button" class="ee-tip-close" aria-label="Close">×</button><h3>'+t.title+'</h3>'+
      t.body.map(function(x){ return "<p>"+x+"</p>"; }).join("")+(levels ? '<ul class="ee-tiplevels">'+levels+'</ul>' : '')+
      (t.after || []).map(function(x){ return "<p>"+x+"</p>"; }).join("")+'</div>';
    function close(){ box.remove(); document.removeEventListener("keydown", onKey); }
    function onKey(ev){ if (ev.key === "Escape") close(); }
    box.addEventListener("click", function(ev){ if (ev.target === box || ev.target.classList.contains("ee-tip-close")) close(); });
    document.addEventListener("keydown", onKey);
    root.appendChild(box);
    box.querySelector(".ee-tip-close").focus();
  }

  /* ============ "HAS THIS HELPED YOU?" MEMBER EXPERIENCES ============
     Answers go to the Member experiences tab. A card shows the totals once enough members have answered. */
  function membersSay(name, kind){
    var st = (window.EE_STATS && window.EE_STATS.items || {})[name]; if (!st) return "";
    var min = (window.EE_STATS.min || 10), html = "";
    if (st.n >= min){
      if (kind === "Food"){
        html = st.n+' members answered: '+st.none+' have no problems with it, '+st.worse+' say it flares their eczema'+(st.always ? ' ('+st.always+' every time)' : '')+(st.helped ? ', and '+st.helped+' say it seems to help their skin' : '')+'.';
      } else {
        html = st.n+' members answered: '+st.helped+' said it helped, '+st.little+' said it helped a little, '+st.none+' noticed no difference and '+st.worse+' said it made things worse.';
        var tags = Object.keys(st.tags || {}).sort(function(a, b){ return st.tags[b] - st.tags[a]; }).slice(0, 3);
        if (tags.length) html += ' Most often helped with: '+tags.map(function(t){ return esc(t.toLowerCase())+' ('+st.tags[t]+')'; }).join(", ")+'.';
      }
    }
    html += (st.quotes || []).map(function(q){ return '<q>'+esc(q)+'</q>'; }).join("");
    return html ? '<div class="ee-members"><strong>What members say</strong>'+html+'</div>' : "";
  }
  function openExperience(item, kind){
    var food = kind === "Food";
    var results = food ? ["No problems", "Sometimes flares", "Always flares", "Seems to help my skin"] : ["Helped", "Helped a little", "No difference", "Made it worse"];
    var tags = food ? ["Itch", "Redness", "Hives", "Oozing", "Gut upset"] : ["Itch", "Skin healing", "Redness", "Oozing", "Sleep", "Gut", "Fewer flares"];
    var box = document.createElement("div"); box.className = "ee-lightbox ee-tipbox"; box.setAttribute("role", "dialog"); box.setAttribute("aria-label", "Share your experience");
    box.innerHTML = '<form class="ee-tipcard ee-report" novalidate><button type="button" class="ee-tip-close" aria-label="Close">×</button>'+
      '<h3>'+(food ? "How does "+esc(item)+" affect you?" : "Has "+esc(item)+" helped you?")+'</h3><p>Your answer helps other members see what has worked for real people with eczema.</p>'+
      '<label class="ee-rl">'+(food ? "When you eat it…" : "How did it go?")+'</label>'+results.map(function(o){ return '<label class="ee-opt"><input type="radio" name="res" value="'+o+'"> '+o+'</label>'; }).join("")+
      '<label class="ee-rl">'+(food ? "What happens? (tick any)" : "What did it help with? (tick any)")+'</label><div>'+tags.map(function(t){ return '<label class="ee-chk"><input type="checkbox" value="'+t+'"> '+t+'</label>'; }).join("")+'</div>'+
      (food ? '' : '<label class="ee-rl" for="ee-x-dur">How long did you take it?</label><select id="ee-x-dur"><option value="">Choose one</option><option>Less than 2 weeks</option><option>2 to 8 weeks</option><option>More than 2 months</option></select>')+
      '<label class="ee-rl" for="ee-x-com">Anything you’d like to share? <span style="font-weight:400">(optional)</span></label><textarea id="ee-x-com" maxlength="1000" placeholder="'+(food ? "For example: I’m fine with it cooked but raw makes me itchy." : "For example: My itching calmed down after about 3 weeks.")+'"></textarea>'+
      '<button type="submit" class="ee-btn">Share</button><p class="ee-rmsg" aria-live="polite"></p>'+
      '<p class="ee-small">Answers are anonymous on the guide. Michelle may share comments without your name after reading them. This is members’ experience, not medical advice.</p></form>';
    function close(){ box.remove(); document.removeEventListener("keydown", onKey); }
    function onKey(ev){ if (ev.key === "Escape") close(); }
    box.addEventListener("click", function(ev){ if (ev.target === box || ev.target.classList.contains("ee-tip-close")) close(); });
    document.addEventListener("keydown", onKey);
    var form = box.querySelector("form"), msg = box.querySelector(".ee-rmsg");
    form.addEventListener("submit", function(ev){
      ev.preventDefault();
      var res = form.querySelector("input[name=res]:checked");
      if (!res){ msg.textContent = food ? "Please choose how this food affects you." : "Please choose how it went."; return; }
      var data = { item:item, kind:kind, result:res.value, tags:[].slice.call(form.querySelectorAll(".ee-chk input:checked")).map(function(c){ return c.value; }),
                   duration:(form.querySelector("#ee-x-dur") || {}).value || "", comment:form.querySelector("#ee-x-com").value.trim() };
      var btn = form.querySelector(".ee-btn"); btn.disabled = true; btn.textContent = "Sharing…"; msg.textContent = "";
      var send = typeof api === "function" ? api("experience", data) : Promise.reject(new Error("This preview copy can’t send answers. Try it on the guide itself."));
      send.then(function(){
        form.innerHTML = '<button type="button" class="ee-tip-close" aria-label="Close">×</button><h3>Thank you!</h3><p>Your answer was saved. You can change it any time by answering again.</p>';
      }).catch(function(e){
        btn.disabled = false; btn.textContent = "Share";
        msg.textContent = e && e.message && e.message !== "auth" && /limit|today|preview/i.test(e.message) ? e.message : "That didn’t send. Check your connection and try again.";
      });
    });
    root.appendChild(box);
  }

  /* ============ "SEE SOMETHING OFF?" FORM ============
     Members send a correction; it lands in the Corrections tab of Michelle's sheet and her inbox. */
  function openReport(item, kind){
    var box = document.createElement("div"); box.className = "ee-lightbox ee-tipbox"; box.setAttribute("role", "dialog"); box.setAttribute("aria-label", "Report something off");
    var opts = ["A rating or tag looks wrong", "Some information is missing", "The photo is wrong", "Something else"];
    box.innerHTML = '<form class="ee-tipcard ee-report" novalidate><button type="button" class="ee-tip-close" aria-label="Close">×</button>'+
      '<h3>See something off?</h3><p>Tell us what looks wrong about <strong>'+esc(item)+'</strong>. Michelle reads every note.</p>'+
      '<label class="ee-rl">What looks off?</label>'+opts.map(function(o, i){ return '<label class="ee-opt"><input type="radio" name="what" value="'+o+'"'+(i===0?' checked':'')+'> '+o+'</label>'; }).join("")+
      '<label class="ee-rl" for="ee-r-details">Tell us more</label><textarea id="ee-r-details" maxlength="1500" placeholder="For example: I’ve seen this listed as high histamine in another guide."></textarea>'+
      '<label class="ee-rl" for="ee-r-src">Have a source? <span style="font-weight:400">(optional)</span></label><input id="ee-r-src" type="url" maxlength="300" placeholder="Paste a link">'+
      '<button type="submit" class="ee-btn">Send</button><p class="ee-rmsg" aria-live="polite"></p>'+
      '<p class="ee-small">Your member email is sent with your note so we can follow up if needed.</p></form>';
    function close(){ box.remove(); document.removeEventListener("keydown", onKey); }
    function onKey(ev){ if (ev.key === "Escape") close(); }
    box.addEventListener("click", function(ev){ if (ev.target === box || ev.target.classList.contains("ee-tip-close")) close(); });
    document.addEventListener("keydown", onKey);
    var form = box.querySelector("form"), msg = box.querySelector(".ee-rmsg");
    form.addEventListener("submit", function(ev){
      ev.preventDefault();
      var data = { item:item, kind:kind, what:(form.querySelector("input[name=what]:checked") || {}).value || "",
                   details:form.querySelector("#ee-r-details").value.trim(), source:form.querySelector("#ee-r-src").value.trim() };
      if (data.details.length < 3){ msg.textContent = "Please tell us a little about what looks off."; form.querySelector("#ee-r-details").focus(); return; }
      var btn = form.querySelector(".ee-btn"); btn.disabled = true; btn.textContent = "Sending…"; msg.textContent = "";
      var send = typeof api === "function" ? api("report", data)
        : Promise.reject(new Error("This preview copy can’t send notes. Try it on the guide itself."));
      send.then(function(){
        form.innerHTML = '<button type="button" class="ee-tip-close" aria-label="Close">×</button><h3>Thank you!</h3><p>Your note went straight to Michelle. If it checks out, the guide gets updated in the next monthly update.</p>';
      }).catch(function(e){
        btn.disabled = false; btn.textContent = "Send";
        msg.textContent = e && e.message && e.message !== "auth" && /limit|today|preview/i.test(e.message) ? e.message : "That didn’t send. Check your connection and try again.";
      });
    });
    root.appendChild(box);
    form.querySelector("#ee-r-details").focus();
  }

  function foodCard(f){
    var helps = benefitTags(f.benefits, f.benefitWhy);
    var ph = f.photo ? '<button type="button" class="ee-ph" data-pid="'+(+f.photo)+'" data-name="'+esc(f.name)+'" aria-label="See a photo of '+esc(f.name)+'"><img alt=""></button>' : '';
    return '<div class="ee-card"><div class="ee-card-top"><div class="ee-card-head">'+ph+'<div><div class="ee-type">Food · '+esc(f.group)+'</div><h3>'+esc(f.name)+'</h3></div></div>'+
      (f.score == null ? '<span class="ee-score ee-pending">Score pending</span>' : '<span class="ee-score">Eczema score '+f.score+'/100</span>')+'</div>'+
      '<div class="ee-tags">'+
        tipTag("histamine", f.histamine, tagClass(f.histamine,true), 'Histamine: '+esc(f.histamine))+
        (isLiberator(f.liberator) ? tipTag("lib", "", "ee-bad", "Histamine liberator") : "")+
        tipTag("salicylate", f.salicylate, tagClass(f.salicylate,true), 'Salicylates: '+esc(f.salicylate))+
        tipTag("nickel", f.nickel || "No data", f.nickel ? tagClass(f.nickel,true) : "ee-na", 'Nickel: '+esc(f.nickel || "No data"))+
      '</div>'+
      (f.madeWith ? '<p class="ee-made"><strong>Usually made with:</strong> '+esc(f.madeWith)+'. Brands vary, so <button type="button" class="ee-linkbtn ee-made-scan">scan the label</button> to check yours.</p>' : '')+
      gutSection(f)+
      (f.high && f.high.length ? '<p class="ee-label">High in (per serving)</p><div class="ee-tags">'+f.high.map(function(h){ return tipTag("hi", h.k, "ee-good", esc(h.name.charAt(0).toUpperCase()+h.name.slice(1))+" · "+h.pct+"% of daily value"); }).join("")+'</div>' : '')+
      (helps ? '<p class="ee-label">Root-cause support</p><div class="ee-tags">'+helps+'</div>' : '')+
      (f.nutrients && f.nutrients.length ? '<p class="ee-note"><strong>Good source of:</strong> '+f.nutrients.map(esc).join(", ")+'</p>' : '')+
      (f.note ? '<p class="ee-note">'+esc(f.note)+'</p>' : '')+
      (f.concerns ? '<p class="ee-note"><strong>Keep in mind:</strong> '+esc(f.concerns)+'</p>' : '')+
      (f.quality || f.shop ? '<p class="ee-label">Shopping tips</p>'+(f.quality ? '<p class="ee-note"><strong>Best choice:</strong> '+esc(f.quality)+'</p>' : '')+(f.shop || []).map(function(t){ return '<p class="ee-note">'+esc(t.text)+'</p>'; }).join("") : '')+
      (f.draft ? '<p class="ee-draft">Newly added: ratings under review. The gut rating is suggested from similar foods.</p>' : '')+
      membersSay(f.name, "Food")+
      footer(f.name, foodSources(f), "Food")+
      '</div>';
  }
  function gutSection(f){
    var m = microbeInfo(f.microbes), lv = sugarLevel(f.sugar), out = "";
    if (m) out += tipTag("candida", f.microbes, m.cls, esc(m.text));
    if (lv) out += '<span class="ee-tag '+(lv==="Low"?"ee-good":lv==="Medium"?"ee-mid":"ee-bad")+'">Sugar: '+lv+' · '+esc(f.sugarText || (f.sugar+' g'))+' per 100 g</span>';
    if (f.prebiotic) out += '<span class="ee-tag ee-good">✓ Contains prebiotic fiber</span>';
    if (!out) return "";
    var caution = (m && m!==MICROBES.no) || (lv && lv!=="Low");
    return '<p class="ee-label">Gut &amp; sugar</p><div class="ee-tags">'+out+'</div>'+
      (caution ? '<p class="ee-caution">High sugar or fermentable carbs may feed unwanted gut microbes.</p>' : '');
  }
  /* groups: [{label, list:[{title,url}]}] -> "Histamine: Source 1, Source 2 · Sugar: Source 3" */
  function footer(name, groups, kind){
    var n = 0, parts = groups.filter(function(g){ return g.list.length; }).map(function(g){
      return '<span class="ee-src-group">'+(g.label ? esc(g.label)+': ' : '')+g.list.map(function(src){
        n++; return '<a href="'+esc(src.url)+'" target="_blank" rel="noopener" title="'+esc(src.title)+'">Source '+n+'</a>';
      }).join(", ")+'</span>';
    });
    return '<div class="ee-foot">'+
      (parts.length ? '<p class="ee-sources"><strong>Sources</strong> · '+parts.join(' · ')+'</p>' : '<p class="ee-sources">Sources being added</p>')+
      (kind ? '<button type="button" class="ee-exp" data-item="'+esc(name)+'" data-kind="'+kind+'">'+(kind === "Food" ? "How does this food affect you?" : "Has this helped you?")+'</button>' : '')+
      '<button type="button" class="ee-fix" data-item="'+esc(name)+'">See something off? Let us know</button></div>';
  }
  function suppCard(s){
    var tags = benefitTags(s.benefits);
    return '<div class="ee-card"><div class="ee-card-top"><div><div class="ee-type">Supplement · '+esc(s.kind)+'</div><h3>'+esc(s.name)+'</h3></div>'+
      '<span class="ee-tag '+tagClass(s.containsHistamine,true)+'">Contains histamine: '+esc(s.containsHistamine)+'</span></div>'+
      (tags ? '<p class="ee-label">Root-cause support</p><div class="ee-tags">'+tags+'</div>' : '')+
      (s.tsw ? '<p class="ee-note"><strong>TSW:</strong> '+esc(s.tsw)+'</p>' : '')+
      '<p class="ee-note"><strong>Pregnancy:</strong> '+safetyLine(s.pregnancy, s.pregNote, "in pregnancy")+'<br><strong>Breastfeeding:</strong> '+safetyLine(s.breastfeeding, s.bfNote, "while breastfeeding")+'</p>'+
      (s.concerns ? '<p class="ee-note"><strong>Watch out:</strong> '+esc(s.concerns)+'</p>' : '')+
      (s.link ? '<a class="ee-link" href="'+esc(s.link)+'" target="_blank" rel="noopener sponsored">View product →</a>' : '')+
      membersSay(s.name, "Supplement")+
      footer(s.name, (s.sources || []).concat(s.tswSources ? [{ label:"TSW", list:s.tswSources }] : []), "Supplement")+
      '</div>';
  }

  var FILTERS = { food:[], supp:[] };
  function filterLabel(which){
    var box = root.querySelector('.ee-filters[data-for="'+which+'"]');
    return FILTERS[which].map(function(f){ var b = box.querySelector('[data-f="'+f+'"]'); return b ? (/^hi_/.test(f) ? "High in " : "")+b.textContent.replace(/^Are listed /, "") : f; }).join(" + ");
  }
  /* "Check a recipe": paste or type a dish's ingredients and get the same report as a scanned label */
  function openPaste(where){
    var old = root.querySelector(".ee-paste"); if (old) old.parentNode.removeChild(old);
    var f = document.createElement("form"); f.className = "ee-paste";
    f.innerHTML = '<label for="ee-paste-text">Paste or type the ingredients, separated by commas</label>'+
      '<textarea id="ee-paste-text" rows="4" placeholder="For example: pork sausage, wheat flour, butter, egg"></textarea>'+
      '<button type="submit" class="ee-btn">Check these ingredients</button>';
    (where || document.getElementById("ee-results")).appendChild(f);
    f.querySelector("textarea").focus();
    f.addEventListener("submit", function(e){
      e.preventDefault();
      var text = f.querySelector("textarea").value.trim(); if (!text) return;
      MODE = "food"; PASTED = true;
      var list = parseLabel(text);
      if (!list.length) list = text.split(/[,;\n]+/).map(function(x){ return x.trim(); }).filter(Boolean);
      setItems(list);
      E("ee-review").scrollIntoView({ behavior:"smooth", block:"start" });
    });
  }
  function runSearch(q, which){
    which = which || "food";
    var out = document.getElementById(which === "supp" ? "ee-results-supp" : "ee-results");
    if (!q.trim() && !FILTERS[which].length){ out.innerHTML=""; return; }
    /* a new search replaces any label scan on screen */
    (which === "supp" ? ["ee-scan-status-supp","ee-review-supp","ee-supp-label-results"] : ["ee-scan-status-food","ee-review-food","ee-food-label-results"])
      .forEach(function(id){ document.getElementById(id).innerHTML = ""; });
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();   /* close the phone keyboard */
    busy(out, "Searching…");
    api("search", { q:q, filters:FILTERS[which], type:which }).then(function(r){ renderSearch(q, which, out, r); }).catch(function(e){ apiFail(out, e); });
  }
  function renderSearch(q, which, out, r){
    var html = "";
    r.intro = FILTERS[which].length ? "" : learnIntro(r);   /* ticked filters: get straight to the foods */
    if (r.intro) html += '<div class="ee-learn-wrap">'+r.intro+'</div>';
    if (which === "supp") r.foods = []; else r.supps = [];
    /* exact name matches first ("oat milk" -> Oat milk), then best score */
    var qq = (q || "").toLowerCase().trim();
    function exact(f){ return f.name.toLowerCase() === qq || labelKeys(f.name).indexOf(qq) > -1 || f.name.toLowerCase().split(/\s*[\/(]\s*/)[0].trim() === qq ? 1 : 0; }
    if (!r.ranked) r.foods.sort(function(a, b){ return (exact(b) - exact(a)) || ((b.score == null ? -1 : b.score) - (a.score == null ? -1 : a.score)); });
    /* A dish or packaged food ("sausage roll"): send them to the label scanner or the paste box */
    if (which === "food" && r.dish){
      html += '<div class="ee-dish"><p><strong>'+esc(r.dish.q)+'</strong> looks like a '+(r.dish.kind === "dish" ? "dish" : "dish or packaged food")+'. The guide covers single foods, so check what’s in it:</p>'+
        '<div class="ee-dish-btns"><button type="button" class="ee-btn ee-dish-scan">'+CAMERA+' Scan the package</button><button type="button" class="ee-btn ee-btn-ghost ee-dish-paste">Paste the ingredients</button></div>'+
        (r.foods.length ? '<p class="ee-help">Foods from your search that are in the guide:</p>' : '')+'</div>';
    }
    if (which === "food" && r.suggest && !r.foods.length)
      html += '<p class="ee-empty">Did you mean <button type="button" class="ee-linkbtn ee-sug">'+esc(r.suggest)+'</button>?</p>';
    var list = r.foods.length ? r.foods : r.supps, shown = list.slice(0, 20);
    if (list.length > 20) html += '<p class="ee-help">'+list.length+' matches, best scores first.</p>';
    var cardsHtml = ""; shown.forEach(function(x){ cardsHtml += r.foods.length ? foodCard(x) : suppCard(x); });
    html += '<div class="ee-cards"></div>';
    if (list.length > 20 || r.foods.length) html += '<div class="ee-actions">' +
      (list.length > 20 ? '<button class="ee-btn ee-btn-ghost ee-more" type="button">Show all '+list.length+'</button>' : '') +
      (r.foods.length ? '<button class="ee-btn ee-grocery-btn" type="button">'+CART+' Show grocery list</button>' : '') + '</div>';
    if (!r.foods.length && !r.supps.length && !(which === "food" && (r.dish || r.suggest)))
      html += FILTERS[which].length
        ? '<p class="ee-empty">No '+(which === "supp" ? "supplements" : "foods")+' in the guide match all of those'+(q.trim() ? ' and "'+esc(q)+'"' : '')+'. Try turning a filter off.</p>'
        : '<p class="ee-empty">Nothing matched "'+esc(q)+'" yet. Check the spelling, or try the filters above.</p>';
    out.innerHTML = html;
    var ds = out.querySelector(".ee-dish-scan"); if (ds) ds.addEventListener("click", function(){ document.getElementById("ee-photo-food").click(); });
    var dp = out.querySelector(".ee-dish-paste"); if (dp) dp.addEventListener("click", function(){ openPaste(out.querySelector(".ee-dish")); });
    var sg = out.querySelector(".ee-sug"); if (sg) sg.addEventListener("click", function(){ var i = document.getElementById("ee-q"); i.value = sg.textContent; runSearch(sg.textContent, "food"); });
    /* bring the results into view so the change is obvious */
    setTimeout(function(){ var t = out.getBoundingClientRect().top; if (t > window.innerHeight * 0.5 || t < 0) out.scrollIntoView({ behavior:"smooth", block:"start" }); }, 50);
    var cardsBox = out.querySelector(".ee-cards");
    if (cardsBox) cardsBox.innerHTML = cardsHtml;
    var more = out.querySelector(".ee-more");
    if (more) more.addEventListener("click", function(){
      var rest = ""; list.slice(20).forEach(function(x){ rest += r.foods.length ? foodCard(x) : suppCard(x); });
      cardsBox.insertAdjacentHTML("beforeend", rest); more.remove();
    });
    var gb = out.querySelector(".ee-grocery-btn");
    if (gb) gb.addEventListener("click", function(){ var lab = filterLabel(which); showGrocery(out, r.foods, [q.trim(), lab].filter(Boolean).join(" · ")); });
  }

  /* Whole-word match so "MI" doesn't match "vitamin" and "propylene glycol" doesn't match "polypropylene glycol" */
  function akaMatch(text, alias){
    return new RegExp("(^|[^a-z0-9])"+alias.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"($|[^a-z0-9])").test(text);
  }
  var ORDER = { "Avoid":0, "Caution":1, "Well tolerated":2 };
  function ingCard(i){
    var cls = i.verdict==="Avoid" ? "ee-bad" : i.verdict==="Caution" ? "ee-mid" : "ee-good";
    var other = i.other && !/^none/i.test(i.other);
    var facts = [
      ["What it does", i.does],
      ["On NEA's Ecz-clusion List", i.nea],
      ["US patch-test rate", i.nacdg],
      ["EU rules", i.eu]
    ].filter(function(f){ return f[1] && !/^needs lookup$/i.test(f[1]); });
    return '<div class="ee-card"><div class="ee-card-top"><div><div class="ee-type">Ingredient</div><h3>'+esc(i.name)+'</h3></div>'+
      '<span class="ee-verdict ee-tag '+cls+'">'+esc(i.verdict)+'</span></div>'+
      '<p class="ee-note">'+esc(i.why)+'</p>'+
      '<dl class="ee-facts">'+facts.map(function(f){ return '<dt>'+esc(f[0])+'</dt><dd>'+esc(f[1])+'</dd>'; }).join("")+'</dl>'+
      '<p class="ee-label">Other concerns</p><div class="ee-tags"><span class="ee-tag '+(other ? "ee-mid" : "ee-na")+'">'+esc(other ? i.other : "None found")+'</span></div>'+
      footer(i.name, [{ label:"", list:i.sources }])+'</div>';
  }
  function checkIngredients(text){
    var out = document.getElementById("ee-ing-results");
    var parts = text.split(/[,\n;]+/).map(function(s){ return s.trim(); }).filter(Boolean);
    if (!parts.length){ out.innerHTML=""; return; }
    busy(out, "Checking ingredients…");
    api("skin", { parts:parts }).then(function(r){
      var found = r.found, unknown = r.unknown;
      var n = { "Avoid":0, "Caution":0, "Well tolerated":0 };
      found.forEach(function(i){ n[i.verdict]++; });
      var summary = [];
      if (n["Avoid"]) summary.push('<span class="ee-tag ee-bad">'+n["Avoid"]+' to avoid</span>');
      if (n["Caution"]) summary.push('<span class="ee-tag ee-mid">'+n["Caution"]+' caution</span>');
      if (n["Well tolerated"]) summary.push('<span class="ee-tag ee-good">'+n["Well tolerated"]+' well tolerated</span>');
      if (unknown.length) summary.push('<span class="ee-tag ee-na">'+unknown.length+' not rated yet</span>');
      var html = '<div class="ee-intro"><strong>'+parts.length+' ingredients checked</strong><div class="ee-tags" style="margin:10px 0 0">'+summary.join("")+'</div></div>';
      if (!n["Avoid"] && !n["Caution"]) html += '<div class="ee-intro">None of the ingredients we\'ve rated so far are flagged in this product.</div>';
      found.forEach(function(i){ html += ingCard(i); });
      if (unknown.length) html += '<p class="ee-empty">Not rated yet: '+unknown.map(esc).join(", ")+'. We\'ve noted '+(unknown.length>1?'these':'this')+' so we can add '+(unknown.length>1?'them':'it')+'.</p>';
      out.innerHTML = html;
    }).catch(function(e){ apiFail(out, e); });
  }



  /* ============ "NOT IN THE GUIDE YET" LOG ============
     Every ingredient we can't match is saved (one record per name, with a count) so Michelle and Claude
     can see what to research next. Works only where the page has a database; otherwise it quietly does nothing. */
  var missDb = null;
  try { if (window.claude && window.claude.use) window.claude.use("db").then(function(d){ missDb = d; }).catch(function(){}); } catch(e){}
  var missQueue = Promise.resolve();
  /* On the live website, missing ingredients go to Michelle's Google Sheet (Apps Script web app URL). Leave "" to turn off. */
  var MISSING_SHEET_URL = window.EE_MISSING_SHEET_URL || "";
  function logMissing(names, kind){
    if (API_URL || window.EE_API_MOCK) return;   /* the server logs these itself */
    if (!missDb && MISSING_SHEET_URL){
      var clean = names.map(function(x){ return String(x).replace(/\s+/g, " ").trim(); })
        .filter(function(x){ return (x.match(/[a-z]/ig) || []).length >= 3 && x.length <= 60; });
      if (clean.length) try {
        fetch(MISSING_SHEET_URL, { method:"POST", mode:"no-cors", headers:{ "Content-Type":"text/plain" },
          body: JSON.stringify({ kind:kind, names:clean, page:location.pathname }) }).catch(function(){});
      } catch(e){}
      return;
    }
    if (!missDb) return;
    names.forEach(function(raw){
      var name = String(raw).replace(/\s+/g, " ").trim();
      var letters = (name.match(/[a-z]/ig) || []).length;
      if (letters < 3 || name.length > 60) return;
      var id = kind + "-" + name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 80);
      missQueue = missQueue.then(function(){
        var ref = missDb.doc("missing/" + id);
        return ref.get().then(function(snap){
          var now = new Date().toISOString(), old = snap.exists ? snap.data() : null;
          return ref.set({ name: old ? old.name : name, kind: kind, count: (old && old.count || 0) + 1,
                           firstSeen: old ? old.firstSeen : now, lastSeen: now });
        });
      }).catch(function(e){ console.log("[EE] couldn't save missing item", e && e.message); });
    });
  }

  /* ================= FOOD LABEL RESULTS ================= */
  var ADD_ORDER = { "Avoid":0, "Caution":1, "Well tolerated":2 };
  function addCard(a){
    var cls = a.verdict==="Avoid" ? "ee-bad" : a.verdict==="Caution" ? "ee-mid" : "ee-good";
    var facts = [["What it does", a.does], ["Where you'll find it", a.where], ["Histamine", a.histamine], ["What studies found", a.studies], ["Rules", a.rules]].filter(function(f){ return f[1]; });
    return '<div class="ee-card"><div class="ee-card-top"><div><div class="ee-type">Food additive</div><h3>'+esc(a.name)+'</h3></div>'+
      '<span class="ee-verdict ee-tag '+cls+'">'+esc(a.verdict)+'</span></div>'+
      '<p class="ee-note">'+esc(a.why)+'</p>'+
      '<dl class="ee-facts">'+facts.map(function(f){ return '<dt>'+esc(f[0])+'</dt><dd>'+esc(f[1])+'</dd>'; }).join("")+'</dl>'+
      (a.other ? '<p class="ee-label">Other concerns</p><div class="ee-tags"><span class="ee-tag ee-mid">'+esc(a.other)+'</span></div>' : '')+
      footer(a.name, [{ label:"", list:a.sources }])+'</div>';
  }
  /* Words a label might use for a guide entry: "Rice - Brown" -> "rice brown", "brown rice"; "Vinegar - Apple Cider" -> "apple cider vinegar" */
  var GENERIC_PARTS = /^(general|fresh|raw|dried|cooked|steamed\/cooked|steamed|canned|smoked|aged|cow|goat|sheep|green|red|yellow|white|black|purple|gluten-free|seed \/ seasoning|condiment)$/i;
  function labelKeys(name){
    var main = name.split("(")[0].trim(), keys = [];
    main.split("/").forEach(function(alt){
      var parts = alt.split(/\s+-\s+/).map(function(x){ return x.trim().toLowerCase(); }).filter(Boolean);
      if (!parts.length) return;
      keys.push(parts[0]);
      if (parts.length >= 2){
        var rest = parts.slice(1).join(" ");
        if (!/,/.test(rest)) keys.push(rest + " " + parts[0]);
        if (!GENERIC_PARTS.test(rest) && !/,/.test(rest)) keys.push(parts[0] + " " + rest);
      }
    });
    return keys.filter(function(k){ return k.length > 2; });
  }
  function pluralRx(k){
    k = k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    if (/ies$/.test(k)) k = k.slice(0, -3) + "(y|ies)";
    else if (/oes$/.test(k)) k = k.slice(0, -2) + "(es)?";
    else if (/s$/.test(k) && !/ss$/.test(k)) k = k.slice(0, -1) + "(s|es)?";
    else if (/y$/.test(k)) k = k.slice(0, -1) + "(y|ies)";
    else k = k + "(s|es)?";
    return new RegExp("(^|[^a-z])" + k + "($|[^a-z])");
  }
  /* returns the length of the best key that matches, 0 if none */
  function labelMatchLen(low, name){
    var best = 0;
    labelKeys(name).forEach(function(k){
      if (k.length > best && pluralRx(k).test(low)) best = k.length;
      /* every word there but split by a misread word ("sweet Q oral potato") still counts, just a little less */
      var ws = k.split(/\s+/);
      if (ws.length > 1 && k.length - 1 > best && ws.every(function(w){ return w.length > 2 && pluralRx(w).test(low); })) best = k.length - 1;
    });
    return best;
  }
  /* Match a label item to a guide entry by its main name only ("Cabbage (green, red)" -> "cabbage") */
  function labelNameMatch(low, name){
    return name.split("(")[0].split("/").map(function(x){ return x.trim().toLowerCase().replace(/s$/,""); })
      .filter(function(x){ return x.length > 2; })
      .some(function(x){ return new RegExp("(^|[^a-z])"+x.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"(e?s)?($|[^a-z])").test(low); });
  }
  /* UK/Canadian label names and everyday words mapped to the names in the guide */
  function labelSyn(low){
    return low.replace(/yoghurt/g, "yogurt")
      .replace(/\brapeseed oil\b/g, "canola oil")
      .replace(/\bcorn ?flour\b/g, "cornstarch")
      .replace(/\b(greek[\s-]+style\s+|greek\s+|natural\s+|plain\s+|whole ?milk\s+)?yogurt\b/g, function(m, a, off, str){
        return /(goat|sheep|coconut|soy|almond|oat)[\s'’s]*$/.test(str.slice(0, off)) ? m : " cow yogurt";
      })
      .replace(/^\s*\(?(whole |skimmed |semi-skimmed |pasteuri[sz]ed )?(cow'?s )?milk\)?\s*$/, " cow milk ")
      .replace(/^\s*(salt|table salt|rock salt|iodi[sz]ed salt)\s*$/, " sea salt ");
  }
  function checkFoodLabel(list){
    var out = E("ee-ing-results");
    busy(out, "Checking ingredients…");
    api("foodLabel", { list:list }).then(function(r){
      var adds = r.adds, foods = r.foods, supps = r.supps, rest = r.rest;
      var tags = [];
      if (adds.length) tags.push('<span class="ee-tag ee-mid">'+adds.length+' additive'+(adds.length>1?'s':'')+' to know about</span>');
      if (foods.length + supps.length) tags.push('<span class="ee-tag ee-good">'+(foods.length+supps.length)+' in the guide</span>');
      if (rest.length) tags.push('<span class="ee-tag ee-na">'+rest.length+' not in the guide yet</span>');
      var html = '<div class="ee-intro"><strong>'+list.length+' ingredients checked</strong><div class="ee-tags" style="margin:10px 0 0">'+tags.join("")+'</div></div>';
      if (adds.length) html += '<div class="ee-learn-wrap">'+learnBox(LEARN.additives)+'</div>';
      else html += '<div class="ee-intro">No additives we\'ve researched so far showed up on this label.</div>';
      adds.forEach(function(a){ html += addCard(a); });
      foods.forEach(function(f){ html += foodCard(f); });
      supps.forEach(function(sp){ html += suppCard(sp); });
      if (rest.length) html += '<p class="ee-empty">Not in the guide yet: '+rest.map(esc).join(", ")+'. We\'ve noted '+(rest.length>1?'these':'this')+' so we can add '+(rest.length>1?'them':'it')+'.</p>';
      out.innerHTML = html;
    }).catch(function(e){ apiFail(out, e); });
  }



  /* Pull ingredient names out of the Supplement Facts panel: "Vitamin D3 (as cholecalciferol) 25 mcg 125%" -> "Vitamin D3 (as cholecalciferol)" */
  function suppFacts(raw){
    var t = (raw || "").replace(/\r/g, "");
    var m0 = t.match(/supplement\s+facts|active\s+ingr[eé]dients?|amount\s+per\s+(tablet|capsule|caplet|softgel|serving|scoop|gummy)/i);
    if (!m0) return [];
    var euro = !/supplement\s+facts/i.test(m0[0]);   /* UK/EU style table: names and amounts are often read on separate lines */
    t = t.slice(m0.index + m0[0].length);
    var b = t.search(/(other\s+)?ingr[eé]dients|[*†]\s*(percent\s+)?daily values?\s+(not established|are based|based)/i);
    if (b > 0) t = t.slice(0, b);
    var out = [];
    t.split("\n").forEach(function(line){
      line = line.trim();
      if (/serving|amount per|% ?daily|supplement facts|calories|container|\bnrv|\bper (tablet|capsule)|active ingr/i.test(line)) return;
      line = line.replace(/[*†‡]/g, " ").trim();
      var m = line.match(/^([a-z][a-z0-9 ,()'\/\-.&]+?)\s+\d[\d,.]*\s*(mg|mcg|µg|ug|g|iu|billion|million|cfu|%)/i);
      if (m){ var name = m[1].replace(/[\s,.\-]+$/, ""); if ((name.match(/[a-z]/ig) || []).length >= 3) out.push(name); return; }
      if (euro){
        var nm = line.replace(/\s+\d.*$/, "").replace(/[\s,.\-]+$/, "");
        if (/^[a-z][a-z0-9 ()'\/\-&]+$/i.test(nm) && (nm.match(/[a-z]/ig) || []).length >= 4 && nm.split(/\s+/).length <= 5) out.push(nm);
      }
    });
    return out;
  }
  function checkSuppLabel(list){
    var out = E("ee-ing-results");
    busy(out, "Checking ingredients…");
    api("suppLabel", { list:list }).then(function(r){
      var supps = r.supps, adds = r.adds, rest = r.rest;
      var tags = [];
      if (supps.length) tags.push('<span class="ee-tag ee-good">'+supps.length+' in the guide</span>');
      if (adds.length) tags.push('<span class="ee-tag ee-mid">'+adds.length+' additive'+(adds.length>1?'s':'')+' to know about</span>');
      if (rest.length) tags.push('<span class="ee-tag ee-na">'+rest.length+' not in the guide yet</span>');
      var html = '<div class="ee-intro"><strong>'+list.length+' ingredients checked</strong><div class="ee-tags" style="margin:10px 0 0">'+tags.join("")+'</div></div>';
      if (adds.length) html += '<div class="ee-learn-wrap">'+learnBox(LEARN.additives)+'</div>';
      supps.forEach(function(sp){ html += suppCard(sp); });
      adds.forEach(function(a){ html += addCard(a); });
      if (rest.length) html += '<p class="ee-empty">Not in the guide yet: '+rest.map(esc).join(", ")+'. We\'ve noted '+(rest.length>1?'these':'this')+' so we can add '+(rest.length>1?'them':'it')+'.</p>';
      out.innerHTML = html;
    }).catch(function(e){ apiFail(out, e); });
  }




  /* ============ GROCERY LIST ============
     A simple checklist of the foods a search found, grouped by aisle. Untick to leave a food off; share, copy, download or print. */
  var CART = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M7 18a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm10 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM5.2 4H2V2h4.6l.9 2H21l-3.2 8.5a2 2 0 0 1-1.9 1.3H8.1l-.9 1.7V16h12v2H7a2 2 0 0 1-1.8-2.9l1.2-2.4L5.2 4Z"/></svg>';
  var CAMERA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M9 3 7.2 5H4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3.2L15 3H9Zm3 5a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"/></svg>';
  if (root) root.addEventListener("click", function(e){
    if (e.target.closest && e.target.closest(".ee-made-scan")){ document.getElementById("ee-photo-food").click(); return; }
    var b = e.target.closest && e.target.closest(".ee-paste-open"); if (!b) return;
    var out = document.getElementById("ee-results"); out.innerHTML = ""; openPaste(out);
  });
  var AISLES = ["Vegetables","Fruit","Meat & dairy","Grains","Legumes","Flours & starches","Nuts","Seeds","Spices & sauces","Oils","Sweeteners","Plant milks","Drinks","Misc"];
  function groceryText(box, title){
    var lines = [title, ""];
    box.querySelectorAll(".ee-gl-group").forEach(function(g){
      var items = Array.prototype.slice.call(g.querySelectorAll("input:checked")).map(function(c){ return "☐ " + c.value; });
      if (items.length){ lines.push(g.dataset.aisle.toUpperCase()); lines = lines.concat(items); lines.push(""); }
    });
    lines.push("From The Ultimate Eczema Guide, empoweredeczema.com");
    return lines.join("\n");
  }
  function showGrocery(out, foods, q){
    var title = (q ? q.charAt(0).toUpperCase() + q.slice(1) : "My") + " grocery list";
    var groups = {};
    foods.forEach(function(f){ var g = String(f.group || '').split(', ')[0]; (groups[g] = groups[g] || []).push(f); });
    var order = AISLES.filter(function(a){ return groups[a]; }).concat(Object.keys(groups).filter(function(a){ return AISLES.indexOf(a) < 0; }));
    var html = '<div class="ee-grocery">' +
      '<button type="button" class="ee-back">‹ Back to results</button>' +
      '<h3>'+esc(title)+'</h3><p class="ee-help">'+foods.length+' foods. Untick anything you don\'t want, then share or save your list.</p>' +
      '<div class="ee-gl-tools"><button type="button" class="ee-btn ee-gl-share">Share</button><button type="button" class="ee-btn ee-btn-ghost ee-gl-copy">Copy</button>' +
      '<button type="button" class="ee-btn ee-btn-ghost ee-gl-dl">Download</button><button type="button" class="ee-btn ee-btn-ghost ee-gl-print">Print</button></div>' +
      '<p class="ee-gl-msg" aria-live="polite"></p>';
    order.forEach(function(a){
      html += '<div class="ee-gl-group" data-aisle="'+esc(a)+'"><h4>'+esc(a)+'</h4><ul>';
      groups[a].forEach(function(f){
        html += '<li><label><input type="checkbox" checked value="'+esc(f.name)+'"><span>'+esc(f.name).replace(/\//g, "/<wbr>")+'</span></label>' +
          (f.score != null ? '<span class="ee-gl-score">'+f.score+'</span>' : '') + '</li>';
      });
      html += '</ul></div>';
    });
    html += '</div>';
    var saved = out.innerHTML;
    out.innerHTML = html;
    out.scrollIntoView({ behavior:"smooth", block:"start" });
    var box = out.querySelector(".ee-grocery"), msg = box.querySelector(".ee-gl-msg");
    function say(t){ msg.textContent = t; setTimeout(function(){ msg.textContent = ""; }, 4000); }
    box.querySelector(".ee-back").addEventListener("click", function(){ runSearch(q, out.id === "ee-results-supp" ? "supp" : "food"); });
    box.querySelector(".ee-gl-share").addEventListener("click", function(){
      var text = groceryText(box, title);
      if (navigator.share) navigator.share({ title:title, text:text }).catch(function(){});
      else copyText(text, say);
    });
    box.querySelector(".ee-gl-copy").addEventListener("click", function(){ copyText(groceryText(box, title), say); });
    box.querySelector(".ee-gl-dl").addEventListener("click", function(){
      var fname = title.replace(/[^a-z0-9 ]+/gi, "").trim().replace(/\s+/g, "-").toLowerCase() + ".txt";
      /* inside Claude's preview, files go through its own download prompt; on a normal website, a plain download */
      if (dlApi){ dlApi.save({ filename:fname, data:groceryText(box, title) }).catch(function(){ say("Download was cancelled. Try Copy or Share instead."); }); return; }
      try {
        var a = document.createElement("a");
        a.href = URL.createObjectURL(new Blob([groceryText(box, title)], { type:"text/plain" }));
        a.download = fname;
        document.body.appendChild(a); a.click(); a.remove();
      } catch(e){ copyText(groceryText(box, title), say); }
    });
    box.querySelector(".ee-gl-print").addEventListener("click", function(){
      var w = window.open("", "_blank");
      if (!w){ say("Your browser blocked printing here. Try Share or Copy instead."); return; }
      var body = "";
      box.querySelectorAll(".ee-gl-group").forEach(function(g){
        var items = [].slice.call(g.querySelectorAll("input:checked")).map(function(i){ return '<li>'+esc(i.value)+'</li>'; }).join("");
        if (items) body += '<section><h2>'+esc(g.getAttribute("data-aisle"))+'</h2><ul>'+items+'</ul></section>';
      });
      w.document.write('<!doctype html><title>'+esc(title)+'</title><style>' +
        '@page{margin:12mm}body{font:12.5px/1.35 system-ui,-apple-system,sans-serif;color:#161E2A;margin:0}' +
        'h1{font-size:17px;margin:0 0 8px}.cols{column-count:2;column-gap:22px}' +
        'section{margin:0 0 8px}li{break-inside:avoid}' +
        'h2{font-size:10.5px;letter-spacing:.08em;text-transform:uppercase;color:#6F8D69;margin:0 0 3px;break-after:avoid;page-break-after:avoid}' +
        'ul{list-style:none;margin:0;padding:0}li{padding:2px 0 2px 18px;position:relative}' +
        'li:before{content:"";position:absolute;left:0;top:4px;width:10px;height:10px;border:1px solid #6F8D69;border-radius:2px}' +
        '</style><h1>'+esc(title)+'</h1><div class="cols">'+body+'</div>');
      w.document.close(); w.focus(); w.print();
    });
  }
  var dlApi = null;
  try { if (window.claude && window.claude.use) window.claude.use("downloads").then(function(d){ dlApi = d; }).catch(function(){}); } catch(e){}
  function copyText(text, say){
    function fallback(){
      var t = document.createElement("textarea"); t.value = text; document.body.appendChild(t); t.select();
      try { document.execCommand("copy"); say("Copied. Paste it into Notes or a text."); } catch(e){ say("Couldn't copy here. Try Share instead."); }
      t.remove();
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function(){ say("Copied. Paste it into Notes or a text."); }, fallback);
    else fallback();
  }

  /* ============ LEARN MORE (search topics) ============ */
  function learnBox(l){
    return '<details class="ee-learn"><summary>'+l.title+'</summary>'+l.body.map(function(x){ return "<p>"+x+"</p>"; }).join("")+'</details>';
  }
  var LEARN = {
    histamine: { title:"Learn more about histamine and eczema", body:[
      "Histamine is the chemical behind itching and swelling. Your body makes it, some foods contain a lot of it, and some foods (histamine liberators) prompt your body to release more.",
      "When histamine builds up faster than your body can clear it, your \"histamine bucket\" overflows, and that can show up as itching and flares.",
      "Our histamine ratings run from <strong>Low</strong> to <strong>Very High</strong> and are cross-referenced with histamine food lists like SIGHI and Mast Cell 360. Freshness matters: leftovers, aged and fermented foods build histamine over time."
    ]},
    histamineHelp: { title:"Learn more about lowering your histamine bucket", body:[
      "Lowering your histamine bucket usually means two things: eating fewer high-histamine foods for a while, and supporting the systems that clear histamine and calm mast cells.",
      "Below are low-histamine foods and supplements that support those systems. Many people reintroduce higher-histamine foods slowly once their skin calms down."
    ]},
    mast: { title:"Learn more about mast cells and eczema", body:[
      "Mast cells are immune cells in your skin and gut that store histamine. When they're overactive, they release it too easily, which can mean more itching and inflammation.",
      "Calming mast cells and lowering your histamine load often go hand in hand."
    ]},
    salicylate: { title:"Learn more about salicylate sensitivity and eczema", body:[
      "Salicylates are natural plant chemicals, related to aspirin, found in many fruits, vegetables, herbs and spices.",
      "Most people handle them well. People with salicylate sensitivity can react with itching, hives or eczema flares, often once they've eaten more than their body can handle in a day.",
      "Our salicylate ratings run from <strong>Lowest</strong> to <strong>Very High</strong>, based on lab measurements of foods and dietitian food lists."
    ]},
    candida: { title:"Learn more about sugar, gut microbes and eczema", body:[
      "Sugar and quickly digested carbs can feed yeast like Candida and other unwanted gut microbes. An overgrowth can add to gut inflammation, which many people find shows up in their skin.",
      "Each food is marked as <strong>unlikely to feed</strong>, <strong>may feed if overgrowth is severe</strong>, or <strong>can feed</strong> sugar-loving microbes. Sugar amounts come from USDA FoodData Central where we have them."
    ]},
    nickel: { title:"Learn more about nickel allergy and eczema", body:[
      "<strong>This only matters if a patch test shows a nickel allergy.</strong> If it does, nickel in food can trigger flares, often on the hands.",
      "Nickel is one of the most common contact allergies. Most people know it from jewelry, buttons or belt buckles. When food is the trigger, it often shows up on the hands as itchy blisters (dyshidrotic eczema).",
      "A dermatologist or allergist confirms a nickel allergy with a patch test. If you don't have one, you don't need to avoid nickel in food.",
      "Our nickel ratings come from published measurements of nickel in common foods: <strong>Low</strong> is under 100 µg per kg, <strong>Medium</strong> is 100 to 500, and <strong>High</strong> is over 500. \"Varies\" means studies disagreed. Foods without nickel data aren't shown here."
    ]},
    additives: { title:"Learn more about food additives and eczema", body:[
      "Most people with eczema tolerate food additives. In studies, a smaller group reacts, so they're worth noticing if you're tracking your triggers.",
      "If you suspect one, try avoiding it for a few weeks and watch your skin, then reintroduce it to see if it really makes a difference."
    ]}
  };

  /* ============ COLLAPSIBLE CARDS ============
     Cards show their name and main tags; the arrow opens the rest (gut info, notes, facts, sources). */
  var CHEVRON = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M7.4 8.6 12 13.2l4.6-4.6L18 10l-6 6-6-6z"/></svg>';
  function foldCard(card){
    if (card.classList.contains("ee-fold") || card.closest(".ee-review")) return;
    var top = card.querySelector(":scope > .ee-card-top");
    if (!top) return;
    var kids = Array.prototype.slice.call(card.children), i = kids.indexOf(top) + 1;
    /* keep the first tags row (or the one-line summary) visible */
    /* a section heading stays with its tags ("Root-cause support" never shows alone) */
    if (kids[i] && kids[i].classList.contains("ee-label") && kids[i+1] && kids[i+1].classList.contains("ee-tags")) i += 2;
    else if (kids[i] && (kids[i].classList.contains("ee-tags") || kids[i].classList.contains("ee-note") || kids[i].tagName === "P")) i++;
    var rest = kids.slice(i);
    if (!rest.length) return;
    var body = document.createElement("div"); body.className = "ee-fold-body";
    rest.forEach(function(k){ body.appendChild(k); });
    var btn = document.createElement("button"); btn.type = "button"; btn.className = "ee-toggle"; btn.setAttribute("aria-expanded", "false");
    btn.innerHTML = '<span>Show details</span>' + CHEVRON;
    card.appendChild(body); card.appendChild(btn); card.classList.add("ee-fold");
    function flip(){
      var open = card.classList.toggle("ee-open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.querySelector("span").textContent = open ? "Hide details" : "Show details";
    }
    btn.addEventListener("click", flip);
    top.addEventListener("click", function(e){ if (!e.target.closest("a,button")) flip(); });
  }
  function foldAll(el){ (el || root).querySelectorAll(".ee-card").forEach(foldCard); }

  /* ======================= WIRING ======================= */
  var root = document.getElementById("ee-tool");

  /* Page frame from Michelle's mock-up: sage green sides, a white center column, and a food photo banner on top */
  (function frame(){
    try {
      if (!root || document.querySelector(".ee-frame")) return;
      var GREEN = "#9AB28A";
      var f = document.createElement("div"); f.className = "ee-frame";
      f.innerHTML = '<div class="ee-banner" role="img" aria-label="Fresh vegetables, fruit, nuts and seeds"></div>';
      root.parentNode.insertBefore(f, root); f.appendChild(root);
      document.documentElement.style.setProperty("background", GREEN, "important");
      document.body.style.setProperty("background", GREEN, "important");
      var el = f.parentElement;
      while (el && el !== document.body){ el.style.setProperty("background", "transparent", "important"); el = el.parentElement; }
    } catch(e){}
  })();

  new MutationObserver(function(muts){
    muts.forEach(function(m){ m.addedNodes.forEach(function(n){
      if (n.nodeType !== 1) return;
      if (n.classList.contains("ee-card")) foldCard(n); else foldAll(n);
    }); });
    clearTimeout(photoTimer); photoTimer = setTimeout(function(){ loadPhotos(root); }, 60);
  }).observe(root, { childList:true, subtree:true });

  /* Food photos from Wikimedia Commons, shown small on the card and big (with the photo credit) when tapped */
  var PH = {}, photoTimer = null;
  function loadPhotos(scope){
    var btns = [].slice.call(scope.querySelectorAll(".ee-ph:not([data-done])"));
    if (!btns.length) return;
    var need = [];
    btns.forEach(function(b){ b.setAttribute("data-done", "1"); var id = b.dataset.pid; if (PH[id]) showThumb(b); else if (need.indexOf(id) < 0) need.push(id); });
    for (var i = 0; i < need.length; i += 40) (function(ids){
      fetch("https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=900&pageids=" + ids.join("|"))
        .then(function(r){ return r.json(); }).then(function(d){
          Object.keys((d.query || {}).pages || {}).forEach(function(k){
            var p = d.query.pages[k], ii = (p.imageinfo || [])[0]; if (!ii) return;
            var m = ii.extmetadata || {};
            PH[p.pageid] = { big:ii.thumburl, small:ii.thumburl.replace(/\/\d+px-/, "/250px-"), page:ii.descriptionurl,
              artist:((m.Artist || {}).value || "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim() || "Unknown",
              license:(m.LicenseShortName || {}).value || "" };
          });
          root.querySelectorAll(".ee-ph[data-done]").forEach(function(b){ if (PH[b.dataset.pid]) showThumb(b); });
        }).catch(function(){});
    })(need.slice(i, i + 40));
  }
  function showThumb(b){
    var img = b.querySelector("img"), ph = PH[b.dataset.pid];
    if (img.getAttribute("src")) return;
    img.onload = function(){ img.classList.add("ee-ok"); };
    img.onerror = function(){ img.onerror = null; img.src = ph.big; };
    img.src = ph.small;
  }
  root.addEventListener("click", function(e){
    var ex = e.target.closest && e.target.closest(".ee-exp");
    if (ex){ openExperience(ex.dataset.item, ex.dataset.kind); return; }
    var fix = e.target.closest && e.target.closest(".ee-fix");
    if (fix){ var card = fix.closest(".ee-card"), ty = card && card.querySelector(".ee-type");
      openReport(fix.dataset.item, ty ? ty.textContent.split("·")[0].trim() : ""); return; }
    var tip = e.target.closest && e.target.closest(".ee-tip");
    if (tip){ e.stopPropagation(); openTip(tip.dataset.tip, tip.dataset.lv); return; }
    var b = e.target.closest && e.target.closest(".ee-ph"); if (!b) return;
    var ph = PH[b.dataset.pid]; if (!ph) return;
    var lb = document.createElement("div"); lb.className = "ee-lightbox"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-label", "Photo of " + b.dataset.name);
    lb.innerHTML = '<button type="button" class="ee-lb-close" aria-label="Close">×</button><figure><img alt="'+esc(b.dataset.name)+'" src="'+esc(ph.big)+'"><figcaption><strong>'+esc(b.dataset.name)+'</strong>'+
      '<span class="ee-credit">Photo: '+esc(ph.artist)+(ph.license ? ', '+esc(ph.license) : '')+', via <a href="'+esc(ph.page)+'" target="_blank" rel="noopener">Wikimedia Commons</a></span></figcaption></figure>';
    function close(){ lb.remove(); document.removeEventListener("keydown", onKey); }
    function onKey(ev){ if (ev.key === "Escape") close(); }
    lb.addEventListener("click", function(ev){ if (ev.target === lb || ev.target.classList.contains("ee-lb-close")) close(); });
    document.addEventListener("keydown", onKey);
    root.appendChild(lb);
  });
  root.querySelectorAll(".ee-tab").forEach(function(btn){
    btn.addEventListener("click", function(){
      root.querySelectorAll(".ee-tab").forEach(function(b){ b.classList.remove("ee-active"); });
      btn.classList.add("ee-active");
      root.querySelectorAll(".ee-panel").forEach(function(p){ p.classList.add("ee-hidden"); });
      document.getElementById("ee-panel-"+btn.dataset.panel).classList.remove("ee-hidden");
    });
  });
  document.getElementById("ee-search-form").addEventListener("submit", function(e){
    e.preventDefault(); runSearch(document.getElementById("ee-q").value, "food");
  });
  document.getElementById("ee-search-form-supp").addEventListener("submit", function(e){
    e.preventDefault(); runSearch(document.getElementById("ee-q-supp").value, "supp");
  });
  /* Filters: tick as many as you need; they combine with whatever is typed in the search box */
  root.querySelectorAll(".ee-filters").forEach(function(box){
    var which = box.dataset.for === "supp" ? "supp" : "food", clear = box.querySelector(".ee-fclear"), fbtn = box.querySelector(".ee-fbtn");
    var QUICK = { food:[["lowHistamine","Low histamine"],["candida","Candida friendly"],["fSkin","Skin repair"],["hi_omega3","High in omega-3"],["lowSalicylate","Low salicylate"],["fGut","Gut healing"],["noLiberator","No histamine liberators"],["lowNickel","Low nickel"]],
                  supp:[["gut","Gut healing"],["skin","Skin repair"],["mast","Calms mast cells"],["liver","Liver support"],["inflam","Inflammation"]] }[which];
    var quick = box.querySelector(".ee-quick");
    quick.innerHTML = QUICK.map(function(q){ return '<button type="button" class="ee-ftog ee-qchip" data-q="'+q[0]+'" aria-pressed="false">'+q[1]+'</button>'; }).join("");
    quick.querySelectorAll(".ee-qchip").forEach(function(c){
      c.addEventListener("click", function(){
        var t = box.querySelector('.ee-fpanel .ee-ftog[data-f="'+c.dataset.q+'"]');
        t.setAttribute("aria-pressed", t.getAttribute("aria-pressed") === "true" ? "false" : "true"); sync();
      });
    });
    fbtn.addEventListener("click", function(){ var open = box.classList.toggle("ee-fopen"); fbtn.setAttribute("aria-expanded", open ? "true" : "false"); });
    function sync(){
      FILTERS[which] = [].slice.call(box.querySelectorAll('.ee-fpanel .ee-ftog[aria-pressed="true"]')).map(function(b){ return b.dataset.f; });
      box.querySelectorAll(".ee-qchip").forEach(function(c){ c.setAttribute("aria-pressed", FILTERS[which].indexOf(c.dataset.q) > -1 ? "true" : "false"); });
      clear.hidden = !FILTERS[which].length;
      var n = FILTERS[which].length;
      fbtn.querySelector(".ee-fbtn-text").textContent = n ? "Filters ("+n+")" : "Filters";
      fbtn.classList.toggle("ee-on", n > 0);
      runSearch(document.getElementById(which === "supp" ? "ee-q-supp" : "ee-q").value, which);
    }
    box.querySelectorAll(".ee-fpanel .ee-ftog").forEach(function(b){
      b.addEventListener("click", function(){ b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") === "true" ? "false" : "true"); sync(); });
    });
    clear.addEventListener("click", function(){ box.querySelectorAll(".ee-fpanel .ee-ftog").forEach(function(b){ b.setAttribute("aria-pressed", "false"); }); sync(); });
  });
  document.getElementById("ee-ing-btn").addEventListener("click", function(){
    checkIngredients(document.getElementById("ee-ing").value);
  });
  [["ee-photo","product"],["ee-photo-food","food"],["ee-photo-supp","supp"]].forEach(function(pair){
    var inp = document.getElementById(pair[0]);
    inp.addEventListener("click", function(){ MODE = pair[1]; });
    inp.addEventListener("change", function(){ MODE = pair[1]; PASTED = false; scanFile(inp.files[0]); inp.value = ""; });
  });
  [["ee-review","product"],["ee-review-food","food"],["ee-review-supp","supp"]].forEach(function(pair){
    var review = document.getElementById(pair[0]);
    review.addEventListener("click", function(e){ MODE = pair[1]; onReviewClick(e); });
    review.addEventListener("change", function(e){ MODE = pair[1]; onReviewChange(e); });
    review.addEventListener("submit", function(e){ MODE = pair[1]; onReviewSubmit(e); });
  });
  startGate();
  globalThis.__ee = { labelKeys:labelKeys, checkFoodLabel:checkFoodLabel, checkSuppLabel:checkSuppLabel, suppFacts:suppFacts, runSearch:runSearch, setMode:function(m){ MODE = m; }, parseLabel:parseLabel, classify:classify, setItems:setItems, photoSkew:photoSkew, rotateCanvas:rotateCanvas, cleanOcr:cleanOcr, focusRect:focusRect, vocabScore:vocabScore, evenLight:evenLight };
})();

