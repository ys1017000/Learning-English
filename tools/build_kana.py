# 使い方：リポジトリのいちばん上で  CMUDICT=/path/to/cmudict.dict python3 tools/build_kana.py
# アプリ内の英単語を集めて、CMU 発音辞書からカタカナを作る → kana-data.js
import re, glob, json, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from arpa2kana import load, conv
d = load(os.environ.get('CMUDICT', '/tmp/cmudict/cmudict.dict'))
words = set()
for f in glob.glob('*.js') + glob.glob('*.html'):
    if f in ('kana-data.js', 'sw.js'): continue
    t = open(f, encoding='utf-8').read()
    for w in re.findall(r"[A-Za-z]+(?:['’][A-Za-z]+)*", t):
        words.add(w.lower().replace('’', "'"))
out = {}
for w in sorted(words):
    if w in d: out[w] = conv(d[w])
miss = sorted(w for w in words if w not in d and len(w) > 2)
print(len(words), 'found', len(out), 'miss', len(miss), file=sys.stderr)
open('/tmp/kana_miss.txt', 'w').write('\n'.join(miss))
js = '/* カタカナ発音の辞書（CMU Pronouncing Dictionary から自動で作成。アプリに出てくる単語だけ）\n   tools: build_kana.py。英語の発音をカタカナで完全に表すことはできないので「目安」 */\nwindow.KANA_DICT=' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';\n'
open('kana-data.js', 'w', encoding='utf-8').write(js)
