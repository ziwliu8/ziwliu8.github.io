---
permalink: /
title: ""
excerpt: "Ziwei Liu is a Ph.D. student at City University of Hong Kong studying recommender systems, information retrieval, and large language models."
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

I am a second-year Ph.D. student in the AML Lab at **City University of Hong Kong**, supervised by [Prof. Zhao Xiangyu](https://aml-cityu.github.io/). I earned my bachelor’s degree in Robotics Engineering at Southeast University under the joint supervision of [Prof. Gan Yahui](https://automation.seu.edu.cn/gyh/list.htm) and [Prof. Li Jun](https://automation.seu.edu.cn/lj/list.htm).

My research focuses on recommender systems, information retrieval, and large language models. I have published at AAAI, SIGIR, and KDD. My work has received <a href="{{ site.author.googlescholar | escape }}"><span id="total_cit" aria-live="polite">{{ site.data.scholar.citedby }}</span> citations on Google Scholar</a> as of <time id="citation-date" datetime="{{ site.data.scholar.updated }}">{{ site.data.scholar.updated | slice: 0, 10 }}</time>.

<h1 id="-news">News <small>Scroll for earlier updates ↓</small></h1>
<div class="news-scroll-shell">
  <div class="news-list" role="region" aria-label="Latest news; scroll for earlier updates" tabindex="0">
    <ul>
      {% for item in site.data.profile.news %}
      <li><time datetime="{{ item.date }}">{{ item.display_date }}</time><span>{{ item.text_html }}</span></li>
      {% endfor %}
    </ul>
  </div>
</div>

<h1 id="publications">First and Co-first Author Publications <small>* Equal contribution</small></h1>

<div class="publication-list">
  {% for publication in site.data.profile.publications %}
  <article class="publication-card">
    <figure class="publication-figure">
      <a href="{{ publication.image }}" aria-label="Enlarge {{ publication.image_alt | escape }}">
        <img src="{{ publication.image }}" alt="{{ publication.image_alt | escape }}" width="{{ publication.image_width }}" height="{{ publication.image_height }}" loading="lazy">
      </a>
      <figcaption>{{ publication.caption }}</figcaption>
    </figure>
    <div class="publication-content">
      <h3 class="publication-title">{{ publication.title }}</h3>
      <p class="publication-authors">{% for publication_author in publication.authors %}{% if publication_author.me %}<strong>{% endif %}{{ publication_author.name }}{% if publication_author.equal %}<sup>*</sup>{% endif %}{% if publication_author.me %}</strong>{% endif %}{% unless forloop.last %}, {% endunless %}{% endfor %}</p>
      <p class="publication-venue">{{ publication.venue_html }}</p>
      <div class="publication-links">
        <a href="{{ publication.paper_url }}" target="_blank" rel="noopener"><i class="fas fa-file-alt" aria-hidden="true"></i> Paper</a>
        {% if publication.code_url %}
        <a href="{{ publication.code_url }}" target="_blank" rel="noopener"><i class="fab fa-github" aria-hidden="true"></i> Code</a>
        {% elsif publication.code_pending %}
        <span class="publication-link-disabled" title="Code will be released publicly">Code coming soon</span>
        {% endif %}
      </div>
      <p class="publication-tldr"><strong>TL;DR:</strong> {{ publication.tldr }}</p>
    </div>
  </article>
  {% endfor %}
</div>

<h1 id="-tutorials">Tutorials</h1>
<ul class="dated-list">
  {% for tutorial in site.data.profile.tutorials %}
  <li><span>{{ tutorial.date }}</span><div><strong>{{ tutorial.venue }}</strong> · <a href="{{ tutorial.url }}">{{ tutorial.title }}</a></div></li>
  {% endfor %}
</ul>

<h1 id="-honors-and-awards">Honors and Awards</h1>
<ul class="dated-list">
  {% for honor in site.data.profile.honors %}
  <li><span>{{ honor.date }}</span><div>{{ honor.title }}</div></li>
  {% endfor %}
</ul>

<h1 id="service">Service</h1>
<div class="compact-section service-grid">
  {% for service_group in site.data.profile.service %}
  <div>
    <h3>{{ service_group.category }}</h3>
    <ul>
      {% for item in service_group.items %}
      <li>{{ item }}</li>
      {% endfor %}
    </ul>
  </div>
  {% endfor %}
</div>

<h1 id="-education">Education</h1>
<ul class="dated-list dated-list--periods">
  {% for education in site.data.profile.education %}
  <li><span>{{ education.date | replace: ' - ', ' – ' }}</span><div><strong>{{ education.degree }}</strong>, {{ education.institution }}</div></li>
  {% endfor %}
</ul>

<h1 id="-experience">Experience</h1>
<ul class="dated-list dated-list--periods">
  {% for experience in site.data.profile.experience %}
  <li><span>{{ experience.date | replace: ' - ', ' – ' | replace: 'Now', 'Present' }}</span><div><strong>{{ experience.role }}</strong>, {{ experience.institution }}</div></li>
  {% endfor %}
</ul>
