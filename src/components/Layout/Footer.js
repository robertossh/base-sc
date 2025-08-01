import React from 'react';
import { motion } from 'framer-motion';
import { FiLinkedin, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { portfolioData } from '../../data/portfolioData';

const Footer = () => {
  const { personal } = portfolioData;

  const socialLinks = [
    {
      name: 'LinkedIn',
      href: personal.linkedin,
      icon: FiLinkedin,
      color: 'hover:text-blue-600'
    },
    {
      name: 'Email',
      href: `mailto:${personal.email}`,
      icon: FiMail,
      color: 'hover:text-red-500'
    },
    {
      name: 'WhatsApp',
      href: `https://wa.me/${personal.whatsapp}`,
      icon: FaWhatsapp,
      color: 'hover:text-green-500'
    }
  ];

  return (
    <footer className="bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Contato
            </h3>
            <div className="space-y-3">
              <div className="flex items-center text-gray-600 dark:text-gray-400">
                <FiMail className="mr-3 text-primary-600" />
                <span>{personal.email}</span>
              </div>
              <div className="flex items-center text-gray-600 dark:text-gray-400">
                <FiPhone className="mr-3 text-primary-600" />
                <span>{personal.phone}</span>
              </div>
              <div className="flex items-center text-gray-600 dark:text-gray-400">
                <FiMapPin className="mr-3 text-primary-600" />
                <span>{personal.location}</span>
              </div>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Links Rápidos
            </h3>
            <div className="space-y-2">
              {['Home', 'Sobre', 'Experiência', 'Cursos', 'Habilidades', 'Contato'].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="block text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200"
                >
                  {link}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Redes Sociais
            </h3>
            <div className="flex space-x-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-3 bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-all duration-200 text-gray-600 dark:text-gray-400 ${social.color}`}
                    aria-label={social.name}
                  >
                    <Icon size={20} />
                  </a>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700 text-center"
        >
          <p className="text-gray-600 dark:text-gray-400">
            © {new Date().getFullYear()} {personal.name}. Todos os direitos reservados.
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">
            Desenvolvido com React e Tailwind CSS
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;