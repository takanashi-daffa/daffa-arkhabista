export interface ProjectItem {
  number: string;
  slug: string;
  category: string;
  title: string;
  shortMeta: string;
  description: string;
  status: string;
  overview: string;
  focus: string[];
  technologies: string[];
  previewType: "network" | "wireframe" | "terminal";
}

export const projects: ProjectItem[] = [
  {
    number: "01",
    slug: "enterprise-network-design",
    category: "Networking · Cisco",
    title: "Enterprise Network Design",
    shortMeta: "Cisco Packet Tracer · VLAN · IP Addressing · Routing",
    description:
      "An academic networking project using Cisco Packet Tracer, covering VLAN configuration, IP addressing, routing, and network services.",
    status: "Academic Project",
    overview:
      "An academic project focused on designing an enterprise network and learning how network devices and services work together.",
    focus: [
      "Network segmentation using VLANs.",
      "IP addressing and routing configuration.",
      "Testing network connectivity and network services in Cisco Packet Tracer.",
    ],
    technologies: [
      "Cisco Packet Tracer",
      "VLAN",
      "IP Addressing",
      "Routing",
    ],
    previewType: "network",
  },
  {
    number: "02",
    slug: "personal-portfolio",
    category: "Web Development",
    title: "Personal Portfolio Website",
    shortMeta: "Next.js · TypeScript · Tailwind CSS",
    description:
      "A personal website built to document my background, technical interests, projects, and ongoing learning journey.",
    status: "In Progress",
    overview:
      "A personal portfolio developed to present my background, technical interests, selected projects, and ongoing learning journey.",
    focus: [
      "Editorial portfolio layout and visual identity.",
      "Project archive and dedicated project detail pages.",
      "Modular Next.js architecture with separated data.",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    previewType: "wireframe",
  },
  {
    number: "03",
    slug: "custom-operating-system",
    category: "Operating Systems · Collaboration",
    title: "Custom Operating System",
    shortMeta: "Operating Systems · System Development · Collaboration",
    description:
      "A planned collaborative project to explore operating system development and customization with a friend.",
    status: "Planned",
    overview:
      "This project is currently in the planning stage. The goal is to learn about operating systems and explore the process of building or customizing an OS as a team.",
    focus: [
      "Explore operating system architecture and fundamentals.",
      "Discuss the project's direction and technical approach with a collaborator.",
      "Define the scope and initial milestones before development begins.",
    ],
    technologies: [
      "Operating Systems",
      "System Development",
      "Collaborative Learning",
    ],
    previewType: "terminal",
  },
];