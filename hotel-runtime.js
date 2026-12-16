import {MOD_DB, sha256, verifyOptions} from './hotel-save.js?v=1';

// These positions describe exactly one Unity build. Reject a different
// build before writing a pending save or loading any modified code.
const BUILD = '0e74d81d94092889eee3058777ebc27a51a230016099a88f69bd1f7af4dfbc07';
function uleb(n) {
  const bytes = [];
  do { bytes.push((n & 127) | (n > 127 ? 128 : 0)); n >>>= 7; } while (n);
  return bytes;
}
function constant(value) {
  const data = new DataView(new ArrayBuffer(4));
  data.setFloat32(0,value,true);
  return [0x43,...new Uint8Array(data.buffer)];
}
const multiply = value => [...constant(value),0x94];

export async function gameplay(source, options) {
  const {infinite,player,staff} = verifyOptions(options);
  if (await sha256(source) !== BUILD) throw new Error('Phiên bản game đã thay đổi. Cần cập nhật bản mod.');
  const edits = [];
  let growth = 0;
  // Body offsets are relative to the start of the local declarations.
  function insert(prefix, size, at, code) {
    const old = uleb(size), replacement = uleb(size + code.length);
    growth += replacement.length-old.length + code.length;
    edits.push([prefix,old.length,replacement],[prefix+old.length+at,0,code]);
  }
  // The web build queues hotel downloads after choosing the initial scene.
  // Load the saved scene directly via Addressables on a cold cache, leaving
  // the regular in-game download and switch logic alone.
  edits.push([8916443+2088,2,[0x41,0x01]]);
  if (infinite) {
    // Wallet.GetValue / SetValue. Currency 0 and 5..10 are the hotels'
    // local cash. Keep the stored balances and all other currencies intact.
    const cash = [0x20,1,0x45, 0x20,1,0x41,5,0x6b,0x41,6,0x49,0x72, 0x04,0x40];
    insert(470148,120,3,[...cash,...constant(9999999),0x0f,0x0b]);
    insert(1612494,108,1,[...cash,0x0f,0x0b]);
  }
  if (player !== 1) {
    // PlayerMovement.LateUpdate: scale the movement vector, not the clock.
    insert(15586970,1019,701,multiply(player));
  }
  if (staff !== 1) {
    insert(1043380,15,8,multiply(staff));          // AIMovement.UpdateSpeed
    insert(15559837,81,80,multiply(1/staff));       // Reception.GetBusyTime
    insert(15716129,272,206,multiply(1/staff));     // CleaningZone, staff path
  }
  // Only the code section grows. Preserve all tables and data sections.
  const result = new Uint8Array(source.length + growth);
  edits.push([356152,4,uleb(20098637 + growth)]);
  let from=0, to=0;
  for (const [offset,skip,bytes] of edits.sort((a,b) => a[0]-b[0])) {
    result.set(source.subarray(from,offset),to);
    to += offset-from;
    result.set(bytes,to);
    to += bytes.length;
    from = offset+skip;
  }
  result.set(source.subarray(from),to);
  if (!WebAssembly.validate(result)) throw new Error('Trình duyệt không chạy được các tùy chỉnh này.');
  return result;
}

async function asset(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error('Không tải được game. Kiểm tra kết nối rồi thử lại.');
  return response;
}

export async function prepareRuntime(config, options) {
  const urls = [];
  function local(data,type) {
    const url = URL.createObjectURL(new Blob([data],{type}));
    urls.push(url);
    return url;
  }
  // Only this instance mounts the mod DB. Neither the browser's IndexedDB
  // methods nor the published Unity files are changed. Never fall back to
  // running the normal framework when the mount cannot be redirected.
  const framework = await (await asset(config.frameworkUrl)).text();
  const open = 'IDBFS.indexedDB().open(name,IDBFS.DB_VERSION)';
  if (framework.split(open).length !== 2) throw new Error('Không thể tách bản lưu. Đã dừng để bảo vệ game gốc.');
  const scoped = framework.replace(open,'IDBFS.indexedDB().open('+JSON.stringify(MOD_DB)+',IDBFS.DB_VERSION)');
  config.frameworkUrl = local(scoped,'application/javascript');
  {
    const source = new Uint8Array(await (await asset(config.codeUrl)).arrayBuffer());
    config.codeUrl = local(await gameplay(source,options),'application/wasm');
  }
  return () => urls.forEach(url => URL.revokeObjectURL(url));
}
