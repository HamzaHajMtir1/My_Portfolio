import { type ComponentType, type SVGProps } from "react";

import {
  Activity,
  Boxes,
  Braces,
  Cloud,
  Code2,
  Container,
  Database,
  FileCheck2,
  FlaskConical,
  Globe,
  KanbanSquare,
  KeyRound,
  Network,
  NotebookPen,
  Package,
  Rocket,
  ScanSearch,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Users,
  Waypoints,
  Workflow,
  type LucideIcon,
} from "lucide-react";

import {
  ExpressMark,
  KubernetesMark,
  NextjsMark,
  SonarMark,
  TrivyMark,
  VercelMark,
  rasterIcon,
} from "@/components/icons";

// Small vector logos in /public/icons, inlined as components by @svgr/webpack.
import AngularSvg from "@/public/icons/angular.svg";
import BootstrapSvg from "@/public/icons/Bootstrap.svg";
import CSvg from "@/public/icons/C.svg";
import DjangoSvg from "@/public/icons/django.svg";
import DockerSvg from "@/public/icons/docker.svg";
import GitSvg from "@/public/icons/git.svg";
import GithubSvg from "@/public/icons/github.svg";
import JavaSvg from "@/public/icons/java.svg";
import MongoSvg from "@/public/icons/mongodb.svg";
import MysqlSvg from "@/public/icons/mysql.svg";
import NodeSvg from "@/public/icons/nodejs.svg";
import OdooSvg from "@/public/icons/odoo.svg";
import PhpSvg from "@/public/icons/PHP.svg";
import PostgresSvg from "@/public/icons/postgresql.svg";
import PrismaSvg from "@/public/icons/prisma.svg";
import PythonSvg from "@/public/icons/python.svg";
import ReactSvg from "@/public/icons/reactjs.svg";
import SpringSvg from "@/public/icons/Spring_Boot.svg";
import TailwindSvg from "@/public/icons/tailwindcss.svg";
import TypescriptSvg from "@/public/icons/typescript.svg";
import WordpressSvg from "@/public/icons/Wordpress.svg";

// Logos whose vendor SVGs were raster embeds: served as 128px PNGs instead.
const AwsSvg = rasterIcon("/icons/png/aws.png", "AwsIcon");
const AzureSvg = rasterIcon("/icons/png/azure.png", "AzureIcon");
const GithubActionsSvg = rasterIcon(
  "/icons/png/github-actions.png",
  "GithubActionsIcon",
);
const GrafanaSvg = rasterIcon("/icons/png/grafana.png", "GrafanaIcon");
const JenkinsSvg = rasterIcon("/icons/png/jenkins.png", "JenkinsIcon");
const LinuxSvg = rasterIcon("/icons/png/linux.png", "LinuxIcon");
const PrometheusSvg = rasterIcon("/icons/png/prometheus.png", "PrometheusIcon");
const TerraformSvg = rasterIcon("/icons/png/terraform.png", "TerraformIcon");

export type TechIconComponent = ComponentType<
  Omit<SVGProps<SVGSVGElement>, "ref"> & { size?: number | string }
>;

/** Accepts SVGR components, hand-written marks and Lucide icons. */
type AnyIcon = TechIconComponent | LucideIcon;

export type TechId =
  // Frontend
  | "react"
  | "react-native"
  | "expo"
  | "nextjs"
  | "angular"
  | "tailwind"
  | "bootstrap"
  | "typescript"
  // Backend
  | "nodejs"
  | "express"
  | "spring-boot"
  | "rest"
  | "java"
  | "python"
  | "django"
  | "php"
  | "c"
  // Data
  | "postgresql"
  | "mysql"
  | "mongodb"
  | "prisma"
  | "json"
  // Cloud
  | "azure"
  | "aks"
  | "acr"
  | "keyvault"
  | "aws"
  // DevOps
  | "docker"
  | "kubernetes"
  | "terraform"
  | "github-actions"
  | "cicd"
  | "jenkins"
  | "prometheus"
  | "grafana"
  // Security
  | "sonarqube"
  | "trivy"
  | "devsecops"
  | "sbom"
  // Tools
  | "git"
  | "github"
  | "linux"
  | "jira"
  | "notion"
  | "vercel"
  | "wordpress"
  | "odoo"
  // Generic diagram symbols
  | "user"
  | "browser"
  | "ingress"
  | "code"
  | "test"
  | "deploy"
  | "observability"
  | "database"
  | "cloud"
  | "container";

