import React from 'react';
import { motion } from 'framer-motion';
import { FiAward, FiCalendar, FiClock } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';

const Courses = () => {
  const { courses } = portfolioData;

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
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  const getCertificationIcon = (courseName) => {
    if (courseName.toLowerCase().includes('power bi')) return '📊';
    if (courseName.toLowerCase().includes('excel')) return '📈';
    if (courseName.toLowerCase().includes('estoque')) return '📦';
    if (courseName.toLowerCase().includes('lean') || courseName.toLowerCase().includes('six sigma')) return '⚡';
    return '🎓';
  };

  const getCertificationColor = (index) => {
    const colors = [
      'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400',
      'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400',
      'bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-400',
      'bg-orange-100 dark:bg-orange-900/30 text-orange-800 dark:text-orange-400'
    ];
    return colors[index % colors.length];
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
            Cursos & Certificações
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Meu compromisso com o aprendizado contínuo e desenvolvimento profissional
          </p>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16"
        >
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg text-center">
            <div className="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-2">
              {courses.length}
            </div>
            <div className="text-gray-600 dark:text-gray-400">Certificações</div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg text-center">
            <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-2">
              {courses.reduce((total, course) => total + parseInt(course.hours), 0)}h
            </div>
            <div className="text-gray-600 dark:text-gray-400">Horas de Estudo</div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg text-center">
            <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">
              {new Date().getFullYear() - Math.min(...courses.map(c => parseInt(c.year)))}
            </div>
            <div className="text-gray-600 dark:text-gray-400">Anos Estudando</div>
          </div>
        </motion.div>

        {/* Courses Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {courses.map((course, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
            >
              {/* Card Header */}
              <div className={`p-6 ${getCertificationColor(index)}`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="text-3xl">
                      {getCertificationIcon(course.name)}
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold">
                        {course.name}
                      </h3>
                      <p className="opacity-80 font-medium">
                        {course.institution}
                      </p>
                    </div>
                  </div>
                  <FiAward size={24} />
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-4 text-sm text-gray-500 dark:text-gray-400">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center">
                      <FiCalendar className="mr-2" size={16} />
                      <span>{course.year}</span>
                    </div>
                    <div className="flex items-center">
                      <FiClock className="mr-2" size={16} />
                      <span>{course.hours}</span>
                    </div>
                  </div>
                </div>

                <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                  {course.description}
                </p>

                {/* Skills Tags */}
                <div className="flex flex-wrap gap-2">
                  {course.name.toLowerCase().includes('power bi') && (
                    <>
                      <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400 text-xs rounded-full">
                        Power BI
                      </span>
                      <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400 text-xs rounded-full">
                        Dashboards
                      </span>
                    </>
                  )}
                  {course.name.toLowerCase().includes('excel') && (
                    <>
                      <span className="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400 text-xs rounded-full">
                        Excel
                      </span>
                      <span className="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400 text-xs rounded-full">
                        Macros
                      </span>
                    </>
                  )}
                  {course.name.toLowerCase().includes('estoque') && (
                    <>
                      <span className="px-2 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-400 text-xs rounded-full">
                        Logística
                      </span>
                      <span className="px-2 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-400 text-xs rounded-full">
                        Estoque
                      </span>
                    </>
                  )}
                  {course.name.toLowerCase().includes('lean') && (
                    <>
                      <span className="px-2 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-800 dark:text-orange-400 text-xs rounded-full">
                        Lean
                      </span>
                      <span className="px-2 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-800 dark:text-orange-400 text-xs rounded-full">
                        Six Sigma
                      </span>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Learning Path */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-20 bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg"
        >
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            Trilha de Aprendizado
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { 
                step: '1', 
                title: 'Fundamentos', 
                desc: 'Excel e Office básico',
                icon: '📚'
              },
              { 
                step: '2', 
                title: 'Especialização', 
                desc: 'Logística e Estoque',
                icon: '📦'
              },
              { 
                step: '3', 
                title: 'Análise', 
                desc: 'Power BI e Dados',
                icon: '📊'
              },
              { 
                step: '4', 
                title: 'Otimização', 
                desc: 'Lean Six Sigma',
                icon: '⚡'
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="bg-primary-100 dark:bg-primary-900/30 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">{item.icon}</span>
                </div>
                <div className="bg-primary-600 text-white w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-3 text-sm font-bold">
                  {item.step}
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Next Steps */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-16 text-center"
        >
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Próximos Passos
          </h2>
          <div className="bg-gradient-to-r from-primary-50 to-blue-50 dark:from-primary-900/20 dark:to-blue-900/20 p-6 rounded-xl">
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              Estou sempre em busca de novos conhecimentos e certificações que agreguem valor à minha carreira.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <span className="px-4 py-2 bg-white dark:bg-gray-800 rounded-full text-sm font-medium text-gray-700 dark:text-gray-300 shadow-sm">
                🎯 Certificação SAP
              </span>
              <span className="px-4 py-2 bg-white dark:bg-gray-800 rounded-full text-sm font-medium text-gray-700 dark:text-gray-300 shadow-sm">
                📊 Advanced Analytics
              </span>
              <span className="px-4 py-2 bg-white dark:bg-gray-800 rounded-full text-sm font-medium text-gray-700 dark:text-gray-300 shadow-sm">
                🤖 Automação de Processos
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Courses;