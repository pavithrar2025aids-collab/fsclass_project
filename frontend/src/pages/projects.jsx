
import React, { useEffect, useState } from "react";
import API from "../components/api";

const Projects = () => {
    const [projects, setProjects] = useState([]);
    const [teams, setTeams] = useState([]);
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");
    const [showForm, setShowForm] = useState(false);
    const [editId, setEditId] = useState(null);
    const [loading, setLoading] = useState(false);

    const emptyForm = {
        projectName: "",
        description: "",
        status: "Planning",
        startDate: "",
        dueDate: "",
        teamId: ""
    };

    const [formData, setFormData] = useState(emptyForm);

    // Get token and send it with requests
    const getAuthConfig = () => {
        const token = localStorage.getItem("token");

        return {
            headers: {
                Authorization: `Bearer ${token}`
            }
        };
    };

    // Fetch projects
    const fetchProjects = async () => {
        try {
            setLoading(true);

            const response = await API.get(
                "/api/projects",
                getAuthConfig()
            );

            setProjects(response.data.projects || []);

        } catch (error) {
            console.error("Fetch projects error:", error);
            alert(
                error.response?.data?.message ||
                "Unable to load projects"
            );
        } finally {
            setLoading(false);
        }
    };

    // Fetch existing teams
    const fetchTeams = async () => {
        try {
            const response = await API.get(
                "/api/teams",
                getAuthConfig()
            );

            setTeams(response.data.teams || []);

        } catch (error) {
            console.error("Fetch teams error:", error);
            alert(
                error.response?.data?.message ||
                "Unable to load teams"
            );
        }
    };

    useEffect(() => {
        fetchProjects();
        fetchTeams();
    }, []);

    // Handle form input
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Create or update project
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const data = {
                ...formData,
                startDate: formData.startDate || null,
                dueDate: formData.dueDate || null,
                teamId: formData.teamId || null
            };

            if (editId) {
                await API.put(
                    `/api/projects/${editId}`,
                    data,
                    getAuthConfig()
                );

                alert("Project updated successfully");
            } else {
                await API.post(
                    "/api/projects",
                    data,
                    getAuthConfig()
                );

                alert("Project created successfully");
            }

            setFormData(emptyForm);
            setEditId(null);
            setShowForm(false);

            fetchProjects();

        } catch (error) {
            console.error("Save project error:", error);

            alert(
                error.response?.data?.message ||
                "Unable to save project"
            );
        }
    };

    // Edit project
    const handleEdit = (project) => {
        setFormData({
            projectName: project.projectName || "",
            description: project.description || "",
            status: project.status || "Planning",
            startDate: project.startDate
                ? project.startDate.slice(0, 10)
                : "",
            dueDate: project.dueDate
                ? project.dueDate.slice(0, 10)
                : "",
            teamId: project.teamId?._id || project.teamId || ""
        });

        setEditId(project._id);
        setShowForm(true);
    };

    // Delete project
    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this project?")) {
            return;
        }

        try {
            await API.delete(
                `/api/projects/${id}`,
                getAuthConfig()
            );

            alert("Project deleted successfully");

            fetchProjects();

        } catch (error) {
            console.error("Delete project error:", error);

            alert(
                error.response?.data?.message ||
                "Unable to delete project"
            );
        }
    };

    // Progress based on project status
    const getProgress = (status) => {
        if (status === "Completed") return 100;
        if (status === "In Progress") return 60;
        return 15;
    };

    // Status colors
    const getStatusStyle = (status) => {
        if (status === "Completed") {
            return "bg-green-100 text-green-700";
        }

        if (status === "In Progress") {
            return "bg-blue-100 text-blue-700";
        }

        return "bg-orange-100 text-orange-700";
    };

    // Date formatting
    const formatDate = (date) => {
        if (!date) return "Not set";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    };

    // Search and status filter
    const filteredProjects = projects.filter((project) => {
        const matchesSearch = project.projectName
            ?.toLowerCase()
            .includes(search.toLowerCase());

        const matchesFilter =
            filter === "All" || project.status === filter;

        return matchesSearch && matchesFilter;
    });

    // Summary counts
    const planning = projects.filter(
        (p) => p.status === "Planning"
    ).length;

    const inProgress = projects.filter(
        (p) => p.status === "In Progress"
    ).length;

    const completed = projects.filter(
        (p) => p.status === "Completed"
    ).length;

    return (
        <div className="min-h-screen bg-[#f5f3f8] p-5 md:p-8">

            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">

                <div>
                    <h1 className="text-3xl font-bold text-[#281638] mt-2">
                        Project Management
                    </h1>

                    <p className="text-gray-500 mt-1">
                        Organize, monitor and manage your projects.
                    </p>
                </div>

                <button
                    onClick={() => {
                        setFormData(emptyForm);
                        setEditId(null);
                        setShowForm(true);
                    }}
                    className="bg-[#281638] text-white px-6 py-3 rounded-xl hover:bg-purple-900 transition font-semibold"
                >
                    + New Project
                </button>

            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">

                <div className="bg-white p-5 rounded-2xl border-l-4 border-purple-600 shadow-sm">
                    <p className="text-gray-500 text-sm">Total Projects</p>
                    <h2 className="text-3xl font-bold text-[#281638] mt-2">
                        {projects.length}
                    </h2>
                    <p className="text-xs text-gray-400 mt-2">
                        All projects
                    </p>
                </div>

                <div className="bg-white p-5 rounded-2xl border-l-4 border-orange-400 shadow-sm">
                    <p className="text-gray-500 text-sm">Planning</p>
                    <h2 className="text-3xl font-bold text-[#281638] mt-2">
                        {planning}
                    </h2>
                    <p className="text-xs text-gray-400 mt-2">
                        Yet to start
                    </p>
                </div>

                <div className="bg-white p-5 rounded-2xl border-l-4 border-blue-500 shadow-sm">
                    <p className="text-gray-500 text-sm">In Progress</p>
                    <h2 className="text-3xl font-bold text-[#281638] mt-2">
                        {inProgress}
                    </h2>
                    <p className="text-xs text-gray-400 mt-2">
                        Currently active
                    </p>
                </div>

                <div className="bg-white p-5 rounded-2xl border-l-4 border-green-500 shadow-sm">
                    <p className="text-gray-500 text-sm">Completed</p>
                    <h2 className="text-3xl font-bold text-[#281638] mt-2">
                        {completed}
                    </h2>
                    <p className="text-xs text-gray-400 mt-2">
                        Successfully finished
                    </p>
                </div>

            </div>

            {/* Add / Edit Form */}
            {showForm && (
                <div className="bg-white rounded-2xl shadow-md p-6 mb-8 border border-purple-100">

                    <div className="flex justify-between items-center mb-5">

                        <h2 className="text-xl font-bold text-[#281638]">
                            {editId ? "Edit Project" : "Create New Project"}
                        </h2>

                        <button
                            type="button"
                            onClick={() => {
                                setShowForm(false);
                                setEditId(null);
                                setFormData(emptyForm);
                            }}
                            className="text-gray-500 hover:text-red-500 text-xl"
                        >
                            ✕
                        </button>

                    </div>

                    <form onSubmit={handleSubmit}>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                            <div>
                                <label className="block text-sm font-medium mb-2">
                                    Project Name
                                </label>

                                <input
                                    type="text"
                                    name="projectName"
                                    value={formData.projectName}
                                    onChange={handleChange}
                                    placeholder="Enter project name"
                                    required
                                    className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-purple-400"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-2">
                                    Project Status
                                </label>

                                <select
                                    name="status"
                                    value={formData.status}
                                    onChange={handleChange}
                                    className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-purple-400"
                                >
                                    <option>Planning</option>
                                    <option>In Progress</option>
                                    <option>Completed</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-2">
                                    Start Date
                                </label>

                                <input
                                    type="date"
                                    name="startDate"
                                    value={formData.startDate}
                                    onChange={handleChange}
                                    className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-purple-400"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-2">
                                    Due Date
                                </label>

                                <input
                                    type="date"
                                    name="dueDate"
                                    value={formData.dueDate}
                                    onChange={handleChange}
                                    className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-purple-400"
                                />
                            </div>

                            {/* Assign Team */}
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium mb-2">
                                    Assign Team
                                </label>

                                <select
                                    name="teamId"
                                    value={formData.teamId}
                                    onChange={handleChange}
                                    className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-purple-400"
                                >
                                    <option value="">
                                        No Team Assigned
                                    </option>

                                    {teams.map((team) => (
                                        <option
                                            key={team._id}
                                            value={team._id}
                                        >
                                            {team.teamName} - {team.teamLeader}
                                        </option>
                                    ))}
                                </select>

                                {teams.length === 0 && (
                                    <p className="text-xs text-orange-600 mt-2">
                                        No teams available. Create a team first.
                                    </p>
                                )}
                            </div>

                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium mb-2">
                                    Description
                                </label>

                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    placeholder="Describe your project..."
                                    rows="3"
                                    className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-purple-400"
                                />
                            </div>

                        </div>

                        <div className="flex justify-end gap-3 mt-6">

                            <button
                                type="button"
                                onClick={() => {
                                    setShowForm(false);
                                    setEditId(null);
                                    setFormData(emptyForm);
                                }}
                                className="px-5 py-2 rounded-lg border"
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                className="bg-[#281638] text-white px-6 py-2 rounded-lg hover:bg-purple-900"
                            >
                                {editId ? "Update Project" : "Create Project"}
                            </button>

                        </div>

                    </form>
                </div>
            )}

            {/* Search and Filter */}
            <div className="bg-white rounded-2xl p-5 shadow-sm mb-5">

                <div className="flex flex-col lg:flex-row gap-4 justify-between">

                    <input
                        type="text"
                        placeholder="Search projects..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="border rounded-lg px-4 py-3 w-full lg:max-w-sm outline-none focus:ring-2 focus:ring-purple-300"
                    />

                    <div className="flex flex-wrap gap-2">

                        {["All", "Planning", "In Progress", "Completed"].map(
                            (item) => (
                                <button
                                    key={item}
                                    type="button"
                                    onClick={() => setFilter(item)}
                                    className={`px-4 py-2 rounded-lg text-sm font-medium ${
                                        filter === item
                                            ? "bg-[#281638] text-white"
                                            : "bg-gray-100 text-gray-600 hover:bg-purple-100"
                                    }`}
                                >
                                    {item}
                                </button>
                            )
                        )}

                    </div>
                </div>
            </div>

            {/* Project Table */}
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">

                <div className="p-5 border-b">
                    <h2 className="text-lg font-bold text-[#281638]">
                        Project Overview
                    </h2>

                    <p className="text-sm text-gray-500 mt-1">
                        Track the progress of each project.
                    </p>
                </div>

                {loading ? (
                    <p className="text-center py-12 text-gray-500">
                        Loading projects...
                    </p>
                ) : filteredProjects.length === 0 ? (
                    <div className="text-center py-14">
                        <div className="text-4xl mb-3">📁</div>

                        <h3 className="font-semibold text-gray-700">
                            No projects found
                        </h3>

                        <p className="text-sm text-gray-400 mt-1">
                            Create a project or change your search.
                        </p>
                    </div>
                ) : (

                    <div className="overflow-x-auto">

                        <table className="w-full text-left min-w-[1000px]">

                            <thead className="bg-[#f8f6fa] text-gray-500 text-sm">
                                <tr>
                                    <th className="p-4">PROJECT</th>
                                    <th className="p-4">ASSIGNED TEAM</th>
                                    <th className="p-4">PROGRESS</th>
                                    <th className="p-4">STATUS</th>
                                    <th className="p-4">START DATE</th>
                                    <th className="p-4">DUE DATE</th>
                                    <th className="p-4">ACTIONS</th>
                                </tr>
                            </thead>

                            <tbody>

                                {filteredProjects.map((project) => (

                                    <tr
                                        key={project._id}
                                        className="border-t hover:bg-purple-50/40 transition"
                                    >

                                        <td className="p-4">
                                            <p className="font-semibold text-[#281638]">
                                                {project.projectName}
                                            </p>

                                            <p className="text-xs text-gray-400 mt-1 max-w-[220px] truncate">
                                                {project.description || "No description"}
                                            </p>
                                        </td>

                                        <td className="p-4">
                                            {project.teamId?.teamName ? (
                                                <div>
                                                    <p className="font-medium text-[#281638]">
                                                        {project.teamId.teamName}
                                                    </p>

                                                    <p className="text-xs text-gray-400 mt-1">
                                                        {project.teamId.teamLeader}
                                                    </p>
                                                </div>
                                            ) : (
                                                <span className="text-sm text-gray-400">
                                                    Not assigned
                                                </span>
                                            )}
                                        </td>

                                        <td className="p-4">
                                            <div className="flex items-center gap-3">

                                                <div className="w-28 bg-gray-200 rounded-full h-2">
                                                    <div
                                                        className="bg-purple-600 h-2 rounded-full"
                                                        style={{
                                                            width: `${getProgress(project.status)}%`
                                                        }}
                                                    />
                                                </div>

                                                <span className="text-xs text-gray-500">
                                                    {getProgress(project.status)}%
                                                </span>

                                            </div>
                                        </td>

                                        <td className="p-4">
                                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusStyle(project.status)}`}>
                                                {project.status}
                                            </span>
                                        </td>

                                        <td className="p-4 text-sm text-gray-600">
                                            {formatDate(project.startDate)}
                                        </td>

                                        <td className="p-4 text-sm text-gray-600">
                                            {formatDate(project.dueDate)}
                                        </td>

                                        <td className="p-4">
                                            <div className="flex gap-3">

                                                <button
                                                    onClick={() => handleEdit(project)}
                                                    className="text-blue-600 hover:text-blue-800 font-medium text-sm"
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    onClick={() => handleDelete(project._id)}
                                                    className="text-red-500 hover:text-red-700 font-medium text-sm"
                                                >
                                                    Delete
                                                </button>

                                            </div>
                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>
                    </div>
                )}

            </div>

            <p className="text-center text-xs text-gray-400 mt-5">
                Showing {filteredProjects.length} of {projects.length} projects
            </p>

        </div>
    );
};

export default Projects;
