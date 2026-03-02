# 🔐 Secure Microservices Architecture with Keycloak (Spring Boot + Angular)

This project demonstrates how to secure a microservices architecture
based on Spring Boot and Angular using Keycloak as an Identity and
Access Management server.

------------------------------------------------------------------------

## 🏗 Project Architecture

-   Frontend: Angular
-   Backend Microservices: Spring Boot
-   Security: Keycloak (OAuth2 / OpenID Connect)
-   Communication: OpenFeign
-   Database: H2 (In-Memory)

### Microservices:

-   inventory-service (Port 8087)
-   order-service
-   Angular Frontend secured with Keycloak

------------------------------------------------------------------------

# 📌 Part 1 -- Keycloak Configuration

1.  Download and start Keycloak 
2.  Create an Admin account
3.  Create a Realm: bdcc-realm
4.  Create Clients:
    -   ecom-client-ang (Angular - public)
    -   Backend clients (confidential)
5.  Create Users
6.  Create Roles: ADMIN, USER
7.  Assign Roles to Users

------------------------------------------------------------------------

# 🧪 Postman Tests

-   Authentication with Password Grant
-   Analyze JWT (Access Token & Refresh Token)
-   Authentication with Refresh Token
-   Authentication using Client ID & Client Secret
-   Modify Access & Refresh Token settings

------------------------------------------------------------------------

# 🔐 Angular Security

-   keycloak-angular integration
-   Custom AuthGuard
-   Role-based route protection
-   Keycloak initialization using APP_INITIALIZER

------------------------------------------------------------------------

# 🔐 Microservices Security

Each microservice is configured as:

spring.security.oauth2.resourceserver.jwt.issuer-uri=http://localhost:8080/realms/bdcc-realm

Features: - JWT Resource Server - Stateless session management - CORS
enabled - CSRF disabled - Custom JwtAuthConverter to extract Keycloak
roles

------------------------------------------------------------------------

# 🔄 Token Propagation Between Microservices

-   Extract current JWT
-   Inject automatically using FeignInterceptor
-   Add Authorization: Bearer `<access_token>`{=html} header

------------------------------------------------------------------------

# 🛠 Technologies Used

-   Spring Boot
-   Spring Security
-   Spring Cloud OpenFeign
-   Angular
-   Keycloak
-   OAuth2 / OpenID Connect
-   JWT

------------------------------------------------------------------------

# ▶️ Run the Project

1.  Start Keycloak: bin/kc.bat start-dev

2.  Run inventory-service: mvn spring-boot:run

3.  Run order-service: mvn spring-boot:run

4.  Run Angular: ng serve

------------------------------------------------------------------------

# 🎯 Learning Objectives

-   Secure microservices architecture
-   Configure Keycloak
-   Manage roles & JWT
-   Propagate token between services
-   Secure Angular application

------------------------------------------------------------------------

# 👨‍💻 Author

Saif Dine Hassidou\
Full Stack Developer -- Spring Boot \| Angular \| Microservices \|
Security
