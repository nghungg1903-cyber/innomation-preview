#!/usr/bin/env python3
"""Lấy bài Insight từ Sanity (project vns1pmqd, dataset public) và ghi ra:
  - g5/blogs.json   : 3 bài mới nhất cho section Blog trên trang chủ
  - g5/insight.json : toàn bộ bài Kiến thức + Tin tức cho trang Blog và Tài nguyên
Bài loại "story" không đưa vào: câu chuyện khách hàng trên preview chỉ nêu ngành, không nêu tên.
Chạy lại script này rồi commit để cập nhật preview:
    python3 g5/tools/update_blogs.py
"""
import json, os, urllib.parse, urllib.request

F = ('{titleVi,titleEn,excerptVi,excerptEn,category,publishedAt,'
     '"slug":coalesce(slugEn.current,slugVi.current,slug.current),'
     '"img":coalesce(coverImageVi.asset->url,coverImage.asset->url,coverImageEn.asset->url)}')
BASE = 'https://vns1pmqd.apicdn.sanity.io/v2026-08-03/data/query/production?'
DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def q(query):
    with urllib.request.urlopen(BASE + urllib.parse.urlencode({'query': query}), timeout=20) as r:
        return json.load(r)['result']


def write(name, posts):
    with open(os.path.join(DIR, name), 'w', encoding='utf-8') as f:
        json.dump(posts, f, ensure_ascii=False, indent=1)
    print('wrote', len(posts), 'posts to', name)


write('blogs.json', q('*[_type=="insight"]|order(featured desc, publishedAt desc)[0...3]' + F))
write('insight.json', q('*[_type=="insight" && category in ["resources","news"]]|order(featured desc, publishedAt desc)' + F))
