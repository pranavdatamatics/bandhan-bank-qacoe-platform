

@ui @ai-generation @requirements
Feature: Document Ingestion & AI-Assisted Test Generation
  As a QACoE Lead
  I want to ingest multi-format requirements and generate AI-assisted test scenarios with human verification
  So that I can accelerate test design cycles without introducing hallucinations or unverified artifacts into the baseline repository

  Background:
    Given the user is logged into the QACoE platform as "Priyanka Nair" with role "QACoE Lead"
    And the user navigates to the "Bidirectional Requirement Traceability Studio" screen

  @ui @happy-path
  Scenario: Successfully ingest a BRD document and generate test scenarios with human approval
    Given the user opens the Document Ingestion modal on "screen-traceability-matrix"
    When the user uploads a valid "BRD_Lending_v2.pdf" document of size "12MB"
    And the user selects target domain "Retail Assets" and tier "Tier 1 Mission Critical"
    And the user clicks "Run AI Test Scenario Generator"
    Then the system parses business rules with confidence score and displays generated scenarios in pending review state
    And each scenario displays boundary conditions, synthetic test data suggestions, and explainability reasoning
    When the user reviews scenario "SC-AI-010" and clicks "Approve & Commit to Repository"
    Then the scenario status changes to "Baseline Approved"
    And the scenario is indexed into the baseline test repository with human reviewer stamp "Priyanka Nair"

  @ui @validation
  Scenario: Reject unverified AI test scenarios from reaching the baseline test repository
    Given the user has generated AI test scenarios for document "BRD_TradeFinance_v1.docx"
    When the user inspects scenario "SC-AI-042" flagged with confidence score "62%"
    And the user clicks "Reject Scenario" with reason "Hallucinated regulatory turnaround SLA"
    Then the scenario is removed from the active approval queue
    And the rejected artifact is recorded in the AI feedback loop audit log
    And no unverified artifact is committed to the baseline repository

  @ui @validation
  Scenario: Fail document ingestion when unsupported file type or corrupted file is uploaded
    Given the user opens the Document Ingestion modal on "screen-traceability-matrix"
    When the user uploads a file named "Architecture_Draft.exe"
    Then an inline error appears stating "Unsupported file format. Please upload PDF, DOCX, or ALM JSON/XML exports"
    And the "Run AI Test Scenario Generator" button remains disabled

#------------------------------------------------------------------------

@ui @traceability @audit
Feature: Bidirectional Requirement Traceability Studio
  As a Quality Architect
  I want to navigate and audit the bidirectional traceability matrix from requirements to production logs
  So that I can detect coverage gaps, track defect impacts, and generate instant regulatory exports

  Background:
    Given the user is on the "Bidirectional Requirement Traceability Studio" page with ID "screen-traceability-matrix"
    And the active banking domain is set to "Core Banking & Payments"

  @ui @happy-path
  Scenario: Inspect full end-to-end chain for a critical transaction requirement
    Given requirement "REQ-CBS-881" is displayed in the traceability hierarchy
    When the user expands requirement "REQ-CBS-881"
    Then the UI renders linked nodes in order: Business Process, Test Scenarios, Test Cases, Execution Runs, Defects, Evidence, Release, and Production Smoke Log
    And the linked execution badge shows "Passed"
    And the linked release badge displays "Release 2025.04 - Gate 5 Certified"

  @ui @validation
  Scenario: Flag unmapped requirements and missing execution coverage alerts
    Given the user applies filter "Coverage Gap: Unmapped Requirements"
    When the traceability table refreshes
    Then rows with missing test cases display an amber warning chip "0 Test Cases Linked"
    And the row action button provides "Link Existing Test Case" and "Generate via AI"
    And an alert banner notifies "3 Tier-1 Requirements have zero automated verification coverage"

  @ui @export @happy-path
  Scenario: Export complete traceability matrix for statutory audit compliance
    Given the user has filtered the traceability grid by release "Release-2025-Q2-Regulatory"
    When the user clicks "Generate Audit Traceability Matrix"
    And the user selects export format "PDF with Cryptographic Timestamp"
    Then the platform packages the full 8-stage matrix into a downloadable PDF
    And the download initiates with hash verification manifest within 5 seconds

