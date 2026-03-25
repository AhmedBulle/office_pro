import { Head, Link } from '@inertiajs/react';
import { Button } from "../Components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../Components/ui/card";
import { Badge } from "../Components/ui/badge";
import { 
  Users, 
  Calendar, 
  BarChart3, 
  ShieldCheck, 
  Clock, 
  Activity,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Zap,
  TrendingUp
} from "lucide-react";

export default function Landing() {
  return (
    <>
      <Head title="WorkForce Pro - Modern Office Management" />
      
      {/* Custom Fonts */}
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInLeft {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes fadeInRight {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }

        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 20px rgba(68, 119, 148, 0.3); }
          50% { box-shadow: 0 0 40px rgba(68, 119, 148, 0.6); }
        }

        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }

        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
        }

        .animate-fade-in-left {
          animation: fadeInLeft 1s ease-out forwards;
        }

        .animate-fade-in-right {
          animation: fadeInRight 1s ease-out forwards;
        }

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }

        .animate-pulse-glow {
          animation: pulse-glow 2s ease-in-out infinite;
        }

        .shimmer-text {
          background: linear-gradient(
            90deg,
            #447794 0%,
            #5a9bc4 50%,
            #447794 100%
          );
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: shimmer 3s linear infinite;
        }

        .playfair {
          font-family: 'Playfair Display', serif;
        }

        .inter {
          font-family: 'Inter', sans-serif;
        }
      `}</style>

      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50 text-gray-900 inter">
        
        {/* Navigation */}
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-200 shadow-sm">
          <div className="container mx-auto px-6 py-4 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center shadow-lg">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold playfair text-gray-900">WorkForce<span className="text-primary">Pro</span></span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-gray-600 hover:text-primary transition-colors font-medium">Features</a>
              <a href="#" className="text-gray-600 hover:text-primary transition-colors font-medium">Pricing</a>
              <a href="#" className="text-gray-600 hover:text-primary transition-colors font-medium">About</a>
              <Link href="/login">
                <Button className="bg-primary hover:bg-steel text-white shadow-lg">
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden relative">
          {/* Decorative Elements */}
          <div className="absolute top-20 right-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-10 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl"></div>

          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              
              {/* Left Side - Hero Content */}
              <div className="order-1 lg:order-1 animate-fade-in-left opacity-0" style={{ animationDelay: '0.2s' }}>
                <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6 animate-fade-in-up opacity-0" style={{ animationDelay: '0.4s' }}>
                  <Sparkles className="w-4 h-4" />
                  <span className="text-sm font-semibold">Trusted by 500+ Companies</span>
                </div>

                <h1 className="playfair text-5xl md:text-7xl font-black leading-tight mb-6 animate-fade-in-up opacity-0" style={{ animationDelay: '0.5s' }}>
                  <span className="text-gray-900">Transform Your</span><br/>
                  <span className="shimmer-text text-6xl md:text-8xl">Workforce</span><br/>
                  <span className="text-gray-900">Management</span>
                </h1>

                <p className="text-xl md:text-2xl text-gray-600 mb-4 leading-relaxed animate-fade-in-up opacity-0" style={{ animationDelay: '0.6s' }}>
                  <span className="font-bold text-primary text-3xl">Streamline</span> attendance tracking,{' '}
                  <span className="font-bold text-blue-600 text-3xl">Simplify</span> leave management, and{' '}
                  <span className="font-bold text-indigo-600 text-3xl">Boost</span> productivity.
                </p>

                <p className="text-lg text-gray-500 mb-8 animate-fade-in-up opacity-0" style={{ animationDelay: '0.7s' }}>
                  The <span className="text-primary font-semibold underline decoration-wavy">all-in-one</span> platform for modern HR teams. 
                  <span className="block mt-2">Built with ❤️ for <span className="font-bold text-gray-900">efficiency</span> and <span className="font-bold text-gray-900">growth</span>.</span>
                </p>

                <div className="flex flex-col sm:flex-row gap-4 mb-8 animate-fade-in-up opacity-0" style={{ animationDelay: '0.8s' }}>
                  <Link href="/login">
                    <Button size="lg" className="w-full sm:w-auto bg-gradient-to-r from-primary to-blue-600 hover:from-blue-600 hover:to-primary text-white text-lg h-14 px-8 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 group">
                      Get Started Free
                      <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                  <Button size="lg" variant="outline" className="w-full sm:w-auto border-2 border-gray-300 text-gray-700 hover:bg-gray-100 text-lg h-14 px-8 rounded-xl">
                    Watch Demo
                  </Button>
                </div>

                <div className="flex items-center gap-8 text-sm text-gray-600 animate-fade-in-up opacity-0" style={{ animationDelay: '0.9s' }}>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                    <span>No credit card required</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                    <span>14-day free trial</span>
                  </div>
                </div>
              </div>

              {/* Right Side - Dashboard Image */}
              <div className="order-2 lg:order-2 animate-fade-in-right opacity-0" style={{ animationDelay: '0.3s' }}>
                <div className="relative animate-pulse-glow rounded-2xl overflow-hidden shadow-2xl">
                  {/* Dashboard Preview */}
                  <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
                    {/* Browser Header */}
                    <div className="h-10 bg-gray-100 border-b border-gray-200 flex items-center px-4 gap-2">
                      <div className="flex gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-red-400"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                        <div className="w-3 h-3 rounded-full bg-green-400"></div>
                      </div>
                    </div>

                    {/* Dashboard Content */}
                    <div className="p-6 bg-gradient-to-br from-gray-50 to-white">
                      {/* Stats Grid */}
                      <div className="grid grid-cols-2 gap-4 mb-6">
                        {[
                          { label: "Hours Today", value: "7.5 hrs", color: "blue" },
                          { label: "Leave Balance", value: "12 days", color: "indigo" },
                          { label: "Pending Requests", value: "2", color: "yellow" },
                          { label: "Tasks This Week", value: "24/30", color: "green" },
                        ].map((stat, i) => (
                          <div key={i} className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
                            <div className={`text-2xl font-bold ${
                              stat.color === 'blue' ? 'text-blue-600' :
                              stat.color === 'indigo' ? 'text-indigo-600' :
                              stat.color === 'yellow' ? 'text-yellow-600' :
                              'text-green-600'
                            } mb-1`}>{stat.value}</div>
                            <div className="text-xs text-gray-500">{stat.label}</div>
                          </div>
                        ))}
                      </div>

                      {/* Activities List */}
                      <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
                        <h3 className="text-sm font-semibold text-gray-900 mb-3">Recent Activities</h3>
                        <div className="space-y-2">
                          {[1, 2, 3].map((_, i) => (
                            <div key={i} className="flex items-center gap-3 p-2 rounded bg-gray-50">
                              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                                <CheckCircle2 className="w-4 h-4 text-primary" />
                              </div>
                              <div className="flex-1">
                                <div className="text-xs font-medium text-gray-900">Task Completed</div>
                                <div className="text-xs text-gray-500">10 min ago</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Floating Badge */}
                  <div className="absolute -top-4 -right-4 bg-green-500 text-white px-4 py-2 rounded-full shadow-xl flex items-center gap-2 animate-float">
                    <Sparkles className="w-4 h-4" />
                    <span className="text-sm font-bold">Live Demo</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-white/50 backdrop-blur-sm">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                { number: "10K+", label: "Active Users", icon: Users },
                { number: "98%", label: "Satisfaction Rate", icon: TrendingUp },
                { number: "500+", label: "Companies", icon: ShieldCheck },
                { number: "24/7", label: "Support", icon: Clock },
              ].map((stat, i) => (
                <div key={i} className="animate-fade-in-up opacity-0" style={{ animationDelay: `${1.2 + i * 0.1}s` }}>
                  <stat.icon className="w-10 h-10 mx-auto mb-3 text-primary" />
                  <div className="text-4xl font-black playfair text-gray-900 mb-2">{stat.number}</div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 bg-gradient-to-b from-white to-gray-50">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <Badge className="bg-primary/10 text-primary border-primary/20 px-4 py-2 text-sm font-semibold mb-4">
                POWERFUL FEATURES
              </Badge>
              <h2 className="text-4xl md:text-6xl playfair font-black text-gray-900 mb-4">
                Everything You <span className="text-primary">Need</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Comprehensive tools designed to make workforce management effortless
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: Calendar,
                  title: "Smart Attendance",
                  desc: "Automated time tracking with biometric integration and real-time monitoring.",
                  color: "blue"
                },
                {
                  icon: Clock,
                  title: "Leave Management",
                  desc: "Streamlined approval workflows with instant notifications and balance tracking.",
                  color: "indigo"
                },
                {
                  icon: BarChart3,
                  title: "Analytics Dashboard",
                  desc: "Real-time insights into productivity, attendance patterns, and performance metrics.",
                  color: "purple"
                },
                {
                  icon: ShieldCheck,
                  title: "Role-Based Access",
                  desc: "Granular permissions ensuring security and compliance across your organization.",
                  color: "green"
                },
                {
                  icon: Users,
                  title: "Employee Directory",
                  desc: "Centralized database with comprehensive profiles and organizational charts.",
                  color: "yellow"
                },
                {
                  icon: Activity,
                  title: "Performance Tracking",
                  desc: "Set goals, monitor progress, and recognize achievements in real-time.",
                  color: "red"
                }
              ].map((feature, i) => (
                <Card 
                  key={i} 
                  className="group bg-white hover:bg-blue-50 hover:shadow-2xl transition-all duration-300 border-2 border-gray-200 hover:border-primary animate-fade-in-up opacity-0 cursor-pointer"
                  style={{ animationDelay: `${0.2 + i * 0.1}s` }}
                >
                  <CardHeader>
                    <div className={`w-14 h-14 rounded-2xl ${
                      feature.color === 'blue' ? 'bg-blue-100' :
                      feature.color === 'indigo' ? 'bg-indigo-100' :
                      feature.color === 'purple' ? 'bg-purple-100' :
                      feature.color === 'green' ? 'bg-green-100' :
                      feature.color === 'yellow' ? 'bg-yellow-100' :
                      'bg-red-100'
                    } flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                      <feature.icon className={`w-7 h-7 ${
                        feature.color === 'blue' ? 'text-blue-600' :
                        feature.color === 'indigo' ? 'text-indigo-600' :
                        feature.color === 'purple' ? 'text-purple-600' :
                        feature.color === 'green' ? 'text-green-600' :
                        feature.color === 'yellow' ? 'text-yellow-600' :
                        'text-red-600'
                      }`} />
                    </div>
                    <CardTitle className="text-2xl font-bold text-gray-900 playfair">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 leading-relaxed">
                      {feature.desc}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 relative overflow-hidden bg-gradient-to-r from-primary to-blue-600">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          </div>

          <div className="container mx-auto px-6 relative z-10 text-center">
            <h2 className="text-4xl md:text-6xl playfair font-black text-white mb-6">
              Ready to <span className="underline decoration-wavy">Transform</span><br/>
              Your Workplace?
            </h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-10">
              Join thousands of companies already using WorkForce Pro
            </p>
            <Link href="/login">
              <Button size="lg" className="bg-white text-primary hover:bg-gray-100 text-lg h-14 px-10 rounded-xl shadow-2xl hover:scale-105 transition-transform">
                Start Your Free Trial
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gray-900 text-white py-16">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                    <Zap className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-xl font-bold playfair">WorkForcePro</span>
                </div>
                <p className="text-gray-400 text-sm">
                  Empowering organizations since 2024
                </p>
              </div>
              
              {[
                { title: "Product", links: ["Features", "Pricing", "API", "Integrations"] },
                { title: "Company", links: ["About", "Careers", "Blog", "Contact"] },
                { title: "Legal", links: ["Privacy", "Terms", "Security", "Compliance"] },
              ].map((col, i) => (
                <div key={i}>
                  <h4 className="font-bold mb-4">{col.title}</h4>
                  <ul className="space-y-2 text-sm text-gray-400">
                    {col.links.map((link, j) => (
                      <li key={j}>
                        <a href="#" className="hover:text-primary transition-colors">{link}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            
            <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
              <p>&copy; 2025 WorkForce Pro. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}