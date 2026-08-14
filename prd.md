# Product Requirements Document (PRD)

# PQC Central Assessment Platform

**Versi PRD:** 1.0
**Status:** Baseline untuk implementasi
**Target:** Codex / Software Engineering Team
**Baseline:** 14 Agustus 2026

## 1. Product Definition

PQC Central Assessment Platform adalah aplikasi terpusat untuk melaksanakan **Penilaian Kesiapan Migrasi ke Post-Quantum Cryptography (PQC)** terhadap banyak entitas.

Produk **bukan** konversi workbook Excel menjadi kumpulan form web.

Produk harus menjadi **domain-driven assessment platform** yang mempertahankan metodologi K1–K5 tetapi menambahkan:

* multi-tenant workspace;
* self-assessment;
* central verification;
* dual-layer result;
* evidence management;
* assessor assignment;
* revision workflow;
* scoring engine;
* versioned instrument;
* assessment cycle;
* approval berjenjang;
* formal assessment report;
* electronic-signature integration;
* audit trail;
* historical assessment;
* national-level operational dashboard.

Model inti:

```text
ENTITY SELF-ASSESSMENT
        │
        ▼
K1 → K2 → K3 → K4 → K5
        │
        ▼
SUBMISSION
        │
        ▼
CENTRAL VERIFICATION
        │
        ▼
SELF RESULT + VERIFIED RESULT
        │
        ▼
LEAD ASSESSOR
        │
        ▼
ASSESSMENT MANAGER
        │
        ▼
FINAL APPROVER
        │
        ▼
FORMAL ASSESSMENT REPORT
```

---

## 2. Source of Truth

Platform menggunakan dua sumber:

### Normative Source

**Petunjuk Teknis Penggunaan Instrumen Penilaian Kesiapan Migrasi ke Post-Quantum Cryptography Versi 1.0**

Digunakan sebagai sumber untuk:

* terminologi;
* maksud dan tujuan;
* metodologi;
* struktur K1–K5;
* interpretasi;
* evidence;
* assessment guidance.

### Operational Reference

**Tools_Penilaian_Kesiapan_Migrasi_PQC_v1.1_edit IIV.xlsm**

Digunakan untuk merekonstruksi:

* field;
* dropdown;
* branching;
* formula;
* lookup;
* scoring;
* macro behavior;
* recommendation mapping;
* operational flow.

### Controlled Reconciliation

Apabila kedua sumber berbeda:

```text
DO NOT GUESS
      ↓
Instrument Discrepancy Register
      ↓
SME / Product Owner Decision
      ↓
Approved Instrument Configuration
```

Hard rule:

> **No silent interpretation of assessment rules.**

Codex tidak diperbolehkan memilih implementasi yang dianggap "paling masuk akal" apabila sumber berbeda.

---

## 3. Phase 0 — Instrument Reconciliation

Sebelum scoring engine dianggap valid:

1. ekstrak seluruh sheet workbook;
2. ekstrak field dan data validation;
3. ekstrak formula;
4. identifikasi lookup/reference table;
5. identifikasi branching;
6. identifikasi macro behavior yang memengaruhi business flow;
7. petakan semuanya terhadap Petunjuk Teknis;
8. buat Instrument Discrepancy Register;
9. selesaikan discrepancy melalui SME;
10. buat canonical Instrument Configuration v1.1;
11. buat golden test cases;
12. publish rule set hanya setelah approval.

Contoh discrepancy yang harus diverifikasi:

* trigger K2.2;
* interpretasi durasi K4.3;
* jumlah level/pilihan K5;
* exact quantum-risk matrix;
* dependency antarform dan recommendation mapping.

Macro/VBA **tidak boleh dieksekusi**.

---

## 4. Product Objectives

Platform harus:

1. mempercepat pengisian dibanding workbook;
2. mempertahankan fidelity terhadap instrumen;
3. menjadi source of truth assessment;
4. mendukung ribuan entitas;
5. mengelola ratusan/ribuan sistem per entitas;
6. mendukung jutaan SBOM/CBOM records;
7. memisahkan self dan verified assessment;
8. menghargai bukti yang bersifat rahasia/terbatas;
9. menghasilkan result yang explainable;
10. mempertahankan histori assessment;
11. menghasilkan formal report yang dapat diverifikasi;
12. memberikan central assessment workflow kepada penyelenggara.

