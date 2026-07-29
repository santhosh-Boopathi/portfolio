// ==========================================================================
// Edit YOUR real info here. Everything on the site is pulled from this file.
// Replace placeholder links (GitHub, LinkedIn, email, resume) with your own.
// ==========================================================================

export const profile = {
  name: 'Santhosh B',
  role: 'Cloud Engineer | AWS | Kubernetes | Terraform | DevOps',
  tagline:
    "I design, automate, and operate production cloud infrastructure on AWS — running EKS clusters, Terraform-managed environments, and Jenkins CI/CD pipelines for fintech platforms.",
  location: 'Coimbatore, Tamil Nadu, India',
  email: 'b.santhosh2682002@gmail.com', // TODO: replace with your real email
  github: 'https://github.com/santhosh-Boopathi', // TODO
  linkedin: 'https://www.linkedin.com/in/santhosh-boopathi/',
  resumeUrl: '/resume.pdf', // TODO: drop your resume PDF into /public/resume.pdf
}

export const heroStats = [
  { label: 'AWS Accounts Managed', value: 6, suffix: '+' },
  { label: 'EKS / ECS Services in Production', value: 10, suffix: '+' },
  { label: 'Jenkins Pipelines Built', value: 15, suffix: '+' },
  { label: 'Infra Managed as Code', value: 100, suffix: '%' },
]

export const about = {
  summary:
    "Cloud Engineer at Shellkode, working primarily on AWS infrastructure for GrayQuest Finance, alongside Finneva and SBFC. My day-to-day spans EKS and ECS deployments, Terraform-managed infrastructure, and Jenkins CI/CD pipelines across multiple AWS accounts in ap-south-1.",
  experienced: ['AWS', 'Kubernetes (EKS)', 'Terraform', 'Jenkins', 'Helm', 'Docker', 'Linux', 'External Secrets Operator'],
  strong: ['IAM & IRSA', 'VPC & Networking', 'Observability (Prometheus/Grafana/CloudWatch)', 'Container Orchestration', 'CI/CD Security'],
  timeline: [
    { year: 'Education', title: 'BE — Electronics & Communication Engineering', place: 'Bannari Amman Institute of Technology' },
    { year: 'Current', title: 'Cloud Engineer', place: 'Shellkode — supporting GrayQuest Finance, Finneva, SBFC' },
    { year: 'Focus', title: 'EKS Platform Reliability & CI/CD', place: 'Production Jenkins-on-EKS, RBAC/JCasC, ECS→EKS migrations' }
  ],
}

// Skill groups with proficiency used for animated bars.
// Levels are self-assessed and intentionally conservative — edit freely.
export const skillGroups = [
  {
    category: 'Cloud — AWS',
    skills: [
      { name: 'Amazon EKS', level: 90 },
      { name: 'EC2 / VPC / IAM', level: 88 },
      { name: 'ALB / Route 53 / ACM', level: 85 },
      { name: 'Secrets Manager / KMS / ECS', level: 80 },
    ],
  },
  {
    category: 'Containers & Orchestration',
    skills: [
      { name: 'Kubernetes (Deployments, HPA, Ingress)', level: 88 },
      { name: 'Helm', level: 85 },
      { name: 'Docker', level: 82 },
      { name: 'Karpenter / Node Groups', level: 75 },
    ],
  },
  {
    category: 'Infrastructure as Code',
    skills: [
      { name: 'Terraform', level: 85 },
      { name: 'CloudFormation (basics)', level: 40 },
    ],
  },
  {
    category: 'CI/CD',
    skills: [
      { name: 'Jenkins (JCasC, RBAC, pipelines)', level: 88 },
      { name: 'GitHub Actions', level: 55 },
      { name: 'Kaniko / ECR', level: 80 },
    ],
  },
  {
    category: 'Monitoring & Observability',
    skills: [
      { name: 'Prometheus', level: 70 },
      { name: 'Grafana / Grafana Alloy', level: 72 },
      { name: 'CloudWatch', level: 80 },
    ],
  },
  {
    category: 'Linux & Scripting',
    skills: [
      { name: 'Linux Administration (Ubuntu/Amazon Linux)', level: 85 },
      { name: 'Bash Scripting', level: 80 },
      { name: 'Python (automation basics)', level: 55 },
    ],
  },
  {
    category: 'Security',
    skills: [
      { name: 'IAM / IRSA / OIDC', level: 85 },
      { name: 'External Secrets Operator', level: 80 },
      { name: 'WAF', level: 60 },
    ],
  },
]

