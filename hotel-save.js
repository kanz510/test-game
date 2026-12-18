// Only Unity's mod instance writes this database. Keep the mount path and
// PlayerPrefs file format identical so Unity can load an unmodified snapshot.
export const MOD_DB = 'mph.mod.save.v1';
const ROOT = '/idbfs/68a72e83cd90792efd969e6c98a835f6';
const PREFS = ROOT + '/PlayerPrefs';
const FILES = 'FILE_DATA';
const META = 'mod';
const LIMIT = 4 * 1024 * 1024;
export const stars = {
  1: [30,60,100,135,170,205,240],
  2: [30,70,115,155,195,230,275,320,370,430],
  3: [30,65,105,140,170,210,245,280,335,370,405,460],
  4: [30,70,105,140,175,210,245,285,320,355,390,420],
  6: [30,70,100,140,180,215,250,280,320],
  7: [30,65,105,140,170,210,245,280,335,370,405,460]
};
export const hotels = Object.keys(stars).map(Number);
const encode = text => new TextEncoder().encode(text);
const decoder = new TextDecoder('utf-8', {fatal:true});
const header = [85,110,105,116,121,80,114,102,0,0,1,0,0,0,16,0];
function check(test, message = 'Bản lưu không tương thích với phiên bản game này.') {
  if (!test) throw new Error(message);
}

// Keep every record we don't edit byte-for-byte, including type and length.
function records(bytes) {
  check(bytes instanceof Uint8Array && bytes.length <= LIMIT && header.every((v,i) => v === bytes[i]));
  const data = new DataView(bytes.buffer, bytes.byteOffset, bytes.length);
  const fields = new Map();
  let pos = header.length;
  while (pos < bytes.length) {
    const start = pos, n = bytes[pos++];
    if (!n && pos === bytes.length) break;
    check(n && pos+n < bytes.length);
    const key = decoder.decode(bytes.subarray(pos, pos+n));
    pos += n;
    const type = bytes[pos++];
    let size = type;
    if (type === 253 || type === 254) size = 4;
    else if (type === 128) { size = data.getUint32(pos, true); pos += 4; }
    else check(type < 128);
    check(pos+size <= bytes.length && !fields.has(key));
    const value = type === 253 ? data.getFloat32(pos,true) : type === 254 ?
      data.getInt32(pos,true) : decoder.decode(bytes.subarray(pos,pos+size));
    fields.set(key, {start, pos, end:pos+size, type, value});
    pos += size;
  }
  return fields;
}

export function inspect(bytes) {
  const fields = records(bytes);
  const game = JSON.parse(fields.get('savedGame')?.value || 'null');
  const id = Number(/^Hotel_(\d+)$/.exec(fields.get('currentHotelId')?.value)?.[1]);
  check(game && Array.isArray(game.HotelData) && Array.isArray(game.unlockedHotels) && hotels.includes(id));
  const hotel = game.HotelData.find(h => h.Id === id);
  const cashKey = id === 1 ? 'Dollar' : 'Dollar' + id;
  const money = fields.get(cashKey);
  check(hotel && Number.isInteger(hotel.UpgradeLevel) && hotel.UpgradeLevel >= 0 &&
    money?.type === 253 && Number.isFinite(money.value));
  return {fields, game, hotel, id, level:hotel.UpgradeLevel+1, cashKey, cash:Math.floor(money.value)};
}

function stringRecord(key, value) {
  const name = encode(key), body = encode(value);
  const raw = new Uint8Array(2 + name.length + (body.length < 128 ? 0 : 4) + body.length);
  raw[0] = name.length;
  raw.set(name,1);
  raw[name.length+1] = Math.min(128,body.length);
  if (body.length >= 128) new DataView(raw.buffer).setUint32(name.length+2,body.length,true);
  raw.set(body,raw.length-body.length);
  return raw;
}

