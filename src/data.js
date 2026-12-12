// ==========================================================================
// Portfolio Data — Everything on the site is loaded from this file.
// ==========================================================================

export const profile = {
  name: 'Santhosh B',
  role: 'Cloud / DevOps Engineer | AWS | Kubernetes | Terraform | ArgoCD',
  tagline:
    "I design, automate, and operate production cloud infrastructure on AWS — running EKS clusters with Karpenter Spot nodes, Terraform-managed environments, Jenkins/ArgoCD GitOps pipelines, and full-stack Grafana observability.",
  location: 'Coimbatore, Tamil Nadu, India',
  email: 'b.santhosh2682002@gmail.com',
  github: 'https://github.com/santhosh-Boopathi',
  linkedin: 'https://www.linkedin.com/in/santhosh-boopathi/',
  resumeUrl: '/resume.pdf',
}

export const heroStats = [
  { label: 'AWS Accounts Managed', value: 6, suffix: '+' },
  { label: 'EKS / ECS Services in Production', value: 15, suffix: '+' },
  { label: 'CI/CD & GitOps Pipelines', value: 20, suffix: '+' },
  { label: 'Infra Managed as Code', value: 100, suffix: '%' },
]

export const about = {
  summary:
    "Cloud / DevOps Engineer at Shellkode, managing multi-account AWS infrastructure across non-production, UAT, pre-production, and production environments. My day-to-day spans EC2/ECS-to-EKS migrations, Karpenter Spot optimization, Terraform IaC, Jenkins CI + ArgoCD GitOps CD, and observability with Prometheus, Grafana, Loki, Mimir, Tempo, and Alloy.",
  experienced: [
    'AWS',
    'Kubernetes (EKS)',
    'Terraform',
    'ArgoCD',
    'Jenkins',
    'Helm',
    'Docker',
    'Linux',
    'Git & GitHub',
  ],
  strong: [
    'Karpenter Spot & Right-Sizing',
    'IAM & IRSA',
    'VPC, ALB & CloudFront (OAC)',
    'Observability (Prometheus / Grafana / Loki / Mimir / Tempo / Alloy)',
    'CI/CD & GitOps Security',
  ],
  timeline: [
    {
      year: 'Education',
      title: 'B.E. — Electronics & Communication Engineering',
      place: 'Bannari Amman Institute of Technology (2024)',
    },
    {
      year: 'Current',
      title: 'Cloud / DevOps Engineer',
      place: 'Shellkode — Multi-account AWS, EKS, Terraform & GitOps',
    },
    {
      year: 'Focus',
      title: 'EKS Platform, GitOps & FinOps',
      place: 'EC2/ECS→EKS migrations, ArgoCD, Karpenter Spot & LGTM observability',
    },
  ],
}

export const skillGroups = [
  {
    category: 'Cloud — AWS',
    skills: [
      { name: 'Amazon EKS', level: 90 },
      { name: 'EC2 / VPC / IAM', level: 88 },
      { name: 'ALB / Route 53 / ACM / CloudFront (OAC)', level: 86 },
      { name: 'S3 / SQS / Secrets Manager / CloudTrail', level: 84 },
    ],
  },
  {
    category: 'Containers & Orchestration',
    skills: [
      { name: 'Kubernetes (Deployments, HPA, Ingress)', level: 88 },
      { name: 'Helm & External Secrets Operator', level: 86 },
      { name: 'Docker & Kaniko', level: 85 },
      { name: 'Karpenter (Spot) / VPA / Goldilocks', level: 82 },
    ],
  },
  {
    category: 'Infrastructure as Code',
    skills: [
      { name: 'Terraform (Multi-Account Modules & Imports)', level: 86 },
      { name: 'CloudFormation (basics)', level: 40 },
    ],
  },
  {
    category: 'CI/CD & GitOps',
    skills: [
      { name: 'ArgoCD (GitOps & ApplicationSets)', level: 84 },
      { name: 'Jenkins (JCasC, RBAC, K8s Agents)', level: 88 },
      { name: 'Git / GitHub & Crane (ECR Promotion)', level: 85 },
    ],
  },
  {
    category: 'Monitoring & Observability',
    skills: [
      { name: 'Prometheus & Mimir', level: 80 },
      { name: 'Grafana & Grafana Alloy', level: 82 },
      { name: 'Loki & Tempo', level: 78 },
      { name: 'AWS CloudWatch & Datadog APM', level: 82 },
    ],
  },
  {
    category: 'Linux & Networking',
    skills: [
      { name: 'Linux Administration (Ubuntu / Amazon Linux)', level: 86 },
      { name: 'Bash & PowerShell Scripting', level: 80 },
      { name: 'DNS / SSL-TLS / CORS / VPN', level: 82 },
    ],
  },
  {
    category: 'Security',
    skills: [
      { name: 'IAM / IRSA / OIDC', level: 86 },
      { name: 'External Secrets Operator (v1)', level: 84 },
      { name: 'WAF / GuardDuty / Trivy / Semgrep', level: 72 },
    ],
  },
]