---

## 5. Non-Goals

V1 tidak boleh berubah menjadi:

* generic no-code assessment platform;
* automatic cyber scanner;
* AI scoring platform;
* National PQC Index generator;
* secret/key vault;
* workflow approval internal masing-masing entitas;
* microservices ecosystem yang tidak diperlukan.

Jangan membuat overall score seperti:

```text
PQC Readiness = 73 / 100
```

kecuali metodologi resmi kelak mengaturnya.

---

## 6. Product Principles

### Methodology Fidelity

Aplikasi mengikuti instrument version.

### Explainability

Setiap score harus dapat dijelaskan.

### Dual-Layer Integrity

Verified assessment tidak menimpa self assessment.

### Evidence Respect

Evidence boleh:

* uploaded;
* referenced;
* verified offline.

### Version Everything That Changes Meaning

Instrument, rules, report template, dan assessment cycle harus version-aware.

### Immutable Final Record

Assessment FINAL tidak diedit.

### Tenant Isolation by Default

Cross-tenant access harus explicit.

### Completion ≠ Maturity

100% pengisian bukan berarti maturity tinggi.

### Unknown Is Valid Information

Ketidaktersediaan CBOM tidak boleh memaksa user mengarang data.

---

# 7. User Roles

## Entity Admin

Dapat:

* mengelola user organisasi;
* mengisi assessment;
* mengelola systems/SBOM/CBOM;
* mengunggah evidence;
* melakukan submit;
* melakukan revision;
* melihat report.

## Contributor

Dapat:

* mengisi assessment;
* menambah/mengubah inventory;
* menjawab revision request;
* mengelola evidence.

Tidak mengelola user kecuali permission diperluas kemudian.

## Viewer

Read-only.

---

# 8. Internal Roles

## Super Admin

Administrasi platform.

## Assessment Manager

* provision entitas;
* membuka assessment cycle;
* assign assessor;
* monitor workload;
* melakukan process review;
* recommend for approval.

## Lead Assessor

* ownership teknis;
* mengkoordinasikan assessor;
* konsolidasi review;
* technical sign-off.

## Assessor

* review;
* evidence verification;
* verified assessment;
* revision request.

## Final Approver

Hanya:

```text
APPROVE
RETURN FOR REVISION
```

Tidak dapat:

```text
EDIT SCORE
EDIT ANSWER
OVERRIDE RISK
```

---

# 9. Entity Provisioning

Tidak ada registrasi organisasi terbuka.

Flow:

```text
Assessment Manager
      ↓
Create Entity Workspace
      ↓
Assign Entity Admin
      ↓
Invitation
      ↓
Account Activation
      ↓
Entity Admin invites:
Contributor / Viewer
```

---

# 10. Hybrid Identity

## Entity Area

```text
Invitation
→ Local Account
→ MFA
```

## Internal Area

```text
Enterprise Identity Provider
→ OIDC / SAML
→ MFA
```

Role aplikasi tetap dikontrol platform.

---

# 11. Security Zones

```text
PUBLIC ENTITY AREA

Entity Admin
Contributor
Viewer

        │
        ▼

Central Platform

        ▲
        │

RESTRICTED AREA

Assessor
Lead Assessor
Assessment Manager
Final Approver
Super Admin
```

Restricted area dapat dibatasi melalui:

* internal network;
* VPN;
* ZTNA;
* IP policy;
* enterprise identity policy.

---

# 12. Assessment Cycle

Setiap periode adalah assessment tersendiri.

```text
Entity
├── Assessment 2026
├── Assessment 2027
└── Assessment 2028
```

Assessment baru dapat:

```text
Clone Previous Assessment
```

Tetapi cloned data berstatus:

```text
RECONFIRMATION_REQUIRED
```

sampai dikonfirmasi kembali.

Assessment FINAL lama tidak berubah.

---

# 13. Assessment State Machine

```text
DRAFT
 ↓
SUBMITTED
 ↓
UNDER_REVIEW
 ↓
REVISION_REQUIRED
 ↓
RESUBMITTED
 ↓
UNDER_REVIEW
 ↓
REVIEW_COMPLETED
 ↓
VERIFIED
 ↓
RECOMMENDED_FOR_APPROVAL
 ↓
APPROVAL_PENDING
 ↓
APPROVE
 ↓
FINAL
 ↓
LOCKED
```

