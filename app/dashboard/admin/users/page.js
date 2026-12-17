// app/dashboard/admin/users/page.js
"use client";
import { useState } from "react";
import toast from "react-hot-toast";
import api from "@/lib/api";
import useApiData from "@/lib/useApiData";
import { useSession } from "@/lib/auth-client";
import PageHeader from "@/components/dashboard/PageHeader";
import TableCard from "@/components/dashboard/TableCard";
import Loader from "@/components/common/Loader";
import SafeImage from "@/components/common/SafeImage";
import { formatDate } from "@/lib/format";

const ROLES = ["customer", "owner", "admin"];

export default function AdminUsersPage() {
  const { data: session } = useSession();
  const { data, loading, error } = useApiData("/admin/users");
  // Roles changed in this page. We show them right away without reloading the list.
  const [newRoles, setNewRoles] = useState({});

  const changeRole = async (user, role) => {
    try {
      await api.patch(`/admin/users/${user._id}/role`, { role });
      setNewRoles((r) => ({ ...r, [user._id]: role }));
      toast.success(`${user.name} is now ${role}`);
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not change the role");
    }
  };

  return (
    <>
      <PageHeader title="All Users" subtitle="Every registered user. Change roles from here." />

      {loading && <Loader full={false} />}
      {error && <p className="text-error">Could not load users.</p>}

      {data && (
        <TableCard>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Registration Date</th>
            </tr>
          </thead>
          <tbody>
            {data.map((user) => {
              const isMe = user.email === session?.user?.email;
              return (
                <tr key={user._id}>
                  <td>
                    <div className="flex items-center gap-3">
                      <SafeImage
                        src={user.image}
                        alt={user.name}
                        fallback="https://placehold.co/80x80?text=U"
                        className="h-10 w-10 rounded-full object-cover"
                      />
                      <span className="font-semibold">{user.name}</span>
                    </div>
                  </td>
                  <td>{user.email}</td>
                  <td>
                    {/* An admin cannot change their own role (the server blocks it too) */}
                    <select
                      className="select select-bordered select-sm capitalize"
                      value={newRoles[user._id] || user.role}
                      disabled={isMe}
                      onChange={(e) => changeRole(user, e.target.value)}
                    >
                      {ROLES.map((r) => (
                        <option key={r} value={r}>{r}</option>
                      ))}
                    </select>
                    {isMe && <span className="ml-2 text-xs opacity-60">(you)</span>}
                  </td>
                  <td>{formatDate(user.createdAt)}</td>
                </tr>
              );
            })}
          </tbody>
        </TableCard>
      )}
    </>
  );
}