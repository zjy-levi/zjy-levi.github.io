---
permalink: /zh/blogs/
title: 博客
lang: zh
translation_key: blogs
nav_key: blogs
author_profile: true
---

# 博客

这些是关于计算社会科学与营销科学近期工作的读书笔记。按顺序读，这组文章围绕同一个问题展开：预测正在变得便宜——那么这给我们带来了什么，掩盖了什么，以及一个关于人类行为的研究模型还需要学会什么？

{% assign blog_posts = site.blogs | where: "lang", "zh" | sort: "date" %}
{% if blog_posts.size > 0 %}
<ul class="blog-list">
{% for post in blog_posts %}
  <li>
    <a href="{{ post.url | relative_url }}" target="_self">{{ post.title | escape }}</a>
    <time datetime="{{ post.date | date: '%Y-%m-%d' }}">{{ post.date | date: "%Y-%m-%d" }}</time>
  </li>
{% endfor %}
</ul>
{% else %}
<p>文章将陆续发布。</p>
{% endif %}

## 论文阅读数据库

<div class="notion-database-embed">
  <iframe
    src="https://decisive-cocoa-295.notion.site/28c8d3e069f481de9e34ddfbb4d42603?v=28c8d3e069f4814d8bfb000c0f11195e"
    title="Paper Read Zotero 论文数据库"
    loading="lazy"
    allowfullscreen>
  </iframe>
</div>
