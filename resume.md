---
layout: page
title: Resume
permalink: /resume/
summary: Software engineer focused on Python backend tools, Linux automation, and distributed systems. MS in Computer Science expected May 2027.
---
<div class="download-actions"><a class="button" href="{{ '/assets/documents/Tuan_Wang_Resume.pdf' | relative_url }}">Download resume PDF</a><a class="button button-outline" href="{{ '/assets/documents/Tuan_Wang_Resume_Print.pdf' | relative_url }}">Print-ready PDF</a><a class="button button-outline" href="{{ '/resume-text/' | relative_url }}">Text version</a></div>

## Experience

### GateSpeed GTX2 · Lead Engineer
<p class="role-meta">May 2026 – present</p>

- Built DPDK Wizard as the primary engineer: a C#/.NET orchestration layer and Avalonia desktop UI, privileged Python helper, and Go audit service for Linux host configuration.
- Automated NIC discovery, NUMA-aware resource planning, hugepages, and driver binding with management-interface protection and approved-plan checks.
- Engineered SSH fleet orchestration, host-key enrollment, jump-host access, rollout waves, reboot checks, and smoke-test gates.
- Added Ed25519/SHA-256 bundle verification, failed-activation rollback, and durable privileged-operation audit logs.
- Configured Ubuntu/Windows GitHub Actions workflows for Python, Go, and .NET testing and cross-builds.
- Built a six-node KVM/libvirt validation lab; authored 30+ scenarios and documented 30+ defects across appliance installation, networking, service health, and packet forwarding.

### cPacket Networks · Software Development Engineer in Test
<p class="role-meta">September 2022 – January 2025</p>

- Developed 100+ Python automation scripts for functional, integration, and regression testing; refactored 600+ test cases using shared base classes and reusable components.
- Built three internal web applications with Python, Flask, SQLite, Gunicorn, JavaScript, and Ajax.
- Traffic Generator supported approximately 15 QA engineers, replacing fragile manual IXIA setup and SSH-based traffic-routing steps with a shared web workflow.
- Built a Jira/Xray report generator using GraphQL, JQL, and pandas, and a system health monitor using ICMP polling.
- Validated network appliances across APIs, backup/restore, time synchronization, packet filtering, and PCAP workflows; debugged Linux services involving Docker, Celery, InfluxDB, and SNMP.

### KZ Kitchen and Stone · IT Technician
<p class="role-meta">April 2025 – August 2025</p>

Additional experience supporting IT operations.

## Selected projects

**Distributed file sharing:** Contributed QA, networking, Docker, and scripts to a three-person Python/aioquic system using Chord-style routing, QUIC/TLS, replication, and anti-entropy repair.

**Groundhog:** Built an AWS/RabbitMQ traffic-generation prototype; placed third among 20+ teams in a company-wide competition.

**cSkynet:** Built a Terraform and GitHub Actions workflow to deploy AWS/Azure instances and execute regression tests.

[Read the project details]({{ '/projects/' | relative_url }}).

## Education

**Santa Clara University** · MS in Computer Science · Expected May 2027<br>
**Colgate University** · BA in Computer Science · May 2022 · GPA 3.64/4.0

## Technical skills

- **Languages:** Python, C, C++, C#, Go, Java, JavaScript, SQL, Bash.
- **Backend and data:** .NET, Flask, Gunicorn, REST APIs, GraphQL, SQLite, MySQL, pandas, NumPy.
- **Systems and networking:** Linux, systemd, SSH, KVM/libvirt, DPDK, NUMA, VFIO/IOMMU, Wireshark, IXIA, tcpreplay.
- **Cloud and delivery:** AWS, Azure, Docker, Kubernetes, Terraform, GitHub Actions, Git, RabbitMQ.
- **Testing and debugging:** Functional, integration, regression, and soak testing; PCAP analysis, journalctl, nmap, curl, perf.

Available for full-time work now. Nationwide relocation and on-site availability. No sponsorship required.
