import { Database, BarChart3, Binary, Layout, Award, Rocket, LucideIcon } from 'lucide-react';

export interface Project {
  id: number;
  title: string;
  description: string;
  category: 'SQL' | 'Power BI' | 'Other';
  link: string;
  tools: string[];
  icon: LucideIcon;
}

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Launching Airbnb Sydney",
    description: "In-depth analysis of Sydney's Airbnb market using SQL to identify optimal launch strategies and market trends.",
    category: 'SQL',
    link: "https://github.com/Civtor86/SQL_Basic_Data_Querying",
    tools: ["SQL", "Data Exploration", "Market Analysis"],
    icon: Database
  },
  {
    id: 2,
    title: "Sydney Market Summarization",
    description: "Advanced summarization techniques using SQL to condense complex Airbnb datasets into actionable insights.",
    category: 'SQL',
    link: "https://github.com/Civtor86/Data-Analytics-Portfolio/blob/main/Copy_of_Victor_B_Sanchez_Week_2_Project_SQLCC.ipynb",
    tools: ["SQL", "Juypter Notebook", "Data Aggregation"],
    icon: Binary
  },
  {
    id: 3,
    title: "SQL Data Querying & Joins",
    description: "Demonstrating complex PostgreSQL join functions and relational data modeling to solve business queries.",
    category: 'SQL',
    link: "https://github.com/Civtor86/SQL_Data_Querying_Using-Join-Project-3",
    tools: ["PostgreSQL", "Relational Database", "Joins"],
    icon: Database
  },
  {
    id: 4,
    title: "Investment Finance Analysis",
    description: "Financial data modeling using PostgreSQL to analyze investment feasibility and project ROI.",
    category: 'SQL',
    link: "https://github.com/Civtor86/SQL_Data_Querying_Project-4",
    tools: ["PostgreSQL", "Financial Modeling", "Data Analysis"],
    icon: Database
  },
  {
    id: 5,
    title: "Food & Beverage Sales Dashboard",
    description: "Interactive Power BI dashboard for F&B sales analysis, tracking regional performance and product trends.",
    category: 'Power BI',
    link: "https://drive.google.com/drive/u/1/folders/1qILCrjo8RHJsNSfbXXpt1WERwN3awxT8",
    tools: ["Power BI", "DAX", "Data Visualization"],
    icon: BarChart3
  },
  {
    id: 6,
    title: "AdventureWork Sales Summary",
    description: "Comprehensive retail sales dashboard for AdventureWork, highlighting multi-dimensional sales growth.",
    category: 'Power BI',
    link: "https://drive.google.com/drive/u/1/folders/1_yra1YgHAy1vst9Ox6GCCOl9tnUXNh7o",
    tools: ["Power BI", "Retail Analytics", "Sales Forecasting"],
    icon: Layout
  },
  {
    id: 7,
    title: "Project Sparta: Western Samar",
    description: "Data associate dashboard for Western Samar region, focusing on localized governance and resource allocation.",
    category: 'Power BI',
    link: "https://drive.google.com/drive/u/1/folders/1JfPHRHqZpvZMp7r9PVGkB-c3L0jCkiD8",
    tools: ["Power BI", "Resource Management", "Regional Analysis"],
    icon: BarChart3
  },
  {
    id: 8,
    title: "Amazon Bestsellers Analytics",
    description: "Capstone project for Google Data Analytics Certificate analyzing Amazon Top 50 Bestselling Books (2009-2019).",
    category: 'Other',
    link: "https://github.com/Civtor86/Capstone-for-Google-Data-Analytics-Certificate/blob/9d96db88c0eed8f0734bcb198145061fff3412c9/Google.Data.Analytics.using.Amazon.Top.50.Bestselling.Books.2009.-.2019.Project%20(2).pdf",
    tools: ["Google Data Analytics", "Python", "Data Viz"],
    icon: Award
  },
  {
    id: 9,
    title: "Agile Six Sigma: Case Completion",
    description: "Process improvement project using Agile Six Sigma to optimize agency implementation and case completion rates.",
    category: 'Other',
    link: "https://drive.google.com/drive/u/0/folders/1KEqfmpidvvNqqt_SfzbmBxptIdlQ5NVH",
    tools: ["Agile Six Sigma", "Process Improvement", "ROI Optimization"],
    icon: Rocket
  }
];

export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string;
  skills: string[];
}

export const EXPERIENCE: Experience[] = [
  {
    company: "Reed Elsevier",
    role: "Account Support Analyst",
    period: "March 2014 - Present",
    description: "Spearheaded a critical Lean Six Sigma process improvement project titled 'Improve Daily Case Completion'. Increased operational quality from a 1.05 to a 4.07 Sigma level (171% improvement), yielding annual savings of 50k PHP and significantly optimizing agency implementation throughput.",
    skills: ["Lean Six Sigma", "Agile", "Process Improvement", "ROI Analysis", "Automation"]
  },
  {
    company: "Stream Global Services",
    role: "Customer Service Representative",
    period: "March 2012 - April 2014",
    description: "Delivered technical support for AT&T's online self-service architecture. Managed complex user workflows including account registration, profile security, and digital billing systems for one of the world's largest mobile networks.",
    skills: ["Technical Support", "Customer Experience", "System Management", "Account Security"]
  },
  {
    company: "Calbayog Technology Center",
    role: "Computer Operator",
    period: "July 2010 - February 2012",
    description: "Managed high-volume data entry and document encoding operations. Proficient in technical documentation, reporting, and architectural spreadsheet management using the Microsoft Office suite.",
    skills: ["Data Entry", "Microsoft Excel", "Document Encoding", "Technical Reporting"]
  },
  {
    company: "Fil Products Service Television",
    role: "Engineer",
    period: "September 2009 - March 2010",
    description: "Maintained and optimized cable system technical operations. Managed program implementation, resolved hardware complaints, and delivered daily technical progress reports to executive leadership.",
    skills: ["Technical Operations", "Maintenance", "Progress Reporting", "System Infrastructure"]
  }
];

export interface Education {
  school: string;
  degree: string;
  year: string;
}

export const EDUCATION: Education[] = [
  {
    school: "Northwest Samar State University",
    degree: "Bachelor of Science (Electronics and Communications Engineering)",
    year: "Finished 2008"
  }
];

export interface Certification {
  school: string;
  degree: string;
  year: string;
}

export const CERTIFICATIONS: Certification[] = [
  {
    school: "Development Academy of the Philippines",
    degree: "Data Associate Specialization (Project SPARTA)",
    year: "2023"
  },
  {
    school: "Coursera",
    degree: "Google Business Intelligence",
    year: "2022"
  },
  {
    school: "Coursera",
    degree: "Google Data Analytics Professional Certificate",
    year: "2022"
  },
  {
    school: "Reed Elsevier",
    degree: "Certified Agile Associate",
    year: "Internal"
  },
  {
    school: "Reed Elsevier",
    degree: "Certified Automation Professional",
    year: "Internal"
  },
  {
    school: "Reed Elsevier",
    degree: "Certified Process Analyst",
    year: "Internal"
  },
  {
    school: "Reed Elsevier",
    degree: "Certified Lean Six Sigma Yellow Belt",
    year: "Internal"
  }
];
