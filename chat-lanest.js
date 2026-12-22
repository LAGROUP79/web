/* Khung chat tu van Yen Sao Lanest — noi voi luong n8n "Lanest - Bot CSKH website".
   Gan vao trang: <script src="chat-lanest.js" defer></script>  (tu chen CSS, khong can file khac). */
(function () {
  if (window.__lanestChat) return; window.__lanestChat = 1;
  var DIA_CHI = 'https://pfaqwv.ezn8n.com/webhook/lanest-chat';
  var HOTLINE = '025.8627.8627', TEL = 'tel:02586278627';
  var CHAO = 'Dạ em chào anh/chị! Em là trợ lý tư vấn của Yến Sào Lanest. Anh/chị đang tìm yến cho ai, để em gợi ý loại hợp nhất ạ?';
  var GOI_Y = ['Bảng giá yến hũ', 'Mua yến biếu tặng', 'Yến tinh chế loại nào ngon?', 'Muốn làm đại lý'];

  function lay(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function luu(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  var phien = lay('lnc_phien');
  if (!phien) { phien = 'w' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10); luu('lnc_phien', phien); }
  var tin = []; try { tin = JSON.parse(lay('lnc_tin') || '[]'); } catch (e) { tin = []; }
  var sau = Number(lay('lnc_sau')) || 0, cheDo = lay('lnc_chedo') || 'bot', hoatDong = Number(lay('lnc_hd')) || 0;
  var mo = false, dangGui = false, hen = null;

  var css = '' +
  '.lnc{--lnc-xanh:#0C3427;--lnc-vang:#A3762A;--lnc-vang2:#C9A14A;--lnc-nen:#FBF7EE;--lnc-mat:#FFFFFF;--lnc-chu:#1C2119;--lnc-mo:#5E6455;--lnc-vien:#E6DCC6;font-family:inherit;}' +
  '@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) .lnc{--lnc-nen:#13201A;--lnc-mat:#1B2A23;--lnc-chu:#EFE7D2;--lnc-mo:#B3AC96;--lnc-vien:#2E3F36;--lnc-vang:#D8B061;}}' +
  ':root[data-theme="dark"] .lnc{--lnc-nen:#13201A;--lnc-mat:#1B2A23;--lnc-chu:#EFE7D2;--lnc-mo:#B3AC96;--lnc-vien:#2E3F36;--lnc-vang:#D8B061;}' +
  '.lnc-nut{position:fixed;right:18px;bottom:18px;z-index:60;display:flex;align-items:center;gap:8px;height:54px;padding:0 18px 0 14px;border:0;border-radius:28px;background:var(--lnc-xanh);color:#F4EBD6;font-family:inherit;font-weight:600;font-size:15px;line-height:1;cursor:pointer;box-shadow:0 12px 30px -10px rgba(0,0,0,.55);}' +
  '.lnc-nut svg{flex:none}.lnc-nut:focus-visible{outline:3px solid var(--lnc-vang2);outline-offset:3px}' +
  '.lnc-cham{position:absolute;top:-3px;right:-3px;min-width:20px;height:20px;padding:0 5px;border-radius:10px;background:#C0392B;color:#fff;font-family:inherit;font-weight:700;font-size:12px;line-height:20px;text-align:center;display:none}' +
  '.lnc-khung{padding:0;margin:0;box-sizing:border-box;position:fixed;right:18px;bottom:84px;z-index:61;width:370px;max-width:calc(100vw - 32px);height:560px;max-height:calc(100vh - 110px);display:none;flex-direction:column;background:var(--lnc-nen);color:var(--lnc-chu);border:1px solid var(--lnc-vien);border-radius:18px;overflow:hidden;box-shadow:0 24px 60px -20px rgba(0,0,0,.5)}' +
  '.lnc-khung.mo{display:flex}' +
  '.lnc-dau{display:flex;align-items:center;gap:10px;padding:14px 14px 12px;background:var(--lnc-xanh);color:#F4EBD6}' +
  '.lnc-logo{width:38px;height:38px;border-radius:50%;background:var(--lnc-vang2);color:#241A05;display:flex;align-items:center;justify-content:center;font-weight:700;flex:none}' +
  '.lnc-ten{font-weight:700;font-size:15px;line-height:1.2}.lnc-tt{font-size:12px;opacity:.85;margin-top:2px;display:flex;align-items:center;gap:6px}' +
  '.lnc-tt i{width:8px;height:8px;border-radius:50%;background:#4CD07D;display:inline-block}' +
  '.lnc-dong{margin-left:auto;background:none;border:0;color:inherit;cursor:pointer;padding:6px;border-radius:8px}.lnc-dong:hover{background:rgba(255,255,255,.12)}' +
  '.lnc-than{flex:1;overflow-y:auto;padding:14px 12px;display:flex;flex-direction:column;gap:8px;overscroll-behavior:contain}' +
  '.lnc-b{max-width:84%;padding:9px 12px;border-radius:14px;font-size:14.5px;line-height:1.5;white-space:pre-wrap;word-wrap:break-word}' +
  '.lnc-b a{color:inherit;text-decoration:underline}' +
  '.lnc-b strong{font-weight:700}.lnc-li{display:block;padding-left:1.1em;text-indent:-.75em}.lnc-li:before{content:"\\2022";display:inline-block;width:.75em;text-indent:0}' +
  '.lnc-b.khach{align-self:flex-end;background:var(--lnc-xanh);color:#F4EBD6;border-bottom-right-radius:4px}' +
  '.lnc-b.bot,.lnc-b.sale{align-self:flex-start;background:var(--lnc-mat);border:1px solid var(--lnc-vien);border-bottom-left-radius:4px}' +
  '.lnc-b.sale{border-color:var(--lnc-vang)}.lnc-ai{font-size:11px;color:var(--lnc-mo);margin:2px 4px -4px}' +
  '.lnc-he{align-self:center;font-size:12px;color:var(--lnc-mo);text-align:center;padding:2px 8px}' +
  '.lnc-go{align-self:flex-start;display:flex;gap:4px;padding:12px 14px;background:var(--lnc-mat);border:1px solid var(--lnc-vien);border-radius:14px}' +
  '.lnc-go span{width:7px;height:7px;border-radius:50%;background:var(--lnc-mo);opacity:.4;animation:lnc-n 1.2s infinite}' +
  '.lnc-go span:nth-child(2){animation-delay:.2s}.lnc-go span:nth-child(3){animation-delay:.4s}' +
  '@keyframes lnc-n{0%,60%,100%{opacity:.3}30%{opacity:1}}' +
  '.lnc-goiy{display:flex;flex-wrap:wrap;gap:6px;padding:0 12px 8px}' +
  '.lnc-goiy button{border:1px solid var(--lnc-vang);background:transparent;color:var(--lnc-chu);border-radius:16px;padding:6px 11px;font-family:inherit;font-weight:500;font-size:13px;line-height:1.2;cursor:pointer}' +
  '.lnc-goiy button:hover{background:var(--lnc-vang);color:#fff}' +
  '.lnc-chan{display:flex;gap:8px;padding:10px;border-top:1px solid var(--lnc-vien);background:var(--lnc-mat)}' +
  '.lnc-chan textarea{flex:1;resize:none;border:1px solid var(--lnc-vien);border-radius:12px;padding:9px 11px;font-family:inherit;font-size:16px;line-height:1.4;background:var(--lnc-nen);color:var(--lnc-chu);max-height:96px;height:42px;box-sizing:border-box}' +
  '.lnc-chan textarea:focus{outline:2px solid var(--lnc-vang2);border-color:transparent}' +
  '.lnc-gui{flex:none;width:42px;height:42px;border:0;border-radius:12px;background:var(--lnc-vang);color:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center}' +
  '.lnc-gui:disabled{opacity:.5;cursor:default}' +
  '.lnc-cuoi{font-size:11px;color:var(--lnc-mo);text-align:center;padding:0 10px 8px;background:var(--lnc-mat)}.lnc-cuoi a{color:inherit}' +
  '@media (max-width:520px){.lnc-khung{right:0;left:0;bottom:0;top:0;width:auto;max-width:none;height:auto;max-height:none;border-radius:0;border:0}.lnc-nut{padding:0 16px 0 13px}}' +
  '@media (prefers-reduced-motion:reduce){.lnc-go span{animation:none;opacity:.7}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var goc = document.createElement('div'); goc.className = 'lnc';
  goc.innerHTML =
    '<button class="lnc-nut" type="button" aria-label="Mở khung chat tư vấn Lanest" aria-expanded="false">' +
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8.5 8.5 0 0 1-12.4 7.5L3 21l1.6-5.2A8.5 8.5 0 1 1 21 12z"/></svg>' +
      '<span>Tư vấn ngay</span><b class="lnc-cham"></b></button>' +
    '<section class="lnc-khung" role="dialog" aria-label="Chat tư vấn Yến Sào Lanest">' +
      '<div class="lnc-dau"><div class="lnc-logo">L</div><div><div class="lnc-ten">Yến Sào Lanest</div>' +
      '<div class="lnc-tt"><i></i><span class="lnc-tt-chu">Trả lời ngay</span></div></div>' +
      '<button class="lnc-dong" type="button" aria-label="Đóng khung chat"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>' +
      '<div class="lnc-than" aria-live="polite"></div>' +
      '<div class="lnc-goiy"></div>' +
      '<form class="lnc-chan"><textarea rows="1" maxlength="800" placeholder="Nhập câu hỏi của anh/chị..." aria-label="Nội dung tin nhắn"></textarea>' +
      '<button class="lnc-gui" type="submit" aria-label="Gửi"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg></button></form>' +
      '<div class="lnc-cuoi">Trợ lý tự động · nhân viên có thể vào hỗ trợ · Hotline <a href="' + TEL + '">' + HOTLINE + '</a></div>' +
    '</section>';
  document.body.appendChild(goc);
  var nut = goc.querySelector('.lnc-nut'), khung = goc.querySelector('.lnc-khung'), than = goc.querySelector('.lnc-than'),
      goiY = goc.querySelector('.lnc-goiy'), form = goc.querySelector('form'), o = goc.querySelector('textarea'),
      gui = goc.querySelector('.lnc-gui'), cham = goc.querySelector('.lnc-cham'), ttChu = goc.querySelector('.lnc-tt-chu');

  // Dat nut chat len tren nut goi (trang chu) hoac thanh dat hang (landing)
  function viTri() {
    var duoi = 18, fs = document.querySelector('.float-stack'), dock = document.querySelector('.dock');
    if (fs && getComputedStyle(fs).display !== 'none') duoi = Math.max(duoi, window.innerHeight - fs.getBoundingClientRect().top + 12);
    if (dock && getComputedStyle(dock).display !== 'none') duoi = Math.max(duoi, dock.offsetHeight + 12);
    nut.style.bottom = duoi + 'px';
    if (window.innerWidth > 520) khung.style.bottom = (duoi + 66) + 'px';
    else khung.style.bottom = '';
  }
  viTri(); window.addEventListener('resize', viTri); setTimeout(viTri, 1500);

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]; }); }
  function dep(s) {
    return esc(s)
      .replace(/(https?:\/\/[^\s<]+[^\s<.,;:!?)])/g, '<a href="$1" target="_blank" rel="noopener">$1</a>')
      .replace(/(0?25\.?8627\.?8627)/g, '<a href="' + TEL + '">$1</a>');
  }
  // Tin cua bot/nhan vien: doi **dam**, *nghieng*, dong "- " / "* " thanh gach dau dong; giu xuong dong
  function depMd(s) {
    var GACH = /^\s*[-*]\s+(.*)$/;
    var dong = String(s).split('\n'), ra = '';
    function chu(x) {
      return dep(x)
        .replace(/\*\*([^*\n]+?)\*\*/g, '<strong>$1</strong>')
        .replace(/(^|[^*\w])\*([^*\n]+?)\*(?!\*)/g, '$1<em>$2</em>');
    }
    for (var i = 0; i < dong.length; i++) {
      var g = dong[i].match(GACH);
      if (g) { ra += '<span class="lnc-li">' + chu(g[1]) + '</span>'; continue; }
      ra += chu(dong[i]);
      if (i < dong.length - 1 && !GACH.test(dong[i + 1])) ra += '\n';
    }
    return ra;
  }
  function veTin(m) {
    if (m.vai === 'sale' || m.vai === 'bot') {
      var ai = document.createElement('div'); ai.className = 'lnc-ai';
      ai.textContent = m.vai === 'sale' ? 'Nhân viên Lanest' : 'Trợ lý Lanest';
      than.appendChild(ai);
    }
    var d = document.createElement('div');
    d.className = m.vai === 'he' ? 'lnc-he' : 'lnc-b ' + m.vai;
    d.innerHTML = (m.vai === 'bot' || m.vai === 'sale') ? depMd(m.nd) : dep(m.nd);
    than.appendChild(d);
  }
  function cuon() { than.scrollTop = than.scrollHeight; }
  function luuTin() { luu('lnc_tin', JSON.stringify(tin.slice(-40))); }
  function them(m) { tin.push(m); luuTin(); veTin(m); cuon(); }
  function trangThai() {
    ttChu.textContent = cheDo === 'sale' ? 'Nhân viên Lanest đang hỗ trợ' : cheDo === 'cho' ? 'Đang mời nhân viên tư vấn vào' : 'Trả lời ngay';
    luu('lnc_chedo', cheDo);
  }
  function veGoiY() {
    goiY.innerHTML = '';
    if (tin.some(function (m) { return m.vai === 'khach'; })) return;
    GOI_Y.forEach(function (g) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = g;
      b.onclick = function () { guiTin(g); };
      goiY.appendChild(b);
    });
  }
  function dangGo(bat) {
    var g = than.querySelector('.lnc-go');
    if (bat && !g) { g = document.createElement('div'); g.className = 'lnc-go'; g.innerHTML = '<span></span><span></span><span></span>'; than.appendChild(g); cuon(); }
    if (!bat && g) g.remove();
  }
  function goi(du) {
    // Cho toi da 20 giay (AI thuong tra loi 2-4 giay); qua lau coi nhu may chu loi
    var ctl = window.AbortController ? new AbortController() : null;
    var hh = ctl ? setTimeout(function () { ctl.abort(); }, 20000) : null;
    return fetch(DIA_CHI, {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(du), signal: ctl ? ctl.signal : undefined})
      .then(function (r) { clearTimeout(hh); if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); },
            function (e) { clearTimeout(hh); throw e; });
  }
  function nhanTin(ds) {
    (ds || []).forEach(function (m) {
      if (m.ts && m.vai === 'sale') { if (m.ts <= sau) return; sau = m.ts; luu('lnc_sau', sau); }
      them({vai: m.vai, nd: m.nd, ts: m.ts});
      if (!mo) { var n = Number(cham.textContent || 0) + 1; cham.textContent = n; cham.style.display = 'block'; }
    });
  }
  function guiTin(nd) {
    nd = String(nd || '').trim();
    if (!nd || dangGui) return;
    dangGui = true; gui.disabled = true; o.value = ''; doCao();
    them({vai: 'khach', nd: nd, ts: Date.now()}); veGoiY();
    hoatDong = Date.now(); luu('lnc_hd', hoatDong);
    if (!DIA_CHI) { them({vai: 'he', nd: 'Anh/chị vui lòng gọi hotline ' + HOTLINE + ' để được tư vấn ngay ạ.'}); dangGui = false; gui.disabled = false; return; }
    var cho = setTimeout(function () { dangGo(true); }, 250);
    goi({hanh_dong: 'gui', phien: phien, tin: nd, trang: location.href})
      .then(function (r) {
        clearTimeout(cho); dangGo(false);
        if (r.che_do) { cheDo = r.che_do; trangThai(); }
        nhanTin(r.tin);
      })
      .catch(function () {
        clearTimeout(cho); dangGo(false);
        duPhong(nd);
      })
      .then(function () { dangGui = false; gui.disabled = false; henHoi(); });
  }
  // May chu tu van khong tra loi -> xin so dien thoai, gui ve Google Form "KHACH DE LAI SO" de khong mat khach
  var FORM_DP = 'https://docs.google.com/forms/d/e/1FAIpQLSdL5L5CKwsjFCUksQUzq65zBuEs0Q6rSGcSX_-rFX_ybOJomQ/formResponse';
  var daXinSo = false, daGuiSo = '';
  function duPhong(nd) {
    var so = String(nd).replace(/[\s.\-()]/g, '').match(/(\+84|0)\d{9,10}/);
    if (so && so[0] !== daGuiSo) {
      daGuiSo = so[0];
      var lich = tin.filter(function (m) { return m.vai === 'khach'; }).map(function (m) { return m.nd; }).slice(-10).join('\n');
      var du = new URLSearchParams();
      du.append('entry.1548133256', 'Khung chat web (bot tạm gián đoạn) - ' + location.pathname);
      du.append('entry.67681077', '');
      du.append('entry.673667126', so[0]);
      du.append('entry.634407155', 'Khách nhắn trong khung chat:\n' + lich);
      fetch(FORM_DP, {method: 'POST', mode: 'no-cors', body: du}).catch(function () {});
      them({vai: 'bot', nd: 'Dạ em đã nhận số ' + so[0] + ' ạ. Nhân viên Lanest sẽ gọi lại cho anh/chị sớm nhất (giờ làm việc 8:00–17:30, thứ Hai–thứ Bảy). Cần gấp anh/chị gọi hotline ' + HOTLINE + ' nhé.'});
      return;
    }
    if (!daXinSo) {
      daXinSo = true;
      them({vai: 'bot', nd: 'Dạ hệ thống tư vấn tự động đang bận một chút ạ. Anh/chị để lại số điện thoại ngay tại đây, nhân viên Lanest sẽ gọi lại tư vấn cho anh/chị. Hoặc gọi hotline ' + HOTLINE + ' để được hỗ trợ ngay ạ.'});
    } else {
      them({vai: 'bot', nd: 'Dạ anh/chị gõ giúp em số điện thoại (10 số) để nhân viên gọi lại, hoặc gọi hotline ' + HOTLINE + ' ạ.'});
    }
  }
  // Hoi xem nhan vien da nhan gi chua: 5 giay/lan khi dang mo, 20 giay/lan khi dong; dung sau 30 phut khong hoat dong
  function henHoi() {
    clearTimeout(hen);
    if (!DIA_CHI || !tin.some(function (m) { return m.vai === 'khach'; })) return;
    if (Date.now() - hoatDong > 30 * 60e3) return;
    hen = setTimeout(function () {
      if (document.hidden) return henHoi();
      goi({hanh_dong: 'lay', phien: phien, sau: sau})
        .then(function (r) { if (r.che_do) { cheDo = r.che_do; trangThai(); } nhanTin(r.tin); })
        .catch(function () {})
        .then(henHoi);
    }, mo ? 5000 : 20000);
  }
  function doCao() { o.style.height = '42px'; if (o.value) o.style.height = Math.min(Math.max(o.scrollHeight + 2, 42), 96) + 'px'; }

  function moKhung(bat) {
    mo = bat; khung.classList.toggle('mo', bat); nut.setAttribute('aria-expanded', bat ? 'true' : 'false');
    if (bat) {
      cham.textContent = ''; cham.style.display = 'none';
      if (window.innerWidth <= 520) nut.style.display = 'none';
      cuon(); setTimeout(function () { o.focus(); }, 50); henHoi();
    } else { nut.style.display = ''; nut.focus(); }
  }
  nut.onclick = function () { moKhung(!mo); };
  goc.querySelector('.lnc-dong').onclick = function () { moKhung(false); };
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && mo) moKhung(false); });
  form.onsubmit = function (e) { e.preventDefault(); guiTin(o.value); };
  o.addEventListener('input', doCao);
  o.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); guiTin(o.value); } });

  if (!tin.length) tin.push({vai: 'bot', nd: CHAO, ts: 0});
  tin.forEach(veTin); veGoiY(); trangThai(); henHoi();
})();

