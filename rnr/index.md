---
layout: page
title: "Off the Bench"
permalink: /rnr/
description: "Cycling rides, what I'm reading, playlists, and trail spots on and around Bengaluru"
---

<div class="page-header">
  <div>
    <h1 class="page-title">Off the Bench</h1>
    <p class="page-subtitle">
      Cycling logs, what I'm reading, ride stories, playlists, and trail spots around Bengaluru.
    </p>
  </div>
</div>

<!-- 1. TOP SIDE-BY-SIDE: Strava Activity + What I'm Reading (Goodreads Bookshelf + Kindle Clippings) -->
<section class="section">
  <div class="grid-2">
    <!-- Left: Strava Direct Embed -->
    <div class="card bench-top-card">
      <div>
        <div class="section-head" style="margin-bottom:0.75rem;">
          <h2 class="section-title">Strava Activity</h2>
          <a class="section-link" href="https://www.strava.com/athletes/104899288" target="_blank" rel="noopener">Follow ↗</a>
        </div>
        <div class="strava-frame-wrap">
          <iframe height="365" width="300" style="max-width:100%;border:0;" scrolling="no" src="https://www.strava.com/athletes/104899288/latest-rides/655329da713b4a545dbc127e4026a33a281360df" loading="lazy" title="Strava Latest Rides"></iframe>
        </div>
      </div>
      <a class="btn btn-strava" href="https://www.strava.com/athletes/104899288" target="_blank" rel="noopener">
        Follow on Strava ↗
      </a>
    </div>

    <!-- Right: What I'm Reading (Goodreads Bookshelf Embed + Kindle Clippings below) -->
    <div class="card bench-top-card">
      <div>
        <div class="section-head" style="margin-bottom:0.75rem;">
          <h2 class="section-title">What I'm Reading</h2>
          <a class="section-link" href="https://www.goodreads.com/{{ site.goodreads_handle | default: 'ngu25' }}" target="_blank" rel="noopener">Goodreads ↗</a>
        </div>
        <div class="goodreads-frame-wrap">
          <iframe sandbox="allow-scripts allow-same-origin allow-popups" src="https://goodreads.com/widgets/user_update_widget?height=400&num_updates=3&user={{ site.goodreads_user_id | default: '159512865' }}&width=250" width="250" height="330" frameborder="0" loading="lazy" title="Goodreads Updates"></iframe>
          <div class="goodreads-footer">
            <a href="https://www.goodreads.com/{{ site.goodreads_handle | default: 'ngu25' }}" target="_blank" rel="noopener">
              <img alt="Goodreads: Book reviews, recommendations, and discussion" src="https://s.gr-assets.com/images/layout/goodreads_logo_140.png" loading="lazy" />
            </a>
          </div>
        </div>
      </div>

      <a class="kindle-bar" href="{{ '/my-kindle-clippings-blog4/' | relative_url }}">
        <div>
          <div style="font-weight:600;">Kindle Clippings &amp; Highlights</div>
          <div class="muted" style="font-size:0.75rem;">Notes &amp; passages from books read on Kindle</div>
        </div>
        <span class="accent-text" style="font-weight:500;flex-shrink:0;">Read →</span>
      </a>
    </div>
  </div>
</section>

<!-- 2. RIDE STORIES (Auto-linked chronologically from posts tagged rides / cycling / trip_with_me) -->
<section class="section">
  <div class="section-head">
    <h2 class="section-title">Ride Stories</h2>
    <a class="section-link" href="{{ '/blog/' | relative_url }}">All Blogs →</a>
  </div>

  {% assign all_posts = site.posts | where_exp: "p", "p.hidden != true" | sort: "date" | reverse %}
  <div class="row-list">
    {% for post in all_posts %}
      {% assign ptags = post.tags | join: "," | downcase %}
      {% if ptags contains "rides" or ptags contains "cycling" or ptags contains "trip_with_me" %}
        <a class="card card-interactive row-card" href="{{ post.url | relative_url }}">
          {% if post.image and post.image != "" %}
            <div class="row-thumb">
              <img src="{{ post.image | relative_url }}" alt="{{ post.title }}" loading="lazy" />
            </div>
          {% endif %}
          <div class="row-content">
            <div class="row-top">
              <h3 class="row-title">{{ post.title }}</h3>
              <span class="row-meta">
                <time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: "%b %Y" }}</time>
                <span class="project-ext">Read →</span>
              </span>
            </div>
            {% if post.description and post.description != "" %}
              <p class="row-summary">{{ post.description }}</p>
            {% endif %}
          </div>
        </a>
      {% endif %}
    {% endfor %}
  </div>
</section>