`RETURN FOR REVISION` mengembalikan assessment ke revision workflow.

---

# 14. Instrument Versioning

```text
Instrument Version
DRAFT
 ↓
REVIEW
 ↓
PUBLISHED
 ↓
RETIRED
```

Assessment hanya boleh menggunakan `PUBLISHED`.

Assessment yang sudah dibuat terikat kepada exact:

```text
instrument_version
rule_set_version
```

---

# 15. Instrument Configuration

Setiap version membawa:

* section;
* question;
* answer options;
* branching;
* guidance;
* evidence guidance;
* algorithm registry;
* scoring rules;
* risk matrix;
* recommendation;
* maturity definition;
* report mapping.

V1 bukan full no-code builder.

---

# 16. Core UX

Gunakan **Hybrid Guided Workspace**.

```text
Assessment 2027
│
├── Overview
├── K1 Identitas
├── K2 Profil Organisasi
├── K3 Systems & Crypto Inventory
├── K4 Risk Assessment
├── K5 Maturity
├── Evidence
├── Review & Validation
└── Submit
```

K1/K2/K5:

```text
Guided Questionnaire
```

K3/K4:

```text
System-Centric Workspace
```

---

# 17. Entity Dashboard

Harus menampilkan:

* entity;
* assessment cycle;
* instrument version;
* status;
* completion;
* submission blockers;
* progress K1–K5;
* system count;
* CBOM gaps;
* risk-assessment gaps;
* evidence gaps;
* revision requests;
* assessment timeline.

Primary CTA:

```text
CONTINUE ASSESSMENT
```

---

# 18. Assessor Dashboard

Berorientasi pada **work queue**.

Menampilkan:

* assigned entities;
* pending review;
* awaiting action;
* resubmitted assessments;
* evidence pending verification;
* unresolved review;
* recent assessment;
* aging/due assessment.

---

# 19. K1 — Identitas

K1 menggunakan:

```text
Organization Master
+
Assessment-Specific Respondents
```

Organization profile tidak perlu ditulis berulang setiap tahun.

Respondent dapat lebih dari satu.

---

# 20. K2.1 — Organization Profile

Gunakan guided questionnaire.

Setiap question dapat memiliki:

* question;
* answer;
* explanation;
* example;
* evidence guidance;
* evidence attachment/reference;
* branching.

Pertanyaan yang tidak berlaku disimpan sebagai:

```text
NOT_APPLICABLE
```

bukan null biasa.

---

# 21. K2.2 — Supplier Organization

Module conditional mengikuti **reconciled instrument rule**.

Model berupa dynamic list, bukan fixed Excel rows.

---

# 22. PQC Organization Profile

Scoring menghasilkan classification sesuai instrumen seperti:

* Cryptography Experts;
* Urgent Adopters;
* Regular Adopters.

Harus tersedia:

```text
Why this profile?
```

yang memperlihatkan contributing rules.

---

# 23. K2.3 — Migration Team

Conditional mengikuti instrumen.

Memuat:

* team identity;
* formation date;
* legal basis;
* migration scope;
* priority;
* exclusions;
* external dependency;
* timeline;
* team members;
* internal stakeholders.

Jumlah team members tidak dibatasi fixed row.

---

# 24. K3/K4 System-Centric Model

```text
SYSTEM
│
├── K3.1 System Profile
├── K3.2 SBOM
├── K3.3 CBOM
├── K4.1 Quantum Weakness
├── K4.2 Impact
├── K4.3 Migration Effort
├── Risk Result
├── Evidence
└── Review History
```

---

# 25. K3.1 System Inventory

ID dibuat otomatis:

```text
SYS-000001
```

Minimal mendukung:

* system name;
* owner/location;
* purpose;
* target user;
* operational status;
* URL;
* service mode;
* integrations;
* data categories;
* data lifespan;
* developer;
* special mandate;
* cryptographic-function availability;
* SBOM/CBOM availability;
* internal competence;
* migration readiness;
* planned action;
* derived risk;
* recommendation.

Risk dan recommendation tidak diedit bebas.

---

# 26. System List

Untuk skala besar:

