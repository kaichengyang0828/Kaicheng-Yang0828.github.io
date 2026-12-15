<div class="card-header pub-header">
  <div>
    <h2 id="publications-heading" class="card-title">Selected Publications</h2>
    <span class="card-subtitle">* Equal contribution · † Corresponding author</span>
  </div>
  <div class="pub-controls">
    {% assign featured_count = site.data.publications | where_exp: "p", "p.featured_order" | size %}
    <div class="pub-tabs" role="tablist" aria-label="Filter publications">
      <button type="button" class="pub-tab is-active" role="tab" aria-selected="true" data-pub-filter="selected">Selected ({{ featured_count }})</button>
      <button type="button" class="pub-tab" role="tab" aria-selected="false" data-pub-filter="all">All ({{ site.data.publications.size }})</button>
      <button type="button" class="pub-tab" role="tab" aria-selected="false" data-pub-filter="highlight">Oral &amp; Highlight</button>
    </div>
    <a class="scholar-link" href="{{ site.author.googlescholar | escape }}" target="_blank" rel="noopener">Google Scholar ↗</a>
  </div>
</div>

<div class="pub-list" id="pub-list">
  {% for paper in site.data.publications %}
    {% assign is_featured = false %}
    {% if paper.featured_order %}{% assign is_featured = true %}{% endif %}
    {% assign is_highlight = false %}
    {% if paper.contribution contains "Oral" or paper.contribution contains "Highlight" %}{% assign is_highlight = true %}{% endif %}
    <article class="pub-item{% unless is_featured %} is-hidden{% endunless %}"
             data-featured="{{ is_featured }}"
             data-highlight="{{ is_highlight }}"
             data-year="{{ paper.year }}">
      <div class="pub-thumb-wrap">
        <button type="button"
                class="pub-thumb-btn"
                data-lightbox-src="{{ paper.image | relative_url }}"
                data-lightbox-caption="{{ paper.title | escape }} ({{ paper.venue }} {{ paper.year }})"
                aria-label="Zoom figure for {{ paper.short_title | default: paper.title | escape }}">
          <img src="{{ paper.image | relative_url }}" alt="{{ paper.short_title | default: paper.title | escape }} overview" loading="lazy" decoding="async">
          <span class="pub-thumb-zoom" aria-hidden="true">⤢</span>
        </button>
      </div>

      <div class="pub-details">
        <h3 class="pub-title">
          <a href="{{ paper.links.first.url | escape }}" target="_blank" rel="noopener">{{ paper.title }}</a>
        </h3>
        <div class="pub-authors">{{ paper.authors | markdownify }}</div>
        <div class="pub-meta">
          <span class="venue-badge">{{ paper.venue }} {{ paper.year }}</span>
          {% if paper.contribution %}
            {% if paper.contribution contains "Oral" or paper.contribution contains "Highlight" %}
              <span class="contrib-badge contrib-badge--highlight">{{ paper.contribution }}</span>
            {% else %}
              <span class="contrib-badge">{{ paper.contribution }}</span>
            {% endif %}
          {% endif %}
        </div>
        <div class="pub-links">
          {% for resource in paper.links %}
            <a class="pub-link-pill" href="{{ resource.url | escape }}" target="_blank" rel="noopener">[{{ resource.label }}]</a>
          {% endfor %}
        </div>
      </div>
    </article>
  {% endfor %}
</div>
