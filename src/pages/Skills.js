import React from 'react';
import { motion } from 'framer-motion';
import { FiCode, FiUsers, FiGlobe } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';

const Skills = () => {
  const { skills } = portfolioData;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const SkillBar = ({ skill, index }) => (
    <motion.div
      variants={itemVariants}
      className="mb-6"
    >
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
          {skill.name}
        </span>
        <span className="text-sm text-gray-500 dark:text-gray-400">
          {skill.level}%
        </span>
      </div>
      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${skill.level}%` }}
          transition={{ duration: 1, delay: index * 0.1 }}
          className="bg-gradient-to-r from-primary-500 to-primary-600 h-2 rounded-full"
        />
      </div>
    </motion.div>
  );

  const getSkillIcon = (skillName) => {
    const name = skillName.toLowerCase();
    if (name.includes('excel')) return '📊';
    if (name.includes('power bi')) return '📈';
    if (name.includes('sap')) return '💼';
    if (name.includes('wms')) return '📦';
    if (name.includes('erp')) return '🏢';
    if (name.includes('sql')) return '🗄️';
    if (name.includes('office')) return '📋';
    return '⚙️';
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
            Habilidades & Ferramentas
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Minhas competências técnicas e comportamentais desenvolvidas ao longo da carreira
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Technical Skills */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg"
          >
            <div className="flex items-center mb-8">
              <div className="bg-primary-100 dark:bg-primary-900/30 p-3 rounded-lg mr-4">
                <FiCode className="text-primary-600 dark:text-primary-400" size={24} />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Habilidades Técnicas
              </h2>
            </div>

            <div className="space-y-6">
              {skills.technical.map((skill, index) => (
                <div key={index} className="flex items-center space-x-4">
                  <div className="text-2xl">{getSkillIcon(skill.name)}</div>
                  <div className="flex-1">
                    <SkillBar skill={skill} index={index} />
                  </div>
                </div>
              ))}
            </div>

            {/* Technical Skills Summary */}
            <div className="mt-8 p-4 bg-primary-50 dark:bg-primary-900/20 rounded-lg">
              <h3 className="font-semibold text-primary-800 dark:text-primary-400 mb-2">
                Destaque Técnico
              </h3>
              <p className="text-sm text-primary-700 dark:text-primary-300">
                Especialista em ferramentas de análise de dados e sistemas de gestão, 
                com foco em otimização de processos e tomada de decisões baseada em dados.
              </p>
            </div>
          </motion.div>

          {/* Soft Skills */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-8"
          >
            {/* Soft Skills Card */}
            <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg">
              <div className="flex items-center mb-6">
                <div className="bg-green-100 dark:bg-green-900/30 p-3 rounded-lg mr-4">
                  <FiUsers className="text-green-600 dark:text-green-400" size={24} />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Competências Comportamentais
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {skills.soft.map((skill, index) => (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
                  >
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-gray-700 dark:text-gray-300 text-sm">
                      {skill}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Languages Card */}
            <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg">
              <div className="flex items-center mb-6">
                <div className="bg-blue-100 dark:bg-blue-900/30 p-3 rounded-lg mr-4">
                  <FiGlobe className="text-blue-600 dark:text-blue-400" size={24} />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Idiomas
                </h2>
              </div>

              <div className="space-y-4">
                {skills.languages.map((language, index) => (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="text-xl">
                        {language.name === 'Português' ? '🇧🇷' : 
                         language.name === 'Inglês' ? '🇺🇸' : '🇪🇸'}
                      </div>
                      <span className="font-medium text-gray-900 dark:text-white">
                        {language.name}
                      </span>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      language.level === 'Nativo' 
                        ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400'
                        : language.level === 'Intermediário'
                        ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-400'
                        : 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400'
                    }`}>
                      {language.level}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Skills Categories */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg text-center">
            <div className="bg-blue-100 dark:bg-blue-900/30 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">📊</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
              Análise de Dados
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Transformo dados em insights valiosos para tomada de decisões estratégicas
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg text-center">
            <div className="bg-green-100 dark:bg-green-900/30 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">📦</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
              Gestão Logística
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Otimizo processos logísticos e de estoque para máxima eficiência
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg text-center">
            <div className="bg-purple-100 dark:bg-purple-900/30 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">👥</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
              Liderança
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Lidero equipes com foco em resultados e desenvolvimento profissional
            </p>
          </div>
        </motion.div>

        {/* Skill Development Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-16 bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg"
        >
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            Evolução das Habilidades
          </h2>
          
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-px top-0 bottom-0 w-0.5 bg-primary-200 dark:bg-primary-800"></div>
            
            <div className="space-y-8">
              {[
                { year: '2018', skills: 'Excel Básico, Office' },
                { year: '2020', skills: 'SAP, WMS, Gestão de Estoque' },
                { year: '2022', skills: 'Power BI, Análise de Dados' },
                { year: '2023', skills: 'Lean Six Sigma, Liderança' }
              ].map((item, index) => (
                <div key={index} className={`flex items-center ${
                  index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                }`}>
                  <div className={`w-5/12 ${index % 2 === 0 ? 'text-right pr-8' : 'text-left pl-8'}`}>
                    <div className="bg-primary-50 dark:bg-primary-900/20 p-4 rounded-lg">
                      <div className="font-bold text-primary-600 dark:text-primary-400">
                        {item.year}
                      </div>
                      <div className="text-gray-600 dark:text-gray-400 text-sm">
                        {item.skills}
                      </div>
                    </div>
                  </div>
                  <div className="w-2/12 flex justify-center">
                    <div className="w-4 h-4 bg-primary-600 rounded-full border-4 border-white dark:border-gray-800"></div>
                  </div>
                  <div className="w-5/12"></div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Skills;