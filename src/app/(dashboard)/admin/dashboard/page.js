"use client";

import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import {
  Briefcase,
  Users,
  FileText,
  TrendingUp,
  Clock,
  CheckCircle,
  XCircle,
  Eye,
} from "lucide-react";
import {
  fetchApplications,
  fetchJobs,
  fetchUsers,
} from "@/firebase/userServices";
import { darkTheme, lightTheme } from "../../../../../theme";
import Loader from "@/components/Loader/Loader";

export default function AdminDashboard() {
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const { mode } = useSelector((state) => state.theme);
  const theme = mode === "dark" ? darkTheme : lightTheme;

  const cardStyle = {
    background: theme.palette.background.paper,
    border: `1px solid ${theme.palette.divider}`,
    color: theme.palette.text.primary,
    boxShadow: mode === "light" ? "0 2px 6px rgba(0,0,0,0.08)" : "none",
  };

  const mutedText = {
    color: theme.palette.text.secondary,
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [jobsData, appsData, usersData] = await Promise.all([
          fetchJobs(),
          fetchApplications(),
          fetchUsers(),
        ]);
        setJobs(jobsData);
        setApplications(appsData);
        setUsers(usersData);
      } catch (err) {
        console.error("Error fetching dashboard data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const stats = {
    totalJobs: jobs.length,
    totalApplications: applications.length,
    totalJobSeekers: users.length,
    activeJobs: jobs.filter((j) => j.status === "active").length,
    pendingApplications: applications.filter((a) => a.status === "pending")
      .length,
  };

  const recentApplications = applications.slice(0, 5);

  const getStatusIcon = (status) => {
    switch (status) {
      case "accepted":
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case "rejected":
        return <XCircle className="h-4 w-4 text-red-500" />;
      case "reviewed":
        return <Eye className="h-4 w-4 text-blue-500" />;
      default:
        return <Clock className="h-4 w-4 text-yellow-500" />;
    }
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div
      className="container mx-auto px-4 py-10 mt-12 w-full max-w-10/12"
      style={{ background: theme.palette.background.default }}
    >
      {/* Header */}
      <div className="mb-8">
        <h1
          className="text-3xl font-bold mb-1"
          style={{ color: theme.palette.primary.main }}
        >
          Admin Dashboard
        </h1>
        <p style={mutedText}>Overview of your job portal activity</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {[
          {
            label: "Total Jobs",
            value: stats.totalJobs,
            sub: `${stats.activeJobs} active positions`,
            icon: <Briefcase className="h-4 w-4 text-gray-500" />,
          },
          {
            label: "Applications",
            value: stats.totalApplications,
            sub: `${stats.pendingApplications} pending review`,
            icon: <FileText className="h-4 w-4 text-gray-500" />,
          },
          {
            label: "Job Seekers",
            value: stats.totalJobSeekers,
            sub: "Registered users",
            icon: <Users className="h-4 w-4 text-gray-500" />,
          },
          {
            label: "Success Rate",
            value: `${
              applications.length
                ? Math.round(
                    (applications.filter((a) => a.status === "accepted")
                      .length /
                      applications.length) *
                      100
                  )
                : 0
            }%`,
            sub: "Application acceptance rate",
            icon: <TrendingUp className="h-4 w-4 text-gray-500" />,
          },
        ].map((item, idx) => (
          <div key={idx} className="rounded-lg p-4" style={cardStyle}>
            <div className="flex justify-between items-center mb-2 text-sm font-medium">
              <span>{item.label}</span>
              {item.icon}
            </div>
            <div className="text-2xl font-bold">{item.value}</div>
            <p className="text-xs mt-1" style={mutedText}>
              {item.sub}
            </p>
          </div>
        ))}
      </div>

      {/* Recent Applications & Active Jobs */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Applications */}
        <div className="rounded-lg p-4" style={cardStyle}>
          <h2 className="text-lg font-semibold mb-4">Recent Applications</h2>
          {recentApplications.length === 0 ? (
            <p className="text-center text-sm" style={mutedText}>
              No recent applications
            </p>
          ) : (
            <div className="space-y-4">
              {recentApplications.map((app) => (
                <div
                  key={app.id}
                  className="flex justify-between items-center border rounded-md p-3"
                  style={{
                    borderColor: theme.palette.divider,
                    background: theme.palette.background.default,
                  }}
                >
                  <div>
                    <div className="font-medium">{app.applicantName}</div>
                    <div className="text-sm" style={mutedText}>
                      {app.jobTitle}
                    </div>
                    <div className="text-xs" style={mutedText}>
                      {app.company}
                    </div>
                  </div>
                  <div
                    className="flex items-center gap-2 text-sm capitalize"
                    style={mutedText}
                  >
                    {getStatusIcon(app.status)}
                    {app.status}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Active Jobs */}
        <div className="rounded-lg p-4" style={cardStyle}>
          <h2 className="text-lg font-semibold mb-4">Active Jobs</h2>
          <div className="space-y-4">
            {jobs
              .filter((j) => j.status === "active")
              .slice(0, 5)
              .map((job) => {
                const jobApps = applications.filter((a) => a.jobId === job.id);
                return (
                  <div
                    key={job.id}
                    className="flex justify-between items-center border rounded-md p-3"
                    style={{
                      borderColor: theme.palette.divider,
                      background: theme.palette.background.default,
                    }}
                  >
                    <div>
                      <div className="font-medium">{job.title}</div>
                      <div className="text-sm" style={mutedText}>
                        {job.company}
                      </div>
                      <div className="text-xs" style={mutedText}>
                        {job.location}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">{jobApps.length}</div>
                      <div className="text-xs" style={mutedText}>
                        applications
                      </div>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      </div>
    </div>
  );
}
