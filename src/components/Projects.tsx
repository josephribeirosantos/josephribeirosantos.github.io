import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'Automação Java + Selenium',
      problem: 'Validação de fluxos críticos em aplicações web empresariais',
      tools: ['Java', 'Selenium WebDriver', 'TestNG', 'Maven', 'Jenkins'],
      result:
        'Redução de 70% no tempo de testes de regressão e aumento de 95% na cobertura de testes',
      image: '🔧',
      github: 'https://github.com/josephribeirosantos/',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'Framework Python + Robot',
      problem: 'Automação de testes end-to-end em sistema de gestão de armazéns',
      tools: ['Python', 'Robot Framework', 'Selenium', 'GitLab CI/CD', 'Gherkin'],
      result:
        'Implementação de bateria de testes com mais de 200 cenários executando 100% em Pipeline CI/CD',
      image: '🐍',
      github: 'https://github.com/josephribeirosantos/',
      color: 'from-green-500 to-emerald-500',
    },
    {
      title: 'BDD com Cucumber',
      problem: 'Comunicação entre equipes técnicas e de negócio em projetos ágeis',
      tools: ['Cucumber', 'Gherkin', 'BDD', 'Java', 'Selenium', 'Jira'],
      result:
        'Melhoria de 80% na clareza de requisitos e documentação viva dos casos de teste',
      image: '🥒',
      github: 'https://github.com/josephribeirosantos/',
      color: 'from-teal-500 to-green-500',
    },
    {
      title: 'Gestão de Qualidade com Jira',
      problem: 'Rastreabilidade de bugs e gestão de testes em projetos complexos',
      tools: ['Jira', 'Xray', 'Confluence', 'Scrum', 'Kanban'],
      result:
        'Organização completa de casos de teste, execuções e relatórios de qualidade em tempo real',
      image: '📊',
      color: 'from-indigo-500 to-purple-500',
    },
    {
      title: 'Documentação Técnica',
      problem: 'Padronização e compartilhamento de conhecimento técnico',
      tools: ['Confluence', 'Markdown', 'Miro', 'SharePoint'],
      result:
        'Criação de base de conhecimento com procedimentos, casos de uso e melhores práticas',
      image: '📚',
      color: 'from-purple-500 to-pink-500',
    },
  ];

  return (
    <section id="projects" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Projetos em <span className="text-gradient">Destaque</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Soluções de automação e qualidade que agregaram valor real aos negócios
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="group relative bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
              whileHover={{ y: -10 }}
            >
              <div
                className={`absolute top-0 left-0 right-0 h-2 bg-gradient-to-r ${project.color}`}
              ></div>

              <div className="p-8">
                <div className="text-6xl mb-4">{project.image}</div>

                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-primary-green transition-colors">
                  {project.title}
                </h3>

                <div className="space-y-4 mb-6">
                  <div>
                    <h4 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-2">
                      PROBLEMA
                    </h4>
                    <p className="text-gray-700 dark:text-gray-300">{project.problem}</p>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-2">
                      FERRAMENTAS
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.tools.map((tool) => (
                        <span
                          key={tool}
                          className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full text-xs font-medium"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-2">
                      RESULTADO
                    </h4>
                    <p className="text-gray-700 dark:text-gray-300">{project.result}</p>
                  </div>
                </div>

                <div className="flex space-x-4">
                  {project.github && (
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 px-4 py-2 bg-gray-900 dark:bg-gray-700 text-white rounded-lg hover:bg-gray-800 dark:hover:bg-gray-600 transition-colors"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Github className="w-4 h-4" />
                      <span className="text-sm font-medium">GitHub</span>
                    </motion.a>
                  )}
                  <motion.button
                    className="flex items-center space-x-2 px-4 py-2 bg-primary-green text-white rounded-lg hover:bg-emerald-500 transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span className="text-sm font-medium">Ver Detalhes</span>
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
