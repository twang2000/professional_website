---
layout: page
title: Projects
permalink: /projects/
summary: Systems engineering, internal tools, applied AI, mobile applications, data, and academic projects.
---
<p>Explore <a href="#systems">systems and infrastructure</a>, <a href="#tools">internal tools</a>, <a href="#ai-mobile">AI and mobile apps</a>, <a href="#data-research">data and research</a>, or <a href="#security-scheduling">security and scheduling</a>.</p>
<h2 id="systems">Systems and infrastructure</h2>
<section class="case-study" id="dpdk-wizard">
<h3>DPDK Wizard</h3>
<p class="role-meta">GateSpeed project · C# / .NET / Avalonia / Python / Go · Implementation and testing</p>
<p>A desktop workflow for preparing Ubuntu servers for DPDK. Hardware discovery and readiness checks translate NIC, CPU, memory, and driver requirements into guided setup, configuration, diagnostics, and smoke validation.</p>
<p>Fleet workflows cover host discovery, SSH enrollment, jump-host access, rolling cohorts, reboot checks, and failed-host isolation. Release safeguards include signed bundles, hash verification, upgrades, rollback, and audit logging.</p>
</section>

<section class="case-study" id="validation-lab">
<h3>DPDK load-balancer validation lab</h3>
<p class="role-meta">GateSpeed project · KVM/libvirt / Linux / Windows / DPDK</p>
<p>A reproducible six-node VM and appliance environment with isolated management, WAN, and LAN networks. Automation covers VM lifecycle, virtual NIC topology, management checks, and repeatable setup and teardown.</p>
<p>Authored 30+ scenarios and documented at least 30 defects covering installation, connectivity, service health, packet forwarding, failover, and performance-related behavior. A 25 GbE testbed specification uses TRex and Pktgen-DPDK.</p>
</section>

<section class="case-study" id="fleet-automation">
<h3>Network discovery and fleet automation</h3>
<p class="role-meta">Subsystem of the DPDK platform · Python / Go / Linux / SSH</p>
<p>Designed subnet discovery, host fingerprinting, authenticated eligibility checks, machine inventory, and per-host installation planning.</p>
<p>Rolling cohorts protect management connectivity and isolate host failures, with enrollment, jump-host access, reboot validation, and smoke checks forming the rollout workflow.</p>
</section>

<section class="case-study" id="home-lab">
<h3>High-performance networking home lab</h3>
<p class="role-meta">Personal infrastructure · Dell PowerEdge R640 / Intel XL710 / Linux / DPDK</p>
<p>Assembled and configured a server lab for Linux administration, networking experiments, and remote access. Investigated PCIe/NIC compatibility, IOMMU, hugepages, NUMA locality, and DPDK driver configuration.</p>
<p>Additional Linux appliances support discovery and multi-machine experiments, with SSH, Tailscale, and IPMI for lab access.</p>
</section>

<h2 id="tools">Internal tools and cloud automation</h2>
<section class="case-study" id="traffic-generator">
<h3>Traffic Generator</h3>
<p class="role-meta">cPacket internal tool · Python / Flask / SQLite / Gunicorn / JavaScript</p>
<p>Built a shared web interface and backend for controlling IXIA and tcpreplay traffic generation across physical ports.</p>
<p>Device APIs and SSH workflows support repeatable QA traffic scenarios. This is one of the three internal applications counted under the cPacket role.</p>
</section>

<section class="case-study" id="xray-reports">
<h3>Jira/Xray Report Generator</h3>
<p class="role-meta">cPacket internal tool · Flask / GraphQL / JQL / pandas</p>
<p>Extracted test-plan and reporting data through GraphQL and JQL and converted the results into structured CSV tables for QA reporting and test visibility.</p>
</section>

<section class="case-study" id="health-monitor">
<h3>R&amp;D System Health Monitor</h3>
<p class="role-meta">cPacket internal tool · Python / Flask / SQLite / JavaScript / ICMP</p>
<p>A web tool that polls R&amp;D machines with ICMP and displays availability.</p>
</section>

<section class="case-study" id="cskynet">
<h3>cSkynet</h3>
<p class="role-meta">cPacket competition proof of concept · January-February 2024 · Terraform / GitHub Actions / AWS / Azure</p>
<p>Automated cloud-instance deployment and regression-test execution across AWS and Azure, using infrastructure as code and CI/CD to make prototype environments repeatable.</p>
<p>The project received internal recognition.</p>
</section>

<section class="case-study" id="groundhog">
<h3>Groundhog</h3>
<p class="role-meta">cPacket SKO competition proof of concept · January-February 2023 · AWS / RabbitMQ</p>
<p>Pitched and built an on-demand synthetic traffic-generation prototype for network load balancers and inline deployment scenarios. RabbitMQ coordinates cloud-based traffic-generation workers.</p>
<p>Placed third among 20+ teams in the company-wide competition.</p>
</section>

<h2 id="ai-mobile">AI and mobile applications</h2>
<section class="case-study" id="maid-to-order">
<h3>Maid to Order / Secretary Planner</h3>
<p class="role-meta">Personal project · Ongoing · Python / Electron and SwiftUI implementations</p>
<p>Built a local-first task planner with a Python scheduling backend, SQLite persistence, and an Electron interface. Work covers task capture, fixed time blocks, scheduling, completion, postponement, and schedule adjustment.</p>
<p>A separate SwiftUI iteration includes Today, Inbox, and Settings flows, Apple Speech transcription, on-device Qwen inference through MLX Swift LM, and GRDB task storage.</p>
<p>Prototypes explore Discord inbox capture, journal-to-task extraction, structured estimates and deadlines, and user review before task persistence. The implementations are distinct iterations.</p>
</section>

