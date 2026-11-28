---
permalink: /zh/blogs/
title: 博客
lang: zh
translation_key: blogs
nav_key: blogs
blog_index: true
author_profile: false
---

<header class="blog-home-hero">
  <p class="blog-home-eyebrow">研究札记 · 计算社会科学 × 营销科学</p>
  <h1>博客</h1>
  <p class="blog-home-intro">这里记录我对研究最在意的边界：模型究竟学到了什么、遗漏了谁，以及它的预测能支撑什么判断。</p>
</header>

<section class="blog-database" aria-labelledby="blog-database-title">
  <div class="blog-database__heading">
    <div>
      <p class="blog-home-eyebrow">阅读工作台</p>
      <h2 id="blog-database-title">论文阅读数据库</h2>
    </div>
    <p>论文、方法，以及值得继续追问的问题。</p>
  </div>

<div class="notion-database-embed">
  <iframe
    src="https://decisive-cocoa-295.notion.site/ebd//28c8d3e069f481de9e34ddfbb4d42603?v=28c8d3e069f4814d8bfb000c0f11195e"
    title="Paper Read Zotero 论文数据库"
    width="100%"
    height="800"
    frameborder="0"
    loading="eager"
    allowfullscreen>
  </iframe>
</div>
</section>

<section class="blog-insights" aria-labelledby="blog-insights-title">
  <div class="blog-insights__heading">
    <p class="blog-home-eyebrow">串联这些读书笔记的问题</p>
    <h2 id="blog-insights-title">从阅读中提炼的观点</h2>
  </div>
  <div class="blog-insights__grid">
    <article class="blog-insight">
      <p class="blog-insight__topic">因果推断</p>
      <h3>预测不是干预</h3>
      <p>预测一个人会选择什么，并不能告诉我们降价会如何改变他的选择。因果结论仍需要能支撑比较的研究设计。</p>
    <a class="blog-insight__link" href="{{ '/blogs/zh/causal-foundation-models/' | relative_url }}">阅读札记</a>
    </article>
    <article class="blog-insight">
      <p class="blog-insight__topic">个体差异</p>
      <h3>平均准确，不代表看见了个体</h3>
      <p>总体拟合得好，仍可能抹去稳定的个人差异。数字孪生要值得信任，必须经得起跨问题、跨情境的个体预测检验。</p>
    <a class="blog-insight__link" href="{{ '/blogs/zh/digital-twins-and-distortion/' | relative_url }}">阅读札记</a>
    </article>
    <article class="blog-insight">
      <p class="blog-insight__topic">离散选择</p>
      <h3>一行数据装不下完整选择</h3>
      <p>购买选择同时取决于可选商品和消费者的过往行为。数据如何表示备选集合与个人历史，会影响模型能学到什么。</p>
    <a class="blog-insight__link" href="{{ '/blogs/zh/discrete-choice-foundation-models/' | relative_url }}">阅读札记</a>
    </article>
  </div>
</section>
