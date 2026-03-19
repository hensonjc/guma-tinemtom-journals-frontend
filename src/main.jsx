import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import { ThemeProvider } from '@emotion/react';
import { createTheme, Typography } from '@mui/material';

import { createBrowserRouter, RouterProvider } from "react-router";

import Home from "./pages/Home";
import Schedule from "./pages/Schedule";
import RouteNavigation from './components/RouteNavigation';
import Appointments from './pages/Appointments';

import ScheduleManager from './pages/subpages/ScheduleManager';
import ScheduleViewer from './pages/subpages/ScheduleViewer';
import Outreach from './pages/Outreach';
import ScheduleAdder from './pages/subpages/SchedulerAdder';
import AppointmentManager from './pages/subpages/AppointmentManager';
import Appointment from './pages/subpages/Appointment';
import OutreachManager from './pages/subpages/OutreachManager';

import Out from './pages/subpages/Out';
import Entities from './pages/Entities';
import EntitiesManager from './pages/subpages/EntitiesManager';
import EntitiesAdder from './pages/subpages/EntitiesAdder';
import Sched from './pages/subpages/Sched';
import Entity from './pages/subpages/Entity';
import EntitiesMassAdder from './pages/subpages/EntitiesMassAdder';
import AppointmentAdder from './pages/subpages/AppointmentAdder';
import OutreachAdder from './pages/subpages/OutreachAdder';
import OutreachOrchestration from './pages/subpages/OutreachOrchestration';
import OutreachOrchestrationManager from './pages/subpages/OutreachOrchestrationManager';
import OutreachOrchestrated from './pages/subpages/OutreachOrchestrated';
import MyOutreach from './pages/subpages/MyOutreach';
import MyAppointment from './pages/subpages/MyAppointment';
import AccountManager from './pages/subpages/AccountManager';
import Accounts from './pages/Accounts';
import Account from './pages/subpages/Account';
import ComingSoon from './pages/ComingSoon';
import Error from './pages/Error';
import LogOff from './pages/LogOff';
import Tags from './pages/Tags';
import AccountAdder from './pages/subpages/AccountAdder';
import Settings from './pages/Settings';
import Loading from './pages/subpages/Loading';
import EntitiesSearcher from './pages/subpages/EntitiesSearcher';
import Data from './pages/Data';
import DataExporter from './pages/subpages/DataExporter';
import DashboardCreator from './pages/subpages/DashboardCreator';
import Dashboard from './pages/subpages/Dashboard';
import HeatmapViewer from './pages/subpages/HeatmapViewer';
import MeasuringDashboard from './components/MeasuringDashboard';
import QuickAnalytics from './pages/subpages/QuickAnalytics';
import UserAnalytics from './pages/subpages/UserAnalytics';
import UserAnalytic from './pages/subpages/UserAnalytic';