* server-side pagination;
* search;
* filtering;
* sorting;
* saved filter;
* bulk export;
* async operation.

Jangan load ribuan system sekaligus ke browser.

---

# 27. K3.2 SBOM

Input:

```text
Manual
+
Standard Import
```

Minimal V1:

* CycloneDX;
* SPDX.

Data:

* SBOM ID;
* System ID;
* component;
* type;
* version;
* dependencies;
* vendor;
* notes.

Import:

```text
Upload
→ Parse
→ Validate
→ Preview
→ Confirm
→ Draft
```

Import tidak langsung authoritative.

---

# 28. K3.3 CBOM

Relationship:

```text
System
 ↓
SBOM Component
 ↓
CBOM Entry
```

Data:

* CBOM ID;
* System;
* SBOM reference;
* software component;
* algorithm;
* key size/hash output;
* mode/parameter;
* function;
* key storage location;
* protocol;
* crypto agility;
* migration plan;
* migration strategy.

---

# 29. Algorithm Registry

Algorithm field menggunakan registry instrument.

Contoh:

```text
RSA
AES
ECDSA
...
```

Jika tidak ada:

```text
Other / Not Listed
```

maka user harus menyediakan:

* algorithm name;
* reference;
* expert assessment;
* justification.

Codex tidak boleh menentukan score sendiri.

---

# 30. Availability Semantics

Jangan hanya menggunakan:

```text
value / null
```

Gunakan:

```text
AVAILABLE
PARTIALLY_AVAILABLE
NOT_AVAILABLE
UNKNOWN
NOT_APPLICABLE
```

khususnya untuk:

* SBOM;
* CBOM;
* evidence;
* assessment inputs.

---

# 31. K4.1 Quantum Weakness

Platform mengambil applicable algorithms dari CBOM bila tersedia.

User tidak perlu mengetik:

```text
2,1,1
```

secara manual jika sistem sudah dapat menghitungnya.

Hasil menyimpan:

* algorithm score;
* classical warning;
* hybrid state;
* applied rule;
* final weakness;
* rule version;
* calculation explanation.

---

# 32. K4.2 Impact

Diimplementasikan sebagai **versioned decision graph**.

```text
Question
 ↓ branch
Question
 ↓ branch
Question
 ↓
Impact Result
```

Output:

* answers;
* decision path;
* score;
* calculation method;
* justification;
* rule version.

---

# 33. Expert Determination

Untuk kondisi yang tidak mengikuti decision tree standar:

```text
CALCULATED
atau
EXPERT_DETERMINED
```

Jika expert:

* score;
* justification;
* source/evidence;
* actor;
* timestamp.

Self dan assessor expert determination tetap terpisah.

---

# 34. K4.3 Migration Effort

Mencakup aspek:

* roadmap;
* crypto inventory;
* documentation;
* crypto agility;
* algorithm hardcoding;
* migration scope;
* regulation;
* proactive readiness;
* vendor dependency;
* hardware;
* performance test;
* hybrid support;
* PQC competence.

Output:

* score;
* interpreted migration horizon;
* key constraints;
* rule version.

Exact range waktu berasal dari hasil reconciliation.

---

# 35. Quantum Risk Engine

Inputs:

```text
Quantum Weakness
+
Impact
+
Migration Effort
```

Output:

```text
0 No Risk
1 Low
2 Medium
3 High
4 Acute
```

Exact matrix berasal dari versioned rule set.

Jangan mengarang matrix di source code.

---

# 36. Explainable Calculation

Semua derived result menyediakan:

```text
View Calculation
```

Contoh:

```text
Instrument v1.1
Rule Set risk-v1.1

Quantum Weakness = 2
Impact = 3
Migration Effort = 3

Applied Rule: ...
Result = 4 Acute
```

---

# 37. Calculation Snapshot

Simpan:

```text
assessment
system
instrument_version
rule_set_version
inputs
intermediate_results
final_result
recommendation
calculated_at
```

Input sama + rule sama = output sama.

---

# 38. K5 Maturity

Mendukung 8 domain:

1. Collaboration
2. Awareness
3. Governance
4. Policy & Regulation
5. PQC Availability
6. Hybrid Approach
7. Cryptographic Security Strategy
8. PQC Migration Knowledge

UI menggunakan maturity ladder, bukan dropdown angka sederhana.

---

