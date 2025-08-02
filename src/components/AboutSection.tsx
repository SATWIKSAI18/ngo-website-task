import React from 'react';
import { Target, Eye, Calendar } from 'lucide-react';

const AboutSection: React.FC = () => {
  const timeline = [
    { year: '2018', event: 'HopeForward founded with a mission to combat local food insecurity' },
    { year: '2019', event: 'Launched education support program, helping 50 students' },
    { year: '2020', event: 'Expanded to serve 5 communities during pandemic response' },
    { year: '2021', event: 'Built first 10 homes for displaced families' },
    { year: '2022', event: 'Reached milestone of 500 families served monthly' },
    { year: '2023', event: 'Launched healthcare access program with mobile clinics' },
    { year: '2024', event: 'Celebrating 6 years of community impact and growth' }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Mission and Vision */}
        <div className="text-center mb-20">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-12">
            About HopeForward
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-2xl p-8">
              <Target className="h-12 w-12 text-emerald-600 mx-auto mb-6" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
              <p className="text-gray-700 leading-relaxed">
                To empower communities by addressing fundamental needs through sustainable programs that provide food security, education support, shelter assistance, and healthcare access to those who need it most.
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8">
              <Eye className="h-12 w-12 text-blue-600 mx-auto mb-6" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
              <p className="text-gray-700 leading-relaxed">
                A world where every individual has access to basic human needs and the opportunity to thrive. We envision resilient communities where hope, dignity, and opportunity flourish for all.
              </p>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="mb-20">
          <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 text-center mb-12">
            Our Journey
          </h3>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-emerald-200 transform md:-translate-x-0.5"></div>

              <div className="space-y-8">
                {timeline.map((item, index) => (
                  <div
                    key={index}
                    className={`relative flex items-start ${
                      index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                    }`}
                  >
                    {/* Timeline dot */}
                    <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-emerald-500 rounded-full transform md:-translate-x-2 mt-2"></div>

                    {/* Content */}
                    <div className={`ml-12 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'}`}>
                      <div className="bg-gray-50 rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow duration-300">
                        <div className="flex items-center mb-3">
                          <Calendar className="h-5 w-5 text-emerald-600 mr-2" />
                          <span className="text-lg font-bold text-emerald-600">{item.year}</span>
                        </div>
                        <p className="text-gray-700">{item.event}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
