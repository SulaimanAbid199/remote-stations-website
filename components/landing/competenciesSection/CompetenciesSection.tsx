"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import AnimatedText from "@/components/ui/AnimatedText";
import Link from "next/link";

interface CompetencyCard {
  id: string;
  title: string;
  description: string;
  image: string;
  memberImage: string;
  name: string;
  slug: string;
  domains: string[];
  technologies: string[];
}

const competencies: CompetencyCard[] = [
  {
    id: "1",
    title: "AI & Data Science",
    description:
      "Building intelligent, data-driven solutions that transform complex information into actionable insights and seamless user experiences.",
    image: "/assets/Competencies/compet1.svg",
    memberImage: "/assets/team/hassan-hammoud-mugshot.svg",
    name: "Hassan Hammoud",
    domains: ["Fintech", "MLOps", "Deep Learning", "Agentic AI"],
    technologies: [
      "Langchain",
      "Fast API",
      "Flask",
      "Generative AI",
      "LLM",
      "PyTorch",
      "Tensor Flow",
      "Python",
    ],
    slug: "hassan-hammoud",
  },
  {
    id: "2",
    title: "Frontend",
    description:
      "Crafting responsive, user-friendly interfaces that deliver seamless experiences across all devices.",
    image: "/assets/Competencies/compet2.svg",
    memberImage: "/assets/team/member5.svg",
    name: "Aqeel Javed",
    domains: [
      "Fintech",
      "Telecom",
      "E-commerce",
      "Health",
      "CRM",
      "CMS",
      "Energy",
      "Defense",
    ],
    technologies: [
      "Html5",
      "CSS3",
      "Javascript",
      "React js",
      "Angular",
      "Typescript",
      "Webpack",
    ],
    slug: "aqeel-javed",
  },
  {
    id: "3",
    title: "Backend",
    description:
      "Building robust and scalable server-side systems to power your applications securely and efficiently.",
    image: "/assets/Competencies/compet3.jpeg",
    memberImage: "/assets/team/member1.svg",
    name: "Umar Aziz",
    domains: ["Telco", "Fintech", "ERP"],
    technologies: [
      "Java",
      "Springboot",
      "MicroServices",
      "Docker",
      "Kafka",
      "Kubernetes",
      "ELK stack",
      "Oracle",
      "MariaDB",
      "MySql",
    ],
    slug: "umar-aziz",
  },
  {
    id: "4",
    title: "UI/UX",
    description:
      "Crafting intuitive, user-centered designs that elevate experiences, foster engagement, and bring ideas to life.",
    image: "/assets/Competencies/compet4.svg",
    memberImage: "/assets/team/member3.svg",
    name: "Rana Faizan Ahmad",
    domains: ["Fintech", "Gaming", "E-commerce"],
    technologies: [
      "Adobe Creative Suite",
      "Figma",
      "Blender",
      "UI/UX prototyping",
      "Vector/Raster graphics",
      "Animation",
      "3D modeling",
      "Web design",
      "Affinity apps",
      "Canva",
      "CorelDRAW",
      "Sketch",
      "Cinema 4D",
    ],
    slug: "rana-faizan-ahmad",
  },
  {
    id: "5",
    title: "Project Excellence",
    description:
      "Delivering flawless, data-driven products through rigorous testing and structured project management, from initial concept to successful completion.",
    image: "/assets/Competencies/compet5.svg",
    memberImage: "/assets/team/member4.svg",
    name: "Umar Saleem",
    domains: [
      "Fintech",
      "Telecom",
      "E-commerce",
      "Health",
      "CRM",
      "Education",
      "ERPs",
      "Fashion",
      "Gaming",
    ],
    technologies: [
      "Selenium",
      "JUnit/TestNG",
      "Cypress",
      "Appium",
      "Postman",
      "SoapUI",
      "Jmeter",
    ],
    slug: "umer-saleem",
  },
  {
    id: "6",
    title: "DevOps",
    description:
      "Streamlining development and operations for faster deployments, better collaboration, and continuous integration.",
    image: "/assets/Competencies/compet6.svg",
    memberImage: "/assets/team/member2.svg",
    name: "Abdul Basit Javed",
    domains: ["Azure", "AWS", "Hetzner", "Digital Ocean", "GCP"],
    technologies: [
      "Docker",
      "Docker Compose",
      "Stack Deployment",
      " Kubernetes (K8s)",
      "Rancher",
      "Portainer",
      "GitHub Actions",
      "GitLab",
      "Azure DevOps",
      "Jenkins",
      "CircleCI",
      "Loopers",
      "VMware",
      "Virtual box",
    ],
    slug: "abdul-basit-javed",
  },
];

