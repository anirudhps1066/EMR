import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Shield, Users, Calendar, Bell, Lock, Activity, ChevronRight, Heart, FileText, Clock } from 'lucide-react';
import { Button } from './ui/button';
import RoleSelectionModal from './RoleSelectionModal';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface LandingPageProps {
  onRoleSelect: (role: string) => void;
}

export default function LandingPage({ onRoleSelect }: LandingPageProps) {
  const [showRoleModal, setShowRoleModal] = useState(false);

  const features = [
    {
      icon: Shield,
      title: 'Patient Control',
      description: 'Complete control over your health records. Manage and share data securely from one place.',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      icon: Activity,
      title: 'Accurate Medical History',
      description: 'Doctors get complete medical history access for better diagnosis and treatment.',
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      icon: Calendar,
      title: 'Smart Scheduling',
      description: 'Book, manage, and track appointments with ease. Never miss a consultation.',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      icon: Bell,
      title: 'Smart Reminders',
      description: 'Automated notifications reduce missed appointments and improve patient care.',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    }
  ];

  const stats = [
    { value: '50K+', label: 'Active Patients', icon: Users },
    { value: '1K+', label: 'Medical Professionals', icon: Heart },
    { value: '100K+', label: 'Appointments Scheduled', icon: Calendar },
    { value: '99.9%', label: 'Uptime', icon: Activity }
  ];

  const roles = [
    { name: 'Patients', count: '45,000+', description: 'Managing their health records' },
    { name: 'Doctors', count: '800+', description: 'Providing quality care' },
    { name: 'Receptionists', count: '150+', description: 'Streamlining appointments' },
    { name: 'Lab Technicians', count: '200+', description: 'Processing diagnostics' },
    { name: 'Pharmacists', count: '100+', description: 'Dispensing medications' }
  ];

  const handleRoleSelect = (role: string) => {
    setShowRoleModal(false);
    onRoleSelect(role);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      {/* Header */}
      <motion.header 
        className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-200/50"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 md:h-20">
            <motion.div 
              className="flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" fill="white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                MedVault
              </span>
            </motion.div>
            
            <nav className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-gray-600 hover:text-blue-600 transition-colors">Features</a>
              <a href="#about" className="text-gray-600 hover:text-blue-600 transition-colors">About</a>
              <a href="#roles" className="text-gray-600 hover:text-blue-600 transition-colors">User Roles</a>
            </nav>

            <div className="flex items-center gap-3">
              <Button 
                variant="ghost"
                onClick={() => setShowRoleModal(true)}
                className="hidden sm:flex"
              >
                Sign In
              </Button>
              <Button 
                onClick={() => setShowRoleModal(true)}
                className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white"
              >
                Get Started
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
            >
              <motion.div 
                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 border border-blue-200 rounded-full text-sm text-blue-700 mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Lock className="w-4 h-4" />
                <span>Secure & HIPAA Compliant</span>
              </motion.div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Your Health Records,
                <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent"> Securely Connected</span>
              </h1>
              
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                MedVault empowers patients to control their health data while giving healthcare providers secure, 
                authorized access. Experience seamless healthcare coordination with our advanced microservices architecture.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Button 
                  size="lg"
                  onClick={() => setShowRoleModal(true)}
                  className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white text-lg h-14 px-8"
                >
                  Start Your Journey
                  <ChevronRight className="w-5 h-5 ml-2" />
                </Button>
                <Button 
                  size="lg"
                  variant="outline"
                  className="text-lg h-14 px-8 border-2"
                >
                  Watch Demo
                </Button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                  >
                    <div className="text-center">
                      <stat.icon className="w-6 h-6 mx-auto mb-2 text-blue-600" />
                      <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                      <div className="text-sm text-gray-600">{stat.label}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80" 
                  alt="MedVault Platform" 
                  className="w-full h-auto"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/10 to-cyan-500/10" />
              </div>
              
              {/* Floating cards */}
              <motion.div
                className="absolute -top-6 -left-6 bg-white rounded-xl shadow-lg p-4"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <Shield className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold">Secured Data</div>
                    <div className="text-xs text-gray-500">256-bit Encryption</div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="absolute -bottom-6 -right-6 bg-white rounded-xl shadow-lg p-4"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 1 }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <Clock className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold">24/7 Access</div>
                    <div className="text-xs text-gray-500">Always Available</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="container mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Powerful Features for
              <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent"> Better Healthcare</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Built with cutting-edge technology to ensure security, scalability, and seamless user experience.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className={`w-14 h-14 ${feature.bgColor} rounded-xl flex items-center justify-center mb-4`}>
                  <feature.icon className={`w-7 h-7 ${feature.color}`} />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 to-cyan-50">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                About MedVault
              </h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  MedVault is a web-based Personal Electronic Health Record system designed to revolutionize 
                  healthcare data management. Our platform allows patients to securely store, manage, and share 
                  their medical data while giving doctors controlled access only when permitted.
                </p>
                <p>
                  The platform is built using <span className="font-semibold text-blue-600">Spring Boot</span> with 
                  a microservices architecture, ensuring scalability, high security, and easier maintenance. Each core 
                  function—appointments, records, authentication, and notifications—operates as an independent service, 
                  making the system modular and efficient.
                </p>
                <p>
                  Using <span className="font-semibold text-blue-600">MySQL database</span> for reliable data storage 
                  and a modern <span className="font-semibold text-blue-600">Angular/TypeScript</span> frontend, 
                  MedVault delivers a seamless user experience across all devices.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <FileText className="w-8 h-8 text-blue-600 mb-2" />
                  <div className="text-2xl font-bold text-gray-900">256-bit</div>
                  <div className="text-sm text-gray-600">Encryption</div>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <Shield className="w-8 h-8 text-green-600 mb-2" />
                  <div className="text-2xl font-bold text-gray-900">HIPAA</div>
                  <div className="text-sm text-gray-600">Compliant</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-8 shadow-xl"
            >
              <h3 className="text-2xl font-bold mb-6">System Focus Areas</h3>
              <div className="space-y-4">
                {[
                  { title: 'Patient Control', desc: 'Complete ownership and management of personal health records from one centralized location.' },
                  { title: 'Medical History Access', desc: 'Doctors get accurate, complete medical history for better diagnosis and treatment decisions.' },
                  { title: 'Appointment Scheduling', desc: 'Seamless booking, management, and tracking of upcoming medical consultations.' },
                  { title: 'Communication & Reminders', desc: 'Automated notifications reduce missed appointments and improve patient-doctor interaction.' }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex gap-4 items-start"
                  >
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-blue-600 font-bold">{index + 1}</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">{item.title}</h4>
                      <p className="text-sm text-gray-600">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Roles Section */}
      <section id="roles" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="container mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Join Our
              <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent"> Healthcare Community</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              MedVault serves healthcare professionals and patients across multiple roles.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {roles.map((role, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="bg-gradient-to-br from-white to-gray-50 border border-gray-200 rounded-xl p-6 text-center shadow-sm hover:shadow-lg transition-all"
              >
                <div className="text-3xl font-bold text-blue-600 mb-2">{role.count}</div>
                <h3 className="text-lg font-semibold mb-2">{role.name}</h3>
                <p className="text-sm text-gray-600">{role.description}</p>
              </motion.div>
            ))}
          </div>

          <motion.div 
            className="text-center mt-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <Button 
              size="lg"
              onClick={() => setShowRoleModal(true)}
              className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white text-lg h-14 px-8"
            >
              Join MedVault Today
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 bg-gray-900 text-white">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center">
                  <Heart className="w-6 h-6 text-white" fill="white" />
                </div>
                <span className="text-2xl font-bold">MedVault</span>
              </div>
              <p className="text-gray-400 text-sm">
                Secure, scalable healthcare record management for everyone.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#roles" className="hover:text-white transition-colors">User Roles</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition-colors">HIPAA Compliance</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>support@medvault.com</li>
                <li>1-800-MEDVAULT</li>
                <li>24/7 Support Available</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2026 MedVault. All rights reserved. Built with Spring Boot & React.</p>
          </div>
        </div>
      </footer>

      {/* Role Selection Modal */}
      <RoleSelectionModal 
        isOpen={showRoleModal}
        onClose={() => setShowRoleModal(false)}
        onSelectRole={handleRoleSelect}
      />
    </div>
  );
}