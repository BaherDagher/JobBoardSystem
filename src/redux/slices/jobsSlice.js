// store/jobsSlice.js
import { mockJobs } from "@/Data/mockData";
import { createSlice } from "@reduxjs/toolkit";
import { createAsyncThunk } from "@reduxjs/toolkit";

const simulateApiCall = (data, delay = 800) =>
  new Promise((resolve) => setTimeout(() => resolve(data), delay));

export const fetchJobs = createAsyncThunk("jobs/fetchJobs", async () => {
  return await simulateApiCall(mockJobs);
});

export const createJob = createAsyncThunk("jobs/createJob", async (newJob) => {
  const job = { ...newJob, id: Date.now().toString() };
  return await simulateApiCall(job);
});

export const updateJob = createAsyncThunk(
  "jobs/updateJob",
  async ({ id, updates }) => {
    const existingJob = mockJobs.find((j) => j.id === id);
    const updatedJob = { ...existingJob, ...updates };
    return await simulateApiCall(updatedJob);
  }
);

export const deleteJob = createAsyncThunk("jobs/deleteJob", async (id) => {
  await simulateApiCall(null);
  return id;
});

const jobsSlice = createSlice({
  name: "jobs",
  initialState: {
    jobs: [],
    status: "idle",
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchJobs.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchJobs.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.jobs = action.payload;
      })
      .addCase(fetchJobs.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })

      // Create
      .addCase(createJob.fulfilled, (state, action) => {
        state.jobs.push(action.payload);
      })

      // Update
      .addCase(updateJob.fulfilled, (state, action) => {
        const index = state.jobs.findIndex(
          (job) => job.id === action.payload.id
        );
        if (index !== -1) {
          state.jobs[index] = action.payload;
        }
      })

      // Delete
      .addCase(deleteJob.fulfilled, (state, action) => {
        state.jobs = state.jobs.filter((job) => job.id !== action.payload);
      });
  },
});

export let jobsReducer = jobsSlice.reducer;
