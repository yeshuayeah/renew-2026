"""把阿里巴巴普惠體 3.0 精簡成「網站用得到的字」，輸出到 assets/fonts/。
攤商資料或網頁文字加了新字之後重新跑一次：
  1. npm pack @fontpkg/alibaba-pu-hui-ti-3-0 並解壓縮（得到 package/*.ttf）
  2. pip install fonttools brotli
  3. python3 tools/subset-font.py 解壓縮出來的package資料夾
"""
import sys, glob, pathlib, subprocess
src = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else 'package')
root = pathlib.Path(__file__).resolve().parent.parent
text = ''.join(p.read_text(encoding='utf-8') for p in [root/'index.html', *sorted((root/'data').glob('*.js'))])
chars = set(text) | set(chr(c) for c in range(0x20, 0x7f)) | set('，。、！？：；「」『』（）《》〈〉…—～・·＆＋－％＠＃１２３４５６７８９０')
chars = ''.join(sorted(c for c in chars if c.isprintable()))
(root/'tools'/'font-chars.txt').write_text(chars, encoding='utf-8')
W = {400: '55-Regular', 500: '65-Medium', 700: '85-Bold', 900: '105-Heavy'}
for w, n in W.items():
    out = root/'assets'/'fonts'/f'puhuiti-{w}.woff2'
    subprocess.run(['pyftsubset', str(src/f'AlibabaPuHuiTi-3-{n}.ttf'), f'--text-file={root/"tools"/"font-chars.txt"}',
                    '--flavor=woff2', '--layout-features=*', f'--output-file={out}'], check=True)
    print(out.name, out.stat().st_size // 1024, 'KB')
print(len(chars), 'chars')
