import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Briefcase, Users, TrendingUp, Award, Shield, UserCircle } from 'lucide-react';
import { MainLayout } from '@/components/layouts/MainLayout';

export default function HomePage() {
  const features = [
    {
      icon: Briefcase,
      title: 'Diverse Opportunities',
      description: 'Explore a wide range of positions across multiple departments and locations.',
    },
    {
      icon: Users,
      title: 'Great Team',
      description: 'Work with talented professionals who are passionate about what they do.',
    },
    {
      icon: TrendingUp,
      title: 'Career Growth',
      description: 'Continuous learning and development opportunities to advance your career.',
    },
    {
      icon: Award,
      title: 'Competitive Benefits',
      description: 'Comprehensive benefits package including health, retirement, and more.',
    },
  ];

  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="relative py-20 xl:py-32 bg-gradient-to-br from-primary/10 via-background to-background">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h1 className="text-4xl xl:text-6xl font-bold tracking-tight">
              Build Your Career With Us
            </h1>
            <p className="text-lg xl:text-xl text-muted-foreground">
              Join our team of talented professionals and make an impact. 
              Discover exciting opportunities that match your skills and ambitions.
            </p>
            <div className="flex flex-col xl:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link to="/jobs">
                  Browse Open Positions
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/register">
                  Create Account
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Portal Selection Section */}
      <section className="py-16 xl:py-24 bg-muted/30">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl xl:text-4xl font-bold mb-4">Choose Your Portal</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Access the appropriate portal based on your role
            </p>
          </div>
          
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* User Portal */}
            <Card className="border-2 hover:border-primary transition-colors hover:shadow-lg">
              <CardHeader className="text-center pb-4">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <UserCircle className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-2xl">Job Seeker Portal</CardTitle>
                <CardDescription className="text-base">
                  Browse jobs and submit applications
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• View all open positions</li>
                  <li>• Submit job applications</li>
                  <li>• Track application status</li>
                  <li>• Manage your profile</li>
                </ul>
                <div className="flex flex-col gap-2 pt-4">
                  <Button asChild className="w-full">
                    <Link to="/jobs">Browse Jobs</Link>
                  </Button>
                  <Button variant="outline" asChild className="w-full">
                    <Link to="/login">Sign In</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Admin Portal */}
            <Card className="border-2 border-primary/50 hover:border-primary transition-colors hover:shadow-lg">
              <CardHeader className="text-center pb-4">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-2xl">Admin Portal</CardTitle>
                <CardDescription className="text-base">
                  Manage applications and users
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Review all applications</li>
                  <li>• Update application status</li>
                  <li>• Manage user roles</li>
                  <li>• Access admin dashboard</li>
                </ul>
                <div className="flex flex-col gap-2 pt-4">
                  <Button asChild className="w-full">
                    <Link to="/admin/login">Admin Sign In</Link>
                  </Button>
                  <p className="text-xs text-center text-muted-foreground pt-2">
                    First registered user becomes admin
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 xl:py-24">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl xl:text-4xl font-bold mb-4">Why Join Us?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We offer more than just a job. We provide a platform for growth, innovation, and success.
            </p>
          </div>
          
          <div className="grid grid-cols-1 xl:grid-cols-2 @4xl:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="border-2 hover:border-primary transition-colors">
                <CardHeader>
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{feature.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 xl:py-24 bg-primary text-primary-foreground">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-3xl xl:text-4xl font-bold">
              Ready to Take the Next Step?
            </h2>
            <p className="text-lg opacity-90">
              Browse our current openings and find the perfect role for you.
            </p>
            <Button size="lg" variant="secondary" asChild>
              <Link to="/jobs">
                View All Jobs
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
