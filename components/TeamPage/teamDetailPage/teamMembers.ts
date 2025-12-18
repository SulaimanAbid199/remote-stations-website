export interface ExperienceItem {
  role: string;
  company: string;
  duration: string;
  bullets: string[];
  icon: string;
}

export interface EducationItem {
  degree: string;
  university: string;
  date: string;
  icon?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  position: string;
  image: string;
  cover: string;
  slug: string;
  skills: string[];
  allSkills:string[]
  domains: string[];
  bio: string;
  totalExperience: string;
  projects: string;
  experience: ExperienceItem[];
  education?: EducationItem;
}

export const teamMembers: TeamMember[] = [
  {
    id: "1",
    name: "Umar Aziz",
    position: "Squad Leader of Backend",
    image: "/assets/team/member1.svg",
    cover: "/assets/team/umerazizbackendpic.svg",
    slug: "umar-aziz",
    skills:["Java", "Springboot", "MicroServices", "Docker", "Kafka", "Kubernetes","ELK stack","Oracle","MariaDB","MySql"],
    allSkills:["J2SE","J2EE","JSF","Hibernate","Spring","JPA","Transaction Management","Remoting Service","Web Service","Blaze DS","Spring Boot","Spring Data","Microservices","Netflix Eureka","Consul","Jenkins","GIT","JIRA","Docker","Liquibase","Adobe Flex","UML Tools","SQL Server","Oracle 10g","MySQL","NoSQL","REST Web Service","SOAP Web Service (Axis 2, CXF, Spring WS)","Redis Cache","Quartz Scheduler","Java Messaging Service","JMeter","JBoss","Apache Tomcat","Apache MINA","AWS Cloud","Gerrit"],
    domains: ["Telco", "Fintech", "ERP"],
    bio: `A seasoned Solutions Architect with 15+ years of experience in designing and delivering scalable, secure, and innovative technology solutions across FinTech, banking, and enterprise domains. Expertise includes microservices architecture, cloud platforms (AWS, Azure), API-driven integrations, and regulatory compliance. Proven track record of leading cross-functional teams to build complex financial systems, digital banking platforms, and enterprise-grade applications. Strong background in Java, Spring frameworks, and DevOps practices, with a passion for driving innovation and operational excellence. Adept at bridging the gap between business needs and technical solutions to achieve impactful outcomes.`,
    totalExperience: "15",
    projects: "25",
    experience : [
     { role:"Solutions Architect",icon:"/assets/team/icon1.svg",company:"YAP",duration:"Mar 2024 - Present",bullets:["Design and implement scalable and secure financial technology solutions in FinTech.","Lead the technical strategy, ensuring alignment with regulatory requirements and industry standards.","Develop microservices and cloud solutions using AWS, Azure, and GCP.","Design API-driven architectures and integrate third-party systems for seamless transactions.","Drive innovation in product development with a focus on enhancing user experience and operational efficiency."]},
     { role:"Solutions Architect (Part-time)",icon:"/assets/team/icon1.svg",company:"Beyon Money",duration:"Dec 2023 - Mar 2024",bullets:["Designed and implemented solutions for financial technology applications.","Led third-party integrations and ensured solution scalability.","Managed the development lifecycle, from design to deployment.","Coordinated with teams to ensure alignment with business goals.","Specialized in solution design, team management, and architecture."]},
     { role:"Solutions Architect (Part-time)",icon:"/assets/team/icon1.svg",company:"Digitify",duration:"Mar 2023 - Nov 2023",bullets:["Analyzed and documented business requirements for technology solutions.","Collaborated with senior management to define project scopes, timelines, and deliverables.","Implemented proof of concepts on various technology trends.","Assisted in presenting business ideas and innovative solutions to senior management.","Worked closely with stakeholders to define and drive product development."]},
     { role:"Solutions Architect",icon:"/assets/team/icon1.svg",company:"Beyon Money",duration:"Mar 2022 - Jan 2023",bullets:["Led solution design and architecture for BeyonMoney Super App.","Managed development teams and conducted code reviews.","Designed and implemented core transaction and payment modules.","Oversaw development of features like integration with payment systems.","Worked on the development lifecycle from analysis to deployment."]},
     { role:"Solutions Architect",icon:"/assets/team/icon1.svg",company:"Digitify",duration:"Mar 2018 - Mar 2022",bullets:["Designed and developed a fintech product (YAP) from scratch.","Integrated with banks, processors, and courier partners.","Developed EKYC, Remittance, and Card modules.","Implemented microservices architecture and managed cloud deployments.","Focused on transaction management and seamless user experience."]},
     { role:"Technical Lead",icon:"/assets/team/icon2.svg",company:"YAP",duration:"Mar 2018 - Dec 2020",bullets:["Led technical teams to build and maintain YAP’s fintech platform.","Managed core product development and transaction modules.","Collaborated with business stakeholders to align product development with user needs.","Oversaw code quality, system integration, and deployment strategies.","Implemented new features and enhancements based on market trends."]},
     { role:"Manager Core Product Development",icon:"/assets/team/icon3.svg",company:"Inov8 Limited Pakistan",duration:"Mar 2013 - Jan 2018",bullets:["Led the development of FonePay, a payment ecosystem.","Integrated with utility bill payment systems, telecom systems, and core banking systems.","Managed integration with Zong’s USSD for branchless banking.","Oversaw the development of core transactions and payment systems.","Led the development team in designing and implementing payment modules."]},
     { role:"Senior Software Engineer",icon:"/assets/team/icon4.svg",company:"TGI Pakistan",duration:"Oct 2011 - Feb 2013",bullets:["Developed a biometric card registration system with biometric device integration.","Led a Flex development team and provided training to junior developers.","Designed and developed various application modules, from front-end to back-end.","Integrated email notification services and schedulers.","Developed custom components using Flex for the registration system."]},
     { role:"Senior Software Engineer",icon:"/assets/team/icon4.svg",company:"TkXel",duration:"Jan 2011 - Oct 2011",bullets:["Developed the 'Order Local' mobile app for Android and iOS using Titanium.","Integrated PayPal for online payment and Tropo for IVR-based orders.","Created a CMS to manage restaurant and takeaway content for the app.","Worked on both front-end and back-end development.","Successfully launched the iPhone app on the Apple App Store."]},
     { role:"Senior Software Engineer",icon:"/assets/team/icon4.svg",company:"NetSol Technologies Inc.",duration:"Jul 2010 - Jan 2011",bullets:["Developed key modules for NetSol’s Financial Suite, a web-based leasing and finance solution.","Implemented business logic for leasing and financing operations.","Participated in CMMI activities and contributed to documentation.","Involved in functional and requirement specifications for various modules.","Worked on integrating multiple financial systems into a unified solution."]},
     { role:"Software Engineer",icon:"/assets/team/icon4.svg",company:"NetSol Technologies Inc.",duration:"Jun 2008 - Oct 2010",bullets:["Worked on major modules of the NetSol Financial Suite, a web-based financial solution.","Contributed to the development of core leasing and finance functionalities.","Collaborated on CMMI activities and documentation for various modules.","Engaged in requirement and functional specification processes.","Focused on enhancing system integration and financial management features."]}
    ],
    education : { degree:"Bachelor's of Science in IT",university:"University of the Punjab",date:"2004 - 2008",icon:"/assets/icons/education.svg" }
  },

  {
    id: "2",
    name: "Abdul Basit Javed",
    position: "Squad Leader of DevOps",
    image: "/assets/team/member2.svg",
    cover: "/assets/team/abduldevopspic.svg",
    slug: "abdul-basit-javed",
    skills: ["Docker", "Docker Compose", "Stack Deployment", " Kubernetes (K8s)","Rancher","Portainer", "GitHub Actions","GitLab","Azure DevOps","Jenkins","CircleCI","Loopers","VMware","Virtual box"],
    allSkills : ["System Administration","CI/CD Implementation","Security Management","DevOps Automation Tools","Azure DevOps","Jenkins","Git","Gitlab","Sonar","Hygieia","Concord","Cloud Platforms (Azure Cloud, OpenStack)","Virtualization (VMware, Docker, Kubernetes)","Linux Distros Management (CentOS, RHEL, Ubuntu, SUSE, Debian)","Apache/Tomcat Web Server Administration","Nginx, Squid Proxy Server, Mail Server (Sendmail/Postfix), DHCP Server","Security Enhanced Linux (SELinux), Iptables","Grafana","Nagios","OpenNMS","Zabbix","SNMP","NRPE","VMware Virtual Infrastructure Management","J2EE Application Servers (JBoss, Tomcat)","Kubernetes Orchestration & Docker Container Management","Ant & Maven for Build Automation","Subversion (SVN) Installation, Configuration & Integration","CI/CD Tools Integration (Jenkins, Ant, Shell Scripting)","Ruby, NodeJS, Python, and .Net tools support"],
    domains: ["Azure", "AWS", "Hetzner", "Digital Ocean","GCP"],
    bio: `With over 10 years of experience in system administration, CICD implementation, security, and support, I specialize in DevOps and automation tools like Azure DevOps, Jenkins, Kubernetes, Docker, and Terraform. I have expertise in cloud administration, virtualization (Azure, VMware, OpenStack), and Linux systems management. My experience extends to server maintenance, application deployment, and PCI-DSS certification. I’ve also worked with tools like SonarQube, Ant, Maven, and have a strong background in systems monitoring and J2EE application servers.`,
    totalExperience: "10",
    projects: "25",
    experience : [
     { role:"DevOps Architect",icon:"/assets/team/icon1.svg",company:"TenX",duration:"Sep 2022 - Present",bullets:["Leading cloud-native infrastructure design for scalable solutions","Implementing DevOps best practices and CI/CD pipelines","Provisioning infrastructure using Terraform and Ansible","Ensuring platform security and industry compliance","Mentoring teams and optimizing DevOps workflows"]},
     { role:"Principal DevOps Engineer",icon:"/assets/team/icon1.svg",company:"Confiz",duration:"Feb 2018 - Sep 2022",bullets:["Maintained CI/CD tools including Looper, OneOps, SonarQube, Azure DevOps","Built scalable infrastructure using Terraform","Resolved multi-stack issues across Java, NodeJS, Python","Provided 24/7 CI/CD tools and infra support","Collaborated with cross-functional engineering teams"]},
     { role:"Technical Lead (SCM & Systems Security)",icon:"/assets/team/icon1.svg",company:"Inov8 Limited",duration:"Sep 2015 - Feb 2018",bullets:["Achieved PCI-DSS certification and security hardening","Automated deployments and managed MySQL replication","Designed QA, Dev, and Production environments","Implemented HA systems using HAProxy and KeepAlived","Deployed SIEM, FIM, and OpenVPN security solutions"]},
     { role:"Assistant Manager SCM",icon:"/assets/team/icon1.svg",company:"Wateen Telecom",duration:"Jul 2014 - Sep 2015",bullets:["Designed EMC Networker backup infrastructure","Automated monitoring via bash scripting","Installed and managed JIRA, Nagios, Apache","Implemented VoIP servers and SSL configurations","Planned scalable Linux infrastructure"]},
     { role:"Senior SCM Engineer",icon:"/assets/team/icon1.svg",company:"Vopium",duration:"Jul 2013 - Jul 2014",bullets:["Managed builds, releases, and deployments","Automated tasks using bash and Python","Implemented LDAP authentication and ESX hosts","Provided production support","Handled network VLAN and switch configurations"]},
     { role:"MIS Support Engineer",icon:"/assets/team/icon1.svg",company:"Nextbridge Limited",duration:"May 2009 - May 2011",bullets:["Performed backups and disaster recovery","Managed Active Directory and group policies","Configured TCP/IP and wireless networks","Installed OS, hardware, and networking tools","Maintained system inventory and upgrades"]}
    ],
    education: { degree: "B.Sc Computer Engineering",university: "U.C.E & T, Bahauddin Zakariya University",date: "2004 - 2008",icon: "/assets/icons/education.svg"},
  },

  {
    id: "3",
    name: "Rana Faizan Ahmad",
    position: "Squad Leader of UI/UX",
    image: "/assets/team/member3.svg",
    cover: "/assets/team/faizanpicuiux.svg",
    slug: "rana-faizan-ahmad",
    skills:["Adobe Creative Suite", "Figma", "Blender", "UI/UX prototyping","Vector/Raster graphics","Animation", "3D modeling", "Web design","Affinity apps","Canva","CorelDRAW","Sketch","Cinema 4D"],
    allSkills: ["Adobe Photoshop","Adobe Illustrator","Figma","Blender","Procreate","Adobe After Effects","Adobe XD","3D Modeling and Rendering","Motion Graphics","Vector Graphics Technology","Raster Graphics Technology","UI/UX Prototyping Frameworks","Digital Painting Engines","Animation Pipelines","Web Design (HTML, CSS, WebGL)","Augmented Reality (AR)","Machine Learning (AI-driven tools)","Cloud Computing for Design Collaboration","Typography Tools","Image Optimization Tools"],
    domains: ["Fintech", "Gaming", "E-commerce"],
    totalExperience: "10",
    projects: "20",
    bio: `Senior UX/UI Designer with 10+ years of experience crafting user-centric interfaces for mobile and web. Proven expertise in user research, prototyping, and designing visually appealing solutions that drive business outcomes.`,
    experience: [
    { role:"Product Designer", icon:"/assets/team/icon1.svg", company:"LAAM Technologies", duration:"Feb 2022 - Present", bullets:["Specialized in problem-solving and innovation management","Led prototyping and UX research to enhance product design","Analyzed consumer behavior for user-friendly experiences","Collaborated on wireframes and comprehensive design systems","Focused on teamwork and design management strategies"]},
    { role:"Senior UX/UI Designer", icon:"/assets/team/icon1.svg", company:"Eden Developers", duration:"Nov 2021 - Feb 2022", bullets:["Defined vision and roadmap for product development","Simplified complex challenges with innovative UX/UI solutions","Conducted research, ideation, and strategy development","Mentored a collaborative design team for excellence","Ensured timely delivery through effective stakeholder communication"]},
    { role:"Creative Team Lead", icon:"/assets/team/icon1.svg", company:"B4U Global", duration:"May 2021 - Oct 2021", bullets:["Translated user requirements into intuitive designs","Developed prototypes and UI mockups for seamless interfaces","Conducted usability testing and resolved UX challenges","Refined graphic elements with consistent style standards","Aligned stakeholders on vision through detailed drafts"]},
    { role:"Senior UX/UI Designer", icon:"/assets/team/icon1.svg", company:"ShopDev", duration:"Dec 2019 - May 2021", bullets:["Created user-centered designs to optimize interfaces","Conducted research and testing to enhance experiences","Aligned design with client goals and business objectives","Balanced creative and functional elements for innovation","Iterated designs based on feedback for optimal results"]},
    { role:"Executive Creative Consultant", icon:"/assets/team/icon1.svg", company:"The Linkers Group", duration:"Aug 2019 - Dec 2019", bullets:["Delivered on-brand solutions, including logos and websites","Managed a design team for high-quality deliverables","Produced compelling branding materials for client pitches","Led review meetings to ensure satisfaction and alignment","Maintained brand consistency across promotional materials"]},
    { role:"Senior Graphic Specialist", icon:"/assets/team/icon1.svg", company:"Rapid Cargo Pvt Ltd", duration:"Sep 2019 - Nov 2019", bullets:["Designed impactful logos, websites, and marketing materials","Collaborated across teams to meet creative requirements","Researched concepts to enhance visual outcomes","Partnered with marketing teams to improve quality","Managed graphic projects with timely delivery and updates"]},
    { role:"Senior UX/UI Designer", icon:"/assets/team/icon1.svg", company:"TechCreatix", duration:"Nov 2018 - Nov 2019", bullets:["Led design processes from concept to final artwork","Coordinated production with vendors for high quality","Maintained design equipment and troubleshooting routines","Stayed ahead of trends with workshops and training","Contributed to project success with external collaborations"]},
    { role:"Senior UX/UI Designer", icon:"/assets/team/icon1.svg", company:"Inov8 Limited", duration:"Mar 2013 - Nov 2018", bullets:["Designed fintech apps like Meezan Bank and Bank of Punjab","Created user journeys to improve service delivery","Developed design systems with best practices","Collaborated with PMs to meet high-quality deadlines","Enhanced visual appeal and engagement across platforms"]},
    { role:"Web Graphic Designer", icon:"/assets/team/icon1.svg", company:"TGI", duration:"Nov 2011 - Mar 2013", bullets:["Specialized in user-centered design and problem-solving","Created prototypes for enhanced user interaction","Delivered consistent branding across all designs","Streamlined workflows to maximize design efficiency","Focused on innovative solutions for project needs"]},
    { role:"Web Graphic Designer", icon:"/assets/team/icon1.svg", company:"Netaax International", duration:"Apr 2010 - Oct 2011", bullets:["Solved design challenges with creative approaches","Developed functional prototypes for various applications","Ensured high-quality output across deliverables","Collaborated with teams to achieve project objectives","Applied user-centered principles to all designs"]}
   ],
    education: {degree: "Bachelor's of Arts",university: "University of the Punjab",date: "2015 – 2016",icon: "/assets/icons/education.svg"},
  },

  {
    id: "4",
    name: "Umer Saleem",
    position: "Squad Leader of Quality Assurance",
    image: "/assets/team/member4.svg",
    cover: "/assets/team/m4D.svg",
    slug: "umer-saleem",
    skills:["Selenium", "Junit/TestNG", "Cypress", "Appium", "Postman", "SoapUI", "JMeter"],
    allSkills: ["Agile","Team Management","Stakeholder Management","Quality Assurance","Test Strategy","Test Planning","Test Automation","Manual Testing","Performance Testing","UAT","Functional Testing","Root Cause Analysis","SQL","SDLC","Product Management","Backlog Management","Sprint Planning","Mentoring","Configuration Management","Release Management","Communication","Reporting","Client Relations","QA Documentation","Risk Management","Business Analysis","Product Strategy","Postman","Selenium","Jira","Confluence","TestComplete","LoadRunner"],
    domains: ["Fintech", "Telecom", "E-commerce", "Health","CRM","Education","ERPs","Fashion","Gaming"],
    totalExperience: "15",
    projects: "35",
    bio: `With 15+ years of experience in Quality Assurance and Project Management, I have a proven track record of delivering successful software products within Agile environments. I excel in product management, Agile methodologies, and stakeholder management, with a strong focus on team empowerment and leadership. My expertise includes Manual, Performance, Database, and API testing, as well as QA documentation. I am committed to fostering a culture of continuous improvement and ensuring high-quality outcomes throughout the software development lifecycle.`,
    experience : [
     { role:"Principal Consultant", icon:"/assets/team/icon1.svg", company:"Systems Limited", duration:"Oct 2024 - Present", bullets:["Lead strategic consulting for QA and project management processes.","Guide the implementation of best practices in agile methodologies.","Collaborate with clients to align product vision and strategies.","Design and review comprehensive QA strategies, test plans, and reports.","Ensure successful product delivery while maintaining stakeholder satisfaction."] },
     { role:"Program Architect QA / Product Owner / Manager QA", icon:"/assets/team/icon1.svg", company:"IBEX", duration:"Sep 2018 - Jul 2024", bullets:["Managed full product development lifecycle from conception to delivery.","Defined product vision, strategy, and roadmap incorporating stakeholder feedback.","Facilitated Agile ceremonies and managed product backlog prioritization.","Led QA team in designing and executing QA strategies, test cases, and reports.","Conducted UAT, performance testing, and optimized SQL queries and automation tools."] },
     { role:"Assistant Manager QA", icon:"/assets/team/icon1.svg", company:"Inov8 Limited", duration:"Apr 2013 - Aug 2018", bullets:["Led QA team in developing QA plans, strategies, and reports.","Managed the QA/Test lifecycle, ensuring alignment with project requirements.","Coordinated release management and resolved software issues.","Optimized SQL queries and conducted performance testing.","Implemented configuration management and supported root cause analysis."] },
     { role:"Senior SQA Engineer", icon:"/assets/team/icon1.svg", company:"Vopium", duration:"Jun 2011 - Mar 2013", bullets:["Led team in requirement gathering and preparation of test plans and strategies.","Managed QA effort estimations and executed functional, performance, and database testing.","Conducted negative and services-side testing for mobile applications.","Coordinated resources and testing schedules within an Agile framework.","Provided mentorship to junior testers and reviewed testing outcomes for improvements."] },
     { role:"Senior SQA Engineer", icon:"/assets/team/icon1.svg", company:"GameView Studios Pvt Ltd", duration:"Mar 2008 - Jun 2011", bullets:["Gathered requirements and developed comprehensive test plans and strategies.","Conducted functionality, performance, and negative testing for mobile applications.","Tested iPhone, iPod, and iPad applications across various OS.","Optimized test scenarios for mobile gaming applications.","Collaborated with product teams to enhance user experience (UX)."] },
     { role:"SEO Engineer", icon:"/assets/team/icon1.svg", company:"Sofizar Pvt Limited", duration:"Aug 2007 - Mar 2008", bullets:["Managed link-building activities and web page optimization.","Coordinated PPC campaigns to boost web traffic.","Conducted QA checks on web pages for SEO effectiveness.","Monitored search engine rankings and performance metrics.","Implemented strategic SEO initiatives to improve web visibility."] }
    ],
    education: {degree: "Bachelor's of Science in Computer Science",university: "University of the Punjab",date: "2003 – 2007",icon: "/assets/icons/education.svg"},
  },

  {
    id: "5",
    name: "Aqeel Javed",
    position: "Squad Leader of Frontend",
    image: "/assets/team/member5.svg",
    cover: "/assets/team/aqeelfrontendpic.svg",
    slug: "aqeel-javed",
    skills:["Html5", "CSS3", "Javascript", "React js", "Angular", "Typescript", "Webpack"],
    allSkills :["HTML5","CSS3","JavaScript","Bootstrap","React","Angular","Vue","SASS","LESS","Webpack","Git","Next.js","Jest","Cypress","TypeScript","GraphQL","REST","D3.js","Strapi","Contentful","Material-UI","Ant Design","PWAs","Vite","Mocha","ARIA","WCAG","Agile","CI/CD","DevOps"],
    domains: ["Fintech", "Telecom", "E-commerce", "Health", "CRM", "CMS", "Energy", "Defense"],
    bio: `I am a self-taught software engineer with 15+ years of experience, specializing in front-end architecture and SaaS product development. I excel at designing scalable, user-friendly systems using tools like React.js, Angular, and TypeScript. With a strong focus on problem-solving and innovation, I’ve helped startups improve performance and user experience. My critical thinking and communication skills enable me to deliver tailored, impactful solutions. I’m passionate about continuous learning and staying ahead in modern web technologies`,
    totalExperience: "15",
    projects: "45",
    experience : [
     { role:"Senior Software Engineer",icon:"/assets/team/icon1.svg",company:"Flint International",duration:"Sep 2023 - Present",bullets:["Design and implement scalable, reusable, and high-performance front-end components and architectures","Collaborate with cross-functional teams to translate business requirements into intuitive, user-friendly interfaces","Optimize web applications for speed, responsiveness, and accessibility across devices and browsers","Mentor junior developers, conduct code reviews, and enforce best practices for coding and design","Stay updated on emerging front-end technologies and implement innovative solutions to improve development workflows"]},
     { role:"Lead Front End Engineer",icon:"/assets/team/icon1.svg",company:"Xenia",duration:"Jun 2022 - Sep 2023",bullets:["Setting front end code standards","Planning and developing the application architecture on front end","Leading the front end team","Training and development of front end team members (Interns to Senior)","Work closely with stakeholders and designers on requirements and UX","Responsible for selection and shortlisting of new front end team members","Ensuring quality of work with pixel perfect designs"]},
     { role:"Front End Architect",icon:"/assets/team/icon1.svg",company:"NAXXA Consulting",duration:"Oct 2018 - Jul 2022",bullets:["Worked as Front End Architect for nTask project management application with 400k+ users","Led front end team building the product from scratch to 200k+ users","Training and developing team members from interns to senior level","Worked closely with stakeholders and designers on UX and hiring"]},
     { role:"Front End Architect",icon:"/assets/team/icon1.svg",company:"OffSetup",duration:"Aug 2020 - Aug 2021",bullets:["Responsible for development and planning of front end architecture for SPA and SSR apps","Handled application UX and design when required"]},
     { role:"Senior Front End Web Developer",icon:"/assets/team/icon1.svg",company:"Seven Software Development Pvt Limited",duration:"Sep 2013 - Jul 2018",bullets:["Leading Front End Developer","Developed SPA front ends using JavaScript MVC & MVVM frameworks","Built responsive HTML5, CSS3, JavaScript websites and email templates","Part of CORE team as knowledge transfer specialist"]},
     { role:"Front End Web Developer & Web Designer",icon:"/assets/team/icon1.svg",company:"Advantage Software Development",duration:"Nov 2012 - Mar 2013",bullets:["Developed custom websites using HTML5, CSS3, and JavaScript","Designed responsive and user-friendly layouts","Collaborated on innovative design projects","Delivered high-quality designs under tight deadlines","Streamlined workflows to improve productivity"]},
     { role:"Front End Web Developer & Web Designer",icon:"/assets/team/icon1.svg",company:"Freelancing",duration:"Jan 2008 - Jan 2012",bullets:["Provided front-end and web design services to global clients","Built responsive and functional websites","Designed layouts using modern design tools","Collaborated with clients on unique requirements","Maintained long-term client relationships"]}
    ],
    education :{ degree:"Bachelor's of Business Administration",university:"Iqra University",date:"2007 - 2011",icon:"/assets/icons/education.svg" }
  },

  // {
  //   id: "5",
  //   name: "Sara Majid",
  //   position: "Squad Leader of Frontend",
  //   image: "/assets/team/member6.svg",
  //   cover: "/assets/team/m4D.svg",
  //   slug: "sara-majid",

  //   skills: [
  //     "System Administration",
  //     "Ruby, NodeJS",
  //     "Jenkins",
  //     "Gitlab",
  //     "DockerS",
  //     "Concord",
  //     "CI/CD Implementation",
  //     "DevOps Automation Tools",
  //     "Sonar",
  //     "Azure DevOps",
  //     "Hygieia",
  //     "Cloud Platforms (Azure Cloud, OpenStack)",
  //     "Grafana",
  //     "OpenNMS",
  //     "Git",
  //     "Nagios",
  //     "Linux Distros Management (CentOS, RHEL, Ubuntu, SUSE, Debian)",
  //     "Security Enhanced Linux (SELinux), Iptables",
  //     "Nginx, Squid Proxy Server, Mail Server (Sendmail/Postfix), DHCP Server",
  //     "Grafana",
  //     "OpenNMS",
  //   ],

  //   domains: ["Azure", "AWS", "GCP", "Hetzner", "Digital Ocean"],

  //   bio: `With over 10 years of experience in system administration, CICD implementation, security, and support, I specialize in DevOps and automation tools like Azure DevOps, Jenkins, Kubernetes, Docker, and Terraform. I have expertise in cloud administration, virtualization (Azure, VMware, OpenStack), and Linux systems management. My experience extends to server maintenance, application deployment, and PCI-DSS certification. I’ve also worked with tools like SonarQube, Ant, Maven, and have a strong background in systems monitoring and J2EE application servers.`,

  //   experience: [
  //     {
  //       role: "Devops Architect",
  //       icon: "/assets/team/icon1.svg",
  //       company: "YAP",
  //       duration: "Mar 2024 – Present",
  //       bullets: [
  //         "Design and implement scalable financial technology solutions.",
  //         "Lead technical strategy with regulatory compliance.",
  //         "Develop microservices on AWS, Azure, and GCP.",
  //         "Design API-driven architectures for seamless transactions.",
  //         "Improve product UX through engineering improvements.",
  //       ],
  //     },
  //     {
  //       role: "Principal DevOps Engineer",
  //       icon: "/assets/team/icon1.svg",
  //       company: "Beyon Money",
  //       duration: "Dec 2023 – Mar 2024",
  //       bullets: [
  //         "Designed and implemented solutions for financial technology applications.",
  //         "Led third-party integrations and ensured solution scalability.",
  //         "Managed the development lifecycle, from design to deployment.",
  //         "Coordinated with teams to ensure alignment with business goals.",
  //         "Specialized in solution design, team management, and architecture.",
  //       ],
  //     },

  //     {
  //       role: "Technical Lead (SCM & Systems Security)",
  //       icon: "/assets/team/icon1.svg",
  //       company: "Digitify",
  //       duration: "Mar 2023 - Nov 2023",
  //       bullets: [
  //         "Analyzed and documented business requirements for technology solutions.",
  //         "Collaborated with senior management to define project scopes, timelines, and deliverables.",
  //         "Implemented proof of concepts on various technology trends.",
  //         "Assisted in presenting business ideas and innovative solutions to senior management.",
  //         "Worked closely with stakeholders to define and drive product development.",
  //       ],
  //     },

  //     {
  //       role: "Assistant Manager SCM",
  //       icon: "/assets/team/icon1.svg",
  //       company: "Beyon Money",
  //       duration: "Mar 2022 - Jan 2023",
  //       bullets: [
  //         "Led solution design and architecture for BeyonMoney Super App.",
  //         "Managed development teams and conducted code reviews.",
  //         "Designed and implemented core transaction and payment modules.",
  //         "Oversaw development of features like integration with payment systems.",
  //         "Worked on the development lifecycle from analysis to deployment.",
  //       ],
  //     },

  //     {
  //       role: "Senior SCM Engineer",
  //       icon: "/assets/team/icon1.svg",
  //       company: "Beyon Money",
  //       duration: "Mar 2018 - Mar 2022",
  //       bullets: [
  //         "Designed and developed a fintech product (YAP) from scratch.",
  //         "Integrated with banks, processors, and courier partners.",
  //         "Developed EKYC, Remittance, and Card modules.",
  //         "Implemented microservices architecture and managed cloud deployments.",
  //         "Focused on transaction management and seamless user experience.",
  //       ],
  //     },
  //     {
  //       role: "Mis Support Engineer",
  //       icon: "/assets/team/icon1.svg",
  //       company: "Beyon Money",
  //       duration: "Mar 2018 - Mar 2022",
  //       bullets: [
  //         "Designed and developed a fintech product (YAP) from scratch.",
  //         "Integrated with banks, processors, and courier partners.",
  //         "Developed EKYC, Remittance, and Card modules.",
  //         "Implemented microservices architecture and managed cloud deployments.",
  //         "Focused on transaction management and seamless user experience.",
  //       ],
  //     },
  //   ],

  //   education: {
  //     degree: "Bachelor's of Science in IT",
  //     university: "National University of Sciences & Technology",
  //     date: "2015 – 2019",
  //     icon: "/assets/icons/education.svg",
  //   },
  // },
];
