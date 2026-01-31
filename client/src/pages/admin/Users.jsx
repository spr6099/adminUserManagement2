import { useEffect, useState } from "react";
import { changeStatus, deleteUser, getUsers } from "../../api/admin.api";

const UsersTable = () => {
    const [users, setUsers] = useState([])
    const [loading, setLoading] = useState(true)


    const handleApprove = async (id) => {
        const data = await changeStatus(id)
        fetchUsers()
    };

    const handleDelete = async (id) => {
        await deleteUser(id)
        fetchUsers()
    };


    const fetchUsers = async () => {
        try {
            const data = await getUsers()
            setLoading(false)
            setUsers(data.users)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        fetchUsers()
    }, [])




    return (
        <div className="p-6">
            <h2 className="text-2xl font-semibold mb-4">
                User Management
            </h2>

            <div className="overflow-x-auto bg-white rounded-lg shadow">
                {loading && <span>Loading...........</span>}
                <table className="min-w-full text-sm">
                    <thead className="bg-gray-100 text-gray-700">
                        <tr>
                            <th className="px-6 py-3 text-left">Name</th>
                            <th className="px-6 py-3 text-left">Email</th>
                            <th className="px-6 py-3 text-left">Role</th>
                            <th className="px-6 py-3 text-left">Status</th>
                            <th className="px-6 py-3 text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.length === 0 ? (
                            <tr>
                                <td
                                    colSpan="5"
                                    className="text-center py-6 text-gray-500"
                                >
                                    No users found
                                </td>
                            </tr>
                        ) : (
                            users.map((user) => (
                                <tr
                                    key={user._id}
                                    className="border-t hover:bg-gray-50"
                                >
                                    <td className="px-6 py-4">{user.name}</td>
                                    <td className="px-6 py-4">{user.email}</td>
                                    <td className="px-6 py-4 capitalize">
                                        {user.role}
                                    </td>
                                    <td className="px-6 py-4">
                                        <span
                                            className={`px-3 py-1 rounded-full text-xs font-medium ${user.approved
                                                ? "bg-green-100 text-green-700"
                                                : "bg-yellow-100 text-yellow-700"
                                                }`}
                                        >
                                            {user.approved ? "Approved" : "Pending"}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-center space-x-2">
                                        {!user.approved && (
                                            <button
                                                onClick={() => handleApprove(user._id)}
                                                className="px-3 py-1 text-sm bg-blue-600 text-white rounded hover:bg-blue-700"
                                            >
                                                Approve
                                            </button>
                                        )}
                                        <button
                                            onClick={() => handleDelete(user._id)}
                                            className="px-3 py-1 text-sm bg-red-600 text-white rounded hover:bg-red-700"
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default UsersTable;
