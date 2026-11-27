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
