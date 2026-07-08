import { lazy } from 'react'
import { Navigate } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout.tsx'
import AuthLayout from '../layouts/AuthLayout.tsx'

const Landing = lazy(() => import('../pages/Landing.tsx'))
const Dashboard = lazy(() => import('../pages/Dashboard.tsx'))
const Upload = lazy(() => import('../pages/Upload.tsx'))
const Datasets = lazy(() => import('../pages/Datasets.tsx'))
const DatasetDetails = lazy(() => import('../pages/DatasetDetails.tsx'))
const Chat = lazy(() => import('../pages/Chat.tsx'))
const Analytics = lazy(() => import('../pages/Analytics.tsx'))
const Reports = lazy(() => import('../pages/Reports.tsx'))
const Profile = lazy(() => import('../pages/Profile.tsx'))
const Settings = lazy(() => import('../pages/Settings.tsx'))
const Help = lazy(() => import('../pages/Help.tsx'))
const About = lazy(() => import('../pages/About.tsx'))
const Privacy = lazy(() => import('../pages/Privacy.tsx'))
const Login = lazy(() => import('../pages/Login.tsx'))
const Register = lazy(() => import('../pages/Register.tsx'))
const NotFound = lazy(() => import('../pages/NotFound.tsx'))

const AppRoutes = [
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <Landing /> },
      { path: 'dashboard', element: <Dashboard /> },
      { path: 'upload', element: <Upload /> },
      { path: 'datasets', element: <Datasets /> },
      { path: 'datasets/:id', element: <DatasetDetails /> },
      { path: 'chat', element: <Chat /> },
      { path: 'analytics', element: <Analytics /> },
      { path: 'reports', element: <Reports /> },
      { path: 'profile', element: <Profile /> },
      { path: 'settings', element: <Settings /> },
      { path: 'help', element: <Help /> },
      { path: 'about', element: <About /> },
      { path: 'privacy', element: <Privacy /> },
      { path: '*', element: <NotFound /> },
    ],
  },
  {
    path: '/auth',
    element: <AuthLayout />,
    children: [
      { path: 'login', element: <Login /> },
      { path: 'register', element: <Register /> },
      { path: '*', element: <Navigate to="/auth/login" replace /> },
    ],
  },
]

export default AppRoutes