#------------------------------------------------------------------------

@ui @governance @quality-gates
Feature: Six-Stage Quality Gate & Release Certification
  As an Enterprise QA Director
  I want to enforce hard sequential quality gates and review sign-off criteria
  So that no Tier-1 application or release with open Sev-1/2 defects can be deployed into production without governance

  Background:
    Given the user is authenticated as "Avijit Saha" with role "Bank Program Sponsor & Quality Head"
    And the user navigates to "screen-quality-gates"

  @ui @happy-path
  Scenario: Successfully approve Gate 5 Release Readiness when all entry criteria are satisfied
    Given the user selects release "REL-2025-UPI-4.0" with classification "Tier 1 Mission Critical"
    And all checklists for "Gate 1" to "Gate 4" are marked "Approved"
    And the active gate is "Gate 5 Release Readiness"
    And zero unresolved Sev-1 and Sev-2 defects exist for the release
    When the user inspects the sign-off package and clicks "Approve Gate Transition"
    And the user enters decision rationale "All SIT/UAT criteria met. Performance benchmarks validated."
    And the user submits their digital sign-off pin
    Then "Gate 5" transitions to status "Approved"
    And the release certification token is generated for production deployment
    And Gate 6 Post-Production timer is armed for 2-hour smoke verification

  @ui @validation
  Scenario: Block Gate 5 approval when open Sev-1 defects exist on Tier 1 systems
    Given the user selects release "REL-2025-IMPS-09" with tier "Tier 1 Mission Critical"
    And the defect tracker contains 1 open "Sev-1 Critical" defect "DEF-7721"
    When the user attempts to click "Approve Gate Transition" on "Gate 5"
    Then the approval action is disabled
    And a critical blocking modal appears stating "Deployment Blocked: Unresolved Sev-1 defect DEF-7721 violates Section 15A Quality Policy"
    And a "Request Sponsor Waiver Exception" flow is required to override

  @ui @happy-path
  Scenario: Log production smoke completion and finalize Gate 6 sign-off
    Given release "REL-2025-UPI-4.0" was deployed 45 minutes ago
    And the release state is currently in "Gate 6 Post-Production Validation"
    When the user uploads the production automated smoke run report indicating 100% pass
    And the user clicks "Issue Final Release Certificate"
    Then "Gate 6" transitions to "Closed / Certified"
    And the comprehensive release dossier is locked and archived into the audit vault

#------------------------------------------------------------------------

@ui @defects @sla
Feature: Defect Lifecycle & SLA Management
  As a Test Lead
  I want automated SLA tracking and mandatory evidence attachment on defect creation
  So that defects are prioritized without breach and resolve with full diagnostic context

  Background:
    Given the user is logged into the platform and on "screen-exec-dashboard"

  @ui @happy-path
  Scenario: Log a Critical Sev-1 defect with mandatory diagnostic payload
    Given the user opens the "Log New Defect" modal from the Executive Dashboard
    When the user fills defect title "NPCI Switch Timeout on UPI 2.0 P2M Payments"
    And the user selects severity "Sev-1 Critical" and banking domain "Payments"
    And the user attaches sanitized API request log "masked_payload.json" and screenshot "timeout_504.png"
    And the user clicks "Submit Defect"
    Then the defect is created with ID "DEF-9041"
    And a 30-minute SLA countdown timer is initialized on the dashboard
    And automated SMS/Email escalations are dispatched to the Payments Squad Lead

  @ui @validation
  Scenario: Enforce attachment validation when submitting High or Critical defects
    Given the user opens the "Log New Defect" modal
    When the user sets severity to "Sev-1 Critical"
    And the user submits without uploading logs, payloads, or screenshots
    Then an error message highlights the attachments area stating "Mandatory diagnostic evidence required for Sev-1 and Sev-2 defects"
    And the defect cannot be saved

  @ui @sla @validation
  Scenario: Visual escalation indicator upon Sev-1 response SLA breach
    Given defect "DEF-8812" with severity "Sev-1 Critical" was opened 31 minutes ago
    And no squad member has transitioned the status to "In Progress"
    When the user views the "Critical Defect Count & SLA Breaches" widget on "screen-exec-dashboard"
    Then defect "DEF-8812" displays a pulsing red badge labeled "SLA BREACHED (+1m)"
    And the executive dashboard KPI increments the "Total Active SLA Violations" counter

