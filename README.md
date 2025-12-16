# Public Infrastructure Management

A web application for managing and tracking infrastructure construction contracts.

## Functional Requirements

-   **Centralized Document & Contract Management:** A secure, searchable repository for all contracts, blueprints, permits, change orders, RFIs (Requests for Information), and other project documents with version control and e-signature capabilities.
-   **Project Planning & Scheduling:** Tools for creating detailed project plans, defining tasks and dependencies, setting milestones, and allocating resources (labor, materials, equipment). Features like Gantt charts and critical path analysis are essential.
-   **Budgeting & Cost Control:** Functionality to create estimates (BOQ - Bill of Quantities), track actual expenses against the budget, manage invoices and payments, and generate alerts for cost overruns.
-   **Change Order & Variation Management:** A structured workflow for creating, submitting, reviewing, approving, and tracking change orders and variations to the original contract scope, including their impact on cost and schedule.
-   **Procurement & Inventory Management:** Tools for managing the full procurement cycle (RFQs, purchase orders, delivery tracking), maintaining a vendor database, and real-time tracking of material stock levels and equipment location.
-   **Progress & Activity Tracking:** Mechanisms for site teams to log daily activities, track progress against the schedule (e.g., using geo-tagged photos or QR codes), and monitor resource utilization in real-time.
-   **Subcontractor Management:** Features to onboard, manage, and track the performance, work orders, payments, and compliance (e.g., certifications, insurance) of subcontractors.
-   **Compliance & Risk Management:** Automated alerts and checklists to ensure adherence to safety regulations, environmental laws, permits, and quality standards.
-   **Reporting & Analytics:** Customizable dashboards with Key Performance Indicators (KPIs) and automated report generation for project status, financials, performance, and compliance for various stakeholders.
-   **Communication & Collaboration Tools:** Built-in messaging, file sharing, and notification systems to facilitate seamless communication between office and field teams.

## Non-Functional Requirements

-   **Security:** Robust data security measures, including user authentication (e.g., multi-factor authentication), role-based access control, and data encryption to protect sensitive contract and financial information.
-   **Usability:** An intuitive and user-friendly interface that requires minimal training for employees, especially field teams who may be less tech-savvy.
-   **Performance:** The system must be fast and responsive, capable of handling large volumes of data and multiple concurrent users without performance degradation.
-   **Scalability:** The application should be able to scale to accommodate an increasing number of projects, users, and data volume as the company grows.
-   **Mobile Accessibility:** A dedicated mobile application (iOS and Android) with offline access capability is crucial, as construction sites often have limited or no internet connectivity.
-   **Integration Capabilities:** Seamless integration with existing accounting/ERP systems (e.g., Tally, QuickBooks), BIM platforms, and other third-party tools to ensure data consistency and eliminate duplicate data entry.
-   **Reliability & Availability:** The system should be highly available (e.g., 99.9% uptime) and have robust backup and disaster recovery processes to ensure continuous operation.

## Deployment Guide

### Prerequisites
- Java 17 or higher
- Maven 3.6 or higher
- Node.js 16 or higher
- MySQL 8 or higher

### Backend
1.  Navigate to the `backend` directory.
2.  Update the `application.properties` file with your MySQL database credentials.
3.  Run `mvn spring-boot:run` to start the backend server.

### Frontend
1.  Navigate to the `frontend` directory.
2.  Run `npm install` to install the dependencies.
3.  Run `npm start` to start the frontend development server.

## Database
The `db` directory contains SQL scripts to pre-fill the database with sample data.

1.  Connect to your MySQL database.
2.  Run the scripts in the `db` directory to create the schema and populate the tables.

## Copyright
Copyright (c) 2025, Shrikara Kaudambady
