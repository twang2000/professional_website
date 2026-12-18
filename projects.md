---
layout: page
title: Projects
permalink: /projects/
summary: Backend tools, Linux systems automation, and distributed systems—with the contribution boundaries behind each.
---
<section class="case-study" id="dpdk-wizard">
<h2>DPDK Wizard</h2>
<p class="role-meta">GateSpeed · Primary developer · C# / .NET / Avalonia / Python / Go</p>
<h3>The problem</h3>
<p>Preparing a Linux host for DPDK involves hardware discovery, NUMA planning, hugepages, and driver binding. A configuration mistake can interrupt the management interface or leave a host difficult to recover.</p>
<h3>What I built</h3>
<p>An Avalonia desktop application with .NET orchestration, a privileged Python helper for host changes, and a Go audit service. The workflow discovers the host, builds a plan, checks that approved plan before privileged changes, and records operations.</p>
<p>Fleet orchestration includes SSH host-key enrollment, jump-host access, rollout waves, reboot checks, and smoke-test gates. Release handling includes Ed25519/SHA-256 verification and failed-activation rollback.</p>
<h3>Validation and scope</h3>
<p>Built a six-node KVM/libvirt validation lab, authored 30+ scenarios, and documented 30+ defects. These describe lab engineering work; production adoption and performance improvements are not claimed.</p>
</section>

<section class="case-study" id="traffic-generator">
<h2>Traffic Generator</h2>
<p class="role-meta">cPacket · Developer · Python / Flask / SQLite / Gunicorn / JavaScript</p>
<h3>The problem</h3>
<p>QA engineers manually configured IXIA and used fragile SSH-based traffic setup and routing steps. The repeated setup was a useful candidate for a shared interface.</p>
<h3>What I built</h3>
<p>A Flask web workflow for selecting traffic inputs and ports, controlling traffic-generation processes, and coordinating host commands. Approximately 15 QA engineers used the tool.</p>
<p>This was one of three internal applications I built. The others generated Jira/Xray reports through GraphQL, JQL, and pandas, and monitored lab-machine availability through ICMP polling.</p>
</section>

<section class="case-study" id="distributed-file-sharing">
<h2>Distributed file sharing</h2>
<p class="role-meta">Santa Clara University · Three-person team · Python / aioquic / Docker</p>
<h3>The system</h3>
<p>A distributed file-sharing project with Chord-style routing, QUIC/TLS transport, replication, anti-entropy repair, and crash handling.</p>
<h3>My contribution</h3>
<p>I owned QA, networking, Docker, and scripts, with planning and design shared across the team. Validation covered multi-node transfers, joins, departures, and crash recovery, with checks of retrieved file contents.</p>
<p>The project demonstrates distributed-systems implementation and failure testing. Its small local benchmark is not evidence of a general throughput improvement.</p>
</section>

<section class="case-study" id="groundhog">
<h2>Groundhog</h2>
<p class="role-meta">Company competition prototype · AWS / RabbitMQ / Python</p>
<p>An on-demand traffic-generation prototype for network validation. AWS infrastructure and RabbitMQ separate task orchestration from execution across traffic scenarios, including load-balancer and inline-path testing.</p>
<p>The prototype placed third among more than twenty teams in a company-wide competition.</p>
</section>

<section class="case-study" id="cskynet">
<h2>cSkynet</h2>
<p class="role-meta">Cloud regression prototype · Terraform / GitHub Actions / AWS / Azure</p>
<p>A workflow to provision cloud instances and execute regression tests, bringing infrastructure setup and test execution into one repeatable process.</p>
</section>

<section class="case-study" id="harbor-seal">
<h2>A small browser experiment</h2>
<p>The harbor seal on the home page is an original procedural Three.js model: rounded geometry, surface spots, curved whiskers, lighting, a blink cycle, pointer tracking, and a waving flipper. Drag or use the arrow keys to turn it; say hello to trigger a wave.</p>
<p>The model uses local assets, pauses when offscreen, and respects reduced-motion preferences. It is a playful coding study alongside the systems work.</p>
<p><a href="{{ '/' | relative_url }}">Meet the seal</a></p>
</section>
