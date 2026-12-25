# Vinyas

**Backend engineer · data systems · AI infrastructure**

Bengaluru, India · [Portfolio](https://vnyasme.vercel.app) · [GitHub](https://github.com/Vinyas24) · [LinkedIn](https://linkedin.com/in/vnyas) · [Email](mailto:vnyas24@gmail.com)

I build systems that sit below the interface: APIs, retrieval pipelines, databases, caches, queues, and the tooling that makes AI applications useful to developers.

My recent work is centered on Java/Spring Boot and Python. I am interested in backend engineering, distributed systems, retrieval infrastructure, and applied AI.

---

## Selected Work

### [Enterprise RAG Knowledge Engine](https://github.com/Vinyas24/Enterprise-RAG-Knowledge-Engine)

A document-grounded retrieval system for PDF, DOCX, Markdown, and TXT knowledge.

The pipeline handles ingestion, boundary-aware chunking, dense and full-text retrieval, reciprocal rank fusion, reranking, and source citation. It also includes access controls, PII masking, prompt-injection defenses, and groundedness checks.

**Built with:** Python, FastAPI, Pinecone, PostgreSQL, Docker Compose  
**Measured:** 25 ms p50 and 38 ms p95 retrieval latency across a 42-question evaluation set  
**Validated:** 484 PyTest tests with 94% branch coverage

### [MCP Developer Tooling Server](https://github.com/Vinyas24/MCP-Developer-Tooling-Server)

A Java tool server that gives AI coding assistants controlled access to local code and PostgreSQL schemas.

Nine MCP tools share a guarded execution path with virtual-thread concurrency, cancellation, deadlines, path sandboxing, SQL validation, audit logging, and read-only database permissions.

**Built with:** Java 21, Spring Boot, MCP SDK, Jackson, JSON-RPC, PostgreSQL  
**Measured:** 3,831 calls/s with 64 concurrent clients at 46 ms p99  
**Validated:** 194 JUnit 5 and Mockito tests

### [Distributed URL Shortener](https://github.com/Vinyas24/Distributed-URL-Shortener)

A short-link service designed around real distributed-systems concerns rather than a simple redirect table.

Two Spring Boot replicas share Redis caching, PostgreSQL persistence, Nginx load balancing, Base62 shortcodes, Snowflake-style IDs, Lua rate limiting, and batched click analytics.

**Built with:** Java 21, Spring Boot, Spring Data JPA, Redis, PostgreSQL, Nginx, Docker  
**Measured:** 500 redirects/s at 4.1 ms p95  
**Validated:** 154 Testcontainers integration tests  
**Try it:** [Live demo](https://mini-url.vercel.app)

---

## How I Work

- I start with the system boundary, data model, and failure modes.
- I keep important constraints explicit: latency, consistency, permissions, and cost.
- I instrument the result and publish measurements instead of treating a working demo as production readiness.
- I test behavior at the service and integration boundaries, not only individual functions.
- I prefer simple architectures until the extra component earns its place.

---

## Toolkit

| Area | Technologies |
| --- | --- |
| Languages | Java 21, Python, SQL, JavaScript, TypeScript, Bash |
| Backend | Spring Boot, Spring Data JPA, FastAPI, REST APIs |
| Data | PostgreSQL, MySQL, Redis, indexing, query optimization, BM25, full-text search |
| AI systems | RAG, dense and hybrid retrieval, Pinecone, MCP, semantic search |
| Frontend | React.js, HTML, CSS, Tailwind CSS |
| Infrastructure | Docker Compose, Nginx, Git, GitHub Actions, Maven |
| Practices | DSA, OOP, MVC, layered architecture, distributed systems, concurrency, testing |

---

## Training & Background

I completed Java Full Stack Development training at **KodNest Technologies**, Bengaluru, from February through June 2026. It included Java, Spring Boot, SQL, React.js, REST APIs, Maven, Git, GitHub, and Postman.

I hold a **B.E. in Computer Science and Engineering** from Shri Madhwa Vadiraja Institute of Technology and Management, VTU, Udupi (2022–2026), with a CGPA of 8.1/10.

---

## Contact

- Phone: +91-6360361507
- Email: [vnyas24@gmail.com](mailto:vnyas24@gmail.com)