# 39. K5 Evidence

Setiap maturity domain dapat memiliki evidence.

Dual-layer comparison:

```text
                SELF    VERIFIED
Governance       4         2
Awareness        3         3
...
```

Gap tidak mengubah self score.

---

# 40. Cross-Section Consistency

Sistem boleh memberikan warning seperti:

```text
K5 claims mature cryptographic inventory

but

70% systems have no complete CBOM
```

Ini hanya quality warning.

Bukan scoring baru.

---

# 41. Pre-Submission Validation

Severity:

```text
ERROR
WARNING
INFO
```

ERROR memblok submit.

WARNING tidak memblok.

Contoh WARNING:

```text
CBOM unavailable for 8 systems
```

Entitas tetap boleh submit jika rule instrumen mengizinkan.

---

# 42. Hybrid Evidence Model

Methods:

```text
UPLOADED
REFERENCE_ONLY
OFFLINE_VERIFICATION
```

---

# 43. Offline Verification

Dokumen rahasia tidak perlu diupload.

Platform hanya menyimpan:

* evidence title;
* classification;
* verifier;
* date;
* method;
* result;
* note.

Contoh:

```text
Dokumen Arsitektur
Classification: TERBATAS
Method: Offline
Result: Sufficient
```

---

# 44. Evidence Verification

Status:

```text
SUFFICIENT
PARTIALLY_SUFFICIENT
INSUFFICIENT
NOT_VERIFIED
```

---

# 45. Uploaded Evidence Security

Wajib:

* private storage;
* encryption at rest;
* integrity hash;
* access control;
* access log;
* malware/file validation;
* short-lived download authorization;
* no public URL.

Dilarang menyimpan:

* private key;
* password;
* seed phrase;
* recovery key;
* API secret;
* cryptographic secret material.

---

# 46. Dual-Layer Result

```text
Assessment
│
├── Self Assessment
└── Verified Assessment
```

Verification decision:

```text
CONFIRMED
ADJUSTED
UNVERIFIABLE
```

Assessor tidak mengubah self value.

---

# 47. Granular Review

Komentar dapat ditempel pada:

* assessment;
* section;
* system;
* SBOM;
* CBOM;
* question;
* K5 domain;
* evidence.

---

# 48. Selective Revision

Contoh:

```text
REV-021

SYS-001 / CBOM-003
SYS-017 / K4.2 / Q4
K5 / Governance
```

Hanya item tersebut dibuka.

Section lain tetap locked.

---

# 49. Threaded Review

```text
Assessor
 ↓
Entity Reply
 ↓
Assessor Verification
 ↓
RESOLVED
```

Thread masuk audit trail.

---

# 50. Lead Assessor Sign-Off

Tidak dapat verify jika:

* assignment belum selesai;
* revision unresolved;
* calculation error;
* mandatory verification belum selesai.

Action:

```text
VERIFY ASSESSMENT
```

---

# 51. Assessment Manager

Tidak mengubah technical result.

Action:

```text
RECOMMEND FOR APPROVAL
```

---

# 52. Final Approver

Hanya:

```text
APPROVE
RETURN FOR REVISION
```

Return wajib alasan.

---

# 53. Atomic Finalization

Setelah Approve:

1. freeze self result;
2. freeze verified result;
3. freeze evidence metadata;
4. freeze review history;
5. freeze rule references;
6. generate report number;
7. generate report;
8. calculate SHA-256;
9. generate verification token;
10. create final audit event;
11. set FINAL.

Finalization harus idempotent dan recoverable.

---

# 54. Formal Assessment Report

Struktur:

1. Cover
2. Formal Approval / Signature
3. Document Control
4. Executive Summary
5. Assessment Identification
6. Organization Profile
7. Assessment Scope
8. Migration Governance
9. System & Cryptographic Inventory
10. Quantum Risk Assessment
11. PQC Maturity
12. Self vs Verified
13. Key Findings
14. Migration Priorities
15. Recommendations
16. Conclusion
17. Annexes

---

# 55. Report Metadata

Minimal:

* report ID;
* report number;
* assessment ID;
* entity;
* cycle;
* instrument;
* rule set;
* started;
* submitted;
* verified;
* approved;
* generated;
* hash.

---

# 56. Report Risk Summary