<!-- 3. CYCLING STUFF PLAYLIST (Direct Embedded YouTube Playlist) -->
<section class="section">
  <div class="section-head">
    <h2 class="section-title">Cycling Stuff Playlist</h2>
    <a class="section-link" href="https://www.youtube.com/playlist?list=PL54IX_-0LCb3IemoCCmLNXAbLH6DEPiba" target="_blank" rel="noopener">Open on YouTube ↗</a>
  </div>
  <div class="video-wrapper">
    <iframe width="560" height="315" src="https://www.youtube.com/embed/videoseries?list=PL54IX_-0LCb3IemoCCmLNXAbLH6DEPiba" title="Cycling Stuff Playlist" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe>
  </div>
</section>

<!-- 4. BENGALURU CYCLING SPOTS DROPDOWNS (All original map embeds preserved, lazy-loaded) -->
<section class="section">
  <div class="section-head">
    <h2 class="section-title">Cycling Spots — On and Around Bengaluru</h2>
  </div>

  <details class="card spot-details">
    <summary>North Bengaluru (Avalahalli, Hesaraghatta, Akkayamma Betta, KIA)</summary>

    <h4>Avalahalli Forest</h4>
    <div class="video-wrapper">
      <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3885.502838144117!2d77.54431351463874!3d13.13065099075162!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae221116b04d8d%3A0x3a29a2e82bce1851!2sAvalahalli%20Forest!5e0!3m2!1sen!2sin!4v1675601957708!5m2!1sen!2sin" allowfullscreen loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Avalahalli Forest Map"></iframe>
    </div>

    <h4>Hesaraghatta Lake</h4>
    <div class="video-wrapper">
      <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15540.786141169461!2d77.48124522487568!3d13.149999651822995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae215c35c0bb8b%3A0xbb56a3cb26c0ec31!2sHesaraghatta%20Lake!5e0!3m2!1sen!2sin!4v1675602140855!5m2!1sen!2sin" allowfullscreen loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Hesaraghatta Lake Map"></iframe>
    </div>

    <h4>Akkayamma Betta</h4>
    <div class="video-wrapper">
      <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d113481.10691491331!2d77.58488006342249!3d13.134466848731295!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1ea45390ff17%3A0xa7bf5c52203d818f!2sAkkayamma%20Betta!5e0!3m2!1sen!2sin!4v1675602375601!5m2!1sen!2sin" allowfullscreen loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Akkayamma Betta Map"></iframe>
    </div>

    <h4>KIA Bengaluru</h4>
    <div class="video-wrapper">
      <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241243.429871734!2d77.47028879040857!3d13.131666079074742!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1d1d37d73c1b%3A0x7eff10516b2ed660!2sKIA%20T1!5e0!3m2!1sen!2sin!4v1675602434621!5m2!1sen!2sin" allowfullscreen loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="KIA Bengaluru Map"></iframe>
    </div>
  </details>

  <details class="card spot-details">
    <summary>East Bengaluru (Saptamatha Temple / Hoskote)</summary>

    <h4>Saptamatha Temple</h4>
    <div class="video-wrapper">
      <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d15547.003611996908!2d77.8335789!3d13.0515214!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae0f4b83f6657d%3A0xd64ee9d91926c78b!2sSaptamatha%20Temple!5e0!3m2!1sen!2sin!4v1677124225025!5m2!1sen!2sin" allowfullscreen loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Saptamatha Temple Map"></iframe>
    </div>
  </details>

  <details class="card spot-details">
    <summary>West Bengaluru</summary>
    <p class="muted" style="margin:0.65rem 0 0;font-size:0.8125rem;">TBA — open to trail suggestions!</p>
  </details>

  <details class="card spot-details">
    <summary>South Bengaluru (TK Falls, BTM Lake, Bannerghatta — Champakadhama Gudda)</summary>

    <h4>TK Falls</h4>
    <div class="video-wrapper">
      <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3890.5749417353722!2d77.53648781463511!3d12.806079690964625!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae4195540eced7%3A0x7602a1b254af7a0f!2sThottikallu%20Falls!5e0!3m2!1sen!2sin!4v1675602488832!5m2!1sen!2sin" allowfullscreen loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="TK Falls Map"></iframe>
    </div>

    <h4>BTM Lake</h4>
    <div class="video-wrapper">
      <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d259245.36592572715!2d77.53642122255525!3d12.921451656809028!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae152a2bf0bf2b%3A0x97e9eb792d8502d0!2sBTM%20lake!5e0!3m2!1sen!2sin!4v1675602530477!5m2!1sen!2sin" allowfullscreen loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="BTM Lake Map"></iframe>
    </div>

    <h4>Bannerghatta — Champakadhama Gudda</h4>
    <div class="video-wrapper">
      <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3890.456802745326!2d77.57268391463518!3d12.813731490959581!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae6be0baaab8a5%3A0x9f9b2abdc4499f72!2sChampakadhama%20Gudda%20Bannerughatta!5e0!3m2!1sen!2sin!4v1675603349251!5m2!1sen!2sin" allowfullscreen loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Bannerghatta Map"></iframe>
    </div>
  </details>
</section>
