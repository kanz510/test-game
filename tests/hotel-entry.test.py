"""Run with python tests/hotel-entry.test.py (Playwright + Chromium).
Uses a synthetic save and a stub Unity loader, real browser IndexedDB.
Requires published Build framework/wasm locally and the MOD modules.
"""
from pathlib import Path
from urllib.parse import urlparse
import os
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
url = 'https://kanz510.github.io/test-game/'
seed = (root / 'tests/hotel-mod.test.mjs').read_text().split('const encoder =')[1].split("test('currency")[0]
seed = 'const encoder =' + seed.replace('hotels.map','[1,2,3,4,6,7].map')
folder = '/idbfs/68a72e83cd90792efd969e6c98a835f6'
loader = '''
window.createUnityInstance = async function(canvas,cfg,progress) {
  const mod = cfg.frameworkUrl.startsWith('blob:');
  const name = mod ? 'mph.mod.save.v1' : '/idbfs';
  if (mod && !(await (await fetch(cfg.frameworkUrl)).text()).includes('IDBFS.indexedDB().open("mph.mod.save.v1",IDBFS.DB_VERSION)')) throw Error('wrong DB');
  const file=await new Promise((resolve,reject)=>{
    const req=indexedDB.open(name);
    req.onerror=()=>reject(req.error);
    req.onsuccess=()=>{
      const db=req.result;
      const t=db.transaction('FILE_DATA');
      const read=t.objectStore('FILE_DATA').get(FOLDER+'/PlayerPrefs');
      read.onsuccess=()=>resolve(read.result.contents);
      t.oncomplete=()=>db.close();
    };
  });
  window.testDb=name;
  return {Module:{pauseMainLoop(){},resumeMainLoop(){},__unityIdbfsMount:{contents:{[FOLDER.split('/').pop()]:{contents:{PlayerPrefs:{usedBytes:file.length,contents:file}}}}}}};
};
'''.replace('FOLDER',repr(folder))
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'), args=['--no-sandbox'])
    page=browser.new_page(viewport={'width':440,'height':956},has_touch=True,is_mobile=True)
    errors=[]
    page.on('pageerror',lambda e: errors.append(str(e)))
    def route(r):
        f=urlparse(r.request.url).path.split('/test-game/')[-1] or 'index.html'
        if f=='seed':
            return r.fulfill(body='<html></html>',content_type='text/html')
        if f.endswith('.loader.js'):
            return r.fulfill(body=loader,content_type='application/javascript')
        path=root/f
        if path.is_file():
            return r.fulfill(path=path)
        r.abort()
    page.route(url+'**',route)
    page.goto(url+'seed')
    page.evaluate('''async()=>{''' + seed + '''
      const src=fixture();
      const db=await new Promise((resolve,reject)=>{
        const req=indexedDB.open('/idbfs',21);
        req.onupgradeneeded=()=>req.result.createObjectStore('FILE_DATA').createIndex('timestamp','timestamp');
        req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)
      });
      const t=db.transaction('FILE_DATA','readwrite'),s=t.objectStore('FILE_DATA'),folder='''+repr(folder)+''';
      s.put({mode:16895,timestamp:new Date()},folder);
      s.put({mode:33206,timestamp:new Date(),contents:src},folder+'/PlayerPrefs');
      await new Promise(resolve=>t.oncomplete=resolve);db.close();
    }''')
    page.goto(url)
    page.wait_for_selector('#mph-button',timeout=60000)
    page.locator('#mph-button').click()
    assert '400' in page.locator('#mph-balance').inner_text()
    baseline=page.evaluate('''async()=>{let s=await import('./hotel-save.js?v=2');return await s.sha256(await s.originalSave())}''')
    page.locator('#mph-cash').fill('123456')
    with page.expect_navigation(wait_until='domcontentloaded'):
        page.locator('#mph-apply').click()
    page.wait_for_selector('#mph-button',timeout=60000)
    page.locator('#mph-button').click()
    assert '123.456' in page.locator('#mph-balance').inner_text()
    page.locator('#mph-files').click()
    assert page.locator('#mph-beforeDefault').is_enabled()
    page.locator('#mph-close').click()
    page.goto(url+'?mod=1')
    page.wait_for_selector('#mph-button',timeout=60000)
    page.locator('#mph-button').click()
    assert '123.456' in page.locator('#mph-balance').inner_text()
    page.locator('#mph-files').click()
    page.once('dialog',lambda d:d.accept())
    with page.expect_navigation(wait_until='domcontentloaded'):
        page.locator('#mph-beforeDefault').click()
    page.wait_for_selector('#mph-button',timeout=60000)
    page.locator('#mph-button').click()
    assert '400' in page.locator('#mph-balance').inner_text()
    assert page.evaluate('''async()=>{let s=await import('./hotel-save.js?v=2');return await s.sha256(await s.originalSave())}''')==baseline
    page.locator('#mph-files').click()
    with page.expect_navigation(wait_until='domcontentloaded'):
        page.locator('#mph-backups a').click()
    page.wait_for_function("window.testDb==='/idbfs'")
    assert page.locator('#mph-button').count()==0
    assert page.url.endswith('?mod=0')
    assert not errors, errors
    print('PASS default MOD, legacy MOD URL, apply, one-time backup restore, original save unchanged, original fallback')
    browser.close()