const router = createBrowserRouter([
  {
    errorElement: <Home><Error /></Home>,
    children: [
      {
        path: "/",
        Component: Home,
        children: [
          {
            index: true, 
            Component: () => <RouteNavigation name="Home" requiresAuthentication={true} />
          },
          {
            path: "/schedule",
            Component: () => <RouteNavigation name="Schedule" requiresAuthentication={true} />,
            children: [
              {
                index: true,
                Component: Schedule
              },
              {
                path: "/schedule/manage",
                Component: ScheduleManager
              },
              {
                path: "/schedule/view",
                Component: ScheduleViewer
              },
              {
                path: "/schedule/manage/add",
                Component: ScheduleAdder
              },
              {
                path: "/schedule/manage/:id",
                Component: Sched
              }
            ]
          },
          {
            path: "/appointments",
            Component: () => <RouteNavigation name="Appointments" requiresAuthentication={true} />,
            children: [
              {
                index: true,
                Component: Appointments
              },
              {
                path: "/appointments/manage",
                Component: AppointmentManager
              },
              {
                path: "/appointments/manage/:id",
                Component: Appointment
              },
              {
                path: "/appointments/manage/add",
                Component: AppointmentAdder
              },
              {
                path: "/appointments/my",
                Component: MyAppointment
              }
            ]
          },
          {
            path: "/outreach",
            Component: () => <RouteNavigation name="Outreach" requiresAuthentication={true} />,
            children: [
              {
                index: true,
                Component: Outreach
              },
              {
                path: "/outreach/manage",
                Component: OutreachManager
              },
              {
                path: "/outreach/manage/:id",
                Component: Out
              },
              {
                path: "/outreach/manage/add",
                Component: OutreachAdder
              },
              {
                path: "/outreach/orchestrator",
                Component: OutreachOrchestrationManager
              },
              {
                path: "/outreach/orchestrator/add",
                Component: OutreachOrchestration
              },
              {
                path: "/outreach/orchestrator/:id",
                Component: OutreachOrchestrated
              },
              {
                path: "/outreach/my",
                Component: MyOutreach
              }
            ]
          },
          {
            path: "/entities",
            Component: () => <RouteNavigation name="Entities" requiresAuthentication={true} />,
            children: [
              {
                index: true,
                Component: Entities
              },
              {
                path: "/entities/manage",
                Component: EntitiesManager,
              },
              {
                path: "/entities/manage/add",
                Component: EntitiesAdder
              },
              {
                path: "/entities/manage/:id",
                Component: Entity
              },
              {
                path: "/entities/manage/mass-add",
                Component: EntitiesMassAdder
              },
              {
                path: "/entities/search",
                Component: EntitiesSearcher
              }
            ]
          },
          {
            path: "/accounts",
            Component: () => <RouteNavigation name="Accounts" requiresAuthentication={true} />,
            children: [
              {
                index: true,
                Component: Accounts
              },
              {
                path: "/accounts/manage",
                Component: AccountManager
              },
              {
                path:  "/accounts/manage/:id",
                Component: Account
              },
              {
                path: "/accounts/manage/add",
                Component: AccountAdder
              }
            ]
          },
          {
            path: "/tags",
            Component: () => <RouteNavigation name="Tags" requiresAuthentication={true}/>, 
            children: [
              {
                index: true,
                Component: Tags
              }
            ]
          },
          {
            path: "/data",
            Component: () => <RouteNavigation name="Data" requiresAuthentication={true}/>, 
            children: [
              {
                index: true,
                Component: Data
              },
              {
                path: "/data/exporter",
                Component: DataExporter
              },
              {
                path: "/data/creator",
                Component: DashboardCreator
              },
              {
                path: "/data/dashboard",
                Component: Dashboard
              },
              {
                path: "/data/heatmap",
                Component: HeatmapViewer
              },
              {
                path: "/data/quick-analytics",
                Component: QuickAnalytics
              },
              {
                path: "/data/user-analytics",
                Component: UserAnalytics
              },
              {
                path: "/data/user-analytics/:id",
                Component: UserAnalytic
              }
            ]
          },
          {
            path: "/journal",
            Component: () => <RouteNavigation name="Journal" />, 
            children: [
              {
                index: true,
                Component: ComingSoon
              }
            ]
          },
          {
            path: "/report",
            Component: () => <RouteNavigation name="Report" />,
            children: [
              {
                index: true,
                Component: ComingSoon
              }
            ]
          },
          {
            path: "/settings",
            Component: () => <RouteNavigation name="Settings" requiresAuthentication={true}/>,
            children: [
              {
                index: true,
                Component: Settings
              }
            ]
          },
          {
            path: "/coming-soon",
            Component: () => <RouteNavigation name="Coming Soon" requiresAuthentication={true} />,
            children: [
              {
                index: true,
                Component: ComingSoon
              }
            ]
          },
          {
            path: "/logoff",
            Component: () => <RouteNavigation name="Log Off" requiresAuthentication={true} />,
            children: [
              {
                index: true,
                Component: LogOff
              }
            ]
          }
        ]
      }
    ]
  }
]);

const mainTheme = createTheme({
  cssVariables: true,
  typography: {
    fontFamily: [
      'Roboto',
      'Arial',
      'sans-serif'
    ].join(','),
    h1: {
      fontSize: '2rem',
      fontWeight: 'bolder',
      color: '#483AA0'
    }
  },
  palette: {
    primary: {
      main: "#0E2148"
    },
    secondary: {
      main: "#483AA0"
    }
  },
  components: {
    MuiListItemButton: {
      styleOverrides: {
        root: {
          '&.Mui-selected': {
            backgroundColor: '#7965C1',
          },
          '&.Mui-selected:hover': {
            backgroundColor: '#7965C1',
          },
          '&:hover': {
            backgroundColor: "#483AA0",
          }
        }
    }
  }
}});

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider theme={mainTheme}>
      <RouterProvider router={router} />
    </ThemeProvider>
  </StrictMode>,
);
