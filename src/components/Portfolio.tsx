import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  stack: string[];
}

const Portfolio: React.FC = () => {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  const projects: Project[] = [
    {
      id: 1,
      title: 'NeoBakery',
      category: 'E-commerce',
      image: 'https://images.pexels.com/photos/1600711/pexels-photo-1600711.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      stack: ['React', 'Node.js', 'MongoDB'],
    },
    {
      id: 2,
      title: 'FitPulse',
      category: 'App Fitness',
      image: 'https://images.pexels.com/photos/841130/pexels-photo-841130.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      stack: ['React Native', 'Firebase'],
    },
    {
      id: 3,
      title: 'TechStream',
      category: 'Blog',
      image: 'https://images.pexels.com/photos/1181298/pexels-photo-1181298.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      stack: ['WordPress', 'MySQL'],
    },
    {
      id: 4,
      title: 'GreenGarden',
      category: 'E-commerce',
      image: 'https://images.pexels.com/photos/931177/pexels-photo-931177.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      stack: ['Next.js', 'Stripe', 'PostgreSQL'],
    },
    {
      id: 5,
      title: 'EduLearn',
      category: 'Plataforma Educacional',
      image: 'https://images.pexels.com/photos/5905506/pexels-photo-5905506.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      stack: ['Vue.js', 'Express', 'MongoDB'],
    },
    {
      id: 6,
      title: 'CryptoDash',
      category: 'Dashboard',
      image: 'https://images.pexels.com/photos/844124/pexels-photo-844124.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      stack: ['React', 'GraphQL', 'Firebase'],
    },
  ];

  return (
    <section id="portfolio" className="section-padding bg-secondary">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Veja alguns <span className="text-primary">projetos</span>
          </h2>
          <p className="text-white">
            Inspiração para o seu futuro site
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.id}
              className="relative overflow-hidden rounded-lg group aspect-[4/3] shadow-lg"
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />

              <div
                className={`absolute inset-0 bg-gradient-to-t from-background/90 via-background/60 to-transparent 
                p-6 flex flex-col justify-end transition-all duration-300 backdrop-blur-sm
                ${hoveredProject === project.id ? 'opacity-100' : 'opacity-0 md:opacity-80'}`}
              >
                <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="text-xl font-bold text-white">{project.title}</h3>
                    <span className="bg-primary/20 text-primary text-xs px-2 py-1 rounded-full">
                      {project.category}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.stack.map((tech, index) => (
                      <span
                        key={index}
                        className="text-xs bg-white/10 text-white px-2 py-1 rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <button
                    className="flex items-center text-primary hover:text-primary/80 transition-colors text-sm cursor-pointer"
                    aria-label={`Ver detalhes do projeto ${project.title}`}
                    onClick={() => alert('Em breve no portfólio real 🚀')}
                  >
                    <span className="mr-1">Ver detalhes</span>
                    <ExternalLink size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
