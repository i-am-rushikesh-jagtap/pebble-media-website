import type { Project } from "@/data/projects";

type ProjectCardProps = {
  project: Project;
};

/** Phase 6 — vertical 9:16 project frame. Do not stretch to landscape. */
export default function ProjectCard({ project }: ProjectCardProps) {
  void project;
  return null;
}
