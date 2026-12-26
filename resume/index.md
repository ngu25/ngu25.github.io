---
layout: page
title: Resume
permalink: /resume/
---

<div class="page-header">
  <div>
    <h1 class="page-title">Resume</h1>
    <p class="page-subtitle">Navadeep Ganesh · Electronics Engineer (4+ Years)</p>
  </div>
  <button type="button" class="btn btn-primary" data-open-pdf-request>Request PDF</button>
</div>

<!-- Two-Column Layout: Skills & Tools (Left) + Parametric Experience (Right) -->
<section class="section">
  <div class="resume-grid">
    <!-- Left Sidebar: Skills & Tools + Education -->
    <aside>
      <h2 class="section-title" style="margin-bottom:0.85rem;">Skills &amp; Tools</h2>
      <div class="card skills-card">
        {% for group in site.data.resume.skills %}
          <div class="skill-group">
            <div class="skill-group-title {% if group.accent == 'accent' %}accent-text{% elsif group.accent == 'led' %}led-text{% endif %}">
              {{ group.group }}
            </div>
            <div class="tag-row" style="margin-top:0;">
              {% for item in group.items %}
                <span class="tag">{{ item }}</span>
              {% endfor %}
            </div>
          </div>
        {% endfor %}
      </div>

      <div class="card edu-card">
        <div class="skill-group-title warm-text">Education</div>
        <div style="font-weight:600;">{{ site.data.resume.education.degree }}</div>
        <div class="muted" style="margin-top:0.2rem;">{{ site.data.resume.education.school }}</div>
        <div class="muted" style="margin-top:0.15rem;">{{ site.data.resume.education.period }} · Grade: {{ site.data.resume.education.grade }}</div>
      </div>
    </aside>

    <!-- Right Main Column: Parametric Experience Summary (Full bullets reserved for PDF) -->
    <div>
      <div style="display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:0.5rem;margin-bottom:0.85rem;">
        <h2 class="section-title">Professional Experience</h2>
        <span class="muted" style="font-size:0.75rem;">Key parameters · Full details in PDF</span>
      </div>

      {% for exp in site.data.resume.experience %}
        <article class="card param-card">
          <div class="timeline-header">
            <h3 class="timeline-role">{{ exp.role }} · <span class="timeline-company">{{ exp.company }}</span></h3>
            <span class="timeline-year">{{ exp.period }}</span>
          </div>
          <div class="param-grid">
            {% for pm in exp.params %}
              <div class="param-box">
                <div class="param-label">{{ pm.label }}</div>
                <div class="param-val">{{ pm.value }}</div>
              </div>
            {% endfor %}
          </div>
        </article>
      {% endfor %}
    </div>
  </div>
</section>

<!-- Publications & Recognitions -->
<section class="section">
  <div class="section-head">
    <h2 class="section-title">Publications &amp; Recognitions</h2>
  </div>
  <div class="grid-2">
    <div class="card pub-card">
      <div style="font-weight:600;margin-bottom:0.65rem;">IEEE Publications</div>
      {% for pub in site.data.resume.publications %}
        <div class="pub-item">
          <div style="font-weight:500;">{{ pub.title }}</div>
          <div class="muted" style="margin-top:0.2rem;">
            {{ pub.venue }} · <a href="{{ pub.url }}" target="_blank" rel="noopener">DOI ↗</a>
          </div>
        </div>
      {% endfor %}
    </div>

    <div class="card pub-card">
      <div style="font-weight:600;margin-bottom:0.4rem;">Awards &amp; Community</div>
      <ul class="award-list">
        {% for rec in site.data.resume.recognitions %}
          <li><strong>{{ rec.title }}</strong>, {{ rec.org }}</li>
        {% endfor %}
      </ul>
    </div>
  </div>
</section>