export const projects = [
  {
    id: 'ecs-eks-migration',
    title: 'EC2 & ECS → Amazon EKS Migration',
    status: 'Completed / Ongoing',
    description:
      'Migrated containerized microservices and VM-based workloads from Amazon ECS and EC2 across multi-account AWS environments into standardized Amazon EKS clusters.',
    problem:
      'Workloads ran on ECS and EC2 with inconsistent deployment workflows, environment config drift, and fragmented secret management.',
    solution:
      'Standardized namespaces across non-prod, UAT, pre-prod, and prod, built reusable Helm charts, integrated External Secrets Operator with AWS Secrets Manager, and configured ALB Ingress.',
    services: ['Amazon EKS', 'Amazon ECS', 'EC2', 'ECR', 'ALB', 'IAM / IRSA', 'External Secrets', 'Route 53'],
    challenges: [
      'Preserving vendor-whitelisted egress IPs via cross-account EIP transfer and dedicated NAT Gateways',
      'Resolving CrashLoopBackOff, liveness probe timeouts, and health-check differences',
      'Zero-duplicate cutover of scheduled background cron workers from EC2 VMs to EKS',
    ],
    outcome: 'Unified, Kubernetes-native deployment model across all environments with centralized secrets and high availability.',
    stack: ['Terraform', 'Helm', 'Kubernetes', 'AWS'],
    architecture: ['Developer', 'GitHub', 'Jenkins CI', 'Amazon ECR', 'ArgoCD / Helm', 'Amazon EKS', 'AWS ALB'],
  },
  {
    id: 'argocd-gitops',
    title: 'Jenkins CD → ArgoCD GitOps & Cross-Account ECR Promotion',
    status: 'In Progress / Live in Non-Prod',
    description:
      'Modernized CI/CD by keeping Jenkins for CI (build, test, security scans) and transitioning CD from Jenkins to ArgoCD GitOps with digest-preserving cross-account image promotion.',
    problem:
      'Coupled Jenkins CI/CD jobs led to configuration drift across environments and lacked declarative GitOps visibility.',
    solution:
      'Separated CI and CD: Jenkins builds and scans images into Non-Prod ECR; ArgoCD ApplicationSets sync Helm releases across non-prod, while Prod CD uses crane to promote verified digests to Prod ECR.',
    services: ['Amazon EKS', 'Amazon ECR', 'IAM / IRSA'],
    challenges: [
      'Enforcing build-once artifact promotion across separate Non-Prod and Prod AWS accounts',
      'Adding SAST/SCA/container scanning (Semgrep, Gitleaks, govulncheck, Trivy) into CI',
      'Migrating stored Helm release manifests from ExternalSecret v1beta1 to v1 via helm-mapkubeapis',
    ],
    outcome: 'Auditable GitOps deployments in non-prod and digest-verified cross-account promotion for production.',
    stack: ['ArgoCD', 'Jenkins', 'Helm', 'Kaniko', 'Crane'],
    architecture: ['GitHub', 'Jenkins CI + Scans', 'Non-Prod ECR', 'Crane Copy', 'Prod ECR', 'ArgoCD / Helm', 'EKS'],
  },
  {
    id: 'karpenter-spot-rightsizing',
    title: 'Karpenter Spot Migration & Prod Right-Sizing',
    status: 'Completed / Ongoing',
    description:
      'Migrated non-production and production EKS workloads onto AWS Spot instances using Karpenter and right-sized pod CPU/memory using Grafana and Mimir metrics.',
    problem:
      'On-Demand node groups and oversized pod requests drove high EKS compute costs.',
    solution:
      'Configured dedicated Karpenter NodePools and EC2NodeClasses for Spot capacity, tuned pod disruption budgets (PDBs) and anti-affinity rules, and adjusted CPU/memory requests using Grafana/Mimir/VPA/Goldilocks data.',
    services: ['Amazon EKS', 'EC2 Spot', 'Karpenter', 'VPA'],
    challenges: [
      'Handling Spot interruption notices gracefully with PodDisruptionBudgets and preStop hooks',
      'Balancing required vs preferred podAntiAffinity so autoscaling is not blocked on Spot nodes',
      'Eliminating OOMKills while reclaiming over-provisioned memory and CPU',
    ],
    outcome: 'Significant EKS compute cost savings while maintaining production stability and fast autoscaling.',
    stack: ['Karpenter', 'Kubernetes', 'Grafana', 'Mimir', 'Prometheus'],
    architecture: ['Karpenter NodePool', 'EC2 Spot Nodes', 'EKS Pods + PDB', 'Prometheus / Alloy', 'Mimir', 'Grafana'],
  },
  {
    id: 'cloudfront-oac-hardening',
    title: 'CloudFront + OAC Private S3 Security Hardening',
    status: 'Completed',
    description:
      'Secured public S3 media buckets in UAT and Production behind Amazon CloudFront with Origin Access Control (OAC), ACM certificates, and Route 53 DNS.',
    problem:
      'Public S3 bucket policies triggered Critical/High security posture and GuardDuty findings and blocked account-level Block Public Access.',
    solution:
      'Provisioned CloudFront distributions with OAC, us-east-1 ACM certificates, and Route 53 records; coordinated zero-downtime application cutover before locking down S3 policies and enabling Block Public Access.',
    services: ['Amazon CloudFront', 'Amazon S3', 'AWS ACM', 'Route 53', 'GuardDuty'],
    challenges: [
      'Sequencing CloudFront + app URL migration ahead of S3 ACL/BPA enforcement to avoid upload failures',
      'Managing public vs private Route 53 zones and cross-account DNS records',
    ],
    outcome: 'Eliminated public S3 exposure and resolved Critical/High S3 posture findings.',
    stack: ['CloudFront', 'S3 OAC', 'ACM', 'Route 53', 'Terraform'],
    architecture: ['Users', 'Route 53', 'CloudFront (ACM)', 'Origin Access Control', 'Private S3 Bucket'],
  },
  {
    id: 'lgtm-observability',
    title: 'Grafana LGTM Stack & Production Incident Triage',
    status: 'Completed / Ongoing',
    description:
      'Operated full-stack observability using Grafana Alloy, Prometheus, Mimir, Loki, and Tempo alongside CloudWatch and Datadog APM.',
    problem:
      'Missing pod log labels and duplicate kubelet scrape targets caused noisy false-positive alerts and made cross-service latency debugging difficult.',
    solution:
      'Reconfigured Grafana Alloy as a DaemonSet for proper Loki service_name labeling, identified orphaned scrape services causing doubled metrics, and used Tempo/APM traces + RDS Performance Insights for root-cause analysis.',
    services: ['Amazon EKS', 'RDS / Aurora', 'CloudWatch'],
    challenges: [
      'Tracing downstream SocketTimeoutException and Aurora connection spikes during live incidents',
      'Tuning Kubernetes liveness/readiness probes and alert thresholds to cut alert noise',
    ],
    outcome: 'Accurate metrics, searchable Loki logs, faster MTTR on production incidents, and reliable Email/Slack alerting.',
    stack: ['Grafana', 'Prometheus', 'Mimir', 'Loki', 'Tempo', 'Alloy'],
    architecture: ['EKS Pods & Nodes', 'Grafana Alloy', 'Prometheus / Mimir / Loki / Tempo', 'Grafana', 'Slack / Email Alerts'],
  },
  {
    id: 'jenkins-eks',
    title: 'Jenkins-on-EKS CI/CD Platform & RBAC',
    status: 'Completed',
    description:
      'Operate production Jenkins running on EKS with JCasC, Role-Based Access Control, and Google OIDC SSO.',
    problem:
      'Needed centralized RBAC for Jenkins and recovery from a stuck Helm pending-upgrade release.',
    solution:
      'Configured Role Strategy plugin via JCasC, recovered the Helm release cleanly, and rebuilt Google OIDC authentication.',
    services: ['Amazon EKS', 'IAM', 'IRSA'],
    challenges: [
      'Recovering stuck Helm releases without disrupting running builds',
      'Reconciling Terraform state drift across Helm and AWS resources',
    ],
    outcome: 'Stable, access-controlled Jenkins platform powering CI/CD across microservices.',
    stack: ['Jenkins', 'JCasC', 'Helm', 'Kubernetes', 'Google OIDC'],
    architecture: ['Developer', 'GitHub', 'Jenkins (EKS)', 'Kaniko Build', 'Amazon ECR', 'EKS Workloads'],
  },
]

