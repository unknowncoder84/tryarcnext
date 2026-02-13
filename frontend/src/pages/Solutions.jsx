import React, { useEffect, useState } from 'react';
import { UserPlus, Send, BarChart, Home, Star, Calendar, CheckCircle2, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { solutionsData } from '../data/mock';

const iconMap = {
  UserPlus, Send, BarChart, Home, Star, Calendar
};

export default function Solutions() {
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
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1655393001768-d946c97d6fd1')] bg-cover bg-center opacity-10"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6 animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              Industry-Specific Solutions
            </h1>
            <p className="text-xl md:text-2xl text-blue-100">
              Tailored automation strategies designed for your unique business challenges
            </p>
          </div>
        </div>
      </section>

      {/* Solutions Tabs */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <Tabs defaultValue="marketing" className="max-w-7xl mx-auto">
            <TabsList className="grid grid-cols-1 md:grid-cols-2 gap-4 h-auto bg-transparent mb-12">
              <TabsTrigger 
                value="marketing" 
                className="data-[state=active]:bg-blue-900 data-[state=active]:text-white text-lg py-6 rounded-xl border-2 border-gray-200 data-[state=active]:border-blue-900 transition-all duration-300"
              >
                Marketing Agencies
              </TabsTrigger>
              <TabsTrigger 
                value="realestate" 
                className="data-[state=active]:bg-blue-900 data-[state=active]:text-white text-lg py-6 rounded-xl border-2 border-gray-200 data-[state=active]:border-blue-900 transition-all duration-300"
              >
                Real Estate
              </TabsTrigger>
            </TabsList>

            <TabsContent value="marketing" className="space-y-16">
              <div 
                data-animate 
                id="marketing-header"
                className={`transition-all duration-700 ${
                  isVisible['marketing-header'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
                  <div className="space-y-6">
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
                      {solutionsData.marketingAgencies.title}
                    </h2>
                    <p className="text-xl text-gray-600 leading-relaxed">
                      {solutionsData.marketingAgencies.description}
                    </p>
                  </div>
                  <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl">
                    <img 
                      src={solutionsData.marketingAgencies.image}
                      alt="Marketing Agencies"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 to-transparent"></div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {solutionsData.marketingAgencies.features.map((feature, index) => {
                    const Icon = iconMap[feature.icon];
                    return (
                      <Card 
                        key={index}
                        data-animate
                        id={`marketing-feature-${index}`}
                        className={`hover:shadow-2xl transition-all duration-500 border-2 hover:border-blue-900 ${
                          isVisible[`marketing-feature-${index}`] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                        }`}
                        style={{ transitionDelay: `${index * 100}ms` }}
                      >
                        <CardHeader>
                          <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center mb-4">
                            <Icon className="h-7 w-7 text-blue-900" />
                          </div>
                          <CardTitle className="text-2xl">{feature.title}</CardTitle>
                          <CardDescription className="text-base">
                            {feature.description}
                          </CardDescription>
                        </CardHeader>
                      </Card>
                    );
                  })}
                </div>
              </div>

              {/* Workflow Diagram */}
              <div 
                data-animate 
                id="marketing-workflow"
                className={`bg-gradient-to-br from-blue-50 to-white p-12 rounded-3xl transition-all duration-700 ${
                  isVisible['marketing-workflow'] ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                }`}
              >
                <h3 className="text-3xl font-bold text-gray-900 mb-12 text-center">
                  Automated Workflow
                </h3>
                <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                  {[
                    { title: 'Lead Captured', desc: 'From any source' },
                    { title: 'Auto-Assigned', desc: 'To right team member' },
                    { title: 'Instant Follow-up', desc: 'Within seconds' },
                    { title: 'Campaign Tracked', desc: 'Real-time analytics' }
                  ].map((step, index) => (
                    <React.Fragment key={index}>
                      <div className="flex-1 text-center">
                        <div className="w-16 h-16 bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                          <span className="text-2xl font-bold text-white">{index + 1}</span>
                        </div>
                        <h4 className="font-bold text-lg text-gray-900 mb-2">{step.title}</h4>
                        <p className="text-gray-600">{step.desc}</p>
                      </div>
                      {index < 3 && (
                        <div className="hidden md:block">
                          <ArrowRight className="h-8 w-8 text-blue-300" />
                        </div>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="realestate" className="space-y-16">
              <div 
                data-animate 
                id="realestate-header"
                className={`transition-all duration-700 ${
                  isVisible['realestate-header'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
                  <div className="space-y-6">
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
                      {solutionsData.realEstate.title}
                    </h2>
                    <p className="text-xl text-gray-600 leading-relaxed">
                      {solutionsData.realEstate.description}
                    </p>
                  </div>
                  <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl">
                    <img 
                      src={solutionsData.realEstate.image}
                      alt="Real Estate"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 to-transparent"></div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {solutionsData.realEstate.features.map((feature, index) => {
                    const Icon = iconMap[feature.icon];
                    return (
                      <Card 
                        key={index}
                        data-animate
                        id={`realestate-feature-${index}`}
                        className={`hover:shadow-2xl transition-all duration-500 border-2 hover:border-blue-900 ${
                          isVisible[`realestate-feature-${index}`] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                        }`}
                        style={{ transitionDelay: `${index * 100}ms` }}
                      >
                        <CardHeader>
                          <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center mb-4">
                            <Icon className="h-7 w-7 text-blue-900" />
                          </div>
                          <CardTitle className="text-2xl">{feature.title}</CardTitle>
                          <CardDescription className="text-base">
                            {feature.description}
                          </CardDescription>
                        </CardHeader>
                      </Card>
                    );
                  })}
                </div>
              </div>

              {/* Workflow Diagram */}
              <div 
                data-animate 
                id="realestate-workflow"
                className={`bg-gradient-to-br from-blue-50 to-white p-12 rounded-3xl transition-all duration-700 ${
                  isVisible['realestate-workflow'] ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                }`}
              >
                <h3 className="text-3xl font-bold text-gray-900 mb-12 text-center">
                  Property Inquiry Process
                </h3>
                <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                  {[
                    { title: 'Inquiry Received', desc: 'Any channel, any time' },
                    { title: 'Lead Scored', desc: 'AI qualification' },
                    { title: 'Auto Response', desc: 'Instant engagement' },
                    { title: 'Viewing Scheduled', desc: 'Automated booking' }
                  ].map((step, index) => (
                    <React.Fragment key={index}>
                      <div className="flex-1 text-center">
                        <div className="w-16 h-16 bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                          <span className="text-2xl font-bold text-white">{index + 1}</span>
                        </div>
                        <h4 className="font-bold text-lg text-gray-900 mb-2">{step.title}</h4>
                        <p className="text-gray-600">{step.desc}</p>
                      </div>
                      {index < 3 && (
                        <div className="hidden md:block">
                          <ArrowRight className="h-8 w-8 text-blue-300" />
                        </div>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Why Choose Industry-Specific Solutions?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Pre-configured workflows designed for your industry's unique challenges
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {[
              { title: 'Faster Setup', value: '80%', desc: 'Quicker implementation' },
              { title: 'Higher ROI', value: '3x', desc: 'Better returns' },
              { title: 'Custom Workflows', value: '100%', desc: 'Tailored automation' },
              { title: 'Expert Support', value: '24/7', desc: 'Always available' }
            ].map((benefit, index) => (
              <Card 
                key={index}
                data-animate
                id={`benefit-${index}`}
                className={`text-center p-8 hover:shadow-2xl transition-all duration-500 hover:scale-105 ${
                  isVisible[`benefit-${index}`] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="text-5xl font-bold text-blue-900 mb-3">{benefit.value}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.desc}</p>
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
              Get a Custom Solution for Your Business
            </h2>
            <p className="text-xl text-blue-100">
              Let's create a tailored automation strategy that fits your industry needs
            </p>
            <Button 
              size="lg"
              className="bg-white text-blue-900 hover:bg-gray-100 px-10 py-6 text-lg transition-all duration-300 hover:scale-105 shadow-xl"
            >
              Request a Demo <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
