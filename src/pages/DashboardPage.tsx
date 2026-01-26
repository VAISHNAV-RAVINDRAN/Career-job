import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MainLayout } from '@/components/layouts/MainLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { applicationsApi } from '@/db/api';
import { useAuth } from '@/contexts/AuthContext';
import type { ApplicationWithJob } from '@/types';
import { Briefcase, Calendar, ExternalLink } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

export default function DashboardPage() {
  const { user } = useAuth();
  const [applications, setApplications] = useState<ApplicationWithJob[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadApplications();
    }
  }, [user]);

  const loadApplications = async () => {
    if (!user) return;
    
    try {
      const data = await applicationsApi.getMyApplications(user.id);
      setApplications(data as ApplicationWithJob[]);
    } catch (error) {
      console.error('Failed to load applications:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-warning/10 text-warning border-warning/20';
      case 'reviewing':
        return 'bg-info/10 text-info border-info/20';
      case 'accepted':
        return 'bg-success/10 text-success border-success/20';
      case 'rejected':
        return 'bg-destructive/10 text-destructive border-destructive/20';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <MainLayout>
      <div className="container py-8 xl:py-12">
        <div className="mb-8">
          <h1 className="text-3xl xl:text-4xl font-bold mb-2">My Applications</h1>
          <p className="text-lg text-muted-foreground">
            Track the status of your job applications
          </p>
        </div>

        {loading ? (
          <div className="grid gap-6">
            {[1, 2].map((i) => (
              <Card key={i}>
                <CardHeader>
                  <Skeleton className="h-6 w-3/4 mb-2 bg-muted" />
                  <Skeleton className="h-4 w-1/2 bg-muted" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-16 w-full bg-muted" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : applications.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <Briefcase className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground mb-4">You haven't applied to any jobs yet</p>
              <Link 
                to="/jobs" 
                className="text-primary hover:underline inline-flex items-center gap-1"
              >
                Browse open positions
                <ExternalLink className="h-4 w-4" />
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6">
            {applications.map((application) => (
              <Card key={application.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex flex-col xl:flex-row xl:items-start xl:justify-between gap-4">
                    <div className="flex-1">
                      <CardTitle className="text-2xl mb-2">
                        {application.job?.title || 'Job Title'}
                      </CardTitle>
                      <CardDescription className="flex flex-wrap gap-4 text-base">
                        <span className="flex items-center gap-1">
                          <Briefcase className="h-4 w-4" />
                          {application.job?.department || 'Department'}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          Applied {formatDistanceToNow(new Date(application.created_at), { addSuffix: true })}
                        </span>
                      </CardDescription>
                    </div>
                    <Badge className={getStatusColor(application.status)}>
                      {application.status.charAt(0).toUpperCase() + application.status.slice(1)}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div>
                      <span className="text-sm font-medium">Resume:</span>{' '}
                      <a 
                        href={application.resume_url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-sm text-primary hover:underline inline-flex items-center gap-1"
                      >
                        View Resume
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                    {application.cover_letter && (
                      <div>
                        <span className="text-sm font-medium">Cover Letter:</span>
                        <p className="text-sm text-muted-foreground mt-1 line-clamp-3">
                          {application.cover_letter}
                        </p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </MainLayout>
  );
}
