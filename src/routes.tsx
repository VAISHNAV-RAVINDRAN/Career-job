import HomePage from './pages/HomePage';
import JobsPage from './pages/JobsPage';
import JobDetailsPage from './pages/JobDetailsPage';
import ApplyPage from './pages/ApplyPage';
import DashboardPage from './pages/DashboardPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import CreateJobPage from './pages/CreateJobPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import AdminLoginPage from './pages/AdminLoginPage';
import type { ReactNode } from 'react';

interface RouteConfig {
  name: string;
  path: string;
  element: ReactNode;
  visible?: boolean;
}

const routes: RouteConfig[] = [
  {
    name: 'Home',
    path: '/',
    element: <HomePage />
  },
  {
    name: 'Jobs',
    path: '/jobs',
    element: <JobsPage />
  },
  {
    name: 'Job Details',
    path: '/jobs/:id',
    element: <JobDetailsPage />
  },
  {
    name: 'Apply',
    path: '/jobs/:id/apply',
    element: <ApplyPage />
  },
  {
    name: 'Dashboard',
    path: '/dashboard',
    element: <DashboardPage />
  },
  {
    name: 'Admin',
    path: '/admin',
    element: <AdminDashboardPage />
  },
  {
    name: 'Create Job',
    path: '/admin/jobs/create',
    element: <CreateJobPage />
  },
  {
    name: 'Login',
    path: '/login',
    element: <LoginPage />
  },
  {
    name: 'Register',
    path: '/register',
    element: <RegisterPage />
  },
  {
    name: 'Admin Login',
    path: '/admin/login',
    element: <AdminLoginPage />
  }
];

export default routes;