```text
Systems Assessed 247

Acute    12
High     31
Medium   76
Low      84
No Risk  44
```

Tidak membuat overall 0–100 score baru.

---

# 57. Report Evidence Summary

Jangan embed evidence sensitif.

Cukup:

```text
Uploaded       27
Referenced     14
Offline         8

Sufficient     39
Partial         6
Insufficient    3
Not Verified    1
```

---

# 58. Electronic Signature

Hybrid:

```text
Without Integrated e-Sign
atau
Integrated e-Sign
```

Integrasi melalui API/adapter.

Private signing key tidak disimpan platform.

---

# 59. QR Report Verification

QR menuju public verification endpoint.

Publik hanya melihat:

* validity;
* report number;
* entity;
* assessment cycle;
* issue date;
* hash/fingerprint;
* current/superseded status.

Tidak melihat hasil assessment detail.

---

# 60. Report Revision

Laporan FINAL tidak diedit.

```text
Report v1
SUPERSEDED

Report v2
CURRENT
```

Revision harus melalui controlled workflow dan approval ulang.

---

# 61. V1 Export

* Formal PDF
* Excel/CSV
* JSON
* SBOM
* CBOM
* Detailed assessment export

Database tetap source of truth.

---

# 62. V1.1 Excel Import

Support:

```text
.xlsm
.xlsx
```

Flow:

```text
Upload
→ Safe Parse
→ Detect Version
→ Validate
→ Preview
→ Map
→ Confirm
→ Draft Assessment
```

Macro/VBA tidak dijalankan.

---

# 63. Phase 2 Local Collector

Collector berjalan di sisi entitas.

```text
Local Discovery
 ↓
Entity Review
 ↓
Sanitize
 ↓
Explicit Submit
 ↓
Central Platform
```

Lifecycle:

```text
DISCOVERED
→ REVIEWED_BY_ENTITY
→ ACCEPTED_INTO_INVENTORY
```

Central platform tidak melakukan inbound scanning.

---

# 64. Multi-Tenant Strategy

Shared PostgreSQL + shared schema.

Tenant-owned records memiliki `tenant_id`.

Tenant context berasal dari authenticated authorization context.

Bukan dari:

```text
tenant_id supplied by browser
```

Gunakan defense-in-depth:

* RBAC;
* resource authorization;
* tenant-aware repository;
* DB constraints;
* PostgreSQL RLS untuk data sensitif bila feasible;
* object-storage isolation.

---

# 65. Target Scale

Design target:

* 1.000–5.000 entitas;
* 10.000–50.000 user;
* ribuan system untuk entitas besar;
* jutaan SBOM/CBOM;
* TB-scale evidence;
* historical cycles.

---

# 66. Reference Architecture

```text
React + TypeScript + Vite
            │
            ▼
       REST / OpenAPI
            │
            ▼
         Go Backend
     Modular Monolith
            │
    ┌───────┼────────┐
    ▼       ▼        ▼
PostgreSQL  S3     Worker
```

---

# 67. Backend Modules

```text
identity
organization
instrument
assessment
inventory
sbom
cbom
risk
maturity
evidence
review
workflow
reporting
notification
audit
integration
```

Domain logic tidak berada di HTTP handlers.

---

# 68. Deployment

Deployment-agnostic.

Support:

* on-premise;
* private cloud;
* government cloud;
* Kubernetes;
* OpenShift;
* OCI containers.

Tidak hard-lock kepada satu cloud vendor.

---

# 69. Background Jobs

Untuk:

* report generation;
* large exports;
* imports;
* email;
* signing;
* clone;
* batch recalculation.

Jobs harus:

* idempotent;
* retryable;
* observable;
* failure-aware.

---

# 70. Security Requirements

Minimum:

* MFA;
* deny-by-default RBAC;
* object-level authorization;
* tenant isolation;
* evidence encryption;
* safe upload;
* secure sessions;
* rate limiting;
* CSP/security headers;
* least privilege;
* audit trail;
* encrypted transport;
* secure secret management;
* no raw secret logging;
* no public evidence URL.

---

# 71. Audit Events

Minimal:

