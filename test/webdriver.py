import json, subprocess, time, urllib.request
BASE = 'http://127.0.0.1:4444'
def req(method, path, body=None, timeout=900):
    r = urllib.request.Request(BASE + path, method=method, data=json.dumps(body).encode() if body is not None else None, headers={'Content-Type': 'application/json'})
    return json.load(urllib.request.urlopen(r, timeout=timeout))['value']
sid = req('POST', '/session', {'capabilities': {'alwaysMatch': {'tauri:options': {'application': '/usr/bin/Vocalis'}}}})['sessionId']
def js(script): return req('POST', f'/session/{sid}/execute/sync', {'script': script, 'args': []})
time.sleep(8)
req('POST', f'/session/{sid}/timeouts', {'script': 900000})
js(open('test/drive.js').read())
js('window.__vocalisOut = null; window.__vocalisAudioCheck().then(o => window.__vocalisOut = o)')
spoke = False
while True:
    time.sleep(3)
    if not spoke and js('return !!window.__vocalisRecording'):
        time.sleep(3); subprocess.Popen('for i in 1 2; do espeak-ng -s 140 -f test/speech.txt; done', shell=True); spoke = True
    out = js('return window.__vocalisOut')
    if out: break
print(json.dumps(out, indent=2))
