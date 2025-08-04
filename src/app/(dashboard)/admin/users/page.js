"use client";

import { useEffect, useState } from "react";
import { fetchUsers } from "@/firebase/userServices";
import { useSelector } from "react-redux";
import { darkTheme, lightTheme } from "../../../../../theme";
import {
  Search,
  Mail,
  Phone,
  Calendar,
  Award,
  MapPin,
  Users,
} from "lucide-react";
import Loader from "@/components/Loader/Loader";

export default function UserOverview() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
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

  useEffect(() => {
    const loadUsers = async () => {
      try {
        const data = await fetchUsers();
        setUsers(data);
      } catch (err) {
        console.error("Failed to fetch users:", err);
      } finally {
        setLoading(false);
      }
    };
    loadUsers();
  }, []);

  const filteredUsers = users.filter(
    (u) =>
      u.name?.toLowerCase().includes(search.toLowerCase()) ||
      u.email?.toLowerCase().includes(search.toLowerCase())
  );

  const currentMonth = new Date().getMonth();
  const newThisMonth = users.filter(
    (u) => u.createdAt && new Date(u.createdAt).getMonth() === currentMonth
  ).length;

  const avgExperience = users.length
    ? Math.round(
        users.reduce(
          (sum, u) => sum + (parseInt(u.experience || "0") || 0),
          0
        ) / users.length
      )
    : 0;

  if (loading) return <Loader />;

  return (
    <div
      className="container mx-auto px-4 py-8 mt-12 max-w-10/12 w-full"
      style={{ background: theme.palette.background.default }}
    >
      <h1
        className="text-3xl font-bold mb-2"
        style={{ color: theme.palette.primary.main }}
      >
        User Overview
      </h1>
      <p className="mb-6" style={mutedText}>
        Manage registered job seekers
      </p>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="p-6 rounded" style={cardStyle}>
          <h2 className="text-lg font-semibold mb-2 flex items-center gap-2">
            <Users className="h-5 w-5" /> Total Users
          </h2>
          <p className="text-2xl font-bold">{users.length}</p>
        </div>
        <div className="p-6 rounded" style={cardStyle}>
          <h2 className="text-lg font-semibold mb-2 flex items-center gap-2">
            <Calendar className="h-5 w-5" /> New This Month
          </h2>
          <p className="text-2xl font-bold">{newThisMonth}</p>
        </div>
        <div className="p-6 rounded" style={cardStyle}>
          <h2 className="text-lg font-semibold mb-2 flex items-center gap-2">
            <Award className="h-5 w-5" /> Avg. Experience
          </h2>
          <p className="text-2xl font-bold">{avgExperience} yrs</p>
        </div>
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <Search className="absolute left-3 top-3 h-5 w-5" style={mutedText} />
        <input
          type="text"
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border rounded pl-10 pr-4 py-2 focus:outline-none"
          style={{
            background: theme.palette.background.paper,
            color: theme.palette.text.primary,
            borderColor: theme.palette.divider,
          }}
        />
      </div>

      {/* User list */}
      {filteredUsers.length === 0 ? (
        <div
          className="p-6 rounded text-center"
          style={{ ...cardStyle, ...mutedText }}
        >
          No users found.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredUsers.map((user) => (
            <div
              key={user.id}
              className="p-6 rounded flex flex-col gap-2"
              style={cardStyle}
            >
              <h3 className="text-lg font-semibold">{user.name}</h3>
              <p className="flex items-center gap-2" style={mutedText}>
                <Mail className="h-4 w-4" /> {user.email}
              </p>
              {user.phone && (
                <p className="flex items-center gap-2" style={mutedText}>
                  <Phone className="h-4 w-4" /> {user.phone}
                </p>
              )}
              {user.location && (
                <p className="flex items-center gap-2" style={mutedText}>
                  <MapPin className="h-4 w-4" /> {user.location}
                </p>
              )}
              {user.experience && (
                <p className="flex items-center gap-2" style={mutedText}>
                  <Award className="h-4 w-4" /> {user.experience} yrs experience
                </p>
              )}
              {user.createdAt && (
                <p className="flex items-center gap-2" style={mutedText}>
                  <Calendar className="h-4 w-4" />
                  Joined{" "}
                  {user.createdAt.seconds
                    ? new Date(
                        user.createdAt.seconds * 1000
                      ).toLocaleDateString()
                    : !isNaN(new Date(user.createdAt).getTime())
                    ? new Date(user.createdAt).toLocaleDateString()
                    : "Unknown"}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
