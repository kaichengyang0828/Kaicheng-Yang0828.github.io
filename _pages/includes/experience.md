<ul class="timeline-list">
  {% for exp in site.data.experience %}
    <li class="timeline-item">
      <div class="timeline-badge" aria-hidden="true">{{ exp.organization | slice: 0, 2 | upcase }}</div>
      <div class="timeline-main">
        <div class="timeline-top">
          <strong class="timeline-org">{{ exp.organization }}</strong>
          <span class="timeline-period">{{ exp.period }}</span>
        </div>
        <p class="timeline-sub">{{ exp.role }}{% if exp.location %} · {{ exp.location }}{% endif %}</p>
      </div>
    </li>
  {% endfor %}
</ul>
