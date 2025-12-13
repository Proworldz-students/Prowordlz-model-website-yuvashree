import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

const courses = [
  {
    id: 1,
    title: 'Bug Hunter Elite',
    description: 'Our flagship one-day intensive program to transform beginners into ethical hackers.',
    highlights: ['Discover vulnerabilities and security flaws', 'Understand bug bounty platforms', 'Learn ethical hacking techniques', 'Turn hacking into income opportunity'],
    featured: true,
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400&h=200&fit=crop',
  },
  {
    id: 2,
    title: 'Cybersecurity & Ethical Hacking',
    description: 'Comprehensive training in cybersecurity fundamentals and ethical hacking practices.',
    highlights: ['Network security fundamentals', 'Penetration testing techniques', 'Security assessment tools', 'Real-world attack scenarios'],
    featured: false,
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400&h=200&fit=crop',
  },
  {
    id: 3,
    title: 'Web & App Development',
    description: 'Master modern web and application development with hands-on projects.',
    highlights: ['Full-stack development', 'Modern frameworks and tools', 'Responsive design principles', 'Deployment and hosting'],
    featured: false,
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=200&fit=crop',
  },
  {
    id: 4,
    title: 'AI & Machine Learning',
    description: 'Build intelligent systems and understand how AI is transforming industries.',
    highlights: ['Python for AI', 'Neural Networks', 'Computer Vision', 'Natural Language Processing'],
    featured: false,
    image: 'https://images.unsplash.com/photo-1677442135136-760c813028c0?w=400&h=200&fit=crop',
  },
  {
    id: 5,
    title: 'IoT Development',
    description: 'Learn to build Internet of Things solutions with connected devices.',
    highlights: ['Arduino & Raspberry Pi', 'Sensor Integration', 'Cloud Connectivity', 'IoT Security'],
    featured: false,
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=200&fit=crop',
  },
  {
    id: 6,
    title: 'Cybersecurity Awareness',
    description: 'Essential cybersecurity knowledge for everyone to stay safe online.',
    highlights: ['Threat Awareness', 'Safe Practices', 'Social Engineering', 'Data Protection'],
    featured: false,
    image: 'https://images.unsplash.com/photo-1563206767-5b18f218e8de?w=400&h=200&fit=crop',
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => (
              <div
                key={course.id}
                className="relative rounded-xl bg-card border border-border hover:border-primary/30 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
              >
                {/* Course Image */}
                <div className="relative h-44 overflow-hidden">
                  <img 
                    src={course.image} 
                    alt={course.title}
                    className="w-full h-full object-cover"
                  />
                  {course.featured && (
                    <div className="absolute top-3 right-3 px-3 py-1 bg-primary text-primary-foreground text-xs font-semibold rounded-full">
                      Flagship Program
                    </div>
                  )}
                </div>

                {/* Course Content */}
                <div className="p-6">
                  <h3 className="font-display font-bold text-lg mb-2 text-foreground">
                    {course.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    {course.description}
                  </p>

                  {/* Highlights */}
                  <ul className="space-y-2 mb-6">
                    {course.highlights.map((highlight, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span className="text-primary mt-1">•</span>
                        {highlight}
                      </li>
                    ))}
                  </ul>

                  <Link to="/signup">
                    <Button variant="default" className="w-full bg-primary hover:bg-primary/90">
                      Enroll Now
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </Link>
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
