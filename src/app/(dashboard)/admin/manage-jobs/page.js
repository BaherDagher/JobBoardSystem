"use client";

import { useEffect, useState } from "react";
import {
  fetchJobs,
  addJob,
  updateJob,
  deleteJob,
} from "@/firebase/userServices";
import { darkTheme, lightTheme } from "../../../../../theme";
import { useSelector } from "react-redux";
import Loader from "@/components/Loader/Loader";

export default function ManageJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editId, setEditId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    company: "",
    location: "",
    salary: "",
    description: "",
    deadline: "",
    type: "Full-time",
    requirements: "",
    benefits: "",
  });

  const { mode } = useSelector((state) => state.theme);
  const theme = mode === "dark" ? darkTheme : lightTheme;

  const cardStyle = {
    background: theme.palette.background.paper,
    color: theme.palette.text.primary,
    border: `1px solid ${theme.palette.divider}`,
    boxShadow: mode === "light" ? "0 2px 6px rgba(0,0,0,0.08)" : "none",
  };

  const mutedText = {
    color: theme.palette.text.secondary,
  };

  const loadJobs = async () => {
    setLoading(true);
    const data = await fetchJobs();
    setJobs(data);
    setLoading(false);
  };

  useEffect(() => {
    loadJobs();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editId) {
        await updateJob(editId, formData);
      } else {
        await addJob({
          ...formData,
          postedDate: new Date().toISOString().split("T")[0],
          status: "active",
        });
      }
      setFormData({
        title: "",
        company: "",
        location: "",
        salary: "",
        description: "",
        deadline: "",
        type: "Full-time",
        requirements: "",
        benefits: "",
      });
      setEditId(null);
      setIsModalOpen(false);
      await loadJobs();
    } catch (err) {
      console.error("Error saving job:", err);
    }
  };

  const handleEdit = (job) => {
    setEditId(job.id);
    setFormData({
      title: job.title,
      company: job.company,
      location: job.location,
      salary: job.salary,
      description: job.description,
      deadline: job.deadline || "",
      type: job.type || "Full-time",
      requirements: job.requirements || "",
      benefits: job.benefits || "",
    });
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (confirm("Are you sure you want to delete this job?")) {
      await deleteJob(id);
      await loadJobs();
    }
  };

  return (
    <div
      className="container mx-auto px-4 py-10 mt-12 max-w-10/12 w-full"
      style={{ background: theme.palette.background.default }}
    >
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1
            className="text-3xl font-bold"
            style={{ color: theme.palette.primary.main }}
          >
            Manage Jobs
          </h1>
          <p style={mutedText}>Create, edit, and manage job postings</p>
        </div>
        <button
          onClick={() => {
            setEditId(null);
            setFormData({
              title: "",
              company: "",
              location: "",
              salary: "",
              description: "",
              deadline: "",
              type: "Full-time",
              requirements: "",
              benefits: "",
            });
            setIsModalOpen(true);
          }}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          + Create Job
        </button>
      </div>

      {/* Jobs List */}
      {loading ? (
        <Loader />
      ) : jobs.length === 0 ? (
        <p style={mutedText}>No jobs found.</p>
      ) : (
        <div className="space-y-6">
          {jobs.map((job) => (
            <div
              key={job.id}
              className="rounded-lg p-6 flex justify-between items-start"
              style={cardStyle}
            >
              <div className="flex-1">
                <h3 className="text-xl font-bold mb-1">{job.title}</h3>
                <div
                  className="flex flex-wrap text-sm gap-4 mb-2"
                  style={mutedText}
                >
                  <span>🏢 {job.company}</span>
                  <span>📍 {job.location}</span>
                  <span>💰 {job.salary}</span>
                  {job.deadline && <span>📅 Deadline: {job.deadline}</span>}
                </div>

                <div className="flex flex-wrap gap-2 text-sm mb-2">
                  <span
                    className={`px-2 py-1 rounded-full font-medium text-white ${
                      job.type === "Contract" ? "bg-orange-500" : "bg-blue-600"
                    }`}
                  >
                    {job.type}
                  </span>
                  <span
                    className="px-2 py-1 rounded-full"
                    style={{
                      background: theme.palette.background.default,
                      color: theme.palette.text.secondary,
                      border: `1px solid ${theme.palette.divider}`,
                    }}
                  >
                    Posted {job.postedDate}
                  </span>
                  <span className="px-2 py-1 rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                    {job.status}
                  </span>
                </div>

                <p className="text-sm mt-2 line-clamp-2" style={mutedText}>
                  {job.description}
                </p>
              </div>

              <div className="flex flex-col gap-2 ml-4">
                <button
                  onClick={() => handleEdit(job)}
                  className="border px-4 py-1 rounded hover:bg-blue-50 text-sm"
                  style={{
                    borderColor: theme.palette.divider,
                    color: theme.palette.text.primary,
                  }}
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(job.id)}
                  className="border px-4 py-1 rounded text-sm hover:bg-red-50"
                  style={{
                    borderColor: theme.palette.divider,
                    color: theme.palette.error.main,
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 bg-opacity-50 flex justify-center items-center z-50">
          <div
            className="rounded-lg p-6 w-full max-w-2xl overflow-y-auto max-h-[90vh] relative"
            style={cardStyle}
          >
            <button
              className="absolute top-2 right-4 text-xl"
              style={mutedText}
              onClick={() => setIsModalOpen(false)}
            >
              &times;
            </button>
            <h2 className="text-2xl font-bold mb-4">
              {editId ? "Edit Job" : "Create New Job"}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Grid Inputs */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  className="border p-2 rounded w-full bg-transparent"
                  style={{
                    borderColor: theme.palette.divider,
                    color: theme.palette.text.primary,
                  }}
                  type="text"
                  placeholder="Job Title *"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  required
                />
                <input
                  className="border p-2 rounded w-full bg-transparent"
                  style={{
                    borderColor: theme.palette.divider,
                    color: theme.palette.text.primary,
                  }}
                  type="text"
                  placeholder="Company *"
                  value={formData.company}
                  onChange={(e) =>
                    setFormData({ ...formData, company: e.target.value })
                  }
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  className="border p-2 rounded w-full bg-transparent"
                  style={{
                    borderColor: theme.palette.divider,
                    color: theme.palette.text.primary,
                  }}
                  type="text"
                  placeholder="Location *"
                  value={formData.location}
                  onChange={(e) =>
                    setFormData({ ...formData, location: e.target.value })
                  }
                  required
                />
                <select
                  className="border p-2 rounded w-full bg-transparent"
                  style={{
                    borderColor: theme.palette.divider,
                    color: theme.palette.text.primary,
                  }}
                  value={formData.type}
                  onChange={(e) =>
                    setFormData({ ...formData, type: e.target.value })
                  }
                >
                  <option>Full-time</option>
                  <option>Part-time</option>
                  <option>Contract</option>
                  <option>Internship</option>
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  className="border p-2 rounded w-full bg-transparent"
                  style={{
                    borderColor: theme.palette.divider,
                    color: theme.palette.text.primary,
                  }}
                  type="text"
                  placeholder="Salary *"
                  value={formData.salary}
                  onChange={(e) =>
                    setFormData({ ...formData, salary: e.target.value })
                  }
                  required
                />
                <input
                  className="border p-2 rounded w-full bg-transparent"
                  style={{
                    borderColor: theme.palette.divider,
                    color: theme.palette.text.primary,
                  }}
                  type="date"
                  placeholder="Deadline"
                  value={formData.deadline}
                  onChange={(e) =>
                    setFormData({ ...formData, deadline: e.target.value })
                  }
                  required
                />
              </div>

              <textarea
                className="border p-2 rounded w-full bg-transparent"
                style={{
                  borderColor: theme.palette.divider,
                  color: theme.palette.text.primary,
                }}
                placeholder="Job Description *"
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                rows={4}
                required
              />
              <textarea
                className="border p-2 rounded w-full bg-transparent"
                style={{
                  borderColor: theme.palette.divider,
                  color: theme.palette.text.primary,
                }}
                placeholder="Requirements (one per line) *"
                value={formData.requirements}
                onChange={(e) =>
                  setFormData({ ...formData, requirements: e.target.value })
                }
                rows={3}
                required
              />
              <textarea
                className="border p-2 rounded w-full bg-transparent"
                style={{
                  borderColor: theme.palette.divider,
                  color: theme.palette.text.primary,
                }}
                placeholder="Benefits (one per line) *"
                value={formData.benefits}
                onChange={(e) =>
                  setFormData({ ...formData, benefits: e.target.value })
                }
                rows={3}
                required
              />

              <div className="flex justify-end gap-4 mt-4">
                <button
                  type="button"
                  className="border px-4 py-2 rounded hover:bg-gray-100"
                  style={{
                    borderColor: theme.palette.divider,
                    color: theme.palette.text.secondary,
                  }}
                  onClick={() => setIsModalOpen(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                  {editId ? "Update Job" : "Create Job"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
