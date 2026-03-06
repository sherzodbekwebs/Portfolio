
import { Project, SkillCategory } from './types';

export const PERSONAL_INFO = {
  firstName: "Sherzodbek",
  lastName: "Haydarov",
  title: "Data Analyst at UzAutoTrailer",
  email: "sherzodbekazamatugli@gmail.com",
  phone: "+998 90 810 10 09",
  location: "Tashkent, Uzbekistan",
  telegram: "@sherzodbek_khaydarov",
  linkedin: "https://www.linkedin.com/in/sherzodbek-khaydarov-ba0657345/",
  github: "https://github.com/sherzod2110",
  summary: `A highly motivated and detail-oriented data analyst currently working at UzAutoTrailer. I have a solid academic foundation in programming and data analysis, acquired through intensive training at Maab Academy. Proficient in SQL, Excel, Power BI, DAX, Python, and Pandas. Experienced in cleaning, analyzing, and visualizing complex and unstructured datasets to generate actionable insights and interactive reports. Skilled in applying analytical thinking and technical expertise to solve real-world problems.`
};

export const EXPERIENCE = [
  {
    company: "UzAutoTrailer",
    period: "Hozirda",
    title: "Data Analyst",
    description: "Ishlab chiqarish va logistika ma'lumotlarini tahlil qilish, Power BI dashboardlari orqali KPI ko'rsatkichlarini kuzatish va biznes qarorlari uchun tahliliy hisobotlar tayyorlash."
  }
];

export const PROJECTS: Project[] = [
  {
    id: "6",
    title: "Construction Competitive Analysis",
    description: "Built a comprehensive BI dashboard for construction industry project performance benchmarking. Features 4 interactive pages with 60+ KPIs, identifying $2.4M in potential savings and achieving a 5.7% cost advantage over competitors.",
    technologies: ["Power BI", "DAX", "Power Query", "Market Benchmarking"],
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&q=80&w=800",
    category: "Data Analysis",
    link: "https://app.powerbi.com/reportEmbed?reportId=c62d3162-0287-4e14-9de4-a53ef1d6c425&autoAuth=true&ctid=ffa76a2b-9b62-4b16-a12c-a940b0d587e7"
  },
  {
    id: "5",
    title: "Smart Factory: Manufacturing Analytics",
    description: "Industrial 4.0 monitoring suite. Features 4 comprehensive pages: Production Overview, Resource Utilization, Downtime Analysis (Pareto charts & timelines), and Quality Control (Defect Rate tracking).",
    technologies: ["Power BI", "DAX", "SQL", "Manufacturing KPIs"],
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800",
    category: "Data Analysis",
    link: "https://app.powerbi.com/reportEmbed?reportId=116a752c-cd5a-439b-bd70-0b6e972af78b&autoAuth=true&ctid=ffa76a2b-9b62-4b16-a12c-a940b0d587e7"
  },
  {
    id: "1",
    title: "Car Sales Performance Report",
    description: "Designed an interactive Power BI dashboard showcasing KPIs such as total sales, average price, and top-selling models. Implemented advanced DAX measures and time comparisons (YoY, MoM growth).",
    technologies: ["Power BI", "DAX", "SQL", "Excel"],
    image: "https://picsum.photos/seed/cars/800/450",
    category: "Data Analysis"
  },
  {
    id: "2",
    title: "Job Market Analysis",
    description: "Analyzed job postings across countries, companies, and technologies. Created visualizations to highlight job trends by location and role using dynamic filters and slicers.",
    technologies: ["Power BI", "Data Cleaning", "Business Intelligence"],
    image: "https://picsum.photos/seed/jobs/800/450",
    category: "Data Analysis"
  },
  {
    id: "4",
    title: "Lincor Project",
    description: "Developed a Korean language learning platform. Gained experience in full-stack development, project management, and teamwork.",
    technologies: ["Node.js", "Postgres", "Nest.js", "TypeScript", "React.js"],
    image: "https://picsum.photos/seed/lincor/800/450",
    category: "Web Development"
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Data Analytics",
    skills: ["SQL (CTEs, Joins)", "Excel (Advanced)", "Power BI", "DAX", "Python (Pandas, Numpy)", "Matplotlib", "Descriptive Statistics", "ETL Processes"]
  },
  {
    title: "Web Development",
    skills: ["Node.js", "React.js", "TypeScript", "Nest.js", "Express", "PostgreSQL", "Prisma", "TypeORM", "HTML/CSS/SCSS", "Bootstrap", "GitHub"]
  },
  {
    title: "Soft Skills",
    skills: ["Analytical Thinking", "Problem Solving", "Attention to Detail", "Communication", "Time Management", "Team Collaboration", "Adaptability"]
  }
];

export const EDUCATION = [
  {
    institution: "MAAB Academy",
    period: "Oct 2024 – May 2025",
    title: "Business Intelligence Intensive Program",
    description: "Focus on data analysis, Power BI, Excel, SQL, Python, and KPI reporting."
  },
  {
    institution: "Najot Ta’lim IT Academy",
    period: "2024 (Completed)",
    title: "Full Stack Web Development",
    description: "Learned web technologies including HTML, CSS, JS, Node.js, and backend integration."
  }
];
