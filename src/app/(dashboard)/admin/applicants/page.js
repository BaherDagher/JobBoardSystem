"use client";

import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import {
  CheckCircle,
  XCircle,
  Eye,
  Clock,
  Mail,
  FileText,
  Filter,
  User,
} from "lucide-react";
import { fetchApplications, fetchJobs } from "@/firebase/userServices";
import { darkTheme, lightTheme } from "../../../../../theme";
import Loader from "@/components/Loader/Loader";

const ViewApplicants = () => {
  const [applications, setApplications] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("all-statuses");
  const [jobFilter, setJobFilter] = useState("all-jobs");
  const [selectedApp, setSelectedApp] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const { mode } = useSelector((state) => state.theme);
  const theme = mode === "dark" ? darkTheme : lightTheme;

  const cardStyle = {
    background: theme.palette.background.paper,
    color: theme.palette.text.primary,
    border: `1px solid ${theme.palette.divider}`,
    boxShadow: mode === "light" ? "0 2px 6px rgba(0,0,0,0.08)" : "none",
  };

  const mutedText = { color: theme.palette.text.secondary };

  useEffect(() => {
    const loadData = async () => {
      try {
        const apps = await fetchApplications();
        const jobList = await fetchJobs();
        setApplications(apps);
        setJobs(jobList);
      } catch (err) {
        console.error("Failed to load applications or jobs:", err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const filteredApps = applications.filter((app) => {
    const matchStatus =
      statusFilter === "all-statuses" || app.status === statusFilter;
    const matchJob = jobFilter === "all-jobs" || app.jobId === jobFilter;
    return matchStatus && matchJob;
  });

  const updateStatus = async (appId, newStatus) => {
    alert(`Updated status of ${appId} to ${newStatus}`);
    setApplications((prev) =>
      prev.map((app) =>
        app.id === appId ? { ...app, status: newStatus } : app
      )
    );
  };

  const getStatusBadge = (status) => {
    const base =
      "inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold";
    switch (status) {
      case "accepted":
        return (
          <span
            className={`${base} bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300`}
          >
            <CheckCircle className="h-4 w-4" /> Accepted
          </span>
        );
      case "rejected":
        return (
          <span
            className={`${base} bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300`}
          >
            <XCircle className="h-4 w-4" /> Rejected
          </span>
        );
      case "reviewed":
        return (
          <span
            className={`${base} bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300`}
          >
            <Eye className="h-4 w-4" /> Reviewed
          </span>
        );
      default:
        return (
          <span
            className={`${base} bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300`}
          >
            <Clock className="h-4 w-4" /> Pending
          </span>
        );
    }
  };

  const handleViewDetails = (application) => {
    setSelectedApp(application);
    setShowModal(true);
  };

  const closeModal = () => {
    setSelectedApp(null);
    setShowModal(false);
  };

  if (loading) return <Loader />;

  return (
    <div
      className="max-w-10/12 w-full mx-auto p-6 mt-12"
      style={{ background: theme.palette.background.default }}
    >
      <h1
        className="text-3xl font-bold mb-2"
        style={{ color: theme.palette.primary.main }}
      >
        View Applicants
      </h1>
      <p className="mb-6 text-sm" style={mutedText}>
        Review and manage job applications
      </p>

      {/* Filters */}
      <div
        className="flex flex-col md:flex-row gap-4 mb-6 p-4 rounded"
        style={cardStyle}
      >
        <select
          className="border p-2 rounded w-full md:w-auto bg-transparent"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          style={{
            borderColor: theme.palette.divider,
            color: theme.palette.text.primary,
          }}
        >
          <option value="all-statuses">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="reviewed">Reviewed</option>
          <option value="accepted">Accepted</option>
          <option value="rejected">Rejected</option>
        </select>

        <select
          className="border p-2 rounded w-full md:w-auto bg-transparent"
          value={jobFilter}
          onChange={(e) => setJobFilter(e.target.value)}
          style={{
            borderColor: theme.palette.divider,
            color: theme.palette.text.primary,
          }}
        >
          <option value="all-jobs">All Jobs</option>
          {jobs.map((job) => (
            <option key={job.id} value={job.id}>
              {job.title} - {job.company}
            </option>
          ))}
        </select>

        <button
          onClick={() => {
            setStatusFilter("all-statuses");
            setJobFilter("all-jobs");
          }}
          className="text-sm px-3 py-2 rounded flex items-center gap-1"
          style={{
            background: theme.palette.background.paper,
            border: `1px solid ${theme.palette.divider}`,
            color: theme.palette.text.secondary,
          }}
        >
          <Filter className="h-4 w-4" /> Clear Filters
        </button>
      </div>

      {/* Applications List */}
      {filteredApps.length === 0 ? (
        <div className="text-center p-6 rounded" style={cardStyle}>
          <FileText className="w-10 h-10 mx-auto mb-2 text-gray-400 dark:text-gray-500" />
          <p style={mutedText}>No applications match your selected filters.</p>
        </div>
      ) : (
        filteredApps.map((app) => (
          <div
            key={app.id}
            className="rounded-xl p-6 mb-6 flex flex-col md:flex-row justify-between"
            style={cardStyle}
          >
            {/* Left */}
            <div className="flex-1 md:mr-6">
              <h2 className="text-lg font-semibold mb-1 flex items-center gap-2">
                <User className="h-5 w-5" /> {app.applicantName}
              </h2>
              <p
                className="text-sm mb-1 flex items-center gap-2"
                style={mutedText}
              >
                <Mail className="h-4 w-4" /> {app.applicantEmail}
              </p>
              <p className="text-sm mb-1">
                <strong>Applied for:</strong> {app.jobTitle}
              </p>
              <p className="text-sm mb-1" style={mutedText}>
                <strong>Company:</strong> {app.company}
              </p>
              <p className="text-sm mb-2" style={mutedText}>
                <strong>Applied:</strong>{" "}
                {new Date(app.appliedDate).toLocaleDateString()}
              </p>

              {getStatusBadge(app.status)}

              <div
                className="mt-4 text-sm p-3 rounded"
                style={{
                  background: theme.palette.background.default,
                  border: `1px solid ${theme.palette.divider}`,
                }}
              >
                <p className="font-semibold mb-1">Resume Preview:</p>
                <p className="line-clamp-2" style={mutedText}>
                  {app.resume}
                </p>
              </div>
            </div>

            {/* Right */}
            <div className="flex flex-col gap-2 mt-4 md:mt-0">
              <button
                className="text-sm px-4 py-2 border rounded flex items-center gap-2"
                style={{ borderColor: theme.palette.divider }}
                onClick={() => handleViewDetails(app)}
              >
                <Eye className="h-4 w-4" /> View Details
              </button>

              {app.status === "pending" && (
                <>
                  <button
                    className="bg-blue-600 text-white px-4 py-2 rounded text-sm hover:bg-blue-700 flex gap-2 items-center"
                    onClick={() => updateStatus(app.id, "reviewed")}
                  >
                    <Eye className="h-4 w-4" /> Mark as Reviewed
                  </button>
                  <button
                    className="bg-green-600 text-white px-4 py-2 rounded text-sm hover:bg-green-700 flex gap-2 items-center"
                    onClick={() => updateStatus(app.id, "accepted")}
                  >
                    <CheckCircle className="h-4 w-4" /> Accept
                  </button>
                  <button
                    className="bg-red-600 text-white px-4 py-2 rounded text-sm hover:bg-red-700 flex gap-2 items-center"
                    onClick={() => updateStatus(app.id, "rejected")}
                  >
                    <XCircle className="h-4 w-4" /> Reject
                  </button>
                </>
              )}

              {app.status === "reviewed" && (
                <>
                  <button
                    className="bg-green-600 text-white px-4 py-2 rounded text-sm hover:bg-green-700 flex gap-2 items-center"
                    onClick={() => updateStatus(app.id, "accepted")}
                  >
                    <CheckCircle className="h-4 w-4" /> Accept
                  </button>
                  <button
                    className="bg-red-600 text-white px-4 py-2 rounded text-sm hover:bg-red-700 flex gap-2 items-center"
                    onClick={() => updateStatus(app.id, "rejected")}
                  >
                    <XCircle className="h-4 w-4" /> Reject
                  </button>
                </>
              )}

              {(app.status === "accepted" || app.status === "rejected") && (
                <button
                  className="bg-yellow-600 text-white px-4 py-2 rounded text-sm hover:bg-yellow-700 flex gap-2 items-center"
                  onClick={() => updateStatus(app.id, "reviewed")}
                >
                  <Eye className="h-4 w-4" /> Reset to Reviewed
                </button>
              )}
            </div>
          </div>
        ))
      )}

      {/* Modal */}
      {showModal && selectedApp && (
        <div className="fixed inset-0 bg-black/50 bg-opacity-40 z-50 flex items-center justify-center">
          <div
            className="max-w-2xl w-full rounded-xl p-6 shadow-lg relative"
            style={cardStyle}
          >
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-xl"
              style={mutedText}
            >
              &times;
            </button>
            <h2 className="text-xl font-bold mb-4">
              Application Details - {selectedApp.applicantName}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4 text-sm">
              <div>
                <p>
                  <strong>Name:</strong> {selectedApp.applicantName}
                </p>
                <p>
                  <strong>Email:</strong> {selectedApp.applicantEmail}
                </p>
                <p>
                  <strong>Applied:</strong>{" "}
                  {new Date(selectedApp.appliedDate).toLocaleDateString()}
                </p>
              </div>
              <div>
                <p>
                  <strong>Job:</strong> {selectedApp.jobTitle}
                </p>
                <p>
                  <strong>Company:</strong> {selectedApp.company}
                </p>
                <p>
                  <strong>Status:</strong> {selectedApp.status}
                </p>
              </div>
            </div>
            <div className="mb-4">
              <p className="font-semibold">Resume/CV</p>
              <p
                className="mt-1 text-sm p-2 rounded whitespace-pre-wrap"
                style={{
                  background: theme.palette.background.default,
                  border: `1px solid ${theme.palette.divider}`,
                }}
              >
                {selectedApp.resume}
              </p>
            </div>
            <div>
              <p className="font-semibold">Cover Letter</p>
              <p
                className="mt-1 text-sm p-2 rounded whitespace-pre-wrap"
                style={{
                  background: theme.palette.background.default,
                  border: `1px solid ${theme.palette.divider}`,
                }}
              >
                {selectedApp.coverLetter}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ViewApplicants;