```text
ENTITY_CREATED
USER_INVITED
ASSESSMENT_CREATED
ASSESSMENT_CLONED
ANSWER_CHANGED
SYSTEM_ADDED
SBOM_IMPORTED
CBOM_CHANGED
EVIDENCE_UPLOADED
EVIDENCE_VIEWED
EVIDENCE_VERIFIED
ASSESSMENT_SUBMITTED
REVIEW_ASSIGNED
REVISION_REQUESTED
REVISION_RESOLVED
VERIFIED_VALUE_CHANGED
LEAD_VERIFIED
MANAGER_RECOMMENDED
APPROVER_RETURNED
APPROVER_APPROVED
REPORT_GENERATED
REPORT_SIGNED
REPORT_DOWNLOADED
REPORT_SUPERSEDED
INSTRUMENT_PUBLISHED
```

---

# 72. Observability

Minimum:

* structured logging;
* correlation ID;
* metrics;
* health/readiness;
* background job health;
* auth failures;
* authorization denials;
* DB pool;
* storage error;
* import/report latency.

Sensitive content tidak boleh masuk log.

---

# 73. API

Gunakan REST + OpenAPI 3.x.

Principles:

* `/api/v1`;
* typed contracts;
* standard errors;
* server-side pagination;
* idempotency;
* optimistic concurrency;
* resource-level authorization;
* no mass assignment.

---

# 74. Testing

## Unit

* scoring;
* state machine;
* authorization;
* branching;
* evidence policy.

## Golden Tests

Input dari workbook yang telah direkonsiliasi.

Hard invariant:

```text
same inputs
+
same instrument
+
same rule set
=
same result
```

## Security

Test:

* cross-tenant IDOR/BOLA;
* privilege escalation;
* malicious upload;
* XSS;
* injection;
* session attacks;
* report enumeration;
* mass assignment;
* audit bypass.

## E2E

Full journey dari provisioning sampai final report dan next-cycle clone.

---

# 75. V1 Scope

* provisioning;
* identity;
* tenant/RBAC;
* versioned instrument;
* assessment cycles;
* K1–K5;
* system-centric K3/K4;
* SBOM import;
* CBOM;
* explainable scoring;
* dual-layer verification;
* hybrid evidence;
* assignment;
* revision;
* approval;
* report;
* QR verification;
* electronic-signature adapter;
* audit;
* exports;
* clone previous assessment.

---

# 76. V1.1

* workbook `.xlsm/.xlsx` import;
* safe parser;
* version detection;
* validation preview;
* mapping;
* macro-disabled import.

---

# 77. Phase 2

Optional Local PQC Discovery Collector.

---

# 78. Codex Guardrails

Codex **MUST NOT**:

1. invent scoring formula;
2. hardcode rule pada React;
3. overwrite self assessment;
4. create 0–100 PQC score;
5. use AI for automatic scoring;
6. execute VBA;
7. scan entity network from central server;
8. trust browser `tenant_id`;
9. expose public evidence URL;
10. store key material;
11. edit FINAL record;
12. put authorization only in UI;
13. prematurely split into microservices;
14. build generic assessment builder;
15. silently resolve ambiguity.

Jika ambigu:

```text
Record discrepancy
→ SME decision
→ new instrument configuration
```

---

# 79. Recommended Implementation Order

```text
1. Instrument Reconciliation
2. Repo + CI
3. Identity/Tenant/RBAC
4. Entity Provisioning
5. Instrument Engine
6. Assessment Cycle + State Machine
7. K1/K2
8. K3.1
9. K3.2
10. K3.3
11. Scoring + K4
12. K5
13. Evidence
14. Submission Snapshot
15. Assessor Review
16. Revision
17. Lead/Manager/Approver
18. Formal Report
19. E-Sign Adapter
20. Audit/Observability
21. Security + Load + E2E Testing
22. V1 Hardening
23. V1.1 Excel Import
```

---

# 80. Final Product Requirement

Produk akhir harus menjadi:

> **Central PQC Assessment Platform yang domain-driven, multi-tenant, versioned, auditable, evidence-aware, dan mampu menjalankan self-assessment serta central verification K1–K5 pada skala nasional, menghasilkan verified technical result dan formal approved assessment report tanpa mengubah metodologi instrumen secara diam-diam.**

Untuk V1 gunakan **modular monolith**, bukan microservices, dengan boundary domain yang cukup tegas agar komponen dapat dipisahkan di masa depan bila kebutuhan skalabilitas benar-benar muncul.
