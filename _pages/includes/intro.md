<section id="about-me" class="card profile-card reveal" aria-labelledby="profile-name">
  <div class="profile-body">
    <div class="profile-info">
      <div class="profile-heading">
        <h1 id="profile-name">
          {{ site.author.name }}
          <span class="profile-cn" lang="zh-Hans">(杨铠成)</span>
        </h1>
        <p class="profile-role">{{ site.author.job_title }} · {{ site.author.employer }} · {{ site.author.location }}</p>
      </div>

      <div class="profile-bio">
        <p>
          I am currently an Algorithm Researcher at <strong>XingChen AGI Lab</strong>, focusing on
          <strong>Multimodal Pretraining</strong>, <strong>Multimodal Representation Learning</strong>,
          <strong>Agentic Reinforcement Learning</strong>, and <strong>Large-Scale Dataset Construction</strong>.
        </p>
        <p>
          I received my M.S. in Computer Science from <strong>Hebei University of Science and Technology</strong> in 2021,
          and was a Visiting Postgraduate Student at <strong>Tsinghua University</strong> (2019–2021), supervised by Prof. Hua Xu.
          I have published papers at top-tier venues including NeurIPS, ICLR, CVPR, ICCV, ECCV, AAAI, ACL, EMNLP, and ACM MM.
        </p>
        <p class="bio-hiring">
          <strong>🔥 Hiring:</strong> I am continuously looking for self-motivated interns interested in <strong>multimodal pretraining</strong> and <strong>large-scale data construction &amp; curation</strong>. Feel free to reach out via email!
        </p>
      </div>

      <div class="interest-tags" aria-label="Research interests">
        <span class="interest-tag">Multimodal Pretraining</span>
        <span class="interest-tag">Multimodal Representation Learning</span>
        <span class="interest-tag">Agentic RL</span>
        <span class="interest-tag">Large-Scale Datasets</span>
      </div>
    </div>

    <div class="profile-portrait">
      <img src="{{ '/images/ykc.jpeg' | relative_url }}" alt="Portrait of {{ site.author.name }}" width="260" height="260" loading="eager">
    </div>
  </div>

  <div class="profile-links" aria-label="Contact and academic profiles">
    <button type="button" class="profile-link copy-email-btn" data-email="{{ site.author.email }}" title="Click to copy email address">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="2" y="4" width="20" height="16" rx="2"></rect>
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
      </svg>
      <span>{{ site.author.email | replace: '@', '(at)' }}</span>
    </button>

    <a class="profile-link" href="{{ site.author.googlescholar | escape }}" target="_blank" rel="noopener">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
        <path d="M6 12v5c3 3 9 3 12 0v-5"></path>
      </svg>
      <span>Google Scholar</span>
    </a>

    <a class="profile-link" href="https://github.com/{{ site.author.github }}" target="_blank" rel="noopener">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
        <path d="M9 18c-4.51 2-5-2-7-2"></path>
      </svg>
      <span>GitHub</span>
    </a>

    <a class="profile-link" href="{{ '/_pages/includes/citation_map.html' | relative_url }}" target="_blank" rel="noopener">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10"></circle>
        <path d="M2 12h20"></path>
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
      </svg>
      <span>Citation Map</span>
    </a>
  </div>
</section>
