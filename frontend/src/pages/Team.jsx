import React, { useEffect, useState } from 'react';
import { Linkedin, Users, Award, Target } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Avatar, AvatarFallback } from '../components/ui/avatar';
import { Badge } from '../components/ui/badge';
import { teamData } from '../data/mock';

export default function Team() {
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
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1576272531110-2a342fe22342')] bg-cover bg-center opacity-10"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6 animate-fade-in">
            <Badge className="bg-white text-blue-900 px-4 py-2 text-sm">Our Team</Badge>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              Meet the Experts Behind Arcanext
            </h1>
            <p className="text-xl md:text-2xl text-blue-100">
              A dedicated team of AI automation specialists committed to transforming your business
            </p>
          </div>
        </div>
      </section>

      {/* Team Stats */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-6xl mx-auto mb-24">
            {[
              { icon: Users, value: '20+', label: 'AI Specialists' },
              { icon: Award, value: '250+', label: 'Projects Delivered' },
              { icon: Target, value: '98%', label: 'Client Satisfaction' },
              { icon: Users, value: '15+', label: 'Years Combined Experience' }
            ].map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Card 
                  key={index}
                  data-animate
                  id={`team-stat-${index}`}
                  className={`text-center p-8 hover:shadow-2xl transition-all duration-500 hover:scale-105 border-2 hover:border-blue-900 ${
                    isVisible[`team-stat-${index}`] ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="h-8 w-8 text-blue-900" />
                  </div>
                  <div className="text-5xl font-bold text-blue-900 mb-2">{stat.value}</div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </Card>
              );
            })}
          </div>

          {/* Leadership Team */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Leadership Team
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Expert developers and AI specialists driving innovation in business automation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {teamData.map((member, index) => (
              <Card 
                key={member.id}
                data-animate
                id={`team-member-${member.id}`}
                className={`overflow-hidden hover:shadow-2xl transition-all duration-500 border-2 hover:border-blue-900 ${
                  isVisible[`team-member-${member.id}`] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <CardHeader className="text-center pb-6">
                  <div className="flex justify-center mb-6">
                    <Avatar className="w-32 h-32 border-4 border-blue-900 shadow-xl">
                      <AvatarFallback className="text-4xl font-bold bg-gradient-to-br from-blue-900 to-blue-700 text-white">
                        {member.initials}
                      </AvatarFallback>
                    </Avatar>
                  </div>
                  <CardTitle className="text-3xl mb-2">{member.name}</CardTitle>
                  <CardDescription className="text-lg text-blue-900 font-semibold">
                    {member.role}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <p className="text-gray-600 text-center leading-relaxed text-lg">
                    {member.bio}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 justify-center">
                    <Badge variant="secondary" className="px-3 py-1">AI Systems</Badge>
                    <Badge variant="secondary" className="px-3 py-1">Automation</Badge>
                    <Badge variant="secondary" className="px-3 py-1">CRM Integration</Badge>
                  </div>

                  <div className="flex justify-center pt-4">
                    <Button 
                      variant="outline" 
                      size="sm"
                      className="border-2 border-blue-900 text-blue-900 hover:bg-blue-900 hover:text-white transition-all duration-300"
                      onClick={() => window.open(member.linkedin, '_blank')}
                    >
                      <Linkedin className="h-4 w-4 mr-2" />
                      Connect on LinkedIn
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                title: 'Innovation First',
                description: 'We constantly push boundaries to deliver cutting-edge AI automation solutions that stay ahead of industry trends.',
                icon: '🚀'
              },
              {
                title: 'Client Success',
                description: 'Your growth is our priority. We measure our success by the tangible results we deliver to your business.',
                icon: '🎯'
              },
              {
                title: 'Technical Excellence',
                description: 'We maintain the highest standards in code quality, system architecture, and automation reliability.',
                icon: '⚡'
              }
            ].map((value, index) => (
              <Card 
                key={index}
                data-animate
                id={`value-${index}`}
                className={`text-center p-8 hover:shadow-2xl transition-all duration-500 hover:scale-105 ${
                  isVisible[`value-${index}`] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="text-6xl mb-6">{value.icon}</div>
                <CardTitle className="text-2xl mb-4">{value.title}</CardTitle>
                <CardDescription className="text-base leading-relaxed">
                  {value.description}
                </CardDescription>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise Areas */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our Expertise
            </h2>
            <p className="text-xl text-gray-600">
              Specialized skills that power your automation success
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {[
              'AI & Machine Learning',
              'Workflow Automation',
              'CRM Integration',
              'API Development',
              'Data Analytics',
              'System Architecture',
              'Cloud Infrastructure',
              'Process Optimization',
              'Email Automation',
              'SMS & WhatsApp',
              'Payment Integration',
              'Dashboard Design'
            ].map((skill, index) => (
              <Card 
                key={index}
                data-animate
                id={`skill-${index}`}
                className={`p-6 text-center hover:shadow-xl transition-all duration-500 hover:scale-105 border-2 hover:border-blue-900 ${
                  isVisible[`skill-${index}`] ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
                }`}
                style={{ transitionDelay: `${index * 30}ms` }}
              >
                <div className="font-semibold text-gray-700">{skill}</div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Join Team CTA */}
      <section className="py-24 bg-gradient-to-br from-blue-900 to-blue-950 text-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold">
              Want to Join Our Team?
            </h2>
            <p className="text-xl text-blue-100">
              We're always looking for talented AI specialists and developers passionate about automation
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                className="bg-white text-blue-900 hover:bg-gray-100 px-10 py-6 text-lg transition-all duration-300 hover:scale-105 shadow-xl"
              >
                View Open Positions
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-2 border-white text-white hover:bg-white hover:text-blue-900 px-10 py-6 text-lg transition-all duration-300"
              >
                Send Your Resume
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
