import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { MainLayout } from '@/components/layouts/MainLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Separator } from '@/components/ui/separator';
import { jobsApi, applicationsApi } from '@/db/api';
import { useAuth } from '@/contexts/AuthContext';
import type { Job } from '@/types';
import { MapPin, Briefcase, Clock, ArrowLeft } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { toast } from 'sonner';

export default function JobDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [hasApplied, setHasApplied] = useState(false);
  const [checkingApplication, setCheckingApplication] = useState(false);

  useEffect(() => {
    if (id) {
      loadJob(id);
    }
  }, [id]);

  useEffect(() => {
    if (user && id) {
      checkApplication();
    }
  }, [user, id]);

  const loadJob = async (jobId: string) => {
    try {
      const data = await jobsApi.getById(jobId);
      setJob(data);
    } catch (error) {
      console.error('Failed to load job:', error);
      toast.error('Failed to load job details');
    } finally {
      setLoading(false);
    }
  };

  const checkApplication = async () => {
    if (!user || !id) return;
    
    setCheckingApplication(true);
    try {
      const applied = await applicationsApi.hasApplied(user.id, id);
      setHasApplied(applied);
    } catch (error) {
      console.error('Failed to check application:', error);
    } finally {
      setCheckingApplication(false);
    }
  };

  const handleApply = () => {
    if (!user) {
      navigate('/login', { state: { from: `/jobs/${id}` } });
      return;
    }
    navigate(`/jobs/${id}/apply`);
  };

  if (loading) {
    return (
      <MainLayout>
        <div className="container py-8 xl:py-12">
          <Skeleton className="h-8 w-32 mb-6 bg-muted" />
          <Card>
            <CardHeader>
              <Skeleton className="h-8 w-3/4 mb-4 bg-muted" />
              <Skeleton className="h-6 w-1/2 bg-muted" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-40 w-full bg-muted" />
            </CardContent>
          </Card>
        </div>
      </MainLayout>
    );
  }

  if (!job) {
    return (
      <MainLayout>
        <div className="container py-8 xl:py-12">
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground mb-4">Job not found</p>
              <Button asChild>
                <Link to="/jobs">Back to Jobs</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="container py-8 xl:py-12">
        <Button variant="ghost" className="mb-6" asChild>
          <Link to="/jobs">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Jobs
          </Link>
        </Button>

        <Card>
          <CardHeader>
            <div className="flex flex-col xl:flex-row xl:items-start xl:justify-between gap-4">
              <div className="flex-1">
                <CardTitle className="text-3xl mb-4">{job.title}</CardTitle>
                <CardDescription className="flex flex-wrap gap-4 text-base">
                  <span className="flex items-center gap-1">
                    <Briefcase className="h-4 w-4" />
                    {job.department}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    {job.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    Posted {formatDistanceToNow(new Date(job.created_at), { addSuffix: true })}
                  </span>
                </CardDescription>
              </div>
              <Badge variant="secondary" className="self-start text-base px-4 py-1">
                {job.type}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold mb-3">About the Role</h3>
              <p className="text-muted-foreground whitespace-pre-line">{job.description}</p>
            </div>

            {job.responsibilities && (
              <>
                <Separator />
                <div>
                  <h3 className="text-xl font-semibold mb-3">Responsibilities</h3>
                  <div className="text-muted-foreground whitespace-pre-line">
                    {job.responsibilities}
                  </div>
                </div>
              </>
            )}

            {job.requirements && (
              <>
                <Separator />
                <div>
                  <h3 className="text-xl font-semibold mb-3">Requirements</h3>
                  <div className="text-muted-foreground whitespace-pre-line">
                    {job.requirements}
                  </div>
                </div>
              </>
            )}

            <Separator />
            
            <div className="flex flex-col xl:flex-row gap-4">
              {hasApplied ? (
                <Button disabled className="xl:w-auto w-full">
                  Already Applied
                </Button>
              ) : (
                <Button 
                  onClick={handleApply} 
                  disabled={checkingApplication}
                  className="xl:w-auto w-full"
                >
                  Apply for this Position
                </Button>
              )}
              <Button variant="outline" asChild className="xl:w-auto w-full">
                <Link to="/jobs">View Other Positions</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}