export function update(bytes, {id, cash, level, unlock, destination}) {
  const info = inspect(bytes);
  check(id === info.id, 'Khách sạn vừa thay đổi. Hãy mở lại menu.');
  const {fields, game, hotel, cashKey} = info;
  const changes = new Map();
  if (cash != null) {
    check(Number.isInteger(cash) && cash >= 0 && cash <= 9999999, 'Nhập số tiền từ 0 đến 9.999.999.');
    const {start, pos, end} = fields.get(cashKey);
    const raw = bytes.slice(start,end);
    new DataView(raw.buffer).setFloat32(pos-start,cash,true);
    changes.set(cashKey,raw);
  }
  if (level != null && level !== info.level) {
    check(Number.isInteger(level) && level >= 1 && level <= stars[id].length+1);
    hotel.UpgradeLevel = level-1;
    hotel.StartsCount = level > 1 ? stars[id][level-2] : 0;
  }
  if (unlock) game.unlockedHotels = [...new Set([...game.unlockedHotels,...hotels])];
  if (level != null || unlock) changes.set('savedGame',stringRecord('savedGame',JSON.stringify(game)));
  if (destination && destination !== id) {
    check(hotels.includes(destination) && game.unlockedHotels.includes(destination) &&
      game.HotelData.some(h => h.Id === destination));
    changes.set('currentHotelId',stringRecord('currentHotelId','Hotel_'+destination));
  }
  let length = bytes.length;
  for (const [key,raw] of changes) {
    const {start,end} = fields.get(key);
    length += raw.length - (end-start);
  }
  const result = new Uint8Array(length);
  let cursor = 0, dest = 0;
  for (const [key,{start,end}] of fields) {
    if (!changes.has(key)) continue;
    result.set(bytes.subarray(cursor,start),dest);
    dest += start-cursor;
    result.set(changes.get(key),dest);
    dest += changes.get(key).length;
    cursor = end;
  }
  result.set(bytes.subarray(cursor),dest);
  inspect(result);
  return result;
}

function openDB(original = false) {
  return new Promise((resolve,reject) => {
    const req = original ? indexedDB.open('/idbfs') : indexedDB.open(MOD_DB,21);
    let absent = false;
    req.onupgradeneeded = () => {
      // Do not even create an empty save database in the original game.
      if (original) { absent = true; req.transaction.abort(); return; }
      req.result.createObjectStore(FILES).createIndex('timestamp','timestamp');
      req.result.createObjectStore(META);
    };
    req.onblocked = () => reject(new Error('Hãy đóng tab game khác rồi thử lại.'));
    req.onerror = () => absent ? resolve(null) : reject(req.error);
    req.onsuccess = () => resolve(req.result);
  });
}

function transact(db, stores, mode, run) {
  return new Promise((resolve,reject) => {
    const tx = db.transaction(stores,mode);
    let value;
    tx.oncomplete = () => resolve(value);
    tx.onabort = () => reject(tx.error || new Error('Không thể ghi bản lưu trên máy này.'));
    try { run(tx, v => { value = v; }); }
    catch (e) { tx.abort(); reject(e); }
  });
}

async function read(db,store,key) {
  return transact(db,[store],'readonly',(tx,done) => {
    const req = tx.objectStore(store).get(key);
    req.onsuccess = () => done(req.result);
  });
}

async function sourceFiles() {
  const original = await openDB(true);
  if (!original) return [];
  try {
    return await transact(original,[FILES],'readonly',(tx,done) => {
      const rows = [];
      const req = tx.objectStore(FILES).openCursor(IDBKeyRange.bound(ROOT,ROOT+'/\uffff'));
      req.onsuccess = () => {
        const row = req.result;
        if (!row) { done(rows); return; }
        if (row.key === ROOT || row.key.startsWith(ROOT+'/')) rows.push([row.key,row.value]);
        row.continue();
      };
    });
  } finally { original.close(); }
}
const prefsOf = rows => rows.find(([key]) => key === PREFS)?.[1]?.contents;
export async function originalSave() {
  const bytes = prefsOf(await sourceFiles());
  check(bytes,'Chưa tìm thấy bản gốc. Hãy dùng đúng trình duyệt đã chơi game.');
  inspect(bytes);
  return bytes;
}
export function liveSave() {
  const mount = window.myGameInstance?.Module?.__unityIdbfsMount;
  const file = mount?.contents?.[ROOT.split('/').pop()]?.contents?.PlayerPrefs;
  check(file?.usedBytes && file.contents, 'Đợi game lưu lần đầu rồi thử lại.');
  const bytes = new Uint8Array(file.contents.subarray(0,file.usedBytes));
  inspect(bytes);
  return bytes;
}

