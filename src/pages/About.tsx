import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Shield, Target, Users, Award, Lightbulb, Heart, ChevronRight, Quote } from 'lucide-react';

const achievements = [
  {
    title: 'Prince Sri Venkateshwara College, Ponmar',
    description: 'Cybersecurity Event',
  },
  {
    title: 'Amit University',
    description: 'Cybersecurity & Tech Awareness Program',
  },
  {
    title: "Women's Safety Workshop",
    description: 'Cybersecurity Training Sessions',
  },
  {
    title: 'Education Trust',
    description: 'Awareness & Training Programs',
  },
];

const values = [
  {
    icon: Target,
    title: 'Practical Learning',
    description: 'We believe in learning by doing. Every course includes hands-on labs and real-world projects.',
  },
  {
    icon: Lightbulb,
    title: 'Innovation First',
    description: 'We stay ahead of the curve, constantly updating our curriculum with the latest technologies.',
  },
  {
    icon: Users,
    title: 'Community Driven',
    description: 'Join a community of learners, mentors, and industry professionals who support each other.',
  },
  {
    icon: Heart,
    title: 'Passion for Teaching',
    description: 'Our instructors are passionate about sharing knowledge and empowering students.',
  },
];

const About = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 cyber-grid opacity-10" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">
              About <span className="text-primary">ProWorldz</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              A next-generation cybersecurity and technology company built with passion, 
              purpose, and innovation.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="font-display text-3xl font-bold mb-6">
                  Our <span className="text-primary">Story</span>
                </h2>
                <p className="text-muted-foreground mb-4">
                  Founded by <strong className="text-foreground">Jaiganesh Lakshmanan</strong>, a young Cybersecurity Expert, 
                  Ethical Hacker, and Website Developer, ProWorldz was born from a dream —
                </p>
                <p className="text-primary font-medium italic mb-4">
                  "To make technology learning smarter, practical, and powerful for everyone."
                </p>
                <p className="text-muted-foreground">
                  From humble beginnings to training 1000+ students across Tamil Nadu, ProWorldz 
                  has transformed from an idea into an inspiring movement — empowering learners to 
                  think differently, build confidently, and take charge of their digital future with pride.
                </p>
              </div>
              <div className="relative">
                <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/30 flex items-center justify-center">
                  <Shield className="w-32 h-32 text-primary/50" />
                </div>
                <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-xl bg-primary/10 border border-primary/30" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-16 bg-card/50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
              <Target className="w-8 h-8 text-primary" />
            </div>
            <h2 className="font-display text-3xl font-bold mb-6">
              Our <span className="text-primary">Vision</span>
            </h2>
            <p className="text-xl text-foreground font-medium mb-4">
              To create a world where technology empowers — not intimidates.
            </p>
            <p className="text-muted-foreground max-w-3xl mx-auto">
              At ProWorldz, we are building a community of creators, innovators, and protectors 
              who believe that knowledge becomes meaningful only when it is shared and used for good. 
              Our vision is to shape a generation of industry-ready professionals who bring real-world 
              impact, purpose-driven innovation, and strong values into the tech ecosystem.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              What We <span className="text-primary">Believe</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our core values guide everything we do at ProWorldz.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div
                key={index}
                className="p-6 rounded-xl bg-card border border-border hover:border-primary/30 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <value.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-lg mb-2 text-foreground">
                  {value.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-24 bg-card/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
              <Award className="w-8 h-8 text-primary" />
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              Our <span className="text-primary">Achievements</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We are proud to have conducted impactful events, workshops, and training 
              programs across institutions and organizations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {achievements.map((achievement, index) => (
              <div
                key={index}
                className="p-6 rounded-xl bg-card border border-border flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Award className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">
                    {achievement.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {achievement.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder Quote */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Quote className="w-12 h-12 text-primary/30 mx-auto mb-6" />
            <blockquote className="text-xl md:text-2xl font-medium text-foreground mb-6">
              "I started ProWorldz with a simple vision — to make every student believe 
              that learning technology is not hard; it's just about learning it the right way. 
              At ProWorldz, we help you Think Own. Build Own. Next Thing Own."
            </blockquote>
            <div className="text-muted-foreground">
              <strong className="text-primary">Jaiganesh Lakshmanan</strong>
              <br />
              Founder & CEO, ProWorldz
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-card/50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">
              Join the <span className="text-primary">Movement</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-10">
              Be part of a community that's shaping the future of technology. 
              Start your journey with ProWorldz today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/courses">
                <Button variant="hero" size="lg">
                  Explore Courses
                  <ChevronRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button variant="heroOutline" size="lg">
                  Get in Touch
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
