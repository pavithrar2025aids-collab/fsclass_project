
import React, { useEffect, useState } from "react";
import API from "../components/api";

const emptyForm = {
    teamName: "",
    description: "",
    projectName: "",
    teamLeader: "",
    teamLeaderEmail: "",
    members: [{ name: "", email: "" }]
};

function Team() {
    const [teams, setTeams] = useState([]);
    const [form, setForm] = useState(emptyForm);
    const [editingId, setEditingId] = useState(null);
    const [search, setSearch] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [loading, setLoading] = useState(false);

    const token = localStorage.getItem("token");

    const config = {
        headers: {
            Authorization: `Bearer ${token}`
        }
    };

    // Get all teams
    const fetchTeams = async () => {
        try {
            const response = await API.get("/api/teams", config);
            setTeams(response.data.teams || []);
        } catch (error) {
            console.log("Get teams error:", error);
        }
    };

    useEffect(() => {
        fetchTeams();
    }, []);

    // Handle normal input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    // Handle member input changes
    const handleMemberChange = (index, e) => {
        const { name, value } = e.target;

        const updatedMembers = [...form.members];
        updatedMembers[index][name] = value;

        setForm((prev) => ({
            ...prev,
            members: updatedMembers
        }));
    };

    // Add member
    const addMember = () => {
        setForm((prev) => ({
            ...prev,
            members: [...prev.members, { name: "", email: "" }]
        }));
    };

    // Remove member
    const removeMember = (index) => {
        const updatedMembers = form.members.filter(
            (_, i) => i !== index
        );

        setForm((prev) => ({
            ...prev,
            members: updatedMembers
        }));
    };

    // Create or Update team
    const handleSubmit = async (e) => {
        e.preventDefault();

        const cleanedMembers = form.members.filter(
            (member) => member.name.trim() && member.email.trim()
        );

        if (
            !form.teamName.trim() ||
            !form.projectName.trim() ||
            !form.teamLeader.trim() ||
            !form.teamLeaderEmail.trim() ||
            cleanedMembers.length === 0
        ) {
            alert("Please fill all required fields");
            return;
        }

        const teamData = {
            ...form,
            members: cleanedMembers
        };

        try {
            setLoading(true);

            if (editingId) {
                await API.put(
                    `/api/teams/${editingId}`,
                    teamData,
                    config
                );
                alert("Team updated successfully");
            } else {
                await API.post(
                    "/api/teams",
                    teamData,
                    config
                );
                alert("Team created successfully");
            }

            setForm(emptyForm);
            setEditingId(null);
            setShowForm(false);
            fetchTeams();

        } catch (error) {
            console.log("Save team error:", error);
            alert(error.response?.data?.message || "Failed to save team");
        } finally {
            setLoading(false);
        }
    };

    // Edit team
    const handleEdit = (team) => {
        setForm({
            teamName: team.teamName || "",
            description: team.description || "",
            projectName: team.projectName || "",
            teamLeader: team.teamLeader || "",
            teamLeaderEmail: team.teamLeaderEmail || "",
            members: team.members?.length
                ? team.members.map((member) => ({
                    name: member.name || "",
                    email: member.email || ""
                }))
                : [{ name: "", email: "" }]
        });

        setEditingId(team._id);
        setShowForm(true);
    };

    // Delete team
    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this team?")) {
            return;
        }

        try {
            await API.delete(`/api/teams/${id}`, config);
            alert("Team deleted successfully");
            fetchTeams();
        } catch (error) {
            console.log("Delete team error:", error);
            alert(error.response?.data?.message || "Failed to delete team");
        }
    };

    // Cancel form
    const handleCancel = () => {
        setForm(emptyForm);
        setEditingId(null);
        setShowForm(false);
    };

    // Search teams
    const filteredTeams = teams.filter((team) =>
        `${team.teamName} ${team.projectName} ${team.teamLeader}`
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-gray-100 p-6">

            <div className="mx-auto max-w-6xl">

                <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-800">
                            Teams
                        </h1>
                        <p className="mt-1 text-gray-500">
                            Create and manage your project teams
                        </p>
                    </div>

                    <button
                        onClick={() => {
                            setForm(emptyForm);
                            setEditingId(null);
                            setShowForm(true);
                        }}
                        className="rounded-lg bg-purple-600 px-5 py-3 text-white hover:bg-purple-700"
                    >
                        + Create Team
                    </button>
                </div>

                <input
                    type="text"
                    placeholder="Search teams..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="mb-6 w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-purple-500"
                />

                {showForm && (
                    <form
                        onSubmit={handleSubmit}
                        className="mb-8 rounded-xl bg-white p-6 shadow"
                    >
                        <h2 className="mb-5 text-xl font-semibold text-gray-800">
                            {editingId ? "Edit Team" : "Create Team"}
                        </h2>

                        <div className="grid gap-4 md:grid-cols-2">

                            <input
                                name="teamName"
                                value={form.teamName}
                                onChange={handleChange}
                                placeholder="Team Name *"
                                required
                                className="rounded-lg border p-3"
                            />

                            <input
                                name="projectName"
                                value={form.projectName}
                                onChange={handleChange}
                                placeholder="Project Name *"
                                required
                                className="rounded-lg border p-3"
                            />

                            <input
                                name="teamLeader"
                                value={form.teamLeader}
                                onChange={handleChange}
                                placeholder="Team Leader Name *"
                                required
                                className="rounded-lg border p-3"
                            />

                            <input
                                name="teamLeaderEmail"
                                type="email"
                                value={form.teamLeaderEmail}
                                onChange={handleChange}
                                placeholder="Team Leader Email *"
                                required
                                className="rounded-lg border p-3"
                            />

                            <textarea
                                name="description"
                                value={form.description}
                                onChange={handleChange}
                                placeholder="Team Description"
                                className="rounded-lg border p-3 md:col-span-2"
                            />

                        </div>

                        <div className="mt-6">
                            <h3 className="mb-3 font-semibold text-gray-800">
                                Team Members
                            </h3>

                            {form.members.map((member, index) => (
                                <div
                                    key={index}
                                    className="mb-3 grid gap-3 md:grid-cols-2"
                                >
                                    <input
                                        name="name"
                                        value={member.name}
                                        onChange={(e) =>
                                            handleMemberChange(index, e)
                                        }
                                        placeholder="Member Name"
                                        className="rounded-lg border p-3"
                                    />

                                    <div className="flex gap-2">
                                        <input
                                            name="email"
                                            type="email"
                                            value={member.email}
                                            onChange={(e) =>
                                                handleMemberChange(index, e)
                                            }
                                            placeholder="Member Email"
                                            className="min-w-0 flex-1 rounded-lg border p-3"
                                        />

                                        {form.members.length > 1 && (
                                            <button
                                                type="button"
                                                onClick={() => removeMember(index)}
                                                className="rounded-lg bg-red-100 px-3 text-red-600"
                                            >
                                                Remove
                                            </button>
                                        )}
                                    </div>
                                </div>
                            ))}

                            <button
                                type="button"
                                onClick={addMember}
                                className="rounded-lg bg-gray-200 px-4 py-2 text-gray-700"
                            >
                                + Add Member
                            </button>
                        </div>

                        <div className="mt-6 flex gap-3">
                            <button
                                type="submit"
                                disabled={loading}
                                className="rounded-lg bg-purple-600 px-6 py-3 text-white hover:bg-purple-700 disabled:opacity-50"
                            >
                                {loading
                                    ? "Saving..."
                                    : editingId
                                        ? "Update Team"
                                        : "Create Team"}
                            </button>

                            <button
                                type="button"
                                onClick={handleCancel}
                                className="rounded-lg bg-gray-200 px-6 py-3 text-gray-700"
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                )}

                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

                    {filteredTeams.map((team) => (
                        <div
                            key={team._id}
                            className="rounded-xl bg-white p-5 shadow"
                        >
                            <h2 className="text-xl font-bold text-gray-800">
                                {team.teamName}
                            </h2>

                            <p className="mt-2 text-sm text-gray-500">
                                Project: {team.projectName}
                            </p>

                            <p className="mt-3 font-medium text-gray-700">
                                Team Leader: {team.teamLeader}
                            </p>

                            <p className="text-sm text-gray-500">
                                {team.teamLeaderEmail}
                            </p>

                            {team.description && (
                                <p className="mt-2 text-sm text-gray-600">
                                    {team.description}
                                </p>
                            )}

                            <div className="mt-4">
                                <h3 className="font-semibold text-gray-700">
                                    Members ({team.members?.length || 0})
                                </h3>

                                {team.members?.map((member, index) => (
                                    <div
                                        key={index}
                                        className="mt-2 text-sm text-gray-600"
                                    >
                                        <p>{member.name}</p>
                                        <p className="text-gray-400">
                                            {member.email}
                                        </p>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-5 flex gap-3">
                                <button
                                    onClick={() => handleEdit(team)}
                                    className="rounded-lg bg-blue-100 px-4 py-2 text-blue-700"
                                >
                                    Edit
                                </button>

                                <button
                                    onClick={() => handleDelete(team._id)}
                                    className="rounded-lg bg-red-100 px-4 py-2 text-red-700"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}

                </div>

                {filteredTeams.length === 0 && (
                    <p className="mt-8 text-center text-gray-500">
                        No teams found.
                    </p>
                )}

            </div>
        </div>
    );
}

export default Team;