export function CompetenciesSection() {
  return (
    <div className="max-w-[1600px] mx-auto px-4">
      <div className="text-center mb-12">
        <AnimatedText
          as="h2"
          className="text-4xl md:text-3xl font-bold"
          speed={0.02}
        >
          Our <span className="text-[#FF6600]">Competencies</span>
        </AnimatedText>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
        {competencies.map((competency, index) => (
          <CompetencyCardHover
            key={competency.id}
            competency={competency}
            custom={index}
          />
        ))}
      </div>
    </div>
  );
}

function CompetencyCardHover({
  competency,
  custom = 0,
}: {
  competency: CompetencyCard;
  custom?: number;
}) {
  const [hover, setHover] = useState(false);

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.15, duration: 0.6 },
    }),
  };

  return (
    <div className="h-full">
      <Link href={`/team/${competency.slug}`}>
        <motion.div
          variants={cardVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          custom={custom}
          className="relative cursor-pointer flex flex-col bg-card rounded-3xl shadow-sm overflow-hidden h-full"
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
        >
          {/* NORMAL CARD */}
          <div
            className={`flex flex-col flex-1 h-full
          transition-all duration-700 
          ${hover ? "opacity-0 scale-95" : "opacity-100 scale-100"}`}
            style={{
              transitionTimingFunction: "cubic-bezier(0.25, 0.1, 0.25, 1)",
            }}
          >
            <div className="relative h-64 bg-muted pointer-events-none">
              <Image
                src={competency.image || "/placeholder.svg"}
                alt={competency.title}
                fill
                className="object-cover"
              />
            </div>

            <div className="p-8 flex-1 flex flex-col justify-center text-center pointer-events-none">
              <h3 className="text-lg md:text-xl font-semibold text-[#434343] mb-3">
                {competency.title}
              </h3>
              <p className="text-base md:text-lg text-[#767676] leading-relaxed">
                {competency.description}
              </p>
            </div>
          </div>

          {/* HOVER CARD - Wahi original effect */}
          <div
            className={`
                  absolute inset-0 bg-[#0F0E0E] text-white rounded-3xl p-8 flex flex-col
                  transition-all duration-[750ms]
                  ${
                    hover
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-6"
                  }
                `}
            style={{
              transitionTimingFunction: "cubic-bezier(0.25, 0.1, 0.25, 1)",
            }}
          >
            <div className="flex items-center gap-4">
              <div
                className={`
                      w-24 h-24 rounded-full bg-gradient-to-br from-orange-400 to-orange-500 overflow-hidden 
                      flex items-center justify-center
                      transition-all duration-[700ms]
                      ${hover ? "opacity-100 scale-100" : "opacity-0 scale-95"}
                    `}
                style={{
                  transitionTimingFunction: "cubic-bezier(0.25, 0.1, 0.25, 1)",
                }}
              >
                <Image
                  src={competency.memberImage}
                  alt={competency.title}
                  width={96}
                  height={96}
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                <h3
                  className={`
                        text-xl font-bold transition-all duration-[700ms]
                        ${
                          hover
                            ? "opacity-100 translate-y-0"
                            : "opacity-0 translate-y-3"
                        }
                      `}
                >
                  {competency.name}
                </h3>

                <p
                  className={`
                        text-sm text-gray-300 transition-all duration-[700ms] delay-75
                        ${
                          hover
                            ? "opacity-100 translate-y-0"
                            : "opacity-0 translate-y-2"
                        }
                      `}
                >
                  {competency.title}
                </p>
              </div>
            </div>

            <div
              className={`
                    grid grid-cols-2 mt-6 mb-4 transition-all duration-[750ms] delay-100
                    ${
                      hover
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-2"
                    }
                  `}
            >
              <div>
                <h4 className="font-semibold">Experience</h4>
                <p className="text-gray-300 mt-1">15+ Years</p>
              </div>
              <div>
                <h4 className="font-semibold">Projects</h4>
                <p className="text-gray-300 mt-1">35+</p>
              </div>
            </div>

            <hr className="border-gray-700 my-4" />

            <div
              className={`
                    mb-4 transition-all duration-[750ms] delay-150
                    ${
                      hover
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-2"
                    }
                  `}
            >
              <h4 className="font-semibold">Domains</h4>
              <p className="text-gray-300 mt-1 text-sm">
                {competency.domains.join(", ")}
              </p>
            </div>

            <hr className="border-gray-700 my-4" />

            <div
              className={`
                    transition-all duration-[750ms] delay-200
                    ${
                      hover
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-2"
                    }
                  `}
            >
              <h4 className="font-semibold">Tools & Technologies</h4>
              <p className="text-gray-300 mt-1 text-sm">
                {competency.technologies.join(", ")}
              </p>
            </div>
          </div>
        </motion.div>
      </Link>
    </div>
  );
}
