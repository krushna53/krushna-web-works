export type TeamMember = {
  initials: string;
  name: string;
  role: string;
  bio: string;
};

export const TEAM_MEMBERS: TeamMember[] = [
  {
    initials: "SB",
    name: "Sagar Bharvadiya",
    role: "Frontend Developer",
    bio: "Builds clean, accessible and engaging user experiences with modern frontend technologies.",
  },
  {
    initials: "VK",
    name: "Vinod Keshariya",
    role: "Frontend Developer",
    bio: "Focuses on creating fast, responsive and user-friendly web interfaces.",
  },
  {
    initials: "AS",
    name: "Alka Singh",
    role: "React Developer",
    bio: "Works on scalable web applications using React and related technologies.",
  },
  {
    initials: "NG",
    name: "Nikita Ghorpade",
    role: "Web Development Intern",
    bio: "Supports development across projects and keeps learning new technologies every day.",
  },
];
