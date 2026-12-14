/* =========================================
   校易集 · 校园二手交易网站  共用脚本
   技术点：静态数据 + localStorage 动态调用
   功能：商品渲染 / 搜索筛选 / 收藏 / 发布 / 详情 / 表单校验
   ========================================= */

/* ---------- 1. 静态商品数据（静态呈现） ---------- */
var STATIC_GOODS = [
  { id: 1,  title: "九成新山地自行车 变速24速", price: 180, origin: 599, cat: "自行车", cond: "九成新", img: "assets/images/bike.png",        seller: "阿泽", avatar: "泽", campus: "南校区", views: 236, tag: "热卖" },
  { id: 2,  title: "高等数学+线性代数教材全套", price: 35,  origin: 128, cat: "教材书籍", cond: "八成新", img: "assets/images/books.png",       seller: "小林", avatar: "林", campus: "北校区", views: 158, tag: "教材" },
  { id: 3,  title: "索尼 WH-1000XM4 头戴耳机",  price: 399, origin: 1999, cat: "数码电子", cond: "九五新", img: "assets/images/headphones.png", seller: "Geek王", avatar: "G", campus: "南校区", views: 421, tag: "数码" },
  { id: 4,  title: "佳能 M50 微单相机 含镜头",   price: 1280, origin: 4599, cat: "数码电子", cond: "九成新", img: "assets/images/camera.png",     seller: "摄影喵", avatar: "喵", campus: "中心校区", views: 388, tag: "数码" },
  { id: 5,  title: "LED护眼台灯 可调节亮度",     price: 45,  origin: 169, cat: "生活用品", cond: "全新",   img: "assets/images/lamp.png",       seller: "小丸子", avatar: "丸", campus: "北校区", views: 96,  tag: "宿舍" },
  { id: 6,  title: "斯伯丁7号篮球 室外耐磨",     price: 80,  origin: 299, cat: "运动户外", cond: "八成新", img: "assets/images/basketball.png", seller: "飞飞", avatar: "飞", campus: "南校区", views: 174, tag: "运动" },
  { id: 7,  title: "考研英语真题解析全集",       price: 25,  origin: 99,  cat: "教材书籍", cond: "九成新", img: "assets/images/books.png",       seller: "上岸啦", avatar: "岸", campus: "中心校区", views: 305, tag: "教材" },
  { id: 8,  title: "小米蓝牙耳机 Air2 降噪版",   price: 120, origin: 399, cat: "数码电子", cond: "九成新", img: "assets/images/headphones.png", seller: "阿哲", avatar: "哲", campus: "北校区", views: 210, tag: "数码" },
  { id: 9,  title: "折叠自行车 轻便通勤代步",     price: 260, origin: 899, cat: "自行车",   cond: "九成新", img: "assets/images/bike.png",       seller: "小陈", avatar: "陈", campus: "南校区", views: 143, tag: "热卖" },
  { id: 10, title: "宿舍收纳置物架 多层",         price: 30,  origin: 109, cat: "生活用品", cond: "全新",   img: "assets/images/lamp.png",       seller: "朵朵", avatar: "朵", campus: "北校区", views: 67,  tag: "宿舍" },
  { id: 11, title: "C语言程序设计 教材+习题",     price: 20,  origin: 79,  cat: "教材书籍", cond: "八成新", img: "assets/images/books.png",       seller: "码农", avatar: "码", campus: "中心校区", views: 189, tag: "教材" },
  { id: 12, title: "瑜伽垫 加厚防滑运动垫",       price: 40,  origin: 158, cat: "运动户外", cond: "九成新", img: "assets/images/basketball.png", seller: "柚子", avatar: "柚", campus: "南校区", views: 88,  tag: "运动" }
];

/* ---------- 2. localStorage 数据读写（动态调用） ---------- */
var KEY_PUBLISHED = "xyj_published";  // 用户发布的商品
var KEY_FAVS = "xyj_favs";            // 收藏的商品 id

function readStore(key, defaultValue) {
  try {
    var raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : defaultValue;
  } catch (e) { return defaultValue; }
}
function writeStore(key, value) { localStorage.setItem(key, JSON.stringify(value)); }

function getPublished() { return readStore(KEY_PUBLISHED, []); }
function getAllGoods() { return getPublished().concat(STATIC_GOODS); }
function getFavs() { return readStore(KEY_FAVS, []); }
function isFav(id) { return getFavs().indexOf(Number(id)) !== -1; }
function toggleFav(id) {
  id = Number(id);
  var favs = getFavs();
  var i = favs.indexOf(id);
  if (i === -1) { favs.push(id); toast("已加入我的收藏 ♥"); }
  else { favs.splice(i, 1); toast("已取消收藏"); }
  writeStore(KEY_FAVS, favs);
  refreshFavButtons();
}

