# 🚀 AWS Secure 3-Tier Web Application Architecture

## 📌 Project Overview

This project demonstrates a secure, scalable, and highly available **3-tier web application architecture on AWS**.  
The architecture follows AWS best practices including **VPC isolation, Auto Scaling, HTTPS with ACM, Web Application Firewall (WAF), and Route 53 DNS integration**.

The application consists of:

- 🎨 **Frontend (Web Tier)** – React + Nginx
- ⚙ **Backend (App Tier)** – Node.js API
- 🗄 **Database (DB Tier)** – Amazon RDS (Private Subnet)

---

## 🏗 Architecture Diagram

![Architecture Diagram](https://github.com/jnvenkataramanan/jnvenkataramanan-aws-three-tier-web-architecture-workshop/blob/main/application-code/web-tier/src/assets/3TierArchitecture.png)


## 🏗 Architecture Flow

```
User
  │
  ▼
Route 53 (Custom Domain)
  │
  ▼
AWS WAF (IP Rate Limiting + Managed Rules)
  │
  ▼
Internet-facing ALB (HTTPS - ACM)
  │
  ▼
Web Tier Auto Scaling Group (EC2 + Nginx + React)
  │
  ▼
Internal ALB
  │
  ▼
App Tier Auto Scaling Group (Node.js API)
  │
  ▼
Amazon RDS (Private Subnet)
```


---

## 🔐 Security Implementation

- Custom VPC with Public and Private subnets
- Security Groups restricting inter-tier communication
- HTTPS enabled using **AWS Certificate Manager (ACM)**
- AWS WAF with:
  - IP Rate Limiting
  - AWS Managed Rule Groups (OWASP protection)
- RDS deployed in Private Subnet (No public access)

---

## ⚙️ AWS Services Used

- Amazon EC2
- Application Load Balancer (ALB)
- Auto Scaling Groups
- Amazon RDS
- AWS WAF
- Route 53
- AWS Certificate Manager (ACM)
- IAM Roles
- CloudWatch Logs & Monitoring
- VPC (Public & Private Subnets)

---

## 📂 Project Structure

```

aws-three-tier-web-architecture/
│
├── app-tier/ # Node.js Backend API
├── web-tier/ # React Frontend + Nginx
├── nginx-conf-file/ #nginx
└── README.md

```
---

## 🚀 Deployment Steps (High-Level)

1. Create VPC with Public & Private Subnets
2. Launch Web and App EC2 instances
3. Install and configure:
   - Nginx (Web Tier)
   - Node.js (App Tier)
4. Create Internal ALB (App Tier)
5. Create External ALB (Web Tier)
6. Configure HTTPS using ACM
7. Configure Route 53 domain
8. Attach AWS WAF to ALB
9. Create Launch Templates & Auto Scaling Groups
10. Test end-to-end connectivity

---

## 📊 High Availability & Scalability

- Multi-AZ deployment
- Auto Scaling Groups for Web & App tiers
- ALB health checks for fault tolerance
- Automatic instance replacement on failure

---

## 💰 Cost Optimization

- Used `t3.micro` instances (Free Tier eligible)
- Minimal CloudWatch log retention
- Limited WAF rule configuration
- No unnecessary managed services

---

## 🧠 Key Learnings

- Designing secure VPC architectures
- Implementing HTTPS and DNS integration
- Configuring Load Balancers and Auto Scaling
- Applying Web Security using AWS WAF
- Monitoring and logging with CloudWatch
- Building production-ready cloud architecture

---

## 🎯 Resume Project Summary

Built a secure, scalable AWS 3-tier web architecture using EC2, ALB, Auto Scaling, RDS, Route 53, WAF, and HTTPS with ACM following AWS Well-Architected best practices.

---

## 📌 Future Improvements

- Add CloudFront CDN
- Implement CI/CD pipeline
- Use AWS Secrets Manager
- Enable RDS Multi-AZ
- Add Infrastructure as Code (Terraform)

---

## 👨‍💻 Author

**J.N. VENKATARAMANAN**  
AWS | DevOps | Cloud Enthusiast  
