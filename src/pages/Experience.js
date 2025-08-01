import React from 'react';
import { motion } from 'framer-motion';
import { FiBriefcase, FiMapPin, FiCalendar, FiCheckCircle } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';

const Experience = () => {
  const { experience } = portfolioData;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0 }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Experiência Profissional
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Minha trajetória profissional e principais conquistas ao longo dos anos
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative"
        >
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 transform md:-translate-x-px top-0 bottom-0 w-0.5 bg-primary-200 dark:bg-primary-800"></div>

          {experience.map((exp, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className={`relative flex items-center mb-16 ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              {/* Timeline Dot */}
              <div className="absolute left-6 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-primary-600 rounded-full border-4 border-white dark:border-gray-900 z-10"></div>

              {/* Content Card */}
              <div className={`w-full md:w-5/12 ml-16 md:ml-0 ${
                index % 2 === 0 ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'
              }`}>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                  className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="bg-primary-100 dark:bg-primary-900/30 p-2 rounded-lg">
                        <FiBriefcase className="text-primary-600 dark:text-primary-400" size={20} />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                          {exp.position}
                        </h3>
                        <p className="text-primary-600 dark:text-primary-400 font-medium">
                          {exp.company}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Period and Location */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 mb-4 text-sm text-gray-500 dark:text-gray-400">
                    <div className="flex items-center mb-2 sm:mb-0">
                      <FiCalendar className="mr-2" size={16} />
                      <span>{exp.period}</span>
                    </div>
                    <div className="flex items-center">
                      <FiMapPin className="mr-2" size={16} />
                      <span>{exp.location}</span>
                    </div>
                  </div>

                  {/* Responsibilities */}
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white mb-3">
                      Principais Responsabilidades:
                    </h4>
                    <ul className="space-y-2">
                      {exp.responsibilities.map((responsibility, respIndex) => (
                        <motion.li
                          key={respIndex}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: respIndex * 0.1 }}
                          className="flex items-start space-x-3"
                        >
                          <FiCheckCircle className="text-green-500 mt-0.5 flex-shrink-0" size={16} />
                          <span className="text-gray-600 dark:text-gray-400 text-sm">
                            {responsibility}
                          </span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  {/* Achievement Badge */}
                  {index === 0 && (
                    <div className="mt-4 inline-flex items-center px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400 text-xs font-medium rounded-full">
                      Posição Atual
                    </div>
                  )}
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Skills Developed Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-20 bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg"
        >
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
            Competências Desenvolvidas
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: '📊', title: 'Análise de Dados', desc: 'Power BI, Excel, KPIs' },
              { icon: '📦', title: 'Gestão de Estoque', desc: 'WMS, Controle, Inventário' },
              { icon: '👥', title: 'Liderança', desc: 'Gestão de Equipes' },
              { icon: '⚡', title: 'Otimização', desc: 'Processos, Custos, Eficiência' }
            ].map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg"
              >
                <div className="text-3xl mb-3">{skill.icon}</div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                  {skill.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {skill.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Career Progression */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-16 text-center"
        >
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
            Evolução Profissional
          </h2>
          
          <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-8">
            <div className="bg-blue-100 dark:bg-blue-900/30 px-6 py-3 rounded-full">
              <span className="text-blue-800 dark:text-blue-400 font-medium">
                Auxiliar de Estoque
              </span>
            </div>
            <div className="text-gray-400">→</div>
            <div className="bg-indigo-100 dark:bg-indigo-900/30 px-6 py-3 rounded-full">
              <span className="text-indigo-800 dark:text-indigo-400 font-medium">
                Assistente Administrativo
              </span>
            </div>
            <div className="text-gray-400">→</div>
            <div className="bg-primary-100 dark:bg-primary-900/30 px-6 py-3 rounded-full">
              <span className="text-primary-800 dark:text-primary-400 font-medium">
                Analista Sênior
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Experience;