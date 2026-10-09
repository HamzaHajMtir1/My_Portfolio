import { SiPrisma, SiNextdotjs } from "react-icons/si";

import { type SkillsShowcaseProps } from "@/components/skills/skills-showcase";

// Languages
import PythonSvg from "@/public/icons/python.svg";
import ReactjsSvg from "@/public/icons/reactjs.svg";
import TailwindcssSvg from "@/public/icons/tailwindcss.svg";
import SpringSvg from "@/public/icons/Spring_Boot.svg";
import CSvg from "@/public/icons/C.svg";
import JavaSvg from "@/public/icons/java.svg";
import PHPSvg from "@/public/icons/PHP.svg";
import BootstrapSvg from "@/public/icons/Bootstrap.svg";
import DjangoSVG from "@/public/icons/django.svg";
import RestApiSvg from "@/public/icons/RestApi.svg";

// CMS
import WordPressSvg from "@/public/icons/Wordpress.svg";

// ERP
import OdooSVG from "@/public/icons/odoo.svg";

// Database and ORMS
import MongoDBSvg from "@/public/icons/mongodb.svg";
import PostgressSvg from "@/public/icons/postgresql.svg";
import MysqlSvg from "@/public/icons/mysql.svg";

// Tools and Tech
import GitSvg from "@/public/icons/git.svg";
import DockerSvg from "@/public/icons/docker.svg";
import AngularSvg from "@/public/icons/angular.svg";
import LinuxSvg from "@/public/icons/linux.svg";
import GitHubSvg from "@/public/icons/github.svg";
import GitHubActionsSvg from "@/public/icons/GitHubActions.svg";
import TerraformSvg from "@/public/icons/Terraform.svg";
import JenkinsSvg from "@/public/icons/jenkines.svg";

// Cloud & DevOps
import AzureSvg from "@/public/icons/Azure.svg";
import AwsSvg from "@/public/icons/Aws.svg";
import KubernetesSvg from "@/public/icons/Kubernetes.svg";
import DockerComposeSvg from "@/public/icons/DockerCompose.svg";
import CloudDeploymentSvg from "@/public/icons/CloudDeployment.svg";
import DevSecOpsSvg from "@/public/icons/DevSecOps.svg";

// Monitoring & Observability
import PrometheusSvg from "@/public/icons/Prometheus.svg";
import GarafanaSvg from "@/public/icons/Garafana.svg";

// Infrastructure & Storage
import NasSvg from "@/public/icons/Nas.svg";
import QnapSvg from "@/public/icons/Qnap.svg";
import StorageManagementSvg from "@/public/icons/StorageManagement.svg";

// Security & Quality
import SonarQubeSvg from "@/public/icons/SonarQube.svg";
import SonarCloudSvg from "@/public/icons/SonarCloud.svg";

export const SKILLS_DATA: SkillsShowcaseProps["skills"] = [
  {
    sectionName: "Cloud & DevOps",
    skills: [
      {
        name: "Azure",
        icon: AzureSvg,
      },
      {
        name: "AWS",
        icon: AwsSvg,
      },
      {
        name: "Docker",
        icon: DockerSvg,
      },
      {
        name: "Kubernetes",
        icon: KubernetesSvg,
      },
      {
        name: "Terraform",
        icon: TerraformSvg,
      },
      {
        name: "GitHub Actions",
        icon: GitHubActionsSvg,
      },
      {
        name: "Jenkins",
        icon: JenkinsSvg,
      },
      {
        name: "Linux",
        icon: LinuxSvg,
      },
      {
        name: "Docker Compose",
        icon: DockerComposeSvg,
      },
      {
        name: "Cloud Deployment",
        icon: CloudDeploymentSvg,
      },
      {
        name: "DevSecOps",
        icon: DevSecOpsSvg,
      },
    ],
  },
  {
    sectionName: "Monitoring & Observability",
    skills: [
      {
        name: "Prometheus",
        icon: PrometheusSvg,
      },
      {
        name: "Grafana",
        icon: GarafanaSvg,
      },
    ],
  },
  {
    sectionName: "Infrastructure & Storage",
    skills: [
      {
        name: "NAS",
        icon: NasSvg,
      },
      {
        name: "QNAP",
        icon: QnapSvg,
      },
      {
        name: "Storage Management",
        icon: StorageManagementSvg,
      },
    ],
  },
  {
    sectionName: "Programming languages, Frameworks and Libraries",
    skills: [
      {
        name: "Nextjs",
        icon: SiNextdotjs,
      },
      {
        name: "Reactjs",
        icon: ReactjsSvg,
      },
      {
        name: "Angular",
        icon: AngularSvg,
      },
      {
        name: "SpringBoot",
        icon: SpringSvg,
      },
      {
        name: "Tailwindcss",
        icon: TailwindcssSvg,
      },
      {
        name: "Bootstrap",
        icon: BootstrapSvg,
      },
      {
        name: "Python",
        icon: PythonSvg,
      },
      {
        name: "Django",
        icon: DjangoSVG,
      },
      {
        name: "Java",
        icon: JavaSvg,
      },
      {
        name: "C Programming Language",
        icon: CSvg,
      },
      {
        name: "PHP",
        icon: PHPSvg,
      },
    ],
  },
  {
    sectionName: "Databases and ORMs",
    skills: [
      {
        name: "Prisma",
        icon: SiPrisma,
      },
      {
        name: "MySQL",
        icon: MysqlSvg,
      },
      {
        name: "PostgreSQL",
        icon: PostgressSvg,
      },
      {
        name: "MongoDB",
        icon: MongoDBSvg,
      },
    ],
  },
  {
    sectionName: "Development & Tools",
    skills: [
      {
        name: "Git",
        icon: GitSvg,
      },
      {
        name: "GitHub",
        icon: GitHubSvg,
      },
      {
        name: "Rest API",
        icon: RestApiSvg,
      },
      {
        name: "Wordpress",
        icon: WordPressSvg,
      },
      {
        name: "Odoo",
        icon: OdooSVG,
      },
    ],
  },
  {
    sectionName: "Security & Quality",
    skills: [
      {
        name: "SonarQube",
        icon: SonarQubeSvg,
      },
  //    {
   //     name: "SonarCloud",
   //     icon: SonarCloudSvg,
   //   },
    ],
  },
];
