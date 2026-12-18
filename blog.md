---
layout: page
title: Writing
permalink: /blog/
summary: Notes on engineering work and the history of this portfolio.
---
<p>The April 2026 kickoff below records the original SDET-focused direction. The portfolio now also covers backend tools and Linux systems work.</p>
{% if site.posts.size > 0 %}
<ul class="post-list">
{% for post in site.posts %}
<li><time datetime="{{ post.date | date: '%Y-%m-%d' }}">{{ post.date | date: '%B %-d, %Y' }}</time><h2><a href="{{ post.url | relative_url }}">{{ post.title }}</a></h2><p>{{ post.summary }}</p></li>
{% endfor %}
</ul>
{% else %}
<p>No published notes yet.</p>
{% endif %}
