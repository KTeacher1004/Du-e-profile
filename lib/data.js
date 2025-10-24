import { v4 as uuidv4 } from 'uuid';

// Mock data storage (in production, this would be a database)
let projects = [
  {
    id: uuidv4(),
    title: "Stress tolerance on Oryza sativa",
    description: "Investigate the stress tolerance of Oryza sativa in various conditions",
    year: "2025",
    type: "research",
    status: "ongoing"
  },
  {
    id: uuidv4(),
    title: "Investigating the Expression Condition of Recombinant Nucleocapsid Protein NCAP_SARS2 from SARS-CoV-2 in Escherichia coli",
    description: "Research on protein expression in E. coli",
    year: "2025",
    type: "research",
    status: "ongoing"
  },
  {
    id: uuidv4(),
    title: "Identifying the Bioactivity of Secreted Pectate Lyase Expressed from Recombinant Pichia pastoris",
    description: "Study on enzyme bioactivity in Pichia pastoris",
    year: "2025",
    type: "research",
    status: "ongoing"
  }
];

let experiences = [
  {
    id: uuidv4(),
    title: "Research Assistant",
    organization: "University of Science, VNU-HCM",
    period: "2024 - Present",
    description: "Assisting in biotechnology research projects",
    type: "work"
  }
];

export { projects, experiences };

// CRUD functions for projects
export const getProjects = () => projects;
export const addProject = (project) => {
  const newProject = { ...project, id: uuidv4() };
  projects.push(newProject);
  return newProject;
};
export const updateProject = (id, updatedProject) => {
  const index = projects.findIndex(p => p.id === id);
  if (index !== -1) {
    projects[index] = { ...projects[index], ...updatedProject };
    return projects[index];
  }
  return null;
};
export const deleteProject = (id) => {
  const index = projects.findIndex(p => p.id === id);
  if (index !== -1) {
    return projects.splice(index, 1)[0];
  }
  return null;
};

// CRUD functions for experiences
export const getExperiences = () => experiences;
export const addExperience = (experience) => {
  const newExperience = { ...experience, id: uuidv4() };
  experiences.push(newExperience);
  return newExperience;
};
export const updateExperience = (id, updatedExperience) => {
  const index = experiences.findIndex(e => e.id === id);
  if (index !== -1) {
    experiences[index] = { ...experiences[index], ...updatedExperience };
    return experiences[index];
  }
  return null;
};
export const deleteExperience = (id) => {
  const index = experiences.findIndex(e => e.id === id);
  if (index !== -1) {
    return experiences.splice(index, 1)[0];
  }
  return null;
};

