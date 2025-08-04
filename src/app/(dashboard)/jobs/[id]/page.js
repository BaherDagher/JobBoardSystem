"use client";

import { useEffect } from "react";
import { useParams } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import Link from "next/link";
import { fetchJobs } from "@/redux/slices/jobsSlice";
import {
  Building2,
  MapPin,
  DollarSign,
  Clock,
  Calendar,
  CheckCircle,
  ArrowLeft,
  ExternalLink,
} from "lucide-react";
import { lightTheme, darkTheme } from "../../../../../theme";
import Loader from "@/components/Loader/Loader";

const JobDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { jobs, status } = useSelector((state) => state.jobs);
  const job = jobs?.find((j) => j.id === id);
  const { mode } = useSelector((state) => state.theme);
  const theme = mode === "dark" ? darkTheme : lightTheme;

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchJobs());
    }
  }, [dispatch, status]);

  if (status === "loading") {
    return <Loader />;
  }

  if (!job) {
    return (
      <div className="min-w-10/12 w-full mx-auto px-4 py-12">
        <div
          className="p-6 rounded-md shadow-md text-center"
          style={{
            background: mode === "dark" ? "#2a2a2a" : "#fff1f1",
            color: mode === "dark" ? "#f87171" : "#b91c1c",
            border: `1px solid ${mode === "dark" ? "#ff5555" : "#fca5a5"}`,
          }}
        >
          <p className="font-semibold">Job not found or failed to load.</p>
          <div className="mt-4">
            <Link
              href="/jobs"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md transition border"
              style={{
                borderColor: theme.palette.divider,
                color: theme.palette.text.primary,
                background: mode === "dark" ? "#1f1f1f" : "#f3f3f3",
              }}
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Jobs
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const cardStyle = {
    background: theme.palette.background.paper,
    color: theme.palette.text.primary,
    border: `1px solid ${theme.palette.divider}`,
    boxShadow: mode === "light" ? "0 2px 6px rgba(0,0,0,0.1)" : "none",
  };

  const mutedText = {
    color: theme.palette.text.secondary,
  };

  return (
    <div
      className="max-w-10/12 w-full mx-auto px-4 py-10"
      style={{
        background: theme.palette.background.default,
        color: theme.palette.text.primary,
      }}
    >
      {/* Back Button */}
      <div className="mb-6">
        <Link
          href="/jobs"
          className="inline-flex items-center gap-2 text-sm transition"
          style={mutedText}
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Jobs
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Main */}
        <div className="lg:col-span-2 space-y-6">
          {/* Job Summary Card */}
          <div className="rounded-lg p-6" style={cardStyle}>
            <h2
              className="text-2xl font-bold mb-2"
              style={{ color: theme.palette.primary.main }}
            >
              {job.title}
            </h2>
            <div
              className="flex flex-wrap gap-4 text-sm mb-4"
              style={mutedText}
            >
              <span className="flex items-center gap-1">
                <Building2 className="h-4 w-4" />
                {job.company}
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="h-4 w-4" />
                {job.location}
              </span>
              <span className="flex items-center gap-1">
                <DollarSign className="h-4 w-4" />
                {job.salary}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                Posted {new Date(job.postedDate).toLocaleDateString()}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                Deadline: {new Date(job.deadline).toLocaleDateString()}
              </span>
            </div>
            <span className="inline-block px-3 py-1 text-sm rounded-full bg-[#00c6a2] text-white font-semibold">
              {job.type}
            </span>
          </div>

          {/* Description */}
          <div className="rounded-lg p-6" style={cardStyle}>
            <h3
              className="text-lg font-semibold mb-3"
              style={{ color: theme.palette.primary.main }}
            >
              Job Description
            </h3>
            <p
              className="whitespace-pre-line leading-relaxed"
              style={mutedText}
            >
              {job.description}
            </p>
          </div>

          {/* Requirements */}
          <div className="rounded-lg p-6" style={cardStyle}>
            <h3
              className="text-lg font-semibold mb-3"
              style={{ color: theme.palette.primary.main }}
            >
              Requirements
            </h3>
            <ul className="space-y-2" style={mutedText}>
              {job.requirements?.map((req, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-[#00c6a2] mt-1" />
                  {req}
                </li>
              ))}
            </ul>
          </div>

          {/* Benefits */}
          <div className="rounded-lg p-6" style={cardStyle}>
            <h3
              className="text-lg font-semibold mb-3"
              style={{ color: theme.palette.primary.main }}
            >
              Benefits & Perks
            </h3>
            <ul className="space-y-2" style={mutedText}>
              {job.benefits?.map((b, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-[#0072ff] mt-1" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="rounded-lg p-6" style={cardStyle}>
            <h3 className="text-center text-lg font-semibold mb-4">
              Ready to Apply?
            </h3>
            <Link
              href={`/jobs/${job.id}/apply`}
              className="block w-full text-center px-4 py-2 rounded-md transition font-medium"
              style={{
                background: theme.palette.primary.main,
                color: "#fff",
              }}
            >
              Apply Now
            </Link>
            <button
              className="w-full px-4 py-2 rounded-md flex items-center justify-center gap-2 mt-2 transition border"
              style={{
                borderColor: theme.palette.divider,
                color: theme.palette.text.primary,
                background: mode === "dark" ? "#1f1f1f" : "#f3f3f3",
              }}
            >
              <ExternalLink className="h-4 w-4" />
              Save Job
            </button>
            <div className="mt-4 text-sm text-center" style={mutedText}>
              <p>Application deadline:</p>
              <p
                className="font-medium mt-1"
                style={{ color: theme.palette.text.primary }}
              >
                {new Date(job.deadline).toLocaleDateString("en-US", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>
          </div>

          <div className="rounded-lg p-6" style={cardStyle}>
            <h3 className="text-lg font-semibold mb-2">About {job.company}</h3>
            <p className="text-sm mb-2" style={mutedText}>
              Learn more about this company and other open positions.
            </p>
            <button
              className="text-sm font-medium hover:underline"
              style={{ color: theme.palette.primary.main }}
            >
              View Company Profile
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetails;
