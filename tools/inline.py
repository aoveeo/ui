#!/usr/bin/env python3
"""Собирает страницу в один файл без внешних ссылок: python3 tools/inline.py <папка библиотеки> <страница.html> <готовый.html>"""
import re, base64, sys
lib, src, out = sys.argv[1:4]
read = lambda p: open(p, encoding='utf-8').read()
def data(m):
    f = m[1]; kind = 'font/woff2' if f.endswith('woff2') else 'image/webp'
    return f'url(data:{kind};base64,' + base64.b64encode(open(f'{lib}/{f}', 'rb').read()).decode() + ')'
css = re.sub(r'url\(((?:fonts|img)/[^)]+)\)', data, read(f'{lib}/ui.css'))
html = read(src)
html = re.sub(r'<link[^>]+ui\.css"[^>]*>', lambda m: '<style>' + css + '</style>', html)
html = re.sub(r'<script[^>]+ui\.js"[^>]*></script>', '', html)
i = html.rindex('</body>')
open(out, 'w', encoding='utf-8').write(html[:i] + '<script>' + read(f'{lib}/ui.js') + '</script>' + html[i:])
