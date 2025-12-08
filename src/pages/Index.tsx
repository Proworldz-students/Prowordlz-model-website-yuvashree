import { Link } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Shield, Code, Brain, Lock, Users, Award, ChevronRight, Zap, Target, Globe } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: 'Cybersecurity & Ethical Hacking',
    description: 'Master the art of protecting digital assets and ethical penetration testing.',
  },
  {
    icon: Code,
    title: 'Web & App Development',
    description: 'Build stunning, secure, and scalable applications from scratch.',
  },
  {
    icon: Brain,
    title: 'AI & IoT Development',
    description: 'Explore cutting-edge artificial intelligence and Internet of Things.',
  },
  {
    icon: Lock,
    title: 'Customized Operating Systems',
    description: 'Create and modify operating systems tailored to your needs.',
  },
];

const stats = [
  { value: '1000+', label: 'Students Trained' },
  { value: '50+', label: 'Workshops' },
  { value: '10+', label: 'College Partners' },
  { value: '100%', label: 'Practical Learning' },
];

const courses = [
  {
    title: 'Bug Hunter Elite',
    description: 'Transform from beginner to ethical hacker in one intensive day.',
    duration: '1 Day Intensive',
    level: 'Beginner to Advanced',
    highlight: true,
  },
  {
    title: 'Ethical Hacking Masterclass',
    description: 'Complete cybersecurity certification with hands-on labs.',
    duration: '8 Weeks',
    level: 'Intermediate',
    highlight: false,
  },
  {
    title: 'Full Stack Development',
    description: 'Build modern web applications with latest technologies.',
    duration: '12 Weeks',
    level: 'Beginner',
    highlight: false,
  },
];

const Index = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 cyber-grid opacity-20" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float delay-300" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8 animate-slide-up">
              <Zap className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Next-Gen Cybersecurity Training</span>
            </div>
            
            <div className="animate-slide-up delay-100 mb-8">
              <h1 className="font-display text-6xl md:text-7xl lg:text-8xl font-bold tracking-wider">
                <span className="text-foreground">Pro</span>
                <span className="text-primary">Worldz</span>
              </h1>
            </div>
            
            <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold mb-6 animate-slide-up delay-100">
              <span className="text-muted-foreground">Your Gateway to</span>
              <br />
              <span className="text-gradient">Cybersecurity Excellence</span>
            </h2>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto animate-slide-up delay-200">
              Empowering the next generation of cybersecurity professionals with practical, 
              industry-ready skills. Join 1000+ students who transformed their digital future.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up delay-300">
              <Link to="/courses">
                <Button variant="hero" size="lg">
                  Explore Courses
                  <ChevronRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link to="/about">
                <Button variant="heroOutline" size="lg">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 border-y border-border bg-card/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="font-display text-3xl md:text-4xl font-bold text-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              What We <span className="text-primary">Offer</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Comprehensive training programs designed to make you industry-ready 
              with hands-on, practical learning experiences.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-lg mb-2 text-foreground">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-24 bg-card/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              Featured <span className="text-primary">Programs</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our flagship programs are designed to transform beginners into 
              industry-ready professionals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {courses.map((course, index) => (
              <div
                key={index}
                className={`relative p-8 rounded-2xl border transition-all duration-300 hover:-translate-y-2 ${
                  course.highlight
                    ? 'bg-gradient-to-br from-primary/10 to-primary/5 border-primary/50 glow-primary'
                    : 'bg-card border-border hover:border-primary/30'
                }`}
              >
                {course.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-primary-foreground text-xs font-semibold rounded-full">
                    FLAGSHIP PROGRAM
                  </div>
                )}
                <h3 className="font-display font-bold text-xl mb-3 text-foreground">
                  {course.title}
                </h3>
                <p className="text-muted-foreground mb-6">
                  {course.description}
                </p>
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                  <span className="flex items-center gap-1">
                    <Target className="w-4 h-4 text-primary" />
                    {course.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <Globe className="w-4 h-4 text-primary" />
                    {course.level}
                  </span>
                </div>
                <Link to="/courses">
                  <Button variant={course.highlight ? 'default' : 'outline'} className="w-full">
                    Learn More
                  </Button>
                </Link>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/courses">
              <Button variant="heroOutline" size="lg">
                View All Courses
                <ChevronRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-primary/10" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">
              Ready to Start Your <span className="text-primary">Journey</span>?
            </h2>
            <p className="text-muted-foreground text-lg mb-10">
              Join thousands of students who have transformed their careers with ProWorldz. 
              Start learning today and build your digital future.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/signup">
                <Button variant="hero" size="lg">
                  Get Started Free
                </Button>
              </Link>
              <Link to="/contact">
                <Button variant="heroOutline" size="lg">
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
