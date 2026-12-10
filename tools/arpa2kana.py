# 英語の発音記号（CMU Pronouncing Dictionary の ARPAbet）→ カタカナ。CMUDICT=辞書ファイルのパス
# 辞書：https://github.com/cmusphinx/cmudict（BSD ライセンス）
import re, sys, json, os
V = {'AA':'a','AE':'a','AH':'a','AO':'o','AW':'aウ','AY':'aイ','EH':'e','ER':'aー','EY':'eイ','IH':'i','IY':'iー','OW':'oウ','OY':'oイ','UH':'u','UW':'uー'}
ROW = {
 '':  dict(a='ア',i='イ',u='ウ',e='エ',o='オ'),
 'K': dict(a='カ',i='キ',u='ク',e='ケ',o='コ'), 'G': dict(a='ガ',i='ギ',u='グ',e='ゲ',o='ゴ'),
 'S': dict(a='サ',i='スィ',u='ス',e='セ',o='ソ'), 'Z': dict(a='ザ',i='ズィ',u='ズ',e='ゼ',o='ゾ'),
 'TH':dict(a='サ',i='スィ',u='ス',e='セ',o='ソ'), 'DH':dict(a='ザ',i='ズィ',u='ズ',e='ゼ',o='ゾ'),
 'SH':dict(a='シャ',i='シ',u='シュ',e='シェ',o='ショ'), 'ZH':dict(a='ジャ',i='ジ',u='ジュ',e='ジェ',o='ジョ'),
 'CH':dict(a='チャ',i='チ',u='チュ',e='チェ',o='チョ'), 'JH':dict(a='ジャ',i='ジ',u='ジュ',e='ジェ',o='ジョ'),
 'T': dict(a='タ',i='ティ',u='トゥ',e='テ',o='ト'), 'D': dict(a='ダ',i='ディ',u='ドゥ',e='デ',o='ド'),
 'N': dict(a='ナ',i='ニ',u='ヌ',e='ネ',o='ノ'), 'M': dict(a='マ',i='ミ',u='ム',e='メ',o='モ'),
 'HH':dict(a='ハ',i='ヒ',u='フ',e='ヘ',o='ホ'), 'F': dict(a='ファ',i='フィ',u='フ',e='フェ',o='フォ'),
 'V': dict(a='ヴァ',i='ヴィ',u='ヴ',e='ヴェ',o='ヴォ'), 'Y': dict(a='ヤ',i='イ',u='ユ',e='イェ',o='ヨ'),
 'R': dict(a='ラ',i='リ',u='ル',e='レ',o='ロ'), 'L': dict(a='ラ',i='リ',u='ル',e='レ',o='ロ'),
 'W': dict(a='ワ',i='ウィ',u='ウ',e='ウェ',o='ウォ'), 'P': dict(a='パ',i='ピ',u='プ',e='ペ',o='ポ'),
 'B': dict(a='バ',i='ビ',u='ブ',e='ベ',o='ボ'), 'NG':dict(a='ンガ',i='ンギ',u='ング',e='ンゲ',o='ンゴ'),
 'FLAP':dict(a='ラ',i='リ',u='ル',e='レ',o='ロ'),
}
SOLO = {'K':'ク','G':'グ','S':'ス','Z':'ズ','TH':'ス','DH':'ズ','SH':'シュ','ZH':'ジュ','CH':'チ','JH':'ジ','T':'ト','D':'ド','N':'ン','M':'ム','HH':'フ','F':'フ','V':'ヴ','Y':'イ','R':'ー','L':'ル','W':'ウ','P':'プ','B':'ブ','NG':'ング','FLAP':'ル'}
SHORT = {'AE','AH','EH','IH','UH','AA'}
def isv(p): return p[:2] in V
def conv(phones):
    ph = [p for p in phones]
    out = ''
    n = len(ph)
    i = 0
    while i < n:
        p = ph[i]; base = re.sub(r'\d','',p)
        if base in V:
            col = V[base]; v0 = col[0]; tail = col[1:]
            nx = re.sub(r'\d','',ph[i+1]) if i+1 < n else None
            if base == 'IY' and p.endswith('0') and i + 1 < n: tail = ''
            if base == 'ER' and nx in V: tail = ''; ph[i] = 'AH0'; ph.insert(i+1, 'R'); n += 1
            k = ROW[''][v0]
            # R の後ろ（母音＋R）
            out += k + tail
            # stressed AA → アー（hot はア…でも father は アー）：AA1 で次が R でなく語末でないなら長くしない
            if base == 'AO' and not tail: out += 'ー'
            i += 1; continue
        # consonant
        nxt = ph[i+1] if i+1 < n else None
        nb = re.sub(r'\d','',nxt) if nxt else None
        prev = ph[i-1] if i else None
        pb = re.sub(r'\d','',prev) if prev else None
        # 母音＋R（ER 以外）で、次が母音でない → ー / ア
        if base == 'R' and pb and pb in V and not (nb and nb in V):
            if pb in ('ER',): pass
            elif pb in ('EH','IH','UH','AY','IY','UW'): out += 'ア'
            else: out += 'ー'
            i += 1; continue
        # T の弾音化（母音・R の後、強勢のない母音の前）
        row = base
        if base == 'T' and pb and (pb in V or pb == 'R') and nb and nb in V and nxt[-1] == '0' and not (prev[-1] == '0' and pb in V):
            row = 'FLAP'
        # L / N の前の AH0 は「ル」「ン」に（people → ピープル, button → バトゥン は別）
        # 子音＋Y＋母音 → キュ・ニャ など
        if nb == 'Y' and i+2 < n and re.sub(r'\d','',ph[i+2]) in V and row in ('K','G','N','M','P','B','HH','F','V','L','R'):
            vb = re.sub(r'\d','',ph[i+2]); col = V[vb]; v0 = col[0]; tail = col[1:]
            if vb == 'IY' and ph[i+2].endswith('0') and i+3 < n: tail = ''
            small = {'a':'ャ','u':'ュ','o':'ョ','e':'ェ','i':''}[v0]
            out += ROW[row]['i'] + small + tail
            i += 3; continue
        # 〜dn't / 〜sn't / button：子音＋AH0＋N（語末）→「ドゥン」「ズン」
        if nxt == 'AH0' and i+2 < n and ph[i+2] == 'N' and (i+3 == n or (i+4 == n and re.sub(r'\d','',ph[i+3]) in ('T','D','Z','S'))) and row in ('D','T','Z','S'):
            out += ROW[row]['u'] + 'ン'; i += 3; continue
        if nb and nb in V:
            col = V[nb]; v0 = col[0]; tail = col[1:]
            if nb == 'IY' and nxt.endswith('0') and i+2 < n: tail = ''
            if nb == 'ER' and i+2 < n and re.sub(r'\d','',ph[i+2]) in V: tail = ''; ph.insert(i+2, 'R'); n += 1
            if nb == 'AH' and nxt == 'AH0' and i+2 < n and re.sub(r'\d','',ph[i+2]) == 'L' and i+3 == n:
                out += (ROW[row]['o'] + 'ー' if row == 'FLAP' else ROW[row]['u'] + 'ル'); i += 3; continue
            k = ROW[row][v0]
            if nb == 'AE' and row in ('K','G'): k = {'K':'キャ','G':'ギャ'}[row]
            out += k + tail
            if nb == 'AO' and not tail and not (i+2 < n and re.sub(r'\d','',ph[i+2]) == 'R'): out += 'ー'
            # R の後ろの処理：次の R は上で処理
            i += 2; continue
        # 子音だけ
        s = SOLO[row]
        if base == 'T' and nb == 'S' and i + 2 == n:   # it's / that's → イッツ・ザッツ
            out += ('ッ' if pb in SHORT and prev[-1] in '12' else '') + 'ツ'; i += 2; continue
        if base in ('P','T','K','CH','JH','SH') and pb in SHORT and prev[-1] in '12' and i == n - 1:
            out += 'ッ'
        if base == 'NG' and nb in ('G','K'): s = 'ン'
        if base == 'M' and nb in ('P','B'): s = 'ン'
        if base == 'R':
            s = 'ル' if not pb else ''
        out += s
        i += 1
    return out
def load(path):
    d = {}
    for line in open(path, encoding='utf-8', errors='ignore'):
        line = line.split('#')[0].strip()
        if not line: continue
        w, *ps = line.split()
        if '(' in w: continue
        d[w] = ps
    return d
if __name__ == '__main__':
    d = load(os.environ.get('CMUDICT', '/tmp/cmudict/cmudict.dict'))
    for w in sys.argv[1:]:
        print(w, d.get(w.lower()), conv(d[w.lower()]) if w.lower() in d else '?')