/* ---------- 3. 商品卡片 HTML ---------- */
function cardHTML(g) {
  var favOn = isFav(g.id) ? " on" : "";
  return '<article class="goods-card">' +
    '<a href="detail.html?id=' + g.id + '"><img class="thumb" src="' + g.img + '" alt="' + g.title + '"></a>' +
    '<div class="body">' +
      '<a href="detail.html?id=' + g.id + '"><div class="title">' + g.title + '</div></a>' +
      '<div class="meta"><span class="price"><small>¥</small>' + g.price + '</span><span class="cond">' + g.cond + '</span></div>' +
      '<div class="foot"><span>' + g.campus + ' · ' + g.seller + '</span>' +
      '<button class="fav-btn' + favOn + '" data-id="' + g.id + '" title="收藏" aria-label="收藏">' + (favOn ? "♥" : "♡") + '</button></div>' +
    '</div></article>';
}

function renderCards(list, container) {
  container.innerHTML = list.length
    ? list.map(cardHTML).join("")
    : '<div class="empty-tip" style="grid-column:1/-1"><div class="emoji">🔍</div>没有找到相关宝贝，换个关键词试试吧～</div>';
  bindFavButtons(container);
}

function bindFavButtons(scope) {
  (scope || document).querySelectorAll(".fav-btn").forEach(function (btn) {
    btn.onclick = function (e) { e.preventDefault(); toggleFav(btn.dataset.id); };
  });
}
function refreshFavButtons() {
  document.querySelectorAll(".fav-btn").forEach(function (btn) {
    var on = isFav(btn.dataset.id);
    btn.classList.toggle("on", on);
    btn.textContent = on ? "♥" : "♡";
  });
}

/* ---------- 4. 通用小组件：提示 / 返回顶部 ---------- */
var toastTimer = null;
function toast(msg) {
  var el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { el.classList.remove("show"); }, 2200);
}
function initBackTop() {
  var btn = document.getElementById("backTop");
  if (!btn) return;
  window.onscroll = function () { btn.classList.toggle("show", window.scrollY > 300); };
  btn.onclick = function () { window.scrollTo({ top: 0, behavior: "smooth" }); };
}

/* ---------- 5. 首页初始化 ---------- */
function initHome() {
  var hot = document.getElementById("hotGoods");
  if (hot) renderCards(getAllGoods().slice(0, 8), hot);

  var form = document.getElementById("heroSearchForm");
  if (form) form.onsubmit = function (e) {
    e.preventDefault();
    var kw = document.getElementById("heroKeyword").value.trim();
    location.href = "goods.html" + (kw ? "?keyword=" + encodeURIComponent(kw) : "");
  };
}

/* ---------- 6. 集市页初始化（搜索 / 分类 / 排序） ---------- */
function initGoods() {
  var grid = document.getElementById("goodsGrid");
  if (!grid) return;

  var state = { cat: "全部", keyword: "", sort: "default" };

  // 读取首页传来的参数
  var params = new URLSearchParams(location.search);
  state.keyword = params.get("keyword") || "";
  state.cat = params.get("category") || "全部";
  document.getElementById("searchInput").value = state.keyword;

  function render() {
    var list = getAllGoods().filter(function (g) {
      var catOK = state.cat === "全部" || g.cat === state.cat;
      var kwOK = !state.keyword ||
        g.title.toLowerCase().indexOf(state.keyword.toLowerCase()) !== -1 ||
        g.cat.indexOf(state.keyword) !== -1;
      return catOK && kwOK;
    });
    if (state.sort === "priceAsc")  list.sort(function (a, b) { return a.price - b.price; });
    if (state.sort === "priceDesc") list.sort(function (a, b) { return b.price - a.price; });
    if (state.sort === "hot")       list.sort(function (a, b) { return b.views - a.views; });

    document.getElementById("resultCount").textContent = list.length;
    renderCards(list, grid);
  }

  document.querySelectorAll(".chip").forEach(function (chip) {
    if (chip.dataset.cat === state.cat) chip.classList.add("active");
    chip.onclick = function () {
      document.querySelectorAll(".chip").forEach(function (c) { c.classList.remove("active"); });
      chip.classList.add("active");
      state.cat = chip.dataset.cat;
      render();
    };
  });

  document.getElementById("searchBtn").onclick = function () {
    state.keyword = document.getElementById("searchInput").value.trim();
    render();
  };
  document.getElementById("searchInput").onkeydown = function (e) {
    if (e.key === "Enter") document.getElementById("searchBtn").click();
  };
  document.getElementById("sortSelect").onchange = function (e) {
    state.sort = e.target.value;
    render();
  };

  render();
}

