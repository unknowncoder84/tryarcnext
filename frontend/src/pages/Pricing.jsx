import React, { useState, useEffect } from 'react';
import { Check, ArrowRight, Info } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Switch } from '../components/ui/switch';
import { Label } from '../components/ui/label';
import { pricingData } from '../data/mock';

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false);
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

  const calculatePrice = (monthly) => {
    if (typeof monthly !== 'number') return monthly;
    return isAnnual ? Math.round(monthly * 0.85) : monthly;
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-br from-blue-900 via-blue-950 to-gray-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1660144425546-b07680e711d1')] bg-cover bg-center opacity-10"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6 animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              Simple, Transparent Pricing
            </h1>
            <p className="text-xl md:text-2xl text-blue-100">
              Invest in automation that delivers measurable ROI for your business
            </p>
            
            <div className="flex items-center justify-center gap-4 pt-6">
              <Label htmlFor="billing-toggle" className={`text-lg ${!isAnnual ? 'text-white font-bold' : 'text-blue-200'}`}>
                Monthly
              </Label>
              <Switch 
                id="billing-toggle"
                checked={isAnnual}
                onCheckedChange={setIsAnnual}
                className="data-[state=checked]:bg-white"
              />
              <Label htmlFor="billing-toggle" className={`text-lg ${isAnnual ? 'text-white font-bold' : 'text-blue-200'}`}>
                Annual
              </Label>
              {isAnnual && (
                <Badge className="bg-green-500 text-white ml-2">Save 15%</Badge>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {pricingData.map((plan, index) => (
              <Card 
                key={plan.id}
                data-animate
                id={`pricing-card-${plan.id}`}
                className={`relative hover:shadow-2xl transition-all duration-500 ${
                  plan.popular ? 'border-4 border-blue-900 md:scale-105' : 'border-2'
                } ${
                  isVisible[`pricing-card-${plan.id}`] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                {plan.popular && (
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2 z-10">
                    <Badge className="bg-blue-900 text-white px-6 py-2.5 text-base shadow-lg">
                      ⭐ Most Popular
                    </Badge>
                  </div>
                )}
                
                <CardHeader className="text-center pb-10 pt-8">
                  <CardTitle className="text-3xl font-bold mb-3">{plan.name}</CardTitle>
                  <CardDescription className="text-base px-4 min-h-[48px]">
                    {plan.description}
                  </CardDescription>
                  
                  <div className="space-y-4 pt-6">
                    <div>
                      <div className="text-5xl font-bold text-gray-900">
                        {typeof calculatePrice(plan.monthly) === 'number' 
                          ? `$${calculatePrice(plan.monthly).toLocaleString()}` 
                          : calculatePrice(plan.monthly)}
                      </div>
                      <div className="text-base text-gray-600 mt-2">
                        {typeof plan.monthly === 'number' && `per ${isAnnual ? 'month, billed annually' : 'month'}`}
                      </div>
                    </div>
                    
                    <div className="text-sm text-gray-500">
                      {typeof plan.setup === 'number' 
                        ? `$${plan.setup.toLocaleString()} one-time setup` 
                        : 'Custom setup fee'}
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-6">
                  <ul className="space-y-4">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start text-base">
                        <Check className="h-5 w-5 text-blue-900 mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Button 
                    className={`w-full py-6 text-lg transition-all duration-300 hover:scale-105 ${
                      plan.popular 
                        ? 'bg-blue-900 hover:bg-blue-800 text-white shadow-lg' 
                        : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
                    }`}
                  >
                    {plan.name === 'Scale' ? 'Contact Sales' : 'Get Started'}
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-16 max-w-3xl mx-auto">
            <p className="text-gray-600 text-lg">
              All plans include dedicated onboarding, training sessions, and ongoing technical support. 
              Enterprise custom solutions available for organizations with complex automation needs.
            </p>
          </div>
        </div>
      </section>

      {/* Features Comparison */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              What's Included in Every Plan
            </h2>
            <p className="text-xl text-gray-600">
              Core features that power your automation success
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[
              { title: 'Lead Capture', desc: 'Automated collection from all sources' },
              { title: 'Smart Follow-ups', desc: 'AI-powered communication sequences' },
              { title: 'CRM Integration', desc: 'Seamless connection with your tools' },
              { title: 'Real-time Analytics', desc: 'Performance tracking dashboards' },
              { title: 'Multi-channel Support', desc: 'Email, SMS, WhatsApp automation' },
              { title: 'Dedicated Support', desc: 'Expert help when you need it' }
            ].map((feature, index) => (
              <Card 
                key={index}
                data-animate
                id={`feature-${index}`}
                className={`p-6 hover:shadow-xl transition-all duration-500 hover:scale-105 ${
                  isVisible[`feature-${index}`] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-blue-900 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Check className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-gray-900 mb-1">{feature.title}</h3>
                    <p className="text-gray-600">{feature.desc}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="max-w-4xl mx-auto space-y-6">
            {[
              {
                q: 'What\'s included in the setup fee?',
                a: 'The setup fee covers complete system configuration, CRM integration, workflow design, team training, and initial optimization. You will be fully operational within 2-3 weeks.'
              },
              {
                q: 'Can I upgrade or downgrade my plan?',
                a: 'Yes, you can change plans anytime. Upgrades are immediate, and downgrades take effect at the next billing cycle.'
              },
              {
                q: 'Is there a contract or commitment?',
                a: 'Starter and Growth plans are month-to-month with no long-term commitment. Scale plans typically include custom terms based on your needs.'
              },
              {
                q: 'What integrations do you support?',
                a: 'We integrate with all major CRMs (HubSpot, Salesforce, Pipedrive, GoHighLevel), email platforms, SMS providers, payment processors, and thousands of apps via Zapier.'
              },
              {
                q: 'How quickly will I see results?',
                a: 'Most clients see measurable improvements within 30 days of going live. Full ROI typically materializes within 3-6 months as systems optimize.'
              }
            ].map((faq, index) => (
              <Card 
                key={index}
                data-animate
                id={`faq-${index}`}
                className={`hover:shadow-lg transition-all duration-500 ${
                  isVisible[`faq-${index}`] ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <CardHeader>
                  <CardTitle className="flex items-start gap-3 text-xl">
                    <Info className="h-6 w-6 text-blue-900 flex-shrink-0 mt-1" />
                    {faq.q}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-lg pl-9">{faq.a}</p>
                </CardContent>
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
              Not Sure Which Plan is Right?
            </h2>
            <p className="text-xl text-blue-100">
              Schedule a free consultation and we'll help you choose the perfect automation solution
            </p>
            <Button 
              size="lg"
              className="bg-white text-blue-900 hover:bg-gray-100 px-10 py-6 text-lg transition-all duration-300 hover:scale-105 shadow-xl"
            >
              Talk to Our Team <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
