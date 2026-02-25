import React from 'react';
import { motion } from 'motion/react';
import { User, Stethoscope, UserCheck, FlaskConical, Pill, ArrowRight, Shield } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from './ui/dialog';

interface RoleSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectRole?: (role: string) => void;
}

interface RoleCard {
  role: string;
  title: string;
  description: string;
  features: string[];
  icon: React.ElementType;
  color: string;
  gradient: string;
  bgGradient: string;
  borderColor: string;
}

export default function RoleSelectionModal({ isOpen, onClose, onSelectRole }: RoleSelectionModalProps) {
  const roles: RoleCard[] = [
    {
      role: 'PATIENT',
      title: 'Patient',
      description: 'Take control of your health journey',
      features: ['Access medical records', 'Book appointments', 'Secure data storage'],
      icon: User,
      color: 'text-blue-600',
      gradient: 'from-blue-500 to-blue-600',
      bgGradient: 'from-blue-50 to-blue-100',
      borderColor: 'border-blue-200 hover:border-blue-400'
    },
    {
      role: 'DOCTOR',
      title: 'Doctor',
      description: 'Deliver exceptional patient care',
      features: ['Patient records access', 'Manage consultations', 'Prescribe medications'],
      icon: Stethoscope,
      color: 'text-green-600',
      gradient: 'from-green-500 to-green-600',
      bgGradient: 'from-green-50 to-green-100',
      borderColor: 'border-green-200 hover:border-green-400'
    },
    {
      role: 'RECEPTIONIST',
      title: 'Receptionist',
      description: 'Streamline clinic operations',
      features: ['Appointment scheduling', 'Patient management', 'Administrative tasks'],
      icon: UserCheck,
      color: 'text-orange-600',
      gradient: 'from-orange-500 to-orange-600',
      bgGradient: 'from-orange-50 to-orange-100',
      borderColor: 'border-orange-200 hover:border-orange-400'
    },
    {
      role: 'LAB_TECHNICIAN',
      title: 'Lab Technician',
      description: 'Precision in diagnostics',
      features: ['Manage test results', 'Laboratory reports', 'Sample tracking'],
      icon: FlaskConical,
      color: 'text-purple-600',
      gradient: 'from-purple-500 to-purple-600',
      bgGradient: 'from-purple-50 to-purple-100',
      borderColor: 'border-purple-200 hover:border-purple-400'
    },
    {
      role: 'PHARMACIST',
      title: 'Pharmacist',
      description: 'Safe medication dispensing',
      features: ['Prescription management', 'Drug interactions', 'Inventory control'],
      icon: Pill,
      color: 'text-red-600',
      gradient: 'from-red-500 to-red-600',
      bgGradient: 'from-red-50 to-red-100',
      borderColor: 'border-red-200 hover:border-red-400'
    }
  ];

  const handleRoleSelect = (role: string) => {
    if (onSelectRole) {
      onSelectRole(role);
    }
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-[95vw] lg:max-w-7xl max-h-[95vh] overflow-y-auto p-0 gap-0">
        <div className="relative bg-gradient-to-br from-white via-gray-50 to-white">
          {/* Header Section */}
          <div className="relative px-8 sm:px-12 lg:px-16 pt-12 pb-10 bg-gradient-to-br from-blue-600 via-cyan-500 to-blue-700 overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')]" />
            </div>

            <div className="relative z-10 text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', duration: 0.6 }}
                className="inline-flex items-center justify-center w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl mb-6"
              >
                <Shield className="w-10 h-10 text-white" />
              </motion.div>
              
              <DialogTitle className="text-4xl sm:text-5xl font-bold text-white mb-4">
                Choose Your Role
              </DialogTitle>
              <DialogDescription className="text-lg sm:text-xl text-blue-50 max-w-3xl mx-auto">
                Select the role that best describes you to access personalized features and dashboard
              </DialogDescription>
            </div>
          </div>

          {/* Role Cards Section */}
          <div className="px-8 sm:px-12 lg:px-16 py-12">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {roles.map((roleCard, index) => {
                const Icon = roleCard.icon;
                
                return (
                  <motion.button
                    key={roleCard.role}
                    onClick={() => handleRoleSelect(roleCard.role)}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.4 }}
                    whileHover={{ y: -8, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`group relative bg-white border-2 ${roleCard.borderColor} rounded-3xl p-8 text-left transition-all duration-300 hover:shadow-2xl overflow-hidden`}
                  >
                    {/* Gradient Background on Hover */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${roleCard.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                    
                    {/* Content */}
                    <div className="relative z-10">
                      {/* Icon Container */}
                      <div className="relative mb-6">
                        <div className={`w-20 h-20 bg-gradient-to-br ${roleCard.gradient} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                          <Icon className="w-10 h-10 text-white" />
                        </div>
                        <div className={`absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-br ${roleCard.gradient} rounded-full opacity-20 group-hover:scale-150 transition-transform duration-300`} />
                      </div>
                      
                      {/* Title & Description */}
                      <div className="mb-6">
                        <h3 className={`text-2xl font-bold mb-2 ${roleCard.color} group-hover:scale-105 transition-transform duration-300 origin-left`}>
                          {roleCard.title}
                        </h3>
                        <p className="text-gray-600 font-medium">
                          {roleCard.description}
                        </p>
                      </div>
                      
                      {/* Features List */}
                      <ul className="space-y-3 mb-6">
                        {roleCard.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <div className={`w-5 h-5 rounded-full bg-gradient-to-br ${roleCard.gradient} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                              <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                            </div>
                            <span className="text-sm text-gray-700">{feature}</span>
                          </li>
                        ))}
                      </ul>
                      
                      {/* Action Button */}
                      <div className={`flex items-center justify-between py-3 px-5 rounded-xl bg-gradient-to-r ${roleCard.gradient} text-white font-semibold group-hover:shadow-lg transition-all duration-300`}>
                        <span>Continue</span>
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                      </div>
                    </div>

                    {/* Corner Accent */}
                    <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${roleCard.gradient} opacity-5 rounded-bl-full`} />
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Footer Section */}
          <div className="px-8 sm:px-12 lg:px-16 pb-10 pt-6 border-t border-gray-200 bg-gray-50">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.4 }}
              className="flex flex-col sm:flex-row items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center">
                  <Shield className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">Secure & HIPAA Compliant</p>
                  <p className="text-xs text-gray-600">Your data is protected with industry-leading encryption</p>
                </div>
              </div>
              
              <div className="text-center sm:text-right">
                <p className="text-sm text-gray-600">
                  Need assistance?{' '}
                  <a href="mailto:support@medvault.com" className="text-blue-600 hover:text-blue-700 font-semibold hover:underline transition-colors">
                    Contact Support
                  </a>
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
