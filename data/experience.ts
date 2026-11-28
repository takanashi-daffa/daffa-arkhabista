export interface ExperienceItem {
  eyebrow: string;
  title: string;
  description: string;
  isCurrent?: boolean;
}

export const experiences: ExperienceItem[] = [
  {
    eyebrow: "2026 · ORGANIZATION",
    title: "INFORSA — Event Coordinator",
    description:
      "Coordinated event preparation and activities, helped organize tasks, and worked with committee members to support event execution.",
    isCurrent: true,
  },
  {
    eyebrow: "IT SUPPORT · BALIKPAPAN",
    title: "PT PETROSA",
    description:
      "Gained practical exposure to IT support tasks, including network checks, troubleshooting, and assisting with day-to-day technical needs.",
  },
  {
    eyebrow: "COMPUTER MAINTENANCE",
    title: "Computer Repair Shop",
    description:
      "Gained practical experience with computer and laptop troubleshooting, printer issues, hardware inspection, and software installation.",
  },
];