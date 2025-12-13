import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Shield, Code, Brain, Cpu, Globe, Lock, Clock, Users, Star, ChevronRight } from 'lucide-react';

const courses = [
  {
    id: 1,
    icon: Shield,
    title: 'Bug Hunter Elite',
    description: 'Our signature one-day intensive program that transforms beginners into ethical hackers. Learn to discover vulnerabilities, understand bug bounty platforms, and start earning.',
    duration: '1 Day Intensive',
    students: '500+',
    rating: '4.9',
    level: 'All Levels',
    highlights: ['Bug Bounty Fundamentals', 'Vulnerability Discovery', 'Real-world Labs', 'Certificate'],
    featured: true,
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=120&h=80&fit=crop',
  },
  {
    id: 2,
    icon: Lock,
    title: 'Ethical Hacking Masterclass',
    description: 'Comprehensive cybersecurity training covering penetration testing, network security, and advanced exploitation techniques with hands-on labs.',
    duration: '8 Weeks',
    students: '300+',
    rating: '4.8',
    level: 'Intermediate',
    highlights: ['Penetration Testing', 'Network Security', 'Web App Security', 'CTF Challenges'],
    featured: false,
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=120&h=80&fit=crop',
  },
  {
    id: 3,
    icon: Code,
    title: 'Full Stack Web Development',
    description: 'Build modern, responsive web applications from scratch using the latest technologies. Master front-end and back-end development.',
    duration: '12 Weeks',
    students: '250+',
    rating: '4.7',
    level: 'Beginner',
    highlights: ['React & Node.js', 'Database Design', 'API Development', 'Deployment'],
    featured: false,
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=120&h=80&fit=crop',
  },
  {
    id: 4,
    icon: Brain,
    title: 'AI & Machine Learning',
    description: 'Dive into artificial intelligence and machine learning. Build intelligent systems and understand how AI is transforming industries.',
    duration: '10 Weeks',
    students: '150+',
    rating: '4.8',
    level: 'Intermediate',
    highlights: ['Python for AI', 'Neural Networks', 'Computer Vision', 'NLP'],
    featured: false,
    image: 'https://images.unsplash.com/photo-1677442135136-760c813028c0?w=120&h=80&fit=crop',
  },
  {
    id: 5,
    icon: Cpu,
    title: 'IoT Development',
    description: 'Learn to build Internet of Things solutions. Connect hardware with software and create smart, connected devices.',
    duration: '6 Weeks',
    students: '100+',
    rating: '4.6',
    level: 'Intermediate',
    highlights: ['Arduino & Raspberry Pi', 'Sensor Integration', 'Cloud Connectivity', 'Security'],
    featured: false,
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=120&h=80&fit=crop',
  },
  {
    id: 6,
    icon: Globe,
    title: 'Cybersecurity Awareness Workshop',
    description: 'Essential cybersecurity knowledge for everyone. Learn to protect yourself and your organization from cyber threats.',
    duration: '1 Day',
    students: '400+',
    rating: '4.9',
    level: 'Beginner',
    highlights: ['Threat Awareness', 'Safe Practices', 'Social Engineering', 'Data Protection'],
    featured: false,
    image: 'https://images.unsplash.com/photo-1563206767-5b18f218e8de?w=120&h=80&fit=crop',
  },
];

const Courses = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 cyber-grid opacity-10" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">
              Our <span className="text-primary">Courses</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Industry-ready programs designed with practical, hands-on learning. 
              Transform your skills and build your future in technology.
            </p>
          </div>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {courses.map((course) => (
              <div
                key={course.id}
                className={`relative p-8 rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${
                  course.featured
                    ? 'bg-gradient-to-br from-primary/10 to-primary/5 border-primary/50 lg:col-span-2'
                    : 'bg-card border-border hover:border-primary/30'
                }`}
              >
                {course.featured && (
                  <div className="absolute -top-3 left-8 px-4 py-1 bg-primary text-primary-foreground text-xs font-semibold rounded-full">
                    FLAGSHIP PROGRAM
                  </div>
                )}

                <div className={`${course.featured ? 'lg:flex lg:items-start lg:gap-12' : ''}`}>
                  <div className={`${course.featured ? 'lg:flex-1' : ''}`}>
                    <div className="flex items-start gap-4 mb-6">
                      <img 
                        src={course.image} 
                        alt={course.title}
                        className="w-16 h-12 object-cover rounded-lg flex-shrink-0"
                      />
                      <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <course.icon className="w-7 h-7 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-xl md:text-2xl mb-2 text-foreground">
                          {course.title}
                        </h3>
                        <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {course.duration}
                          </span>
                          <span className="flex items-center gap-1">
                            <Users className="w-4 h-4" />
                            {course.students} students
                          </span>
                          <span className="flex items-center gap-1">
                            <Star className="w-4 h-4 text-primary" />
                            {course.rating}
                          </span>
                        </div>
                      </div>
                    </div>

                    <p className="text-muted-foreground mb-6">
                      {course.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {course.highlights.map((highlight, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 text-sm bg-secondary text-secondary-foreground rounded-full"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className={`${course.featured ? 'lg:w-64 lg:flex-shrink-0' : ''}`}>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm font-medium text-primary">{course.level}</span>
                    </div>
                    <Link to="/signup">
                      <Button 
                        variant={course.featured ? 'hero' : 'default'} 
                        className="w-full"
                      >
                        Enroll Now
                        <ChevronRight className="w-4 h-4" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-card/50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">
              Not Sure Which Course to <span className="text-primary">Choose</span>?
            </h2>
            <p className="text-muted-foreground text-lg mb-10">
              Get personalized guidance from our expert team. We'll help you find 
              the perfect program based on your goals and experience level.
            </p>
            <Link to="/contact">
              <Button variant="hero" size="lg">
                Get Free Consultation
                <ChevronRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Courses;
