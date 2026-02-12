import { motion } from 'framer-motion';
import { Code, Database, Settings, Users } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      icon: Code,
      title: 'Ferramentas de Automação',
      color: 'from-blue-500 to-cyan-500',
      skills: [
        { name: 'Selenium WebDriver/IDE', level: 95 },
        { name: 'UiPath Studio', level: 90 },
        { name: 'Cypress', level: 85 },
        { name: 'Robot Framework', level: 95 },
        { name: 'Cucumber/BDD', level: 90 },
      ],
    },
    {
      icon: Code,
      title: 'Linguagens de Programação',
      color: 'from-green-500 to-emerald-500',
      skills: [
        { name: 'Java', level: 90 },
        { name: 'Python', level: 95 },
        { name: 'Golang', level: 80 },
        { name: 'JavaScript', level: 85 },
        { name: 'C#', level: 75 },
      ],
    },
    {
      icon: Database,
      title: 'Banco de Dados',
      color: 'from-purple-500 to-pink-500',
      skills: [
        { name: 'Oracle DB2', level: 85 },
        { name: 'PL/SQL', level: 90 },
        { name: 'SQL Server', level: 88 },
        { name: 'MySQL', level: 80 },
      ],
    },
    {
      icon: Settings,
      title: 'Ferramentas de Gestão',
      color: 'from-orange-500 to-red-500',
      skills: [
        { name: 'Jira', level: 95 },
        { name: 'Confluence', level: 90 },
        { name: 'HP Quality Center', level: 85 },
        { name: 'TFS', level: 80 },
        { name: 'Jenkins', level: 85 },
      ],
    },
  ];

  const methodologies = [
    { name: 'Scrum', icon: '🏃' },
    { name: 'Kanban', icon: '📊' },
    { name: 'Agile', icon: '⚡' },
    { name: 'BDD', icon: '📝' },
    { name: 'CI/CD', icon: '🔄' },
    { name: 'DevOps', icon: '🚀' },
  ];

  const certifications = [
    { name: 'SFC® - Scrum Foundation Certificate', issuer: 'CertiProf', year: '2016' },
    { name: 'SFPC® - Scrum Foundation Professional Certificate', issuer: 'CertiProf', year: '2016' },
  ];

  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Habilidades <span className="text-gradient">Técnicas</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Domínio em ferramentas e tecnologias de ponta para Quality Assurance
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIndex * 0.1, duration: 0.6 }}
              className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="flex items-center space-x-3 mb-6">
                <div
                  className={`p-3 rounded-lg bg-gradient-to-r ${category.color}`}
                >
                  <category.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {category.title}
                </h3>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: catIndex * 0.1 + skillIndex * 0.05 }}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-700 dark:text-gray-300 font-medium">
                        {skill.name}
                      </span>
                      <span className="text-sm font-semibold text-primary-green">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{
                          delay: catIndex * 0.1 + skillIndex * 0.05 + 0.2,
                          duration: 0.8,
                          ease: 'easeOut',
                        }}
                        className={`h-full bg-gradient-to-r ${category.color}`}
                      ></motion.div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg mb-16"
        >
          <div className="flex items-center space-x-3 mb-6">
            <Users className="w-8 h-8 text-primary-green" />
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
              Metodologias & Práticas
            </h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {methodologies.map((method, index) => (
              <motion.div
                key={method.name}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, type: 'spring', stiffness: 200 }}
                className="flex flex-col items-center justify-center p-6 bg-gray-50 dark:bg-gray-800 rounded-xl hover:shadow-lg transition-all duration-300 cursor-pointer group"
                whileHover={{ y: -5 }}
              >
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">
                  {method.icon}
                </div>
                <p className="text-gray-700 dark:text-gray-300 font-semibold text-center">
                  {method.name}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-primary-green/10 to-emerald-500/10 dark:from-primary-green/20 dark:to-emerald-500/20 rounded-2xl p-8"
        >
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
            Certificações Profissionais
          </h3>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
                whileHover={{ y: -5 }}
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary-green/10 rounded-full flex items-center justify-center">
                    <span className="text-2xl">🏆</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-900 dark:text-white mb-1">{cert.name}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{cert.issuer}</p>
                    <p className="text-sm text-primary-green font-semibold mt-1">{cert.year}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