// Real, discussed projects only. Status is explicit — nothing fictional.
export const projects = [
  {
    id: 'ecs-eks-migration',
    title: 'ECS → EKS Migration (GrayQuest)',
    status: 'In Progress',
    description:
      'Migrating multiple GrayQuest microservices (eduloan_backend, admissions_consumer, webhooks_service, credit-backend, and more) from Amazon ECS to EKS, standardizing deployments with Helm and Jenkins.',
    problem:
      'Services ran on ECS with inconsistent deployment workflows, environment-specific config drift, and no centralized secret management pattern.',
    solution:
      'Built Helm charts per service, standardized ExternalSecret sync stages, and wrote Jenkins pipelines using Kubernetes pod agents and Kaniko for ARM64 image builds.',
    services: ['Amazon EKS', 'Amazon ECS', 'ECR', 'ALB', 'IAM', 'External Secrets', 'Route 53'],
    challenges: [
      'Preserving vendor-whitelisted egress IPs during migration (credit-backend) via cross-account EIP transfer + dedicated NAT Gateway',
      'CrashLoopBackOff and health-check timing differences between ECS and EKS',
      'ExternalSecret synchronization failures',
    ],
    outcome: 'Standardized, Kubernetes-native deployment pattern replacing ad-hoc ECS task definitions, with centralized secrets and repeatable Jenkins pipelines.',
    stack: ['Terraform', 'Helm', 'Jenkins', 'Kaniko', 'AWS'],
    architecture: ['Developer', 'GitHub', 'Jenkins', 'Amazon ECR', 'Amazon EKS', 'AWS ALB', 'Users'],
  },
  {
    id: 'jenkins-eks',
    title: 'Jenkins-on-EKS CI/CD Platform (GrayQuest Production)',
    status: 'Completed / Ongoing Support',
    description:
      'Own and operate the production Jenkins instance running on EKS, including authentication, authorization, and pipeline reliability.',
    problem:
      'Needed centralized, role-based access control for Jenkins and a stable production deployment after a stuck Helm release (pending-upgrade state).',
    solution:
      'Configured RBAC via the Role Strategy plugin and JCasC, resolved a stuck Helm revision through a controlled rollback, and rebuilt Google OIDC SSO for authentication.',
    services: ['Amazon EKS', 'IAM', 'IRSA'],
    challenges: [
      'Helm stuck in pending-upgrade state (resolved via rollback)',
      'PVC and plugin conflicts causing crash-looping',
      'Reconciling Terraform state drift from mixed helm/terraform operations',
    ],
    outcome: 'Restored a stable, access-controlled Jenkins platform used for CI/CD across GrayQuest microservices.',
    stack: ['Jenkins', 'JCasC', 'Helm', 'Kubernetes', 'Google OIDC'],
    architecture: ['Developer', 'GitHub', 'Jenkins (EKS)', 'Docker / Kaniko Build', 'Amazon ECR', 'Helm Deploy', 'EKS Workloads'],
  },
  {
    id: 'gqbeaver-sso',
    title: 'CloudBeaver SSO on EKS (GQBeaver)',
    status: 'Completed',
    description:
      'Set up Google SSO for CloudBeaver (a web-based database client) running on non-production EKS, fronted by oauth2-proxy.',
    problem: 'Needed centralized Google authentication in front of an internal database tool without building custom auth.',
    solution: 'Deployed oauth2-proxy as an authentication layer in front of CloudBeaver, working through five sequential configuration issues to reach a working state.',
    services: ['Amazon EKS', 'Secrets Manager', 'IAM'],
    challenges: ['OAuth redirect and cookie configuration', 'ExternalSecret UpdateFailed for admin credentials (tracked separately)'],
    outcome: 'Working Google SSO in front of CloudBeaver on non-prod EKS.',
    stack: ['oauth2-proxy', 'Kubernetes', 'Helm', 'External Secrets'],
    architecture: ['User', 'Google OAuth', 'oauth2-proxy', 'CloudBeaver', 'EKS Non-Prod'],
  },
  {
    id: 'eks-1-34-upgrade',
    title: 'EKS 1.33 → 1.34 Upgrade Readiness (Non-Prod)',
    status: 'In Progress',
    description:
      'Assessed the GrayQuest non-production EKS cluster for a Kubernetes 1.33 → 1.34 upgrade.',
    problem: 'Several add-ons were not yet compatible with 1.34: an outdated aws-ebs-csi-driver, Karpenter v1.7.0, and an old external-secrets chart version.',
    solution: 'Produced exact Terraform diffs across the relevant modules and a recommended apply sequence to upgrade add-ons before the control plane.',
    services: ['Amazon EKS', 'EBS CSI Driver', 'Karpenter', 'External Secrets Operator'],
    challenges: ['Add-on version compatibility matrix', 'Sequencing upgrades to avoid downtime'],
    outcome: 'A validated upgrade plan ready to execute against non-prod ahead of a production upgrade.',
    stack: ['Terraform', 'Kubernetes', 'Karpenter'],
    architecture: ['Terraform Plan', 'EBS CSI Update', 'Karpenter Update', 'External Secrets Update', 'Control Plane Upgrade'],
  },
  {
    id: 'monitoring-daemonset',
    title: 'Grafana Alloy Log Pipeline Fix',
    status: 'Completed',
    description:
      'Reconfigured Grafana Alloy on GrayQuest non-prod EKS from a gateway-only Deployment to a DaemonSet with active pod log scraping.',
    problem: 'Loki logs were missing the service_name label, making logs hard to filter by service.',
    solution: 'Switched Alloy to a DaemonSet using loki.source.kubernetes for direct pod log scraping.',
    services: ['Amazon EKS', 'CloudWatch (comparison baseline)'],
    challenges: ['DaemonSet resource sizing', 'Correct Kubernetes discovery relabeling'],
    outcome: 'Logs in Loki now carry correct service_name labels, improving searchability in Grafana.',
    stack: ['Grafana Alloy', 'Loki', 'Kubernetes'],
    architecture: ['Pods (per node)', 'Grafana Alloy DaemonSet', 'Loki', 'Grafana Dashboards'],
  },
  {
    id: 'dr-ami-pipeline',
    title: 'Cross-Region DR AMI Automation',
    status: 'Completed',
    description: 'Built a cross-account, cross-region AMI copy pipeline (Mumbai → Hyderabad) for disaster recovery.',
    problem: 'Needed automated, repeatable AMI replication across regions and accounts without manual copying.',
    solution: 'Used EventBridge + Lambda + AWS Backup, resolving a KMS kms:ViaService condition bug and correctly extracting AMI IDs from describe_backup_job().',
    services: ['EventBridge', 'Lambda', 'AWS Backup', 'KMS', 'EC2/AMI'],
    challenges: ['KMS cross-account key policy conditions', 'Parsing AMI ID out of backup job metadata'],
    outcome: 'Automated DR AMI replication between regions, removing a manual operational step.',
    stack: ['Python (Lambda)', 'EventBridge', 'AWS Backup'],
    architecture: ['AWS Backup (Mumbai)', 'EventBridge Rule', 'Lambda', 'KMS Cross-Account', 'AMI Copy (Hyderabad)'],
  },
]

