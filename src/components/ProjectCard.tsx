import type { Project } from "../store/projectsSlice"

interface ProjectCardProps {
  project: Project
}

const ProjectCard = ({ project }: ProjectCardProps) => {
  return (
    <div className={`project-card ${project.status.toLowerCase()}`}>
      <h3 className="project-title">{project.name}</h3>
      <p className="project-description">{project.description}</p>
      <div className="project-status">{project.status}</div>
    </div>
  )
}

export default ProjectCard
