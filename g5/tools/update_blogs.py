#!/usr/bin/env python3
"""Lấy 3 bài Insight mới nhất từ Sanity (project vns1pmqd, dataset public) và ghi ra g5/blogs.json.
Chạy lại script này rồi commit để cập nhật section Blog trên preview:
    python3 g5/tools/update_blogs.py
"""
import json, os, urllib.parse, urllib.request
Q = ('*[_type=="insight"]|order(featured desc, publishedAt desc)[0...3]{'
     'titleVi,titleEn,excerptVi,excerptEn,category,publishedAt,'
     '"slug":coalesce(slugEn.current,slugVi.current,slug.current),'
     '"img":coalesce(coverImageVi.asset->url,coverImage.asset->url,coverImageEn.asset->url)}')
url = 'https://vns1pmqd.apicdn.sanity.io/v2026-08-03/data/query/production?' + urllib.parse.urlencode({'query': Q})
with urllib.request.urlopen(url, timeout=20) as r:
    posts = json.load(r)['result']
out = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'blogs.json')
with open(out, 'w', encoding='utf-8') as f:
    json.dump(posts, f, ensure_ascii=False, indent=1)
print('wrote', len(posts), 'posts to', out)
