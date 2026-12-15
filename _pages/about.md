---
layout: research-home
permalink: /
title: ""
excerpt: ""
author_profile: false
redirect_from:
  - /about/
  - /about.html
---

{% include_relative includes/intro.md %}

<section id="background" class="card overview-card reveal" aria-label="Background and Academic Profile">
  <div class="overview-grid">
    <div class="overview-col">
      <div class="overview-block" id="experience">
        <h2 class="block-title">Experience</h2>
        {% include_relative includes/experience.md %}
      </div>
      <div class="overview-block" id="education">
        <h2 class="block-title">Education</h2>
        {% include_relative includes/education.md %}
      </div>
    </div>

    <div class="overview-col">
      <div class="overview-block" id="honors">
        <h2 class="block-title">Honors &amp; Awards</h2>
        <ul class="honors-list">
          <li>
            <span class="honor-name">1st Place, SkatingVerse Challenge (18th IEEE FG Workshop)</span>
            <span class="honor-year">2024</span>
          </li>
          <li>
            <span class="honor-name">Co-winner, OpenFAD Challenge (ICCV 2023 Workshop)</span>
            <span class="honor-year">2023</span>
          </li>
          <li>
            <span class="honor-name">Top 1% (11/1022), Google Universal Image Embedding Challenge (ECCV 2022)</span>
            <span class="honor-year">2022</span>
          </li>
        </ul>
      </div>

      <div class="overview-block" id="service">
        <h2 class="block-title">Academic Service</h2>
        {% include_relative includes/service.md %}
      </div>
    </div>
  </div>
</section>

<section id="news" class="card news-card reveal" aria-labelledby="news-heading">
  <div class="card-header">
    <h2 id="news-heading" class="card-title">News</h2>
    <span class="card-subtitle">Recent updates &amp; milestones</span>
  </div>
  {% include_relative includes/news.md %}
</section>

<section id="publications" class="card pub-card reveal" aria-labelledby="publications-heading">
  {% include_relative includes/pub.md %}
</section>
