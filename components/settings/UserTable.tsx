import { TeamMember } from "@/lib/types";
import { Badge, Button } from "@/components/ui";
import { formatDateTime } from "@/lib/mock-data";

interface UserTableProps {
  users: TeamMember[];
}

export function UserTable({ users }: UserTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-100">
            <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-4 py-3">
              Name
            </th>
            <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-4 py-3">
              Email
            </th>
            <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-4 py-3">
              Role
            </th>
            <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-4 py-3">
              Last Active
            </th>
            <th className="text-right text-xs font-medium text-gray-500 uppercase tracking-wider px-4 py-3">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {users.map((user) => (
            <tr key={user.id} className="hover:bg-gray-50">
              <td className="px-4 py-3">
                <p className="text-sm font-medium text-gray-900">{user.name}</p>
              </td>
              <td className="px-4 py-3">
                <p className="text-sm text-gray-600">{user.email}</p>
              </td>
              <td className="px-4 py-3">
                <Badge
                  variant={
                    user.role === "admin"
                      ? "default"
                      : user.role === "manager"
                      ? "warning"
                      : "info"
                  }
                  size="sm"
                >
                  {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                </Badge>
              </td>
              <td className="px-4 py-3">
                <p className="text-sm text-gray-600">
                  {formatDateTime(user.lastActive)}
                </p>
              </td>
              <td className="px-4 py-3 text-right">
                <Button variant="ghost" size="sm">
                  Edit
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
