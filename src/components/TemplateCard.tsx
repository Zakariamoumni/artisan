'use client';

import { motion } from 'framer-motion';

const TemplateCard = ({ template }: { template: any }) => {
  return (
    <motion.div
      className="bg-gray-800 rounded-lg shadow-lg p-6"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <h3 className="text-xl font-bold mb-2">{template.name}</h3>
      <p className="text-gray-400">{template.description}</p>
      <p className="text-lg font-bold mt-4">{template.price} EGP</p>
    </motion.div>
  );
};

export default TemplateCard;
