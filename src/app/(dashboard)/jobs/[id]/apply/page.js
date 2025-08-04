"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useSelector, useDispatch } from "react-redux";
import { fetchJobs } from "@/redux/slices/jobsSlice";
import Link from "next/link";
import {
  ArrowLeft,
  Send,
  User,
  FileText,
  Building2,
  MapPin,
} from "lucide-react";
import { submitApplicationToFirestore } from "@/firebase/userServices";
import { lightTheme, darkTheme } from "../../../../../../theme";
import Loader from "@/components/Loader/Loader";

const ApplyJob = () => {
  const { id } = useParams();
  const router = useRouter();
  const dispatch = useDispatch();
  const { jobs, status } = useSelector((state) => state.jobs);
  const { mode } = useSelector((state) => state.theme);
  const theme = mode === "dark" ? darkTheme : lightTheme;

  const job = jobs.find((j) => j.id === id);

  const [formData, setFormData] = useState({
    applicantName: "",
    applicantEmail: "",
    resume: "",
    coverLetter: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (status === "idle") dispatch(fetchJobs());
  }, [dispatch, status]);

  const validate = () => {
    const newErrors = {};
    if (!formData.applicantName) newErrors.applicantName = "Required";
    if (!formData.applicantEmail || !formData.applicantEmail.includes("@"))
      newErrors.applicantEmail = "Valid email required";
    if (!formData.resume || formData.resume.length < 50)
      newErrors.resume = "Minimum 50 characters";
    if (!formData.coverLetter || formData.coverLetter.length < 50)
      newErrors.coverLetter = "Minimum 50 characters";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate() || !job) return;

    setLoading(true);
    try {
      await submitApplicationToFirestore({
        jobId: job.id,
        jobTitle: job.title,
        company: job.company,
        ...formData,
      });

      alert("Application submitted successfully!");
      router.push("/applications");
    } catch (err) {
      alert("Failed to submit application.");
    } finally {
      setLoading(false);
    }
  };

  if (status === "loading" || !job) {
    return <Loader />;
  }

  const cardStyle = {
    background: theme.palette.background.paper,
    color: theme.palette.text.primary,
    border: `1px solid ${theme.palette.divider}`,
    boxShadow: mode === "light" ? "0 2px 6px rgba(0,0,0,0.1)" : "none",
  };

  const inputStyle = (hasError) => ({
    border: `1px solid ${hasError ? "#f44336" : theme.palette.divider}`,
    background: theme.palette.background.default,
    color: theme.palette.text.primary,
  });

  const mutedText = {
    color: theme.palette.text.secondary,
  };

  return (
    <div
      className="max-w-10/12 w-full mx-auto px-4 py-10 grid grid-cols-1 lg:grid-cols-3 gap-10"
      style={{ background: theme.palette.background.default }}
    >
      {/* Left Column (Form) */}
      <div className="lg:col-span-2">
        <div className="mb-6">
          <Link
            href={`/jobs/${job.id}`}
            className="text-sm flex items-center hover:underline"
            style={{ color: theme.palette.text.secondary }}
          >
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Job Details
          </Link>
        </div>

        <div className="rounded-2xl p-10" style={cardStyle}>
          <h2 className="text-2xl font-semibold flex items-center gap-2 mb-10">
            <Send className="w-5 h-5" color={theme.palette.primary.main} />
            Apply for Position
          </h2>

          <form onSubmit={handleSubmit} className="space-y-10">
            <div>
              <h3
                className="flex items-center gap-2 font-semibold mb-6 text-lg"
                style={{ color: theme.palette.text.primary }}
              >
                <User
                  className="w-4 h-4"
                  color={theme.palette.text.secondary}
                />
                Personal Information
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 rounded-lg"
                    style={inputStyle(errors.applicantName)}
                    value={formData.applicantName}
                    onChange={(e) =>
                      handleChange("applicantName", e.target.value)
                    }
                    placeholder="John Doe"
                  />
                  {errors.applicantName && (
                    <p className="text-sm mt-1" style={{ color: "#f44336" }}>
                      {errors.applicantName}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    className="w-full px-4 py-2 rounded-lg"
                    style={inputStyle(errors.applicantEmail)}
                    value={formData.applicantEmail}
                    onChange={(e) =>
                      handleChange("applicantEmail", e.target.value)
                    }
                    placeholder="john@example.com"
                  />
                  {errors.applicantEmail && (
                    <p className="text-sm mt-1" style={{ color: "#f44336" }}>
                      {errors.applicantEmail}
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div>
              <h3
                className="flex items-center gap-2 font-semibold mb-6 text-lg"
                style={{ color: theme.palette.text.primary }}
              >
                <FileText
                  className="w-4 h-4"
                  color={theme.palette.text.secondary}
                />
                Application Materials
              </h3>
              <div className="mb-8">
                <label className="block text-sm font-medium mb-2">
                  Resume/CV *
                </label>
                <textarea
                  rows={5}
                  className="w-full px-4 py-2 rounded-lg"
                  style={inputStyle(errors.resume)}
                  placeholder="Paste your resume content here..."
                  value={formData.resume}
                  onChange={(e) => handleChange("resume", e.target.value)}
                />
                <p className="text-xs mt-1" style={mutedText}>
                  {formData.resume.length}/50 minimum characters
                </p>
                {errors.resume && (
                  <p className="text-sm mt-1" style={{ color: "#f44336" }}>
                    {errors.resume}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Cover Letter *
                </label>
                <textarea
                  rows={5}
                  className="w-full px-4 py-2 rounded-lg"
                  style={inputStyle(errors.coverLetter)}
                  placeholder="Write a compelling cover letter..."
                  value={formData.coverLetter}
                  onChange={(e) => handleChange("coverLetter", e.target.value)}
                />
                <p className="text-xs mt-1" style={mutedText}>
                  {formData.coverLetter.length}/50 minimum characters
                </p>
                {errors.coverLetter && (
                  <p className="text-sm mt-1" style={{ color: "#f44336" }}>
                    {errors.coverLetter}
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-4 pt-2">
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-2 rounded-lg font-medium transition"
                style={{
                  background: theme.palette.primary.main,
                  color: "#fff",
                }}
              >
                {loading ? "Submitting..." : "Submit Application"}
              </button>
              <Link
                href={`/jobs/${job.id}`}
                className="px-6 py-2 rounded-lg border transition"
                style={{
                  borderColor: theme.palette.divider,
                  color: theme.palette.text.primary,
                }}
              >
                Cancel
              </Link>
            </div>
          </form>
        </div>
      </div>

      {/* Right Column (Summary) */}
      <div className="mt-11">
        <div className="rounded-2xl p-6 space-y-4" style={cardStyle}>
          <h3 className="text-lg font-semibold">Position Summary</h3>
          <div>
            <h4 className="text-base font-medium">{job.title}</h4>
            <div
              className="flex items-center gap-1 text-sm mt-1"
              style={mutedText}
            >
              <Building2 className="w-4 h-4" />
              {job.company}
            </div>
            <div className="flex items-center gap-1 text-sm" style={mutedText}>
              <MapPin className="w-4 h-4" />
              {job.location}
            </div>
          </div>
          <div className="text-sm" style={mutedText}>
            <p>
              <strong>Salary:</strong> {job.salary}
            </p>
            <p>
              <strong>Type:</strong> {job.type}
            </p>
            <p>
              <strong>Deadline:</strong>{" "}
              {new Date(job.deadline).toLocaleDateString()}
            </p>
          </div>
          <div
            className="border rounded-md p-3 text-sm"
            style={{
              background: theme.palette.background.default,
              color: theme.palette.text.secondary,
            }}
          >
            <p className="font-medium mb-1">Application Tips:</p>
            <ul className="list-disc ml-5 text-xs space-y-1">
              <li>Tailor your resume to match the job requirements</li>
              <li>Write a compelling cover letter</li>
              <li>Highlight relevant experience and skills</li>
              <li>Proofread before submitting</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApplyJob;
