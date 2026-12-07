/* ============================================================
   保险产品精算AI助手 · 产品开发篇 — 左侧导航（共享）
   参照「保险精算制度库」的侧栏设计：深色侧栏 + 分组 + 展开收起
   一级栏目逻辑与原有顶部导航完全一致；二级项 = 各页面大标题锚点
   ============================================================ */
(function () {
  'use strict';

  /* —— 导航数据 ——
     groups: 分组数组；每个分组含 items
     item: { href, label, subs:[{t, id}] }  subs 为二级导航项（页面大标题锚点） */
  var NAV = {
    brand: {
      logo: 'assets/img/xihong-hero.jpg',
      name: '保险产品精算AI助手',
      sub: '西红精算 · 产品开发篇'
    },
    groups: [
      {
        title: '导 航',
        items: [
          { href: 'index.html', label: '首页', subs: [
            { t: '六大厅', id: 'sec-2' },
            { t: '使用说明', id: 'sec-3' },
            { t: '制度优先级声明（重要）', id: 'sec-4' }
          ] },
          { href: 'navigator.html', label: '导航仪', subs: [
            { t: '组合校验规则速览', id: 'sec-1' }
          ] },
          { href: 'regulations.html', label: '制度库', subs: [
            { t: '新旧替换关系速查', id: 'sec-1' },
            { t: '一 · 定价与精算规定核心', id: 'sec-2' },
            { t: '二 · 发生率三表', id: 'sec-3' },
            { t: '三 · 产品管理与报备', id: 'sec-4' },
            { t: '四 · 信息披露', id: 'sec-5' },
            { t: '五 · 渠道费用与报行合一', id: 'sec-6' },
            { t: '六 · 险种专项规则', id: 'sec-7' },
            { t: '七 · 负面清单', id: 'sec-8' }
          ] },
          { href: 'occurrence.html', label: '发生率', subs: [
            { t: '三表总览', id: 'sec-1' },
            { t: '三表图像化分析', id: 'sec-2' },
            { t: '一 · 生命表2025', id: 'sec-3' },
            { t: '二 · 重疾表2020', id: 'sec-4' },
            { t: '三 · 意外表2021', id: 'sec-5' },
            { t: '四 · 按险种速查', id: 'sec-6' },
            { t: '五 · 实操注意', id: 'sec-7' }
          ] },
          { href: 'pricing-rate.html', label: '预定利率', subs: [
            { t: '现行上限', id: 'sec-1' },
            { t: '现行上限从哪来', id: 'sec-2' },
            { t: '研究值 7 期历史', id: 'sec-3' },
            { t: '动态调整机制细则', id: 'sec-4' },
            { t: '三大市场锚与数据直链', id: 'sec-5' },
            { t: '历史沿革（1999→今）', id: 'sec-6' },
            { t: '对产品开发的实操建议', id: 'sec-7' }
          ] },
          { href: 'baoxing.html', label: '费用率', subs: [
            { t: '一 · 附加费用率法定上限', id: 'sec-1' },
            { t: '二 · 费用率结构图解', id: 'sec-2' },
            { t: '三 · 精算人员动作清单', id: 'sec-3' },
            { t: '四 · 「小账」的红线', id: 'sec-4' },
            { t: '五 · 政策时间轴', id: 'sec-5' }
          ] },
          { href: 'pricing-lab.html', label: '定价实验室', subs: [
            { t: '一、产品形态与发生率', id: 'sec-1' },
            { t: '二、保险责任与给付参数', id: 'sec-2' },
            { t: '三、定价基础与计算', id: 'sec-3' },
            { t: '四、定价结果', id: 'sec-4' },
            { t: '五、产品利益演示', id: 'sec-5' },
            { t: '六、双视角透视', id: 'sec-6' },
            { t: '七、公式与口径说明', id: 'sec-7' }
          ] },
          { href: 'dev-eval.html', label: '产品开发需求及评估报告', subs: [
            { t: '八 · 定价结果→评估报告', id: 'sec-1' },
            { t: '九 · 报告写作顺序', id: 'sec-2' },
            { t: '十 · 提交前自检清单', id: 'sec-3' }
          ] },
          { href: 'launch.html', label: '产品上线和上市', subs: [
            { t: '三 · 宣传包装材料', id: 'sec-1' },
            { t: '四 · 培训材料', id: 'sec-2' },
            { t: '五 · 内部培训·讲师培训', id: 'sec-3' },
            { t: '六 · 上市后销售跟踪', id: 'sec-4' }
          ] },
          { href: 'negative-list.html', label: '负面清单', subs: [
            { t: '检索（关键词过滤105条）', id: 'sec-1' },
            { t: '清单沿革', id: 'sec-2' },
            { t: '一 · 产品条款表述', id: 'sec-3' },
            { t: '二 · 产品责任设计', id: 'sec-4' },
            { t: '三 · 费率厘定及精算假设', id: 'sec-5' },
            { t: '四 · 产品报送管理', id: 'sec-6' },
            { t: '怎么用：三步自查法', id: 'sec-7' }
          ] },
          { href: 'cases.html', label: '案例实战', subs: [
            { t: '多维导航', id: 'sec-1' },
            { t: '跨案例速查表', id: 'sec-2' },
            { t: '案例一 · 意外伤害保险', id: 'sec-3' },
            { t: '案例二 · 年金保险', id: 'sec-4' },
            { t: '案例三 · 百万医疗保险', id: 'sec-5' },
            { t: '案例四 · 重大疾病保险', id: 'sec-6' },
            { t: '案例五 · 两全保险', id: 'sec-7' }
          ] },
          { href: 'handbook.html', label: '手册·问答', subs: [
            { t: '一 · 通用开发流程', id: 'sec-1' },
            { t: '二 · 手册过时的六个点', id: 'sec-2' },
            { t: '三 · 方法论核心', id: 'sec-3' },
            { t: '四 · 流程问题的制度答案', id: 'sec-4' }
          ] },
          { href: 'family.html', label: '客户问答', subs: [
            { t: '一 · 这是不是你家', id: 'sec-1' },
            { t: '二 · 人话翻译机', id: 'sec-2' },
            { t: '三 · 大白话小测验', id: 'sec-3' },
            { t: '四 · 记住这三句话', id: 'sec-4' },
            { t: '五 · 保险知识手册', id: 'sec-5' }
          ] },
          { href: 'about.html', label: '关于', subs: [
            { t: '一个精算师做的实务知识库', id: 'sec-1' }
          ] }
        ]
      },
      {
        title: '工具 · 索引',
        items: [
          { href: 'calculators.html', label: '演算器中心', subs: [
            { t: '六大核心演算器', id: 'sec-1' },
            { t: '公式 + 计算实战', id: 'sec-2' },
            { t: '监管原文索引', id: 'sec-3' }
          ] },
          { href: 'formula-pricing.html', label: '定价公式', subs: [
            { t: '一、公式与变量定义', id: 'sec-1' },
            { t: '二、计算实战', id: 'sec-2' },
            { t: '三、深度说明', id: 'sec-3' }
          ] },
          { href: 'formula-cv.html', label: '现金价值公式', subs: [
            { t: '一、公式与变量定义', id: 'sec-1' },
            { t: '二、现金价值用利率', id: 'sec-2' },
            { t: '三、计算实战', id: 'sec-3' },
            { t: '四、深度说明', id: 'sec-4' }
          ] },
          { href: 'formula-nbv.html', label: '新业务价值 NBV', subs: [
            { t: '一、公式与变量定义', id: 'sec-1' },
            { t: '二、计算实战', id: 'sec-2' },
            { t: '三、深度说明', id: 'sec-3' }
          ] },
          { href: 'formula-reserve.html', label: '准备金公式', subs: [
            { t: '一、公式与变量定义', id: 'sec-1' },
            { t: '二、计算实战', id: 'sec-2' },
            { t: '三、深度说明', id: 'sec-3' }
          ] },
          { href: 'cov-formula.html', label: '覆盖率公式', subs: [] },
          { href: 'qna.html', label: '产品基础问答', subs: [
            { t: '一 · 产品分类与基本概念', id: 'sec-1' },
            { t: '二 · 条款与投保', id: 'sec-2' },
            { t: '三 · 费率与定价', id: 'sec-3' },
            { t: '四 · 新型产品', id: 'sec-4' },
            { t: '五 · 产品管理与报备', id: 'sec-5' }
          ] },
          { href: 'reg-source.html', label: '监管原文索引', subs: [
            { t: '一、核心制度对照表', id: 'sec-1' },
            { t: '二、原文包下载', id: 'sec-2' },
            { t: '三、新旧替代关系速记', id: 'sec-3' }
          ] },
          { href: 'roadmap.html', label: '路线图', subs: [
            { t: '一 · 本站已上线', id: 'sec-1' },
            { t: '二 · 更新机制', id: 'sec-2' },
            { t: '三 · 系列后续站点', id: 'sec-3' }
          ] }
        ]
      }
    ]
  };

  function currentFile() {
    var p = location.pathname.split('/').pop();
    return p || 'index.html';
  }

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function buildSide() {
    var cur = currentFile();
    var h = '';
    h += '<div class="side-brand">'
       +   '<div class="side-logo"><img src="' + NAV.brand.logo + '" alt="西红精算"></div>'
       +   '<div class="side-brand-txt"><span class="side-name">' + esc(NAV.brand.name) + '</span>'
       +   '<span class="side-sub">' + esc(NAV.brand.sub) + '</span></div>'
       + '</div>'
       + '<nav class="side-nav">';

    for (var g = 0; g < NAV.groups.length; g++) {
      var grp = NAV.groups[g];
      h += '<div class="side-grp">' + esc(grp.title) + '</div>';
      for (var i = 0; i < grp.items.length; i++) {
        var it = grp.items[i];
        var isCur = (it.href === cur);
        var hasSub = it.subs && it.subs.length > 0;
        h += '<div class="side-item' + (isCur ? ' on' : '') + (hasSub ? ' has-sub' : '') + '">';
        if (hasSub) {
          h += '<div class="side-row">'
             +   '<button class="side-caret" type="button" aria-label="展开/收起">▸</button>'
             +   '<a class="side-link" href="' + esc(it.href) + '">' + esc(it.label) + '</a>'
             + '</div>'
             + '<div class="side-subs">';
          for (var s = 0; s < it.subs.length; s++) {
            var sub = it.subs[s];
            var subHref = isCur ? ('#' + sub.id) : (it.href + '#' + sub.id);
            h += '<a class="side-sub-link" href="' + esc(subHref) + '" title="' + esc(sub.t) + '">' + esc(sub.t) + '</a>';
          }
          h += '</div>';
        } else {
          h += '<div class="side-row">'
             +   '<a class="side-link" href="' + esc(it.href) + '">' + esc(it.label) + '</a>'
             + '</div>';
        }
        h += '</div>';
      }
    }
    h += '</nav>';

    var aside = document.createElement('aside');
    aside.className = 'side';
    aside.innerHTML = h;
    return aside;
  }

  function init() {
    var aside = buildSide();
    document.body.insertBefore(aside, document.body.firstChild);

    var btn = document.createElement('button');
    btn.className = 'navbtn';
    btn.type = 'button';
    btn.setAttribute('aria-label', '打开目录');
    btn.innerHTML = '☰ 目录';
    btn.addEventListener('click', function () {
      aside.classList.toggle('open');
    });
    document.body.insertBefore(btn, aside);

    document.body.classList.add('has-sidenav');

    // 展开/收起：事件委托到侧栏
    aside.addEventListener('click', function (e) {
      var caret = e.target.closest ? e.target.closest('.side-caret') : null;
      if (!caret) return;
      var item = caret.closest('.side-item');
      if (!item) return;
      item.classList.toggle('open');
      e.preventDefault();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
