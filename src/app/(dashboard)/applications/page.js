"use client";

import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Calendar,
  Building2,
  Eye,
  CheckCircle,
  XCircle,
  Clock,
} from "lucide-react";
import { lightTheme, darkTheme } from "../../../../theme";
import { fetchUserApplications } from "@/firebase/userServices";
import Loader from "@/components/Loader/Loader";

const getStatusIcon = (status) => {
  switch (status) {
    case "accepted":
      return <CheckCircle className="text-green-500 w-4 h-4" />;
    case "rejected":
      return <XCircle className="text-red-500 w-4 h-4" />;
    case "reviewed":
      return <Eye className="text-blue-500 w-4 h-4" />;
    default:
      return <Clock className="text-yellow-500 w-4 h-4" />;
  }
};

const ApplicationHistoryPage = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useSelector((state) => state.auth);
  const { mode } = useSelector((state) => state.theme);
  const theme = mode === "dark" ? darkTheme : lightTheme;
  const router = useRouter();

  const cardStyle = {
    background: theme.palette.background.paper,
    color: theme.palette.text.primary,
    border: `1px solid ${theme.palette.divider}`,
    boxShadow: mode === "light" ? "0 2px 6px rgba(0,0,0,0.1)" : "none",
  };

  const mutedText = { color: theme.palette.text.secondary };
  const headingText = { color: theme.palette.primary.main };

  useEffect(() => {
    const load = async () => {
      if (!user?.uid) return;
      try {
        const data = await fetchUserApplications(user.uid);
        setApplications(data);
      } catch (err) {
        console.error("Failed to load applications:", err);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [user]);

  const stats = {
    total: applications.length,
    pending: applications.filter((a) => a.status === "pending").length,
    reviewed: applications.filter((a) => a.status === "reviewed").length,
    accepted: applications.filter((a) => a.status === "accepted").length,
  };

  if (loading) return <Loader />;

  return (
    <div
      className="max-w-10/12 w-full mx-auto px-4 py-10 mt-12"
      style={{
        background: theme.palette.background.default,
        color: theme.palette.text.primary,
      }}
    >
      <h1 className="text-3xl font-bold mb-2" style={headingText}>
        My Applications
      </h1>
      <p className="mb-8 text-sm" style={mutedText}>
        Track the status of your job applications
      </p>

      {applications.length === 0 ? (
        <div className="text-center py-20 rounded-lg" style={cardStyle}>
          <p style={mutedText}>No applications submitted yet.</p>
          <Link
            href="/jobs"
            className="text-sm mt-2 inline-block transition hover:underline"
            style={{ color: theme.palette.primary.main }}
          >
            Browse Jobs
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {applications.map((app) => (
            <div
              key={app.id}
              className="rounded-xl p-6 flex flex-col md:flex-row justify-between gap-6"
              style={cardStyle}
            >
              <div className="flex-1">
                <h2 className="text-xl font-semibold mb-2" style={headingText}>
                  {app.jobTitle}
                </h2>
                <div
                  className="flex flex-wrap gap-4 text-sm mb-3"
                  style={mutedText}
                >
                  <span className="flex items-center gap-1">
                    <Building2 className="w-4 h-4" /> {app.company}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {app.submittedAt?.seconds
                      ? new Date(
                          app.submittedAt.seconds * 1000
                        ).toLocaleDateString()
                      : "Date not available"}
                  </span>
                </div>

                <div className="mb-4">
                  <span
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium"
                    style={{
                      background: mode === "dark" ? "#333" : "#f3f3f3",
                      color: theme.palette.text.primary,
                    }}
                  >
                    {getStatusIcon(app.status)}
                    {app.status?.charAt(0).toUpperCase() + app.status?.slice(1)}
                  </span>
                </div>

                <div
                  className="grid md:grid-cols-2 gap-4 p-4 rounded-lg"
                  style={{
                    background: mode === "dark" ? "#262626" : "#f9f9f9",
                    border: `1px solid ${theme.palette.divider}`,
                  }}
                >
                  <div>
                    <p className="font-medium mb-1" style={headingText}>
                      Resume Summary:
                    </p>
                    <p className="text-sm line-clamp-2" style={mutedText}>
                      {app.resume?.slice(0, 150)}...
                    </p>
                  </div>
                  <div>
                    <p className="font-medium mb-1" style={headingText}>
                      Cover Letter:
                    </p>
                    <p className="text-sm line-clamp-2" style={mutedText}>
                      {app.coverLetter?.slice(0, 150)}...
                    </p>
                  </div>
                </div>
              </div>

              <div className="min-w-[140px] flex items-center md:items-start justify-center md:justify-end">
                <Link
                  href={`/jobs/${app.jobId}`}
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition border"
                  style={{
                    background: mode === "dark" ? "#1f1f1f" : "#fff",
                    color: theme.palette.text.primary,
                    border: `1px solid ${theme.palette.divider}`,
                  }}
                >
                  <Eye className="w-4 h-4" /> View Job
                </Link>
              </div>
            </div>
          ))}

          {/* Summary */}
          <div className="rounded-xl p-6 mt-10" style={cardStyle}>
            <h3 className="text-xl font-semibold mb-6" style={headingText}>
              Application Summary
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div>
                <p className="text-2xl font-bold">{stats.total}</p>
                <p className="text-sm" style={mutedText}>
                  Total Applications
                </p>
              </div>
              <div>
                <p className="text-2xl font-bold text-yellow-500">
                  {stats.pending}
                </p>
                <p className="text-sm" style={mutedText}>
                  Pending
                </p>
              </div>
              <div>
                <p className="text-2xl font-bold text-blue-500">
                  {stats.reviewed}
                </p>
                <p className="text-sm" style={mutedText}>
                  Under Review
                </p>
              </div>
              <div>
                <p className="text-2xl font-bold text-green-500">
                  {stats.accepted}
                </p>
                <p className="text-sm" style={mutedText}>
                  Accepted
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ApplicationHistoryPage;
