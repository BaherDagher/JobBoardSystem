"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { fetchJobs } from "@/redux/slices/jobsSlice";
import { lightTheme, darkTheme } from "../../../../theme";
import Loader from "@/components/Loader/Loader";

const JobListings = () => {
  const dispatch = useDispatch();
  const { jobs, status } = useSelector((state) => state.jobs);
  const { mode } = useSelector((state) => state.theme);
  const theme = mode === "dark" ? darkTheme : lightTheme;

  const [searchTerm, setSearchTerm] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [typeFilter, setTypeFilter] = useState("all-types");

  useEffect(() => {
    if (status === "idle") dispatch(fetchJobs());
  }, [dispatch, status]);

  const filteredJobs = jobs?.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLocation =
      !locationFilter ||
      job.location.toLowerCase().includes(locationFilter.toLowerCase());
    const matchesType =
      typeFilter === "all-types" || !typeFilter || job.type === typeFilter;
    return matchesSearch && matchesLocation && matchesType;
  });

  const inputStyles = {
    background: theme.palette.background.paper,
    color: theme.palette.text.primary,
    border: `1px solid ${mode === "dark" ? "#555" : "#ccc"}`,
  };

  const textMuted = {
    color: theme.palette.text.secondary,
  };

  const jobCardStyle = {
    background: theme.palette.background.paper,
    color: theme.palette.text.primary,
    boxShadow: mode === "light" ? "0 1px 4px rgba(0, 0, 0, 0.1)" : "none",
  };

  return (
    <div
      style={{
        background: theme.palette.background.default,
        color: theme.palette.text.primary,
      }}
      className="mx-auto px-4 py-10 mt-12 max-w-10/12 w-full"
    >
      <h1 className="text-3xl font-bold mb-2">Browse Jobs</h1>
      <p className="mb-6 text-sm" style={textMuted}>
        Find your next opportunity from {jobs?.length} available positions
      </p>

      {/* Filters */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        <input
          type="text"
          placeholder="Search jobs or companies..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="p-2 rounded w-full"
          style={inputStyles}
        />
        <input
          type="text"
          placeholder="Location"
          value={locationFilter}
          onChange={(e) => setLocationFilter(e.target.value)}
          className="p-2 rounded w-full"
          style={inputStyles}
        />
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="p-2 rounded w-full"
          style={inputStyles}
        >
          <option value="all-types">All Types</option>
          <option value="Full-time">Full-time</option>
          <option value="Part-time">Part-time</option>
          <option value="Contract">Contract</option>
          <option value="Remote">Remote</option>
        </select>
        <button
          onClick={() => {
            setSearchTerm("");
            setLocationFilter("");
            setTypeFilter("all-types");
          }}
          className="px-4 py-2 rounded w-full"
          style={{
            ...inputStyles,
            background:
              mode === "dark" ? theme.palette.background.paper : "#f1f1f1",
          }}
        >
          Clear Filters
        </button>
      </div>

      {/* Results */}
      <div className="space-y-6 transition-all min-h-[500px]">
        {status === "loading" ? (
          <Loader />
        ) : filteredJobs.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center" style={textMuted}>
              <p className="text-lg font-semibold">No jobs found</p>
              <p className="text-sm">Try adjusting your filters</p>
            </div>
          </div>
        ) : (
          filteredJobs.map((job) => (
            <div
              key={job.id}
              className="rounded-lg p-6 transition-shadow"
              style={jobCardStyle}
            >
              <div className="flex flex-col md:flex-row justify-between gap-6">
                {/* Left */}
                <div className="flex-1">
                  <Link
                    href={`/jobs/${job.id}`}
                    className="text-xl font-semibold hover:underline"
                    style={{ color: theme.palette.primary.main }}
                  >
                    {job.title}
                  </Link>
                  <p style={textMuted}>
                    {job.company} – {job.location}
                  </p>
                  <p style={textMuted} className="text-sm mt-1">
                    {job.type} | {job.salary}
                  </p>
                  <p style={textMuted} className="text-sm mt-1">
                    Posted:{" "}
                    {new Date(job.postedDate).toLocaleDateString("en-GB")} |
                    Deadline:{" "}
                    {new Date(job.deadline).toLocaleDateString("en-GB")}
                  </p>
                  <p className="mt-2 line-clamp-2" style={textMuted}>
                    {job.description}
                  </p>
                </div>

                {/* Right */}
                <div className="flex flex-col gap-2 min-w-full sm:min-w-[140px]">
                  <Link
                    href={`/jobs/${job.id}`}
                    className="text-center px-4 py-2 rounded"
                    style={{
                      background: theme.palette.primary.main,
                      color: "#fff",
                    }}
                  >
                    View Details
                  </Link>
                  <Link
                    href={`/jobs/${job.id}/apply`}
                    className="text-center px-4 py-2 rounded border"
                    style={{
                      borderColor: theme.palette.primary.main,
                      color: theme.palette.primary.main,
                      background:
                        mode === "dark"
                          ? "transparent"
                          : "rgba(0,114,255,0.05)",
                    }}
                  >
                    Quick Apply
                  </Link>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default JobListings;
