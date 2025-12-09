# Gaming Store DevOps Migration & Debugging Project (Azure to AWS)

## Project Overview

This project is a complete end-to-end DevOps implementation of a containerized e-commerce gaming store application, originally deployed on Microsoft Azure. The primary objective is to intentionally introduce real-world DevOps misconfigurations into the Azure setup and challenge interns to identify, debug, fix, and finally migrate the application successfully to Amazon Web Services (AWS) using best practices and free-tier resources only.

This repository is specifically designed as a **hands-on industry-aligned internship project** that simulates real production failures, operational challenges, and cloud migration scenarios faced by DevOps engineers.

---

## Objective

* To provide interns with practical exposure to real-world DevOps failures.
* To develop strong debugging and troubleshooting skills.
* To understand production-grade cloud deployments on Azure and AWS.
* To implement secure, scalable, and optimized cloud infrastructure.
* To perform a structured and validated cloud-to-cloud migration.

---

## Key Learning Outcomes

Interns working on this project will gain hands-on experience in:

* Docker containerization
* Multi-container application deployment
* Azure Container Services
* Cloud networking and DNS
* CI/CD concepts
* Monitoring and observability
* Infrastructure debugging
* Cloud migration from Azure to AWS
* Security and performance optimization

---

## Project Scope

This project includes the full lifecycle of DevOps operations:

* Application containerization
* Azure cloud deployment
* Identification of intentional infrastructure and deployment issues
* Debugging and fixing misconfigurations
* Performance and security hardening
* Migration to AWS using industry standards
* Final cloud validation and testing

The project intentionally excludes environment file manipulation for debugging to ensure interns focus on **core DevOps concepts rather than application secrets**.

---

## Architecture Summary

* Microservice-based architecture
* Frontend deployed as a containerized web application
* Backend deployed as a containerized API service
* Database hosted as a managed cloud service
* Monitoring through Prometheus and Grafana
* NGINX used for load handling and reverse proxy
* Azure used as the source cloud
* AWS used as the destination cloud

---

## Internship Task Flow

1. **Understand the Architecture**
   Review the provided infrastructure and application design.

2. **Deploy on Azure**
   Launch the Azure deployment as provided in the repository with intentional misconfigurations.

3. **Identify Misconfigurations**
   Detect and analyze failures at different levels:

   * Container level
   * Network level
   * Application level
   * Infrastructure level

4. **Debug and Fix**
   Resolve beginner, medium, and advanced level DevOps issues.

5. **Stabilize Production**
   Ensure the Azure deployment becomes fully functional, secure, and observable.

6. **Migrate to AWS**
   Re-implement the fully fixed system using AWS free-tier services only.

7. **Validation & Testing**
   Perform end-to-end testing, performance validation, and security checks.

---

## Deliverables Expected from Interns

* Fully functional Azure deployment after debugging
* Root cause analysis report for all misconfigurations
* AWS deployment architecture diagram
* AWS deployment implementation
* Migration documentation
* Final verification video and screenshots

---

## Monitoring & Observability

The project integrates centralized monitoring to teach:

* Metrics collection
* Service health monitoring
* Performance bottleneck identification
* Production alerting concepts

---

## Security Considerations

Interns are expected to:

* Apply least-privilege networking rules
* Secure API access
* Restrict public exposure of services
* Implement safe CORS policies
* Prevent production misconfigurations

---

## Evaluation Criteria

Intern performance is evaluated based on:

* Accuracy of issue identification
* Quality of root cause analysis
* Stability of the fixed Azure deployment
* Correctness of AWS migration
* Security hardening
* Documentation quality
* Final demonstration

---


## Usage Policy

This repository is strictly for:

* Educational use
* Internship training
* Hands-on DevOps practice
* Academic evaluation

Commercial usage is not permitted without explicit permission.

---

## Project Maintainers

This project is curated and maintained as an **industry simulation DevOps internship project** for training and evaluation purposes.

---

## Final Note

This is not a tutorial repository. It is a **real-world debugging and migration simulation**. Interns are expected to investigate, research, test, fail, recover, and finally succeed — exactly as in real production environments.
