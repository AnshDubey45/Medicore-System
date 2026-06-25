# 🏥 MediCore: Intelligent Medical Store Inventory & Billing System

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-F2F4F9?style=for-the-badge&logo=spring-boot)
![MySQL](https://img.shields.io/badge/MySQL-005C84?style=for-the-badge&logo=mysql&logoColor=white)
![Google Gemini API](https://img.shields.io/badge/Google_Gemini-4285F4?style=for-the-badge&logo=google&logoColor=white)

MediCore is a full-stack, AI-integrated management system engineered specifically for pharmacists and medical supplier. By strictly avoiding unnecessary customer-facing e-commerce flows, the application provides a streamlined, high-speed administrative interface for point-of-sale billing, live inventory tracking, and AI-driven pharmacological insights.

## ✨ Key Features

* **Transaction-Safe Billing:** Seamless checkout system that automatically syncs and deducts inventory quantities the moment a bill is generated.
* **Real-Time Inventory Management:** Dedicated supplier and pharmacist views with automated low-stock alerts (e.g., highlighting items with < 10 units remaining).
* **Dual-Capability AI Assistant (RAG Pipeline):** Integrated with Google's Gemini AI to serve as a smart assistant that can analyze live financial metrics (revenue, asset value) AND recommend generic medical substitutes by cross-referencing patient symptoms specifically with the store's existing database catalog.
* **Enterprise Frontend Architecture:** Utilizes a centralized API Abstraction Layer (Axios instances) for highly scalable, decoupled network routing.

## 💻 Technology Stack

### Frontend (User Interface)
* **Framework:** React.js
* **Styling:** CSS / Tailwind
* **Network Client:** Axios (Custom `apiClient` configurations)

### Backend (Core Logic & Security)
* **Framework:** Java Spring Boot
* **Data Access:** Spring Data JPA / Hibernate (`@Transactional` management)
* **Database:** MySQL

### External Integrations
* **Artificial Intelligence:** Google Generative AI (Gemini Flash)

## 🏗️ System Architecture & Monorepo Setup

This project uses a Monorepo structure, containing both the client and server environments in a single repository with layered `.gitignore` security to protect API keys and database credentials.

```text
Medicore-System/
├── medicore-frontend/       # React UI, API services, and components
├── medicore-backend/        # Spring Boot REST API, Models, Repositories
├── .gitignore               # Root security rules
└── README.md
