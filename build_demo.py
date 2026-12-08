#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""يبني نسخة الديمو من كود التطبيق الحقيقي.

الاستخدام:
    python3 build_demo.py --src /path/to/app.html --out index.html

الفكرة: نفس كود التطبيق بالحرف، وبعدين:
  1) عنوان الصفحة وسطر الهيدر بيقولوا "نسخة تجريبية".
  2) عنوان Supabase بيتشال (بيتحول لهوست مش موجود) عشان مفيش أي اتصال بالسيرفر الحقيقي.
  3) دالة rpc بتروح لمخزن محلي في المتصفح بدل السيرفر.
  4) بلوك demo_patch.js بيتضاف قبل التشغيل، وboot() بتتحول لـ demoBoot().

أي تعديل في الواجهة أو الأوراق أو الطباعة بيتنشر على الديمو بإعادة تشغيل السكريبت ده.
أي حاجة خاصة بالسيرفر (تسجيل الدخول، الحسابات، رفع الصور) بتفضل في التطبيق الحقيقي بس.
"""
import argparse
import io
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))

REPLACEMENTS = [
    ('<title>أقساط وحسابات المعرض | أوتو زد</title>',
     '<title>نسخة تجريبية · أقساط وحسابات المعرض | أوتو زد</title>'),
    ('<div class="t2">الزيات موتورز · ديرب نجم · العاشر من رمضان</div>',
     '<div class="t2">الزيات موتورز · ديرب نجم · العاشر من رمضان · نسخة تجريبية</div>'),
    ('هيتحفظ على السيرفر، وكل موظفين الفرع هيشوفوه.',
     'هيتحفظ على المتصفح ده بس — دي نسخة تجريبية.'),
]


def build(src_text, block_text):
    s = src_text
    for old, new in REPLACEMENTS:
        s = s.replace(old, new, 1)
    s = re.sub(r"const SUPA=\{url:'[^']*',key:'[^']*'\};",
               "const SUPA={url:'https://demo-mode.invalid',key:'demo'};", s, count=1)
    pat = re.compile(r"async function rpc\(fn,args\)\{.*?\n\}", re.S)
    if len(pat.findall(s)) != 1:
        raise SystemExit('rpc() not found exactly once - the app changed, review build_demo.py')
    s = pat.sub("async function rpc(fn,args){return demoRpc(fn,args||{})}", s, count=1)
    if '\nboot();\n' not in s:
        raise SystemExit('boot(); not found - the app changed, review build_demo.py')
    s = s.replace('\nboot();\n', '\n' + block_text + '\ndemoBoot();\n', 1)
    return s


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--src', required=True, help='app html (the real build)')
    ap.add_argument('--out', required=True, help='demo index.html')
    a = ap.parse_args()
    src = io.open(a.src, encoding='utf-8').read()
    block = io.open(os.path.join(HERE, 'demo_patch.js'), encoding='utf-8').read()
    out = build(src, block)
    io.open(a.out, 'w', encoding='utf-8').write(out)
    print('demo written:', a.out, len(out), 'chars')
    if 'supabase.co' in out:
        print('WARNING: a supabase url is still in the output', file=sys.stderr)


if __name__ == '__main__':
    main()
