import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Award, Trophy, Users, Star, ChevronRight, Calendar, MapPin } from 'lucide-react';

const achievements = [
  {
    title: 'Prince Sri Venkateshwara College, Ponmar',
    description: 'Cybersecurity Event - Conducted comprehensive training on ethical hacking and network security fundamentals.',
    icon: Trophy,
    type: 'Event',
  },
  {
    title: 'Amit University',
    description: 'Cybersecurity & Tech Awareness Program - Interactive workshop covering modern cyber threats and protection strategies.',
    icon: Award,
    type: 'Workshop',
  },
  {
    title: "Women's Safety Workshop",
    description: 'Cybersecurity Training Sessions - Empowering women with digital safety knowledge and threat awareness.',
    icon: Users,
    type: 'Training',
  },
  {
    title: 'Education Trust',
    description: 'Awareness & Training Programs - Spreading cybersecurity knowledge to educational institutions.',
    icon: Star,
    type: 'Program',
  },
];

const highlights = [
  { value: '1000+', label: 'Students Trained' },
  { value: '50+', label: 'Workshops Conducted' },
  { value: '10+', label: 'College Partnerships' },
  { value: '15+', label: 'Events Organized' },
];

const Achievements = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 cyber-grid opacity-10" />
        <div className="absolute top-1/4 right-1/4 w-72 h-72 bg-primary/20 rounded-full blur-3xl" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-6">
              <Trophy className="w-10 h-10 text-primary" />
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">
              Our <span className="text-primary">Achievements</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We are proud to have conducted impactful events, workshops, and training 
              programs across institutions and organizations throughout Tamil Nadu.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 border-y border-border bg-card/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {highlights.map((stat, index) => (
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

      {/* Achievements Grid */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              Events & <span className="text-primary">Workshops</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Each event stands as a testament to our commitment: to spread awareness, 
              build skills, and create a safer digital world for everyone.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {achievements.map((achievement, index) => (
              <div
                key={index}
                className="group p-8 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                    <achievement.icon className="w-7 h-7 text-primary" />
                  </div>
                  <div className="flex-1">
                    <span className="inline-block px-3 py-1 text-xs font-semibold bg-primary/10 text-primary rounded-full mb-3">
                      {achievement.type}
                    </span>
                    <h3 className="font-display font-bold text-xl mb-3 text-foreground">
                      {achievement.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {achievement.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bug Hunter Elite Section */}
      <section className="py-24 bg-card/50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="relative p-10 rounded-3xl bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/30 overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 border border-primary/30 mb-6">
                  <Star className="w-4 h-4 text-primary" />
                  <span className="text-sm font-semibold text-primary">FLAGSHIP PROGRAM</span>
                </div>
                <h2 className="font-display text-3xl md:text-4xl font-bold mb-4 text-foreground">
                  Bug Hunter Elite
                </h2>
                <p className="text-lg text-muted-foreground mb-6 max-w-2xl">
                  Our signature one-day intensive program designed to transform beginners 
                  into ethical hackers with real-world confidence. From discovering vulnerabilities 
                  to understanding bug bounty platforms.
                </p>
                <div className="flex flex-wrap gap-4 mb-8">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar className="w-5 h-5 text-primary" />
                    <span>1 Day Intensive</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Users className="w-5 h-5 text-primary" />
                    <span>500+ Graduates</span>
                  </div>
                </div>
                <p className="text-xl font-display font-bold text-primary mb-6">
                  "Learn. Hack. Earn."
                </p>
                <Link to="/courses">
                  <Button variant="hero" size="lg">
                    Explore Program
                    <ChevronRight className="w-5 h-5" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">
              Want Us at Your <span className="text-primary">Institution</span>?
            </h2>
            <p className="text-muted-foreground text-lg mb-10">
              We conduct workshops, training sessions, and awareness programs at 
              colleges and organizations. Let's collaborate and spread cybersecurity knowledge.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button variant="hero" size="lg">
                  Partner With Us
                  <ChevronRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link to="/about">
                <Button variant="heroOutline" size="lg">
                  Learn More About Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Achievements;
