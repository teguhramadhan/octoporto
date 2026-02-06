import Link from "next/link";

interface ProjectCardProps {
  project: {
    id: string;
    category: string;
    title: string;
    description: string;
    tag: string;
  };
  index: number;
}

const ProjectCard = ({ project, index }: ProjectCardProps) => {
  return (
    <Link
      href={`/projects/${project.id}`}
      className={`border-b-4 border-black p-6 group cursor-pointer hover:bg-black hover:text-white transition-colors 
        ${index % 2 === 0 ? "md:border-r-4" : ""}`}
    >
      <span className="text-sm font-bold uppercase tracking-widest text-gray-500 group-hover:text-white transition-colors">
        {project.category}
      </span>

      <div className="my-12 h-64 bg-gray-200 border-2 border-black flex items-center justify-center overflow-hidden">
        <span className="text-4xl font-black opacity-20 group-hover:opacity-100 transition-all duration-500 italic uppercase group-hover:scale-110">
          {project.tag}
        </span>
      </div>

      <div className="flex justify-between items-end">
        <div>
          <h3 className="text-3xl font-black uppercase leading-none">
            {project.title}
          </h3>
          <p className="mt-2 font-medium opacity-70 group-hover:opacity-100">
            {project.description}
          </p>
        </div>
        <span className="text-4xl font-black opacity-0 group-hover:opacity-100 transition-all transform translate-x-4 group-hover:translate-x-0">
          →
        </span>
      </div>
    </Link>
  );
};

export default ProjectCard;