#------------------------------------------------------------------------

@ui @audit-vault @compliance
Feature: Audit & Evidence Vault
  As a Compliance & External Audit Officer
  I want to query immutable test execution evidence and export signed packages
  So that I can fulfill RBI statutory inspections within the mandatory 4-hour SLA window

  Background:
    Given the user is logged in as "Rajesh Sen" with role "Compliance & External Audit Officer"
    And the user opens the "Audit & Evidence Management Vault" screen with ID "screen-audit-vault"

  @ui @happy-path
  Scenario: Search and verify tamper-evident evidence package for regulatory interface
    When the user filters by Regulatory Interface "NPCI"
    And the user selects release cycle "FY25-Q1" and date range "Past 90 Days"
    And the user clicks "Search Evidence Vault"
    Then the search results return in under 2 seconds
    And each evidence row displays verification timestamp, SHA-256 cryptographic hash, and sign-off owner
    When the user clicks "Verify Tamper State" on evidence "EVD-NPCI-091"
    Then the vault computes the checksum and displays a green shield with "Hash Matched - Tamper Proof Verified"

  @ui @export @happy-path
  Scenario: Download full regulatory audit bundle for external RBI inspection
    Given the user has filtered evidence for interface "SWIFT / Cross Border Payments"
    When the user selects 5 execution logs and clicks "Download Tamper-Evident Evidence Package"
    Then the platform bundles the artifacts with an embedded chain-of-custody audit trail
    And an entry is logged in the "Evidence Access Audit Trail" recording "Rajesh Sen exported 5 artifacts for RBI review"
    And the ZIP package is downloaded containing signed PDF manifests and raw payload logs

  @ui @accessibility @responsive
  Scenario: Evidence vault accessibility and responsiveness on tablet viewport
    Given the user accesses "screen-audit-vault" on a tablet viewport of "768px"
    When the user inspects the page using screen reader controls
    Then all interactive buttons have accessible ARIA labels conforming to WCAG 2.2 AA
    And the search filter drawer collapses into an accessible mobile bottom sheet
    And color contrast across all compliance badges meets or exceeds 4.5:1 ratio

#------------------------------------------------------------------------

@ui @bot-governance @executive-kpi
Feature: BOT Milestone & Operational Maturity Command
  As a Bank Program Sponsor
  I want to track BOT phase progression, cumulative automation targets, and release health
  So that I can ensure vendor milestone compliance and readiness for capability transfer to the Bank

  Background:
    Given the user is on the "Enterprise Quality & Release Command Center" screen with ID "screen-exec-dashboard"

  @ui @happy-path
  Scenario: Monitor Year 2 BOT automation milestone target against actual performance
    When the user views the "Cumulative Automation Coverage vs Target" widget
    Then the target line displays "65%" for Year 2 BOT phase
    And the current actual automation metric is rendered at "68.4%"
    And a progress badge indicates "On Track (+3.4% above contractual target)"
    And a breakdown by domain highlights "Payments: 74%", "Lending: 69%", and "Branch Banking: 62%"

  @ui @validation
  Scenario: Display warning badge when reverse-shadowing or KT threshold drops below standard
    Given the BOT phase tracker is set to "Operate-to-Transfer Phase"
    When the knowledge transfer certification index falls below "85%" for the Core Banking squad
    Then an amber early warning indicator appears on the BOT Milestone panel
    And the "Operate Exit Gate Readiness" status changes to "Action Required: Remediate KT Score"
    And the automated report highlights incomplete reverse-shadowing sessions
