import { motion } from 'framer-motion';
import { Building2, Calendar, Award, TrendingUp } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      company: 'Lucro Commercial Solutions',
      role: 'Software Quality Technician',
      period: '2023 - Presente',
      description:
        'Projeto de transformação digital, integrando equipas com forte foco na qualidade, automação de testes e melhoria contínua dos processos.',
      responsibilities: [
        'Criação e execução de testes automatizados utilizando Selenium',
        'Garantia da qualidade das interações, fluxos e regras de negócio',
        'Monitorização e reporte de bugs, evidências e métricas de qualidade',
        'Contribuição para transformação de três aplicações em quatro novas soluções Mendix',
      ],
      skills: [
        'Testes end-to-end',
        'Mendix',
        'Figma',
        'Robot Framework',
        'Cucumber',
        'BDD',
        'Test Automation',
      ],
      impact: 'Migração de sistema financeiro de Outsystems para Mendix, e automação dos cenários de testes críticos',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      company: 'Generali Tranquilidade',
      role: 'Automation Tester Engineer',
      period: '2022 - 2023',
      description:
        'Membro da equipa Smart Automation Hub, trabalhando na criação de robôs de teste para apoiar a equipa de controlo de qualidade.',
      responsibilities: [
        'Testes e criação de robôs nos portais da Generali Tranquilidade, CTT Postal e Banco CTT',
        'Desenvolvimento de automações utilizando Microsoft UIPath Studio e Orchestrator',
        'Gestão de documentação e procedimentos através do SharePoint',
        'Reporte de bugs e erros no Mantis',
      ],
      skills: [
        'C#',
        'UIPath Studio',
        'Orchestrator',
        'Microsoft Power Automate',
        'VBA',
        'RPA',
        'TFS',
        'Agile',
      ],
      impact: 'Automação, desenvolvimento e suporte a QA de testes automatizados na ferramenta UIPath com C# e VB',
      color: 'from-green-500 to-emerald-500',
    },
    {
      company: 'Worten',
      role: 'QA Automation Tester Engineer',
      period: '2020 - 2022',
      description:
        'Membro da equipa de controlo de qualidade para automação, testes funcionais, testes de sistema e testes de aceitação.',
      responsibilities: [
        'Desenvolvimento de testes automatizados para sistemas de gestão de armazéns e faturação',
        'Criação de documentação, procedimentos de teste e casos de uso no Confluence',
        'Gestão de testes e relatórios de bugs no Jira/Xray',
        'Desenvolvimento de recursos, scripts e cenários de teste usando Gherkin/Cucumber (BDD)',
        'Testes de carga e validação de pontos finais com JMeter',
      ],
      skills: [
        'Golang',
        'Python',
        'Gherkin',
        'Cucumber',
        'VSCode',
        'PyCharm',
        'Confluence',
        'Jira',
        'Xray',
        'Git Lab CI/CD',
        'JMeter',
        'BDD',
      ],
      impact: 'Implementação e desenvolvimento de scripts de testes automáticos com Python e Robot Framework executando a 100% em Pipeline CI/CD com mais de 200 cenários',
      color: 'from-teal-500 to-green-500',
    },
    {
      company: 'SIBS FPS',
      role: 'Quality Assurance Tester',
      period: '2019 - 2020',
      description:
        'Consultoria como Analista de QA para testes funcionais/de sistemas, exploratórios e automatizados no projeto ARCTIC.',
      responsibilities: [
        'Revisão e análise de especificações funcionais e técnicas',
        'Execução de casos de teste manuais e análise dos resultados',
        'Documentação das evidências da execução dos casos de teste',
        'Relatório e documentação dos defeitos encontrados',
        'Execução de testes de regressão, carga e automatizados',
        'Injeção de mensagens hexadecimais no sistema',
      ],
      skills: ['XML', 'Hexadecimal', 'Jenkins', 'Microsoft SQL Server', 'Agile', 'Waterfall'],
      impact: 'Todos os testes em ATM, cartões nacionais e internacionais, TPA e MB WAY efetuados com sucesso',
      color: 'from-indigo-500 to-purple-500',
    },
    {
      company: 'Link Consulting',
      role: 'Consultor Sênior',
      period: '2015 - 2019',
      description:
        'Testador/Consultor Líder de QA, gerenciando mais de 14 projetos para vários clientes nas áreas de governo, energia, transporte e PSP.',
      responsibilities: [
        'Gestão da equipa de SQA',
        'Reuniões com gestores e líderes técnicos',
        'Estimativas de esforço do projeto',
        'Planeamento de casos de teste com base em DER',
        'Preparação do plano de teste e da estratégia de teste',
        'Execução de testes de carga usando Visual Studio 2017 ON CLOUD com AZURE DevOps',
        'Orientação da equipa sobre conceitos, técnicas e melhores práticas',
      ],
      skills: [
        'SQL Server',
        'Visual Studio Enterprise',
        'JMeter',
        'Azure DevOps',
        'MS TFS',
        'GitHub',
        'Selenium WebDriver',
        'Java',
      ],
      impact: 'Todos os 12 projetos entregues com qualidade de software ISO, testes de carga/performance das eleições 2019 em Portugal efetuados com sucesso',
      color: 'from-purple-500 to-pink-500',
    },
    {
      company: 'Caixa Seguradora',
      role: 'Senior Quality Consultant',
      period: '2013 - 2015',
      description:
        'Analista de QA de seguros no Projeto GUIDEWIRE, na equipa de integração para implementação de produtos residenciais e empresariais.',
      responsibilities: [
        'Liderança e assistência à equipa de testes (QA)',
        'Relatórios mensais de testes',
        'Execução de testes automatizados com UiPath Studio IDE',
        'Execução de testes RFT automatizados - Rational Functional Tester (Java) e JMeter',
        'Modelagem de processos de testes com metodologia ágil',
        'Especificação e modelagem de casos de teste usando BDD',
        'Automatização/execução de testes em serviços web (APIs) usando SoapUI',
      ],
      skills: [
        'JSON',
        'HP Quality Center',
        'Scrum',
        'JMeter',
        'Cucumber',
        'BDD',
        'Java',
        'SQL Server',
        'Kanban',
        'RFT',
        'SoapUI',
      ],
      impact: 'Migração de sistema da Caixa Seguradora para a Manhattan Associate concluída a 100% e Go Live em Produção',
      color: 'from-red-500 to-orange-500',
    },
    {
      company: 'Capgemini',
      role: 'Automation Tester',
      period: '2011 - 2013',
      description:
        'Analista de Qualidade e Testes Automatizados no Projeto Bolsa Família - CAIXA ECONÔMICA FEDERAL.',
      responsibilities: [
        'Desenvolvimento de planos, estratégias e casos de teste utilizando casos de uso',
        'Automação de testes utilizando Selenium WebDriver e RFT',
        'Revisão por pares',
        'Verificação da testabilidade',
        'Modelagem do processo de teste utilizando metodologia ágil (SCRUM)',
        'Workshops para melhorar a criação de casos de teste padrão PPDS/CAIXA',
      ],
      skills: [
        'HP Quality Center',
        'Selenium WebDriver',
        'PL/SQL',
        'Mantis',
        'Java',
        'Apache Maven',
        'RFT',
        'Oracle DB',
        'Git',
      ],
      impact: 'Automação de testes em Java, validada e aprovada junto ao cliente IBM no teste de aceitação do cliente (UAT)',
      color: 'from-yellow-500 to-orange-500',
    },
    {
      company: 'Accenture SA',
      role: 'CRM Analyst',
      period: '2008 - 2011',
      description:
        'Equipa de Testes Funcionais e de Desempenho - CRM Telecomunicações no Projeto OI - Brasil Telecom | Portugal Telecom.',
      responsibilities: [
        'Testes funcionais e de desempenho em CRM Telecomunicações',
        'Criação de casos de teste padrão PPDS/CAIXA',
        'Avaliação de processos de teste com ferramentas IBM (RQM, RTC e RRC)',
        'Documentação técnica e especificações de teste',
      ],
      skills: [
        'Waterfall',
        'Rational Quality Manager',
        'SQL DB2',
        'VBA',
        'Clear Basic',
        'PL/SQL',
        'Oracle Siebel',
        'HP',
        'SharePoint',
        'Remedy',
        'UML',
      ],
      impact: 'Todas as demandas efetuadas em 6 anos foram entregues com sucesso aos clientes e validadas no teste de UAT',
      color: 'from-cyan-500 to-blue-500',
    },
  ];

  return (
    <section id="experience" className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Experiência <span className="text-gradient">Profissional</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            16 anos de trajetória em Quality Assurance e Automação de Testes
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="mb-12 last:mb-0"
            >
              <div className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300">
                <div
                  className={`w-full h-2 bg-gradient-to-r ${exp.color} rounded-full mb-6`}
                ></div>

                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <Building2 className="w-6 h-6 text-primary-green" />
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                        {exp.company}
                      </h3>
                    </div>
                    <p className="text-xl text-primary-green font-semibold mb-2">{exp.role}</p>
                    <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
                      <Calendar className="w-4 h-4" />
                      <span>{exp.period}</span>
                    </div>
                  </div>
                </div>

                <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                  {exp.description}
                </p>

                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center space-x-2">
                    <Award className="w-5 h-5 text-primary-green" />
                    <span>Principais Responsabilidades</span>
                  </h4>
                  <ul className="space-y-2">
                    {exp.responsibilities.map((resp, idx) => (
                      <li
                        key={idx}
                        className="flex items-start space-x-2 text-gray-700 dark:text-gray-300"
                      >
                        <span className="text-primary-green mt-1">•</span>
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-3">
                    COMPETÊNCIAS
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-sm font-medium border border-gray-200 dark:border-gray-600"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-primary-green/10 dark:bg-primary-green/20 rounded-xl p-4">
                  <div className="flex items-start space-x-3">
                    <TrendingUp className="w-5 h-5 text-primary-green mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                        IMPACTO GERADO
                      </h4>
                      <p className="text-gray-700 dark:text-gray-300">{exp.impact}</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