<section class="case-study" id="ledger-n-diary">
<h3>Ledger-n-Diary</h3>
<p class="role-meta">Collaborative mobile project · Flutter / Dart / Gemini Flash / Firebase</p>
<p>A cross-platform journaling and productivity app organized around five workflows for activity capture, planning, task assignment, and review.</p>
<p>Used Gemini Flash, Firestore, Firebase Authentication, Cloud Messaging, and Firebase AI Genkit. Contributions include mobile UI, activity-history views, visual identity, splash-screen, and animation work.</p>
</section>

<section class="case-study" id="whisper-journal">
<h3>WhisperAI dictation journal</h3>
<p class="role-meta">December 2023-February 2024 · Python / Whisper</p>
<p>Integrated Whisper speech-to-text into a journal application to turn dictated entries into written records, supporting a voice-based capture workflow.</p>
</section>

<section class="case-study" id="task-extraction">
<h3>Task extraction and AI reliability</h3>
<p class="role-meta">Planner-related research and prototypes · Python / Qwen / Claude API / JSON validation</p>
<p>Designed evaluation around actionable-task extraction, recall, latency, and schema compliance, with candidate review, acceptance, and persistence separated from model output.</p>
<p>Investigated task duration estimation, decomposition, and hosted versus on-device inference.</p>
</section>

<section class="case-study" id="autofill-copilot">
<h3>Job application autofill copilot</h3>
<p class="role-meta">Design and prototype work · Browser automation / structured profile data / Claude API exploration</p>
<p>Designed form-control discovery and mappings from application fields to resume-backed attributes, with source references, confidence metadata, and ambiguity handling.</p>
<p>The proposed workflow requires user review and explicit approval before submission.</p>
</section>

<h2 id="data-research">Distributed systems, data, and research</h2>
<section class="case-study" id="distributed-file-sharing">
<h3>Distributed DHT file sharing</h3>
<p class="role-meta">Santa Clara University team project · Chord-style DHT / QUIC-TLS / Docker</p>
<p>A peer-to-peer file-sharing system with replication, anti-entropy repair, and crash recovery.</p>
<p>My contribution covered QA, networking, and Docker. Validation included multi-node joins, departures, and crashes, with a benchmark harness checking retrieved-file correctness.</p>
</section>

<section class="case-study" id="yelp-database">
<h3>Yelp database analytics</h3>
<p class="role-meta">Santa Clara University coursework · SQL / MySQL-InnoDB / EER modeling</p>
<p>Translated an EER model into an eight-table relational schema for businesses, categories, attributes, hours, users, friendships, reviews, and check-ins, with primary, foreign, and composite keys.</p>
<p>Wrote analytical queries to explore relationships among ratings, user activity, parking, hours, and business attributes.</p>
</section>

<section class="case-study" id="stock-research">
<h3>Stock-analysis automation research</h3>
<p class="role-meta">Undergraduate research · Python / pandas / YahooFinancials / MySQL</p>
<p>Worked with an interdisciplinary team of business and computer-science students and led implementation of data collection, organization, and categorization.</p>
<p>Designed a MySQL database for discounted-cash-flow valuations and cross-company comparisons, and co-managed project scheduling, tickets, and meetings through Trello.</p>
</section>

<h2 id="security-scheduling">Security and scheduling</h2>
<section class="case-study" id="original-scheduler">
<h3>Original Auto Scheduler</h3>
<p class="role-meta">January-July 2020 · Python / pandas / datetime / tkinter</p>
<p>A scheduling application that used Best Fit allocation to divide long-term goals into time slices and map them into available periods.</p>
<p>Parsed CSV and Google Calendar exports to generate schedules and timesheets. This earlier project is separate from the later AI planner.</p>
</section>

<section class="case-study" id="secure-communication">
<h3>Secure communication and web security</h3>
<p class="role-meta">Academic project · October-November 2020 · AES-EAX / TCP-IP</p>
<p>Implemented an authenticated encrypted communication channel using AES-EAX and developed supplemental TCP SYN port-scanning and IP-blocking logic.</p>
<p>Demonstrated XSS, CSRF, and SQL-injection attacks and defenses in the educational Bungle application.</p>
</section>

<section class="case-study" id="harbor-seal">
<h2>A small browser experiment</h2>
<p>The plush seal on the home page is built in Three.js from procedural geometry: a single rounded plush surface elongated from head to tail, glossy eyes, stitched facial curves, pink cheeks, and paired front and rear flippers. The original head geometry extends smoothly backward into a body with a softly curved, gently compressed belly, with a damped spring driving a subtle jelly-like wobble after interaction. The seal is shown from a three-quarter view in a padded play box with visible side walls and a floor. Projected body and flipper samples align the collision boundaries with those surfaces as the seal rotates. Pointer capture, bounded release momentum, gravity, angular momentum, grab-point and collision torque, soft wall bounces, and a damped jelly spring let visitors pick it up and jiggle it around. Arrow keys offer the same movement, and paused motion keeps dragging direct without automatic bouncing.</p>
<p>Pointer tracking uses damped interpolation. The happy hop combines a decaying bounce with squash and stretch, while a separate action controls the wave. Drag or use the arrow keys to rotate; Home faces forward, Enter waves, and H triggers a hop.</p>
<p>Camera framing adapts to the available width so the flippers and hops have room to move. Rendering stops offscreen and in hidden tabs. Reduced motion starts with a still model and offers static greeting and happy poses instead of automatic animation.</p>
<p><a href="https://github.com/twang2000/professional_website/blob/main/assets/js/seal.js">Read the Three.js source</a></p>
<p><a href="{{ '/' | relative_url }}">Meet the seal</a></p>
</section>