/* ---------- 7. 发布页初始化（表单校验 + 存入本地） ---------- */
function initPublish() {
  var form = document.getElementById("publishForm");
  if (!form) return;

  var imgInput = document.getElementById("coverInput");
  var preview = document.getElementById("previewImg");
  imgInput.onchange = function () {
    var file = imgInput.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function (e) { preview.src = e.target.result; preview.style.display = "block"; };
    reader.readAsDataURL(file);
  };

  function setError(id, msg) {
    var group = document.getElementById(id).closest(".form-group");
    group.classList.toggle("invalid", !!msg);
    if (msg) group.querySelector(".error-msg").textContent = msg;
  }

  form.onsubmit = function (e) {
    e.preventDefault();
    var title = document.getElementById("pTitleInput").value.trim();
    var cat   = document.getElementById("pCatInput").value;
    var price = document.getElementById("pPriceInput").value.trim();
    var cond  = document.getElementById("pCondInput").value;
    var desc  = document.getElementById("pDescInput").value.trim();
    var contact = document.getElementById("pContactInput").value.trim();

    var ok = true;
    function check(id, condition, msg) { setError(id, condition ? "" : msg); if (!condition) ok = false; }
    check("pTitle",   title.length >= 2, "标题至少 2 个字");
    check("pCat",     !!cat, "请选择分类");
    check("pPrice",   price !== "" && Number(price) > 0, "请输入正确的价格");
    check("pCond",    !!cond, "请选择成色");
    check("pDesc",    desc.length >= 5, "描述至少 5 个字");
    check("pContact", contact.length >= 3, "请填写联系方式（至少3个字）");
    if (!ok) { toast("请检查标红的必填项"); return; }

    var list = getPublished();
    var newId = Date.now();
    list.unshift({
      id: newId, title: title, price: Number(price), origin: Math.round(Number(price) * 2.5),
      cat: cat, cond: cond,
      img: preview.style.display === "block" ? preview.src : "assets/images/books.png",
      seller: contact, avatar: "我", campus: "我校", views: 0, tag: "新发布"
    });
    writeStore(KEY_PUBLISHED, list);
    toast("发布成功！正在跳转到商品列表…");
    setTimeout(function () { location.href = "goods.html"; }, 1200);
  };
}

/* ---------- 8. 详情页初始化 ---------- */
function initDetail() {
  var wrap = document.getElementById("detailWrap");
  if (!wrap) return;

  var id = Number(new URLSearchParams(location.search).get("id"));
  var g = getAllGoods().filter(function (item) { return Number(item.id) === id; })[0] || getAllGoods()[0];

  document.getElementById("dImg").src = g.img;
  document.getElementById("dTag").textContent = g.tag;
  document.getElementById("dTitle").textContent = g.title;
  document.getElementById("dPrice").innerHTML = "<small>¥</small>" + g.price;
  document.getElementById("dOrigin").textContent = "原价 ¥" + g.origin;
  document.getElementById("dCat").textContent = g.cat;
  document.getElementById("dCond").textContent = g.cond;
  document.getElementById("dCampus").textContent = g.campus;
  document.getElementById("dViews").textContent = g.views + " 次浏览";
  document.getElementById("dDesc").textContent =
    "【商品描述】" + g.title + "，成色" + g.cond + "，来自" + g.campus + "的同学。" +
    "本人自用，保护得当，功能完好无拆修。因毕业/闲置原因低价转出，支持校园内当面交易，可小刀。" +
    "有意者请联系卖家，非诚勿扰～";
  document.getElementById("dSellerName").textContent = g.seller;
  document.getElementById("dSellerInfo").textContent = g.campus + " · 校园认证用户";
  document.getElementById("dSellerAvatar").textContent = g.avatar;
  var favBtn = document.getElementById("dFavBtn");
  function syncFav() {
    var on = isFav(g.id);
    favBtn.innerHTML = (on ? "♥ " : "♡ ") + (on ? "已收藏" : "收藏");
    favBtn.classList.toggle("btn-orange", !on);
    favBtn.classList.toggle("btn-ghost", on);
  }
  syncFav();
  favBtn.onclick = function () { toggleFav(g.id); syncFav(); };
  document.getElementById("dBuyBtn").onclick = function () { toast("已向卖家发送求购意向，请留意消息 ✉"); };
  document.getElementById("dContactBtn").onclick = function () { toast("卖家微信：campus_xyj，快去联系吧 ✉"); };

  // 缩略图点击切换主图
  document.querySelectorAll(".thumbs img").forEach(function (t) {
    t.onclick = function () {
      document.querySelectorAll(".thumbs img").forEach(function (x) { x.classList.remove("active"); });
      t.classList.add("active");
      document.getElementById("dImg").src = t.src;
    };
  });

  // 相关推荐
  var related = getAllGoods().filter(function (item) { return item.cat === g.cat && Number(item.id) !== Number(g.id); }).slice(0, 4);
  if (related.length < 4) {
    related = related.concat(getAllGoods().filter(function (item) {
      return related.indexOf(item) === -1 && Number(item.id) !== Number(g.id);
    }).slice(0, 4 - related.length));
  }
  renderCards(related, document.getElementById("relatedGoods"));
}

/* ---------- 9. 页面入口：按 body 的 data-page 分发 ---------- */
document.addEventListener("DOMContentLoaded", function () {
  var page = document.body.getAttribute("data-page");
  if (page === "home")    initHome();
  if (page === "goods")   initGoods();
  if (page === "publish") initPublish();
  if (page === "detail")  initDetail();
  initBackTop();
});
