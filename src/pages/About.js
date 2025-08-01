import React from 'react';
import { motion } from 'framer-motion';
import { FiMapPin, FiBook, FiCalendar } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';

const About = () => {
  const { personal, about } = portfolioData;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-16"
        >
          {/* Header */}
          <motion.div variants={itemVariants} className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Sobre Mim
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Conheça mais sobre minha trajetória profissional e formação acadêmica
            </p>
          </motion.div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Left Column - Photo and Basic Info */}
            <motion.div variants={itemVariants} className="space-y-8">
              <div className="relative">
                <img
                  src={personal.photo}
                  alt={personal.name}
                  className="w-full max-w-md mx-auto rounded-2xl shadow-2xl"
                />
                <div className="absolute -bottom-6 -right-6 bg-primary-600 text-white p-4 rounded-xl shadow-lg">
                  <FiMapPin size={24} />
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  Informações Pessoais
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center text-gray-600 dark:text-gray-400">
                    <FiMapPin className="mr-3 text-primary-600" />
                    <span>{personal.location}</span>
                  </div>
                  <div className="flex items-center text-gray-600 dark:text-gray-400">
                    <span className="mr-3 text-primary-600">📧</span>
                    <span>{personal.email}</span>
                  </div>
                  <div className="flex items-center text-gray-600 dark:text-gray-400">
                    <span className="mr-3 text-primary-600">📱</span>
                    <span>{personal.phone}</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column - Description */}
            <motion.div variants={itemVariants} className="space-y-8">
              <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg">
                <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
                  Minha História
                </h3>
                <div className="prose prose-lg dark:prose-invert max-w-none">
                  {about.description.split('\n\n').map((paragraph, index) => (
                    <p key={index} className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                      {paragraph.trim()}
                    </p>
                  ))}
                </div>
              </div>

              {/* Quick Facts */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-primary-50 dark:bg-primary-900/20 p-6 rounded-xl">
                  <div className="text-2xl font-bold text-primary-600 dark:text-primary-400">5+</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Anos de Experiência</div>
                </div>
                <div className="bg-indigo-50 dark:bg-indigo-900/20 p-6 rounded-xl">
                  <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">15+</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Projetos Realizados</div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Education Section */}
          <motion.div variants={itemVariants} className="space-y-8">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center">
              Formação Acadêmica
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {about.education.map((edu, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="flex items-start space-x-4">
                    <div className="bg-primary-100 dark:bg-primary-900/30 p-3 rounded-lg">
                      <FiBook className="text-primary-600 dark:text-primary-400" size={24} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                        {edu.degree}
                      </h3>
                      <p className="text-primary-600 dark:text-primary-400 font-medium mb-2">
                        {edu.institution}
                      </p>
                      <div className="flex items-center text-gray-500 dark:text-gray-400 mb-3">
                        <FiCalendar className="mr-2" size={16} />
                        <span>{edu.year}</span>
                      </div>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">
                        {edu.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Values Section */}
          <motion.div variants={itemVariants} className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg">
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6 text-center">
              Meus Valores Profissionais
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="bg-primary-100 dark:bg-primary-900/30 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🎯</span>
                </div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Foco em Resultados</h4>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  Orientação constante para alcançar objetivos e superar metas estabelecidas.
                </p>
              </div>
              
              <div className="text-center">
                <div className="bg-primary-100 dark:bg-primary-900/30 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🤝</span>
                </div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Trabalho em Equipe</h4>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  Colaboração efetiva e comunicação clara para alcançar objetivos comuns.
                </p>
              </div>
              
              <div className="text-center">
                <div className="bg-primary-100 dark:bg-primary-900/30 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">📈</span>
                </div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Melhoria Contínua</h4>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  Busca constante por aprendizado e aperfeiçoamento de processos.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;