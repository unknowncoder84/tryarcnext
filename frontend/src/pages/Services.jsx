import React, { useEffect, useState } from 'react';
import { MousePointerClick, Bot, Database, BarChart3, Puzzle, CheckCircle2, ArrowRight, Zap, Target, Users } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { servicesData } from '../data/mock';

const iconMap = {
  MousePointerClick, Bot, Database, BarChart3, Puzzle, Zap, Target, Users
};

export default function Services() {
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
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1660144425546-b07680e711d1')] bg-cover bg-center opacity-10"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6 animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              Automation Solutions That Drive Results
            </h1>
            <p className="text-xl md:text-2xl text-blue-100">
              Comprehensive AI-powered systems designed to capture, nurture, and convert leads automatically
            </p>
          </div>
        </div>
      </section>

      {/* Services Detail */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="space-y-32">
            {servicesData.map((service, index) => {
              const Icon = iconMap[service.icon];
              const isEven = index % 2 === 0;
              
              return (
                <div 
                  key={service.id}
                  data-animate
                  id={`service-detail-${service.id}`}
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center transition-all duration-700 ${
                    isVisible[`service-detail-${service.id}`] ? 'opacity-100 translate-x-0' : `opacity-0 ${isEven ? '-translate-x-10' : 'translate-x-10'}`
                  }`}
                >
                  <div className={`space-y-6 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-50 rounded-2xl">
                      <Icon className="h-10 w-10 text-blue-900" />
                    </div>
                    
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
                      {service.title}
                    </h2>
                    
                    <p className="text-xl text-gray-600 leading-relaxed">
                      {service.description}
                    </p>
                    
                    <div className="space-y-4 pt-4">
                      <h3 className="text-2xl font-bold text-gray-900">Key Features:</h3>
                      <ul className="space-y-3">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start text-lg">
                            <CheckCircle2 className="h-6 w-6 text-blue-900 mr-3 mt-1 flex-shrink-0" />
                            <span className="text-gray-700">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <Button 
                      size="lg"
                      className="bg-blue-900 hover:bg-blue-800 text-white mt-6 transition-all duration-300 hover:scale-105"
                    >
                      Learn More <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </div>
                  
                  <div className={`${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                    <Card className="overflow-hidden border-2 shadow-2xl hover:shadow-3xl transition-all duration-500 group">
                      <div className="aspect-video relative overflow-hidden">
                        <img 
                          src={service.image} 
                          alt={service.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 to-transparent"></div>
                        <div className="absolute bottom-6 left-6 right-6">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center shadow-lg">
                              <Icon className="h-6 w-6 text-blue-900" />
                            </div>
                            <div className="text-white font-bold text-xl">Featured Service</div>
                          </div>
                        </div>
                      </div>
                      <CardContent className="p-8">
                        <div className="grid grid-cols-2 gap-6">
                          <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl hover:scale-105 transition-transform duration-300 cursor-pointer">
                            <div className="text-3xl font-bold text-blue-900">98%</div>
                            <div className="text-sm text-gray-600 mt-2">Automation Rate</div>
                          </div>
                          <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl hover:scale-105 transition-transform duration-300 cursor-pointer">
                            <div className="text-3xl font-bold text-blue-900">24/7</div>
                            <div className="text-sm text-gray-600 mt-2">Active Monitoring</div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Integration Partners */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Seamless Integrations
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Connect with the tools you already use to create powerful automation workflows
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6 max-w-6xl mx-auto">
            {['HubSpot', 'Salesforce', 'Pipedrive', 'GoHighLevel', 'Stripe', 'Zapier', 'Calendly', 'WhatsApp', 'Twilio', 'SendGrid', 'Mailchimp', 'Slack'].map((partner, index) => (
              <Card 
                key={partner}
                data-animate
                id={`partner-${index}`}
                className={`p-6 flex items-center justify-center hover:shadow-xl transition-all duration-500 hover:scale-105 ${
                  isVisible[`partner-${index}`] ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
                }`}
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                <div className="text-center">
                  <div className="font-bold text-gray-700">{partner}</div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-blue-900 to-blue-950 text-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold">
              Ready to Automate Your Business?
            </h2>
            <p className="text-xl text-blue-100">
              Let's discuss how our automation solutions can transform your operations
            </p>
            <Button 
              size="lg"
              className="bg-white text-blue-900 hover:bg-gray-100 px-10 py-6 text-lg transition-all duration-300 hover:scale-105 shadow-xl"
            >
              Schedule a Consultation <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
