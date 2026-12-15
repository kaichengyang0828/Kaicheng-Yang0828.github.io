<div class="news-groups" id="news-groups">
  {% assign news_years = "" | split: "" %}
  {% for item in site.data.news %}
    {% assign y = item.date | split: "." | first %}
    {% unless news_years contains y %}
      {% assign news_years = news_years | push: y %}
    {% endunless %}
  {% endfor %}

  {% for year in news_years %}
    <div class="news-year-group{% if forloop.index > 2 %} news-year-group--extra{% endif %}" data-news-year="{{ year }}">
      <div class="news-year-label">{{ year }}</div>
      <ul class="news-year-items">
        {% for item in site.data.news %}
          {% assign item_year = item.date | split: "." | first %}
          {% if item_year == year %}
            <li class="news-row">
              <div class="news-text">{{ item.content | markdownify }}</div>
              <time class="news-date" datetime="{{ item.date | replace: '.', '-' }}">{{ item.date }}</time>
            </li>
          {% endif %}
        {% endfor %}
      </ul>
    </div>
  {% endfor %}
</div>

{% if news_years.size > 2 %}
  <div class="news-footer">
    <button type="button" class="ghost-btn" id="news-toggle" aria-expanded="false">
      Show earlier news ({{ site.data.news.size }} total)
    </button>
  </div>
{% endif %}