export const experience = [
  {
    title: 'Cloud / DevOps Engineer',
    company: 'Shellkode',
    period: 'Current',
    points: [
      'Manage multi-account AWS infrastructure across non-production, UAT, pre-production, and production environments.',
      'Lead EC2 & ECS to Amazon EKS migrations with standardized Helm charts, ALB Ingress, and External Secrets Operator.',
      'Transition continuous delivery from Jenkins to ArgoCD GitOps while maintaining Jenkins CI pipelines and cross-account ECR promotion.',
      'Implement Karpenter Spot instance migrations and perform pod CPU/memory right-sizing using Grafana, Mimir, VPA, and Goldilocks.',
      'Provision and maintain AWS infrastructure (VPC, EKS, ECR, S3, CloudFront, ACM, RDS, Secrets Manager) via modular Terraform.',
      'Operate the Grafana observability stack (Alloy, Prometheus, Mimir, Loki, Tempo) with CloudWatch and Datadog APM for incident triage.',
    ],
  },
]

export const certifications = [
  { name: 'AWS Certified', status: 'Held / In Progress' },
  { name: 'CKA (Certified Kubernetes Administrator)', status: 'Planned' },
  { name: 'Terraform Associate', status: 'Planned' },
]

export const terminalCommands = {
  whoami: 'santhosh-b',
  role: 'Cloud / DevOps Engineer @ Shellkode',
  skills: ['AWS', 'Kubernetes (EKS)', 'Terraform', 'ArgoCD', 'Jenkins', 'Docker', 'Helm', 'Prometheus', 'Grafana', 'Loki', 'Mimir', 'Tempo'],
  focus: ['EC2/ECS → EKS Migrations', 'ArgoCD GitOps', 'Karpenter Spot & Right-Sizing', 'LGTM Observability'],
}
