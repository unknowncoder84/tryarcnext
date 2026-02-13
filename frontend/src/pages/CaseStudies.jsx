import React, { useEffect, useState } from 'react';
import { ArrowRight, Quote, TrendingUp } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { caseStudiesData } from '../data/mock';

export default function CaseStudies() {
  const [isVisible, setIsVisible] = useState({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(prev => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('[data-animate]').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-br from-blue-900 via-blue-950 to-gray-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1648611648035-805e9ae87437')] bg-cover bg-center opacity-10"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6 animate-fade-in">
            <Badge className="bg-white text-blue-900 px-4 py-2 text-sm">Success Stories</Badge>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              Real Results from Real Businesses
            </h1>
            <p className="text-xl md:text-2xl text-blue-100">
              See how Arcanext transforms operations and drives measurable growth
            </p>
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="space-y-32">
            {caseStudiesData.map((study, index) => {
              const isEven = index % 2 === 0;
              
              return (
                <div 
                  key={study.id}
                  data-animate
                  id={`case-study-${study.id}`}
                  className={`transition-all duration-700 ${
                    isVisible[`case-study-${study.id}`] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                  }`}
                >
                  <Card className="overflow-hidden border-2 shadow-2xl">
                    <div className="grid grid-cols-1 lg:grid-cols-2">
                      <div className={`relative h-96 lg:h-auto ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                        <img 
                          src={study.image}
                          alt={study.company}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-blue-900/90 to-transparent"></div>
                        <div className="absolute bottom-8 left-8 right-8 text-white">
                          <Badge className="bg-white text-blue-900 mb-4">{study.industry}</Badge>
                          <h2 className="text-3xl md:text-4xl font-bold">{study.company}</h2>
                        </div>
                      </div>

                      <div className={`p-8 lg:p-12 space-y-8 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                        <div>
                          <h3 className="text-2xl font-bold text-gray-900 mb-3 flex items-center">
                            <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center mr-3">
                              <span className="text-red-600 font-bold">!</span>
                            </div>
                            The Challenge
                          </h3>
                          <p className="text-lg text-gray-700 leading-relaxed">{study.problem}</p>
                        </div>

                        <div>
                          <h3 className="text-2xl font-bold text-gray-900 mb-3 flex items-center">
                            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                              <TrendingUp className="h-4 w-4 text-blue-600" />
                            </div>
                            Our Solution
                          </h3>
                          <p className="text-lg text-gray-700 leading-relaxed">{study.solution}</p>
                        </div>

                        <div className="grid grid-cols-3 gap-4 py-6">
                          {Object.values(study.results).map((result, idx) => (
                            <div key={idx} className="text-center p-6 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors">
                              <div className="text-4xl font-bold text-blue-900 mb-2">{result.value}</div>
                              <div className="text-sm text-gray-600">{result.label}</div>
                            </div>
                          ))}
                        </div>

                        <div className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-xl border-l-4 border-blue-900">
                          <Quote className="h-8 w-8 text-blue-900 mb-4" />
                          <p className="text-lg text-gray-700 italic mb-4">"{study.testimonial.quote}"</p>
                          <div>
                            <div className="font-bold text-gray-900">{study.testimonial.author}</div>
                            <div className="text-sm text-gray-600">{study.testimonial.role}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Overview */}
      <section className="py-24 bg-gradient-to-br from-blue-900 to-blue-950 text-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Aggregate Impact Across All Clients
            </h2>
            <p className="text-xl text-blue-100">
              Combined results from businesses we've helped transform
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {[
              { value: '250+', label: 'Businesses Automated', icon: '🏢' },
              { value: '42%', label: 'Average Conversion Increase', icon: '📈' },
              { value: '60%', label: 'Time Saved on Manual Tasks', icon: '⏱️' },
              { value: '98%', label: 'Client Satisfaction Rate', icon: '⭐' }
            ].map((stat, index) => (
              <Card 
                key={index}
                data-animate
                id={`stat-${index}`}
                className={`bg-white/10 backdrop-blur-sm border-white/20 text-white text-center p-8 hover:bg-white/20 transition-all duration-500 ${
                  isVisible[`stat-${index}`] ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="text-5xl mb-4">{stat.icon}</div>
                <div className="text-5xl font-bold mb-3">{stat.value}</div>
                <div className="text-lg text-blue-100">{stat.label}</div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Served */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Proven Success Across Industries
            </h2>
            <p className="text-xl text-gray-600">
              We've helped businesses in diverse sectors achieve remarkable results
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6 max-w-6xl mx-auto">
            {['Marketing', 'Real Estate', 'SaaS', 'Healthcare', 'Finance', 'E-commerce', 'Consulting', 'Education', 'Legal', 'Manufacturing', 'Hospitality', 'Technology'].map((industry, index) => (
              <Card 
                key={industry}
                data-animate
                id={`industry-badge-${index}`}
                className={`p-6 text-center hover:shadow-xl transition-all duration-500 hover:scale-105 border-2 hover:border-blue-900 ${
                  isVisible[`industry-badge-${index}`] ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
                }`}
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                <div className="font-semibold text-gray-700">{industry}</div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              Ready to Write Your Success Story?
            </h2>
            <p className="text-xl text-gray-600">
              Join hundreds of businesses that have transformed their operations with Arcanext
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
              <Button 
                size="lg"
                className="bg-blue-900 hover:bg-blue-800 text-white px-10 py-6 text-lg transition-all duration-300 hover:scale-105 shadow-xl"
              >
                Start Your Transformation <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-2 border-blue-900 text-blue-900 hover:bg-blue-900 hover:text-white px-10 py-6 text-lg transition-all duration-300"
              >
                Download Case Studies PDF
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
