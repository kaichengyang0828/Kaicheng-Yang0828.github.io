<ul class="timeline-list">
  {% for edu in site.data.education %}
    <li class="timeline-item">
      <div class="timeline-badge timeline-badge--edu" aria-hidden="true">{{ edu.institution | slice: 0, 2 | upcase }}</div>
      <div class="timeline-main">
        <div class="timeline-top">
          <strong class="timeline-org">{{ edu.institution }}</strong>
          <span class="timeline-period">{{ edu.period }}</span>
        </div>
        <p class="timeline-sub">{{ edu.degree }}{% if edu.details %} · {{ edu.details }}{% endif %}</p>
      </div>
    </li>
  {% endfor %}
</ul>
