<div class="service-rows">
  <div class="service-row">
    <span class="service-label">Journal Reviewer</span>
    <div class="service-venues">
      {% for journal in site.data.service.journals %}
        <abbr class="venue-chip" title="{{ journal.full_name | escape }}">{{ journal.name }}</abbr>
      {% endfor %}
    </div>
  </div>
  <div class="service-row">
    <span class="service-label">Conference Reviewer</span>
    <div class="service-venues">
      {% for conference in site.data.service.conferences %}
        <abbr class="venue-chip" title="{{ conference.full_name | escape }}">{{ conference.name }}</abbr>
      {% endfor %}
    </div>
  </div>
</div>
