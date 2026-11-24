# <i class="fas fa-newspaper section-icon"></i> News

{% capture news_items %}

- *2026-10:* I presented “Beyond Audiovisual Fit” at the HK Quant Marketing Brown Bag.
- *2026-06:* I presented “When AI Plays Along or Plays Against” at the ISMS Marketing Science Conference.
- *2026-06:* “Unpacking the Incentive Conditions of Referral Programs” was presented at the EMAC Annual Conference by my coauthor.
- *2026-06:* “Unpacking the Incentive Conditions of Referral Programs” was presented at the ISMS Marketing Science Conference by my coauthor.
- *2025:* “Unpacking the Incentive Conditions of Referral Programs” was presented at the HKU Virtual Brown Bag by my coauthor.
  {% endcapture %}

<div class="news-wrapper">
  <div class="news-content" id="newsContent">
    {{ news_items | markdownify }}
  </div>
  <div class="news-toggle-container">
    <button class="seg-toggle-btn" id="newsToggleBtn">
      <span>Show More</span>
      <i class="fas fa-chevron-down news-toggle-icon"></i>
    </button>
  </div>
</div>
