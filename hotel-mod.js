import {defaults, openSave, inspect, liveSave, originalSave, snapshot, update,
  hotels, stars, exportSave, importSave} from './hotel-save.js?v=2';
import {prepareRuntime} from './hotel-runtime.js?v=1';

async function singleTab() {
  if (!navigator.locks) return;
  await new Promise((ready,fail) => {
    navigator.locks.request('mph.mod.tab',{ifAvailable:true},lock => {
      if (!lock) { fail(new Error('Bản mod đang mở ở tab khác. Hãy đóng tab đó và tải lại.')); return; }
      return new Promise(release => {
        addEventListener('pagehide',() => release(),{once:true});
        ready();
      });
    }).catch(fail);
  });
  addEventListener('pageshow',e => { if (e.persisted) location.reload(); });
}

export async function prepare(config) {
  await singleTab();
  const style = document.createElement('link');
  style.rel = 'stylesheet';
  style.href = './hotel-mod.css?v=1';
  await new Promise((resolve,reject) => {
    style.onload = resolve;
    style.onerror = () => reject(new Error('Không tải được giao diện mod.'));
    document.head.append(style);
  });
  const state = await openSave();
  // Unity registers capture-phase keyboard listeners. Leave text entry
  // and native select controls to the browser while this dialog is open.
  for (const key of ['keydown','keypress','keyup']) {
    window.addEventListener(key,e => {
      if (document.getElementById('mph-panel')?.open) e.stopImmediatePropagation();
    },true);
  }
  const release = await prepareRuntime(config,state.options);
  await state.commit();
  return () => { release(); menu(state); };
}