export interface Tech {
  id: TechId;
  name: string;
  icon: TechIconComponent;
  /** "logo" icons carry brand colors; "symbol" icons use currentColor. */
  kind: "logo" | "symbol";
  /** One-line description shown in tooltips and stack details. */
  blurb?: string;
}

const t = (
  id: TechId,
  name: string,
  icon: AnyIcon,
  kind: Tech["kind"],
  blurb?: string,
): Tech => ({ id, name, icon: icon as TechIconComponent, kind, blurb });

export const TECH: Record<TechId, Tech> = {
  react: t(
    "react",
    "React",
    ReactSvg,
    "logo",
    "Component-driven user interfaces",
  ),
  "react-native": t(
    "react-native",
    "React Native",
    ReactSvg,
    "logo",
    "Native mobile apps with React",
  ),
  expo: t(
    "expo",
    "Expo",
    Smartphone,
    "symbol",
    "React Native toolchain and runtime",
  ),
  nextjs: t(
    "nextjs",
    "Next.js",
    NextjsMark,
    "symbol",
    "React framework with SSR and static generation",
  ),
  angular: t(
    "angular",
    "Angular",
    AngularSvg,
    "logo",
    "Enterprise front-end framework",
  ),
  tailwind: t(
    "tailwind",
    "Tailwind CSS",
    TailwindSvg,
    "logo",
    "Utility-first styling",
  ),
  bootstrap: t(
    "bootstrap",
    "Bootstrap",
    BootstrapSvg,
    "logo",
    "CSS component framework",
  ),
  typescript: t(
    "typescript",
    "TypeScript",
    TypescriptSvg,
    "logo",
    "Typed JavaScript",
  ),

  nodejs: t(
    "nodejs",
    "Node.js",
    NodeSvg,
    "logo",
    "JavaScript runtime for services",
  ),
  express: t(
    "express",
    "Express.js",
    ExpressMark,
    "symbol",
    "Minimal Node.js API framework",
  ),
  "spring-boot": t(
    "spring-boot",
    "Spring Boot",
    SpringSvg,
    "logo",
    "Java back-end framework",
  ),
  rest: t(
    "rest",
    "REST APIs",
    Network,
    "symbol",
    "Resource-oriented HTTP API design",
  ),
  java: t(
    "java",
    "Java",
    JavaSvg,
    "logo",
    "General-purpose language for back ends",
  ),
  python: t(
    "python",
    "Python",
    PythonSvg,
    "logo",
    "Scripting, data and automation",
  ),
  django: t("django", "Django", DjangoSvg, "logo", "Python web framework"),
  php: t("php", "PHP", PhpSvg, "logo", "Server-side scripting"),
  c: t("c", "C", CSvg, "logo", "Systems programming fundamentals"),

  postgresql: t(
    "postgresql",
    "PostgreSQL",
    PostgresSvg,
    "logo",
    "Relational database",
  ),
  mysql: t("mysql", "MySQL", MysqlSvg, "logo", "Relational database"),
  mongodb: t("mongodb", "MongoDB", MongoSvg, "logo", "Document database"),
  prisma: t("prisma", "Prisma", PrismaSvg, "logo", "Type-safe ORM for Node.js"),
  json: t("json", "JSON data", Braces, "symbol", "Static structured content"),

  azure: t("azure", "Microsoft Azure", AzureSvg, "logo", "Cloud platform"),
  aks: t(
    "aks",
    "Azure AKS",
    KubernetesMark,
    "symbol",
    "Managed Kubernetes on Azure",
  ),
  acr: t(
    "acr",
    "Azure Container Registry",
    Package,
    "symbol",
    "Private container image registry",
  ),
  keyvault: t(
    "keyvault",
    "Azure Key Vault",
    KeyRound,
    "symbol",
    "Secrets, keys and certificates",
  ),
  aws: t("aws", "Amazon Web Services", AwsSvg, "logo", "Cloud platform"),

  docker: t("docker", "Docker", DockerSvg, "logo", "Containerization"),
  kubernetes: t(
    "kubernetes",
    "Kubernetes",
    KubernetesMark,
    "symbol",
    "Container orchestration",
  ),
  terraform: t(
    "terraform",
    "Terraform",
    TerraformSvg,
    "logo",
    "Infrastructure as Code",
  ),
  "github-actions": t(
    "github-actions",
    "GitHub Actions",
    GithubActionsSvg,
    "logo",
    "CI/CD workflows",
  ),
  cicd: t(
    "cicd",
    "CI/CD",
    Workflow,
    "symbol",
    "Continuous integration and delivery",
  ),
  jenkins: t("jenkins", "Jenkins", JenkinsSvg, "logo", "Automation server"),
  prometheus: t(
    "prometheus",
    "Prometheus",
    PrometheusSvg,
    "logo",
    "Metrics collection",
  ),
  grafana: t(
    "grafana",
    "Grafana",
    GrafanaSvg,
    "logo",
    "Dashboards and alerting",
  ),

  sonarqube: t(
    "sonarqube",
    "SonarQube",
    SonarMark,
    "symbol",
    "Static code quality analysis",
  ),
  trivy: t(
    "trivy",
    "Trivy",
    TrivyMark,
    "symbol",
    "Vulnerability scanning for images and code",
  ),
  devsecops: t(
    "devsecops",
    "DevSecOps",
    ShieldAlert,
    "symbol",
    "Security built into delivery",
  ),
  sbom: t("sbom", "SBOM", FileCheck2, "symbol", "Software bill of materials"),

  git: t("git", "Git", GitSvg, "logo", "Version control"),
  github: t(
    "github",
    "GitHub",
    GithubSvg,
    "logo",
    "Code hosting and collaboration",
  ),
  linux: t(
    "linux",
    "Linux",
    LinuxSvg,
    "logo",
    "Servers, shells and containers",
  ),
  jira: t("jira", "Jira", KanbanSquare, "symbol", "Issue tracking"),
  notion: t("notion", "Notion", NotebookPen, "symbol", "Docs and planning"),
  vercel: t(
    "vercel",
    "Vercel",
    VercelMark,
    "symbol",
    "Front-end hosting and edge network",
  ),
  wordpress: t(
    "wordpress",
    "WordPress",
    WordpressSvg,
    "logo",
    "Content management system",
  ),
  odoo: t("odoo", "Odoo", OdooSvg, "logo", "ERP and e-commerce platform"),

  user: t("user", "User", Users, "symbol"),
  browser: t("browser", "Browser", Globe, "symbol"),
  ingress: t(
    "ingress",
    "Ingress",
    Waypoints,
    "symbol",
    "Routes external traffic into the cluster",
  ),
  code: t("code", "Code", Code2, "symbol"),
  test: t("test", "Tests", FlaskConical, "symbol"),
  deploy: t("deploy", "Deploy", Rocket, "symbol"),
  observability: t("observability", "Observability", Activity, "symbol"),
  database: t("database", "Database", Database, "symbol"),
  cloud: t("cloud", "Cloud", Cloud, "symbol"),
  container: t("container", "Container", Container, "symbol"),
};

export function getTech(id: TechId): Tech {
  return TECH[id];
}

export const GENERIC_ICONS = {
  boxes: Boxes,
  scan: ScanSearch,
  shield: ShieldCheck,
} as const;
