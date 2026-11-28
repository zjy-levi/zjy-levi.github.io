---
permalink: /blogs/
title: Blogs
author_profile: true
---

# Blogs

{% assign blog_posts = site.blogs | where: "lang", "en" | sort: "date" | reverse %}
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
<p>Posts will appear here.</p>
{% endif %}

## Paper Reading Database

<div class="notion-database-embed">
  <iframe
    src="https://decisive-cocoa-295.notion.site/28c8d3e069f481de9e34ddfbb4d42603?v=28c8d3e069f4814d8bfb000c0f11195e"
    title="Paper Read Zotero database"
    loading="lazy"
    allowfullscreen>
  </iframe>
</div>