export const defaults = {player:1, staff:1, infinite:false};
export function verifyOptions(opts) {
  check([1,2,5].includes(opts?.player) && [1,2,5].includes(opts.staff) && typeof opts.infinite === 'boolean');
  return {player:opts.player, staff:opts.staff, infinite:opts.infinite};
}

export function snapshot(bytes, options) {
  const {id,level,cash} = inspect(bytes);
  return {bytes, id, level, cash, options:verifyOptions(options), time:Date.now()};
}

export async function openSave() {
  const db = await openDB();
  db.onversionchange = () => db.close();
  addEventListener('pagehide', () => db.close(), {once:true});
  const get = key => read(db,META,key);
  const put = (key,value) => transact(db,[META],'readwrite',tx => tx.objectStore(META).put(value,key));
  let notice = '';
  if (!await get('initialized')) {
    const existing = await read(db,FILES,PREFS);
    const rows = existing ? [] : await sourceFiles();
    const original = prefsOf(rows);
    if (original) inspect(original);
    if (!existing && !original) {
      check(confirm('Không tìm thấy tiến trình gốc trong trình duyệt này. Tạo bản mod mới từ đầu? Chọn Hủy để kiểm tra lại game gốc.'),
        'Chưa tạo bản mod. Hãy mở bằng trình duyệt đã lưu game.');
    }
    await transact(db,[FILES,META],'readwrite',tx => {
      if (original) for (const [key,value] of rows) tx.objectStore(FILES).add(value,key);
      tx.objectStore(META).put(true,'initialized');
    });
    notice = original ? 'Đã sao chép tiến trình gốc' : 'Đang chơi bản mod riêng';
  }
  // Never race Unity's scheduled IDBFS flush. Apply only on the NEXT boot,
  // before mounting the game. The undo slot and the write commit together.
  const currentOptions = verifyOptions(await get('options') ?? defaults);
  // Keep a one-time recovery point before the default entry switches to mod.
  // Never overwrite an existing recovery point or touch the original DB.
  if (!await get('beforeDefault')) {
    const current = await read(db,FILES,PREFS);
    if (current?.contents) {
      await put('beforeDefault',snapshot(current.contents,currentOptions));
    }
  }
  const next = await get('next');
  const options = verifyOptions(next?.options ?? currentOptions);
  async function commit() {
    if (!next) return;
    inspect(next.bytes);
    await transact(db,[FILES,META],'readwrite',tx => {
      const meta = tx.objectStore(META);
      meta.put(next.previous,'undo');
      meta.put(options,'options');
      meta.delete('next');
      tx.objectStore(FILES).put({mode:33206,timestamp:new Date(),contents:next.bytes},PREFS);
    });
  }
  return {get, put, options, notice:next ? 'Đã cập nhật bản mod' : notice, commit};
}

export async function sha256(bytes) {
  const hash = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(hash),v => v.toString(16).padStart(2,'0')).join('');
}

export async function exportSave(save) {
  let text = '';
  for (let i=0; i<save.bytes.length; i+=8192) text += String.fromCharCode(...save.bytes.subarray(i,i+8192));
  const payload = JSON.stringify({game:'mph-mod-v1',options:save.options,data:btoa(text)});
  const blob = new Blob([JSON.stringify({payload,sha256:await sha256(encode(payload))})], {type:'application/json'});
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = 'MyHotel-'+save.time+'.json';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href),60000);
}

export async function importSave(file) {
  check(file && file.size < LIMIT*1.5,'Tệp quá lớn.');
  const {payload,sha256:hash} = JSON.parse(await file.text());
  check(typeof payload === 'string' && hash === await sha256(encode(payload)), 'Tệp sao lưu bị hỏng.');
  const {game,options,data} = JSON.parse(payload);
  check(game === 'mph-mod-v1' && typeof data === 'string');
  return snapshot(Uint8Array.from(atob(data),c => c.charCodeAt(0)),options);
}