export const experience = [
  {
    title: 'Cloud Engineer',
    company: 'Shellkode',
    period: 'Current',
    points: [
      'Support GrayQuest Finance production and non-production AWS infrastructure, alongside Finneva and SBFC accounts.',
      'Own EKS/ECS deployments, Terraform-managed infrastructure, and Jenkins CI/CD pipelines across multiple AWS accounts (primarily ap-south-1).',
      'Lead RBAC and authentication hardening for production Jenkins-on-EKS (Role Strategy plugin, JCasC, Google OIDC).',
      'Drive ECS → EKS migrations for GrayQuest microservices with a focus on secret management and deployment standardization.',
      'Investigate and resolve production incidents: CrashLoopBackOff, ExternalSecret sync failures, Ingress/health-check issues, Helm stuck states.',
      'Assess and plan EKS version upgrades, validating add-on compatibility (EBS CSI, Karpenter, External Secrets) before execution.',
    ],
  },
]

export const certifications = [
  { name: 'AWS Certified', status: 'Held / In Progress' }, // TODO: set exact cert name + status
  { name: 'CKA (Certified Kubernetes Administrator)', status: 'Planned' },
  { name: 'Terraform Associate', status: 'Planned' },
]

export const terminalCommands = {
  whoami: 'santhosh-b',
  role: 'Cloud Engineer @ Shellkode',
  skills: ['AWS', 'Kubernetes (EKS)', 'Terraform', 'Jenkins', 'Helm', 'Docker', 'Linux', 'Bash'],
  focus: ['ECS → EKS Migrations', 'Jenkins RBAC & CI/CD', 'EKS Upgrades', 'Secrets Management'],
}
