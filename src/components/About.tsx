import { motion } from 'framer-motion';
import { Award, Briefcase, GraduationCap, Target, Users, Zap } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: Briefcase,
      label: 'Cargo Atual',
      value: 'QAE Automation Tester Engineer',
    },
    {
      icon: Award,
      label: 'Experiência',
      value: '16 anos',
    },
    {
      icon: GraduationCap,
      label: 'Formação',
      value: 'Análise e Desenvolvimento de Sistemas',
    },
  ];

  const strengths = [
    {
      icon: Target,
      title: 'Visão de Negócio',
      description: 'Alinhamento estratégico entre qualidade técnica e objetivos de negócio',
    },
    {
      icon: Users,
      title: 'Comunicação',
      description: 'Facilitação eficaz entre equipes técnicas e stakeholders',
    },
    {
      icon: Zap,
      title: 'Determinação',
      description: 'Comprometimento com excelência e entrega de resultados',
    },
  ];

  const timeline = [
    { year: '2008', event: 'Início da carreira em Quality Assurance' },
    { year: '2012', event: 'Especialização em Automação de Testes' },
    { year: '2016', event: 'Certificações SFC® e SFPC®' },
    { year: '2020', event: 'Foco em testes de automação com BDD e CI/CD' },
    { year: '2024', event: 'QAE Automation Tester Engineer Sênior' },
  ];

  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Sobre <span className="text-gradient">Mim</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-12">
            Apaixonado por testes de software, atuando na criação e validação da qualidade de
            software com as melhores ferramentas de automação
          </p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="flex justify-center mb-12"
          >
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary-green to-emerald-400 rounded-full blur-lg opacity-75 group-hover:opacity-100 transition duration-300"></div>
              <img
                src="/joseph-photo.jpeg"
                alt="Joseph Santos - QAE Automation Tester Engineer"
                className="relative w-48 h-48 md:w-56 md:h-56 rounded-full object-cover border-4 border-white dark:border-gray-900 shadow-2xl"
              />
            </div>
          </motion.div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {highlights.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="bg-gray-50 dark:bg-gray-800 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
              whileHover={{ y: -5 }}
            >
              <div className="flex items-center justify-center w-16 h-16 bg-primary-green/10 rounded-full mb-4 mx-auto">
                <item.icon className="w-8 h-8 text-primary-green" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white text-center mb-2">
                {item.label}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-center">{item.value}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 rounded-3xl p-8 md:p-12 mb-16"
        >
          <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            Principais Ferramentas
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Automação & Testing
              </h4>
              <div className="flex flex-wrap gap-2">
                {[
                  'Selenium WebDriver',
                  'UiPath Studio',
                  'Cypress',
                  'Robot Framework',
                  'BDD',
                  'Cucumber',
                  'Gherkin',
                ].map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-2 bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg text-sm font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Linguagens & Banco de Dados
              </h4>
              <div className="flex flex-wrap gap-2">
                {['Java', 'Python', 'Golang', 'JavaScript', 'PL/SQL', 'SQL Server'].map(
                  (tech) => (
                    <span
                      key={tech}
                      className="px-4 py-2 bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg text-sm font-medium"
                    >
                      {tech}
                    </span>
                  )
                )}
              </div>
            </div>
            <div>
              <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Gestão & Metodologias
              </h4>
              <div className="flex flex-wrap gap-2">
                {[
                  'Jira',
                  'Confluence',
                  'HP Quality Center',
                  'TFS',
                  'Jenkins',
                  'Scrum',
                  'Kanban',
                  'Agile',
                ].map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-2 bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg text-sm font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Outros
              </h4>
              <div className="flex flex-wrap gap-2">
                {['Git', 'Azure DevOps', 'CI/CD', 'JMeter', 'Postman', 'SoapUI'].map(
                  (tech) => (
                    <span
                      key={tech}
                      className="px-4 py-2 bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg text-sm font-medium"
                    >
                      {tech}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {strengths.map((strength, index) => (
            <motion.div
              key={strength.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="text-center"
            >
              <div className="flex items-center justify-center w-16 h-16 bg-primary-green/10 rounded-full mb-4 mx-auto">
                <strength.icon className="w-8 h-8 text-primary-green" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                {strength.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400">{strength.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            Trajetória Profissional
          </h3>
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-primary-green/20"></div>
            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className={`flex items-center mb-8 ${
                  index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                }`}
              >
                <div className={`w-1/2 ${index % 2 === 0 ? 'text-right pr-8' : 'text-left pl-8'}`}>
                  <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300">
                    <div className="text-2xl font-bold text-gradient mb-2">{item.year}</div>
                    <p className="text-gray-600 dark:text-gray-400">{item.event}</p>
                  </div>
                </div>
                <div className="relative">
                  <div className="w-4 h-4 bg-primary-green rounded-full border-4 border-white dark:border-gray-900"></div>
                </div>
                <div className="w-1/2"></div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
