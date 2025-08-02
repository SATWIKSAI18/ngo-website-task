import React from 'react';
import { Utensils, GraduationCap, Home, Stethoscope } from 'lucide-react';

const ServicesSection: React.FC = () => {
  const services = [
    {
      icon: Utensils,
      title: 'Food Security',
      description: 'Providing nutritious meals and emergency food assistance to families in need.',
      impact: '500 families fed monthly',
      color: 'emerald'
    },
    {
      icon: GraduationCap,
      title: 'Education Support',
      description: 'Offering scholarships, school supplies, and educational programs for children.',
      impact: '200 students supported',
      color: 'blue'
    },
    {
      icon: Home,
      title: 'Shelter Assistance',
      description: 'Building safe homes and providing temporary housing for displaced families.',
      impact: '50 homes built this year',
      color: 'orange'
    },
    {
      icon: Stethoscope,
      title: 'Healthcare Access',
      description: 'Mobile clinics and health education programs for underserved communities.',
      impact: '1000+ medical consultations',
      color: 'red'
    }
  ];

  const getColorClasses = (color: string) => {
    const colorMap = {
      emerald: 'bg-emerald-100 text-emerald-600 group-hover:bg-emerald-200',
      blue: 'bg-blue-100 text-blue-600 group-hover:bg-blue-200',
      orange: 'bg-orange-100 text-orange-600 group-hover:bg-orange-200',
      red: 'bg-red-100 text-red-600 group-hover:bg-red-200'
    };
    return colorMap[color as keyof typeof colorMap] || colorMap.emerald;
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Our Impact Areas
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Through focused programs and community partnerships, we address the most pressing needs in our communities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 p-8"
            >
              <div className={`w-16 h-16 rounded-lg flex items-center justify-center mb-6 transition-colors duration-300 ${getColorClasses(service.color)}`}>
                <service.icon className="h-8 w-8" />
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {service.title}
              </h3>
              
              <p className="text-gray-600 mb-4 leading-relaxed">
                {service.description}
              </p>
              
              <div className="text-sm font-semibold text-emerald-600 bg-emerald-50 px-3 py-2 rounded-full inline-block">
                {service.impact}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;