/* ===== Trang tri Giang sinh cho moi trang co gan file nay (chi Le 22/12/2026) =====
   Tu bat 15/12 – 02/01, het mua tu tat. Xem thu: them ?noel=1 ; tat som: ?noel=0
   Trang chu da co san phan trang tri trong index.html nen o day bo qua. */
(function () {
  if (window.__lanestNoel) return;
  var d = new Date(), thang = d.getMonth() + 1, ngay = d.getDate();
  var bat = (thang === 12 && ngay >= 15) || (thang === 1 && ngay <= 2);
  try {
    var ep = new URLSearchParams(location.search).get('noel');
    if (ep === '1') bat = true;
    if (ep === '0') bat = false;
  } catch (e) {}
  if (!bat || !document.body) return;
  window.__lanestNoel = 1;
  document.documentElement.classList.add('noel');
  var daCoDai = !!document.querySelector('.noel-dai');  /* trang chu da co dai chuc + tuyet san */
  themCayThong();                                       /* cay thong, tuan loc, ong gia Noel: moi trang deu co */
  if (daCoDai) return;

  var BONG = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1"/><path d="M12 6.5l-2 1.8M12 6.5l2 1.8M12 17.5l-2-1.8M12 17.5l2-1.8M6.5 12l1.8-2M6.5 12l1.8 2M17.5 12l-1.8-2M17.5 12l-1.8 2"/></svg>';
  var k = document.createElement('style');
  k.textContent =
    '.noel-dai{background:linear-gradient(90deg,#8e1f16,#c42a1c 30%,#0e6b3e 70%,#0a5331);color:#fff;font-size:13px;font-weight:500}' +
    '.noel-dai .noel-in{max-width:1180px;margin:0 auto;display:flex;align-items:center;justify-content:center;gap:11px;padding:9px 20px;text-align:center;line-height:1.45}' +
    '.noel-dai b{font-weight:700;color:#ffdf8a}.noel-dai svg{flex:none;color:#ffdf8a}' +
    '.noel-den{height:4px;background:repeating-linear-gradient(90deg,#e03b2c 0 9px,transparent 9px 21px,#ffcf4a 21px 30px,transparent 30px 42px,#1f9c5d 42px 51px,transparent 51px 63px,#4aa3e0 63px 72px,transparent 72px 84px)}' +
    '#tuyet{position:fixed;inset:0;z-index:50;pointer-events:none;overflow:hidden}' +
    '#tuyet i{position:absolute;top:-20px;display:block;border-radius:50%;background:#fff;' +
      'box-shadow:0 0 6px rgba(255,255,255,.95),0 1px 4px rgba(10,60,40,.28);' +
      'animation-name:tuyet-roi;animation-timing-function:linear;animation-iteration-count:infinite}' +
    '@keyframes tuyet-roi{0%{transform:translate3d(0,-20px,0);opacity:0}8%{opacity:.9}92%{opacity:.9}' +
      '100%{transform:translate3d(var(--lech,16px),104vh,0);opacity:0}}' +
    '@keyframes bong-xoay{to{transform:rotate(360deg)}}' +
    '@keyframes den-nhay{0%,100%{opacity:1}50%{opacity:.35}}' +
    '@media (prefers-reduced-motion: no-preference){.noel-dai svg{animation:bong-xoay 10s linear infinite}' +
      '.noel-den{animation:den-nhay 2.4s ease-in-out infinite}}' +
    '@media (prefers-reduced-motion: reduce){#tuyet{display:none}}' +
    '@media (max-width:680px){.noel-dai{font-size:11.5px}.noel-dai .noel-in{padding:8px 12px;gap:8px}}';
  document.head.appendChild(k);

  var dai = document.createElement('div');
  dai.className = 'noel-dai';
  dai.setAttribute('aria-hidden', 'true');
  dai.innerHTML = '<div class="noel-in">' + BONG +
    '<span><b>Giáng sinh an lành</b> — Yến Sào Lanest chúc gia đình anh chị mùa Noel ấm áp, nhiều sức khỏe.</span>' +
    BONG + '</div>';
  document.body.insertBefore(dai, document.body.firstChild);

  var dau = document.querySelector('header');
  if (dau && dau.parentNode) {
    var den = document.createElement('div');
    den.className = 'noel-den';
    den.setAttribute('aria-hidden', 'true');
    dau.parentNode.insertBefore(den, dau.nextSibling);
  }

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var khung = document.createElement('div');
  khung.id = 'tuyet';
  khung.setAttribute('aria-hidden', 'true');
  var so = innerWidth < 760 ? 16 : 30, html = '';
  for (var i = 0; i < so; i++) {
    html += '<i style="left:' + (Math.random() * 100).toFixed(2) + '%;'
      + 'width:' + (Math.random() * 4 + 3).toFixed(1) + 'px;height:' + (Math.random() * 4 + 3).toFixed(1) + 'px;'
      + 'opacity:' + (Math.random() * .35 + .55).toFixed(2) + ';'
      + '--lech:' + Math.round(Math.random() * 90 - 45) + 'px;'
      + 'animation-duration:' + (Math.random() * 9 + 9).toFixed(1) + 's;'
      + 'animation-delay:-' + (Math.random() * 14).toFixed(1) + 's"></i>';
  }
  khung.innerHTML = html;
  document.body.appendChild(khung);

  /* ----- Cay thong + tuan loc o goc trai, ong gia Noel keo xe bay ngang ----- */
  function themCayThong() {
    if (document.getElementById('noel-goc')) return;

    var k2 = document.createElement('style');
    k2.textContent =
      /* nen Giang sinh an phia sau + vien khung cho ca trang */
      'html.noel{background:linear-gradient(160deg,#0b3a26 0%,#06291b 48%,#0a4428 100%)}' +
      '@media (min-width:621px){html.noel{' +
        'background:#06291b url(nen-noel.jpg) center center/cover fixed no-repeat}}' +
      'html.noel body{max-width:calc(100% - 110px);margin:0 auto;' +
        'box-shadow:0 0 0 2px rgba(214,174,86,.62),0 22px 64px rgba(0,0,0,.5)}' +
      '@media (min-width:1500px){html.noel body{max-width:calc(100% - 190px)}}' +
      '@media (max-width:1200px){html.noel body{max-width:calc(100% - 56px)}}' +
      '@media (max-width:900px){html.noel body{max-width:calc(100% - 26px)}}' +
      '@media (max-width:620px){html.noel body{max-width:calc(100% - 12px)}}' +
      /* goc trai duoi: cay thong + tuan loc */
      '#noel-goc{position:fixed;left:8px;bottom:-10px;z-index:49;pointer-events:none;opacity:.95;' +
        'width:150px;line-height:0;filter:drop-shadow(0 5px 12px rgba(10,60,40,.26))}' +
      '#noel-goc svg{width:100%;height:auto;display:block}' +
      '#noel-sao{transform-origin:60px 18px}' +
      '.noel-bi{transform-box:fill-box;transform-origin:center}' +
      '#noel-xe{position:fixed;left:0;top:16vh;z-index:49;pointer-events:none;width:236px;line-height:0;' +
        'will-change:transform}' +
      '#noel-xe svg{width:100%;height:auto;display:block}' +
      '#noel-xe .nhun{display:block}' +
      '@media (prefers-reduced-motion: no-preference){' +
        '#noel-sao{animation:sao-lap 2.6s ease-in-out infinite}' +
        '.noel-bi{animation:bi-lac 3.4s ease-in-out infinite}' +
        '.noel-bi:nth-of-type(2n){animation-delay:-1.1s}' +
        '.noel-bi:nth-of-type(3n){animation-delay:-2.2s}' +
        '#noel-xe{animation:xe-bay 44s linear infinite}' +
        '#noel-xe .nhun{animation:xe-nhun 2.6s ease-in-out infinite}}' +
      '@media (prefers-reduced-motion: reduce){#noel-xe{display:none}}' +
      '@keyframes sao-lap{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.55;transform:scale(.88)}}' +
      '@keyframes bi-lac{0%,100%{transform:translateY(0)}50%{transform:translateY(1.6px)}}' +
      '@keyframes xe-bay{0%,58%{transform:translate3d(-32vw,0,0)}100%{transform:translate3d(128vw,0,0)}}' +
      '@keyframes xe-nhun{0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}}' +
      '@media (max-width:980px){#noel-goc{width:118px;left:4px}#noel-xe{width:176px;top:13vh}}' +
      '@media (max-width:620px){#noel-goc{width:88px;opacity:.9}#noel-xe{width:138px}}';
    document.head.appendChild(k2);

    /* cay thong + tuan loc */
    var goc = document.createElement('div');
    goc.id = 'noel-goc';
    goc.setAttribute('aria-hidden', 'true');
    goc.innerHTML =
      '<svg viewBox="0 0 216 150" xmlns="http://www.w3.org/2000/svg">' +
        /* cay thong */
        '<rect x="52" y="128" width="16" height="16" rx="2" fill="#6b4a2a"/>' +
        '<path d="M60 14 L84 56 H36 Z" fill="#0f7a46"/>' +
        '<path d="M60 40 L92 92 H28 Z" fill="#0c6b3d"/>' +
        '<path d="M60 70 L100 131 H20 Z" fill="#0a5c34"/>' +
        '<path d="M60 14 L72 35 H48 Z" fill="#149153" opacity=".55"/>' +
        '<circle class="noel-bi" cx="50" cy="60" r="3.6" fill="#e03b2c"/>' +
        '<circle class="noel-bi" cx="72" cy="78" r="3.6" fill="#ffcf4a"/>' +
        '<circle class="noel-bi" cx="44" cy="92" r="3.6" fill="#ffcf4a"/>' +
        '<circle class="noel-bi" cx="78" cy="108" r="3.6" fill="#e03b2c"/>' +
        '<circle class="noel-bi" cx="58" cy="118" r="3.6" fill="#f4f1e6"/>' +
        '<g id="noel-sao"><path d="M60 6 L64 15 L74 16 L66.5 22 L69 32 L60 26.5 L51 32 L53.5 22 L46 16 L56 15 Z" fill="#ffd24a"/></g>' +
        /* tuan loc dung canh cay */
        '<g>' +
          '<path d="M150 96 q4-10 14-10 h16 q10 0 13 10 l2 16 q1 8-7 8 h-33 q-8 0-7-8 Z" fill="#9c6b3f"/>' +
          '<rect x="154" y="118" width="6" height="22" rx="3" fill="#7d5531"/>' +
          '<rect x="168" y="118" width="6" height="22" rx="3" fill="#7d5531"/>' +
          '<rect x="182" y="118" width="6" height="22" rx="3" fill="#7d5531"/>' +
          '<path d="M186 94 q10-4 14 4 q3 7-4 10 l-10 4 Z" fill="#9c6b3f"/>' +
          '<circle cx="193" cy="82" r="13" fill="#a8753f"/>' +
          '<ellipse cx="200" cy="90" rx="7" ry="5.5" fill="#c99a63"/>' +
          '<circle cx="203" cy="90" r="3.4" fill="#e03b2c"/>' +
          '<circle cx="190" cy="78" r="2" fill="#3a2414"/>' +
          '<circle cx="199" cy="78" r="2" fill="#3a2414"/>' +
          '<path d="M186 71 l-5-9 M181 62 l-7 1 M181 62 l-1-8 M199 71 l5-9 M204 62 l7 1 M204 62 l1-8" ' +
            'stroke="#6b4524" stroke-width="3" stroke-linecap="round" fill="none"/>' +
          '<path d="M176 92 h10" stroke="#7d5531" stroke-width="3" stroke-linecap="round"/>' +
        '</g>' +
      '</svg>';
    document.body.appendChild(goc);

    /* ong gia Noel ngoi xe tuan loc keo */
    var xe = document.createElement('div');
    xe.id = 'noel-xe';
    xe.setAttribute('aria-hidden', 'true');
    xe.innerHTML =
      '<span class="nhun"><svg viewBox="0 0 236 96" xmlns="http://www.w3.org/2000/svg">' +
        /* tuan loc keo xe */
        '<g>' +
          '<path d="M168 50 q4-9 13-9 h14 q9 0 12 9 l2 13 q1 7-6 7 h-31 q-7 0-6-7 Z" fill="#9c6b3f"/>' +
          '<rect x="172" y="69" width="5" height="17" rx="2.5" fill="#7d5531"/>' +
          '<rect x="190" y="69" width="5" height="17" rx="2.5" fill="#7d5531"/>' +
          '<circle cx="208" cy="40" r="12" fill="#a8753f"/>' +
          '<ellipse cx="216" cy="47" rx="6.5" ry="5" fill="#c99a63"/>' +
          '<circle cx="219" cy="47" r="3.2" fill="#e03b2c"/>' +
          '<circle cx="205" cy="37" r="1.9" fill="#3a2414"/>' +
          '<circle cx="213" cy="37" r="1.9" fill="#3a2414"/>' +
          '<path d="M201 30 l-5-9 M196 21 l-7 1 M196 21 l-1-8 M214 30 l5-9 M219 21 l7 1 M219 21 l1-8" ' +
            'stroke="#6b4524" stroke-width="2.8" stroke-linecap="round" fill="none"/>' +
        '</g>' +
        /* day keo */
        '<path d="M96 58 q36-6 70-8" stroke="#8a6a46" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
        /* xe truot */
        '<path d="M28 78 q-6-2-6-8 0-10 12-10 h46 q10 0 13 9 l5 15 H34 Z" fill="#b32d20"/>' +
        '<path d="M22 84 h84 q6 0 6-5 M106 84 q10 0 13-8" stroke="#8e1f16" stroke-width="5" ' +
          'fill="none" stroke-linecap="round"/>' +
        '<rect x="36" y="46" width="30" height="16" rx="3" fill="#0c6b3d"/>' +
        '<path d="M51 46 v16 M36 54 h30" stroke="#ffcf4a" stroke-width="3"/>' +
        /* ong gia Noel */
        '<g>' +
          '<path d="M74 70 q-4-22 14-22 q18 0 14 22 Z" fill="#c42a1c"/>' +
          '<circle cx="88" cy="40" r="11" fill="#f3c9a4"/>' +
          '<path d="M78 42 q10 16 20 0 q-10 7-20 0 Z" fill="#fff"/>' +
          '<circle cx="84" cy="38" r="1.8" fill="#3a2414"/>' +
          '<circle cx="92" cy="38" r="1.8" fill="#3a2414"/>' +
          '<path d="M77 31 q11-12 22 0 Z" fill="#c42a1c"/>' +
          '<path d="M75 31 h26" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/>' +
          '<circle cx="103" cy="27" r="4" fill="#fff"/>' +
          '<path d="M99 31 q4-6 4-4" stroke="#c42a1c" stroke-width="4" stroke-linecap="round" fill="none"/>' +
          '<path d="M100 58 q14-6 22-12" stroke="#f3c9a4" stroke-width="7" stroke-linecap="round" fill="none"/>' +
        '</g>' +
      '</svg></span>';
    document.body.appendChild(xe);
  }
})();