function menu(state) {
  const icon = '<svg viewBox="0 0 24 22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M3 5h18M3 16h18"/><g fill="#ffdb51" stroke="#fff" stroke-width="1.8"><circle cx="8" cy="5" r="3.3"/><circle cx="16" cy="16" r="3.3"/></g></svg>';
  const speedGroup = (id,label) => '<div class="row"><span>'+label+'</span><div class="speeds" role="group" aria-label="'+label+'" id="'+id+'">'+
    [1,2,5].map(n => '<button data-speed="'+n+'">'+n+'×</button>').join('')+'</div></div>';
  document.body.insertAdjacentHTML('beforeend',`
    <button id="mph-button" aria-label="Mở menu mod">${icon}MOD</button>
    <div id="mph-notice" role="status" hidden></div>
    <dialog id="mph-panel" aria-labelledby="mph-title">
      <header class="row"><div><h2 id="mph-title">Menu mod</h2>
        <small id="mph-info">Bản lưu riêng trên máy</small></div>
        <button id="mph-close" aria-label="Đóng">×</button>
      </header>
      <nav><button id="mph-game" aria-pressed="true">Tùy chỉnh</button>
        <button id="mph-files" aria-pressed="false">Bản lưu</button></nav>
      <main>
        <section id="mph-controls">
          <label class="row"><span>Tiền khách sạn<br><span class="value" id="mph-balance"></span></span>
            <input type="text" id="mph-cash" inputmode="numeric" autocomplete="off" placeholder="Giữ nguyên" maxlength="10"></label>
          <label class="row">Tiền vô hạn<input type="checkbox" id="mph-infinite"></label>
          <label class="row">Cấp khách sạn<select id="mph-level"></select></label>
          ${speedGroup('mph-player','Nhân vật')}
          ${speedGroup('mph-staff','Nhân viên')}
          <label class="row"><span>Mở cả 6 khách sạn</span><input type="checkbox" id="mph-unlock"></label>
          <label class="row">Đến khách sạn<select id="mph-destination"></select></label>
        </section>
        <section id="mph-backups" class="backup" hidden>
          <p>Game gốc vẫn lưu riêng. Sao lưu tiến trình và tùy chỉnh của bản mod trên máy này.</p>
          <button class="primary" id="mph-save">Sao lưu ngay</button>
          <button class="slot" id="mph-manual">Khôi phục bản thủ công<small class="value"></small></button>
          <button class="slot" id="mph-beforeDefault">Khôi phục trước cập nhật<small class="value"></small></button>
          <button class="slot" id="mph-undo">Hoàn tác lần chỉnh gần nhất<small class="value"></small></button>
          <div class="pair"><button id="mph-export">Xuất tệp</button>
            <button id="mph-import">Nhập tệp</button></div>
          <input id="mph-file" type="file" accept=".json,application/json" hidden>
          <button id="mph-original">Sao chép lại từ game gốc</button>
          <a href="./?mod=0">Chơi bản gốc (không MOD)</a>
        </section>
      </main>
      <div id="mph-error" role="alert" hidden></div>
      <footer><button id="mph-apply" class="primary">Áp dụng và tải lại</button></footer>
    </dialog>`);
  const $ = id => document.getElementById('mph-'+id);
  const panel = $('panel'), options = {...state.options};
  let initial, timer, busy=false;
  const fmt = n => n.toLocaleString('vi-VN');
  function toast(text) {
    clearTimeout(timer);
    $('notice').textContent=text;
    $('notice').hidden=false;
    timer=setTimeout(() => { $('notice').hidden=true; },3400);
  }
  function error(text='') {
    $('error').textContent=text;
    $('error').hidden=!text;
  }
  function handle(fn) {
    return async () => {
      if (busy) return;
      busy = true;
      error();
      try { await fn(); }
      catch(e) { error(e instanceof SyntaxError ? 'Tệp lưu không hợp lệ.' : e.message); }
      finally { busy=false; }
    };
  }
  function speed(id,n) {
    options[id]=n;
    for (const button of $(id).children) button.setAttribute('aria-pressed',Number(button.dataset.speed)===n);
  }
  for (const id of ['player','staff']) {
    for (const button of $(id).children) button.onclick=() => speed(id,Number(button.dataset.speed));
  }
  function destinations() {
    const target=$('destination'), current=Number(target.value);
    target.replaceChildren();
    for (const n of hotels) {
      if (n===initial.id || $('unlock').checked || initial.game.unlockedHotels.includes(n)) {
        target.add(new Option('Khách sạn '+n, n));
      }
    }
    target.value=Array.from(target.options).some(o => +o.value === current) ? current : initial.id;
  }
  $('unlock').onchange=destinations;
  function controls() {
    initial=inspect(liveSave());
    $('info').textContent='Khách sạn '+initial.id+' · Cấp '+initial.level;
    $('cash').value='';
    $('balance').textContent='Đang có '+fmt(initial.cash);
    $('level').replaceChildren();
    for (let n=1;n<=Math.max(initial.level,stars[initial.id].length+1);n++) {
      $('level').add(new Option('Cấp '+n,n));
    }
    $('level').value=initial.level;
    $('infinite').checked=state.options.infinite;
    for (const id of ['player','staff']) speed(id,state.options[id]);
    const all=hotels.every(n => initial.game.unlockedHotels.includes(n));
    $('unlock').disabled=all;
    $('unlock').checked=all;
    destinations();
    $('destination').value=initial.id;
  }

  async function slots() {
    for (const key of ['manual','beforeDefault','undo']) {
      const save=await state.get(key);
      $(key).disabled=!save;
      $(key).querySelector('small').textContent=save ?
        'KS '+save.id+' · Cấp '+save.level+' · '+new Date(save.time).toLocaleString('vi-VN',{dateStyle:'short',timeStyle:'short'}) :
        'Chưa có bản lưu';
    }
  }
  function tab(files) {
    $('game').setAttribute('aria-pressed',!files);
    $('files').setAttribute('aria-pressed',files);
    $('backups').hidden=!files;
    $('controls').hidden=files;
    panel.querySelector('footer').hidden=files;
    panel.querySelector('main').scrollTop=0;
    if (files) return slots();
  }
  $('files').onclick=handle(() => tab(true));
  $('game').onclick=handle(() => { if (!initial) controls(); return tab(false); });
  $('button').onclick=handle(async () => {
    panel.showModal();
    window.myGameInstance.Module.pauseMainLoop();
    initial=null;
    try { controls(); tab(false); }
    catch(e) { await tab(true); throw e; }
  });
  $('close').onclick=() => panel.close();
  panel.addEventListener('close',() => {
    if (!$('button').hidden) window.myGameInstance.Module.resumeMainLoop();
  });
  // Keep touches and text editing in the menu away from Unity's canvas.
  for (const el of [panel,$('button')]) {
    for (const name of ['keydown','keyup','keypress','mousedown','mouseup','touchstart','touchmove','touchend','pointerdown','pointermove','pointerup','wheel','click']) {
      el.addEventListener(name,e => e.stopPropagation());
    }
  }

  function current() { return snapshot(liveSave(),state.options); }
  async function restart(bytes,opts,previous) {
    const next=snapshot(bytes,opts);
    await state.put('next',{bytes:next.bytes,options:next.options,previous});
    $('button').hidden=true;
    panel.close();
    location.reload();
  }
  $('apply').onclick=handle(async () => {
    const previous=current();
    const amount=$('cash').value.trim();
    if (amount && !/^(?:\d{1,7}|\d{1,3}\.\d{3}|\d\.\d{3}\.\d{3})$/.test(amount)) throw new Error('Nhập số tiền từ 0 đến 9.999.999.');
    const level=Number($('level').value), destination=Number($('destination').value);
    options.infinite=$('infinite').checked;
    const bytes=update(previous.bytes,{
      id:initial.id, cash:amount ? Number(amount.replaceAll('.','')) : null,
      level:level === initial.level ? null : level,
      unlock:$('unlock').checked && !$('unlock').disabled, destination
    });
    await restart(bytes,options,previous);
  });
  $('save').onclick=handle(async () => {
    await state.put('manual',current());
    await slots();
    $('save').textContent='Đã sao lưu ✓';
    setTimeout(() => { $('save').textContent='Sao lưu ngay'; },2000);
  });
  async function restore(save) {
    if (!confirm('Thay bản mod bằng bản lưu khách sạn '+save.id+', cấp '+save.level+' rồi tải lại? Game gốc vẫn giữ nguyên.')) return;
    await restart(save.bytes,save.options,current());
  }
  for (const key of ['manual','beforeDefault','undo']) $(key).onclick=handle(async () => restore(await state.get(key)));
  $('original').onclick=handle(async () => restore(snapshot(await originalSave(),defaults)));
  $('export').onclick=handle(() => exportSave(current()));
  $('import').onclick=() => $('file').click();
  $('file').onchange=handle(async () => {
    const file=$('file').files[0];
    $('file').value='';
    if (file) await restore(await importSave(file));
  });
  if (state.notice) toast(state.notice);
}
