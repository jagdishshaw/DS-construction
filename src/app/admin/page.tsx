"use client";
import { useEffect, useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  AlertTriangle,
  LogOut,
  Search,
  Users,
  FolderKanban,
  Mail,
  PlusCircle,
  Upload,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  getSupabaseClient,
  isSupabaseConfigured,
  LEAD_STATUSES,
  PROJECT_STAGES,
} from "@/lib/supabase";

interface EnquiryRow {
  id: string;
  full_name: string;
  phone: string;
  email: string | null;
  service: string;
  location: string | null;
  status: string;
  created_at: string;
}

interface ProjectRow {
  id: string;
  name: string;
  category: string;
  status: string;
  progress: number;
}

interface TestimonialRow {
  id: string;
  customer_name: string;
  rating: number;
  review_text: string;
  published: boolean;
}

export default function AdminDashboardPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [authorized, setAuthorized] = useState(false);
  const [enquiries, setEnquiries] = useState<EnquiryRow[]>([]);
  const [projects, setProjects] = useState<ProjectRow[]>([]);
  const [search, setSearch] = useState("");
  const [serviceFilter, setServiceFilter] = useState("All");
  const [newProjectName, setNewProjectName] = useState("");
  const [newProjectCategory, setNewProjectCategory] = useState("Civil Work");
  const [newProjectLocation, setNewProjectLocation] = useState("");
  const [creatingProject, setCreatingProject] = useState(false);
  const [uploadProjectId, setUploadProjectId] = useState("");
  const [updateTitle, setUpdateTitle] = useState("");
  const [updateNotes, setUpdateNotes] = useState("");
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [uploadingUpdate, setUploadingUpdate] = useState(false);
  const [adminMessage, setAdminMessage] = useState("");
  const [testimonials, setTestimonials] = useState<TestimonialRow[]>([]);
  const [revName, setRevName] = useState("");
  const [revRating, setRevRating] = useState(5);
  const [revText, setRevText] = useState("");

  useEffect(() => {
    const init = async () => {
      const supabase = getSupabaseClient();
      if (!supabase) {
        setLoading(false);
        return;
      }

      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) {
        router.replace("/portal/login");
        return;
      }

      const { data: profile } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .single();

      if (profile?.role !== "admin" && profile?.role !== "project_manager") {
        setAuthorized(false);
        setLoading(false);
        return;
      }

      setAuthorized(true);
      const [enqRes, projRes, testRes] = await Promise.all([
        supabase
          .from("enquiries")
          .select("*")
          .order("created_at", { ascending: false }),
        supabase
          .from("projects")
          .select("id, name, category, status, progress")
          .order("created_at", { ascending: false }),
        supabase
          .from("testimonials")
          .select("id, customer_name, rating, review_text, published")
          .order("created_at", { ascending: false }),
      ]);

      setEnquiries(enqRes.data || []);
      setProjects(projRes.data || []);
      setTestimonials(testRes.data || []);
      setLoading(false);
    };

    init();
  }, [router]);

  const updateLeadStatus = async (id: string, status: string) => {
    const supabase = getSupabaseClient();
    if (!supabase) return;
    const { error } = await supabase
      .from("enquiries")
      .update({ status })
      .eq("id", id);
    if (!error) {
      setEnquiries((prev) =>
        prev.map((e) => (e.id === id ? { ...e, status } : e))
      );
    }
  };

  const updateProjectStatus = async (
    id: string,
    status: string,
    progress: number
  ) => {
    const supabase = getSupabaseClient();
    if (!supabase) return;
    const { error } = await supabase
      .from("projects")
      .update({ status, progress })
      .eq("id", id);
    if (!error) {
      setProjects((prev) =>
        prev.map((p) => (p.id === id ? { ...p, status, progress } : p))
      );
    }
  };

  const handleSignOut = async () => {
    const supabase = getSupabaseClient();
    if (supabase) await supabase.auth.signOut();
    router.push("/portal/login");
  };

  const handleCreateProject = async (e: FormEvent) => {
    e.preventDefault();
    const supabase = getSupabaseClient();
    if (!supabase || !newProjectName.trim()) return;

    setCreatingProject(true);
    setAdminMessage("");
    const { data, error } = await supabase
      .from("projects")
      .insert({
        name: newProjectName.trim(),
        category: newProjectCategory,
        location: newProjectLocation.trim() || null,
        status: "Initial Discussion",
        progress: 0,
      })
      .select("id, name, category, status, progress")
      .single();
    setCreatingProject(false);

    if (!error && data) {
      setProjects((prev) => [data, ...prev]);
      setNewProjectName("");
      setNewProjectLocation("");
      setAdminMessage("Project created successfully.");
    } else {
      setAdminMessage(error?.message || "Failed to create project.");
    }
  };

  const handleUploadProjectUpdate = async (e: FormEvent) => {
    e.preventDefault();
    const supabase = getSupabaseClient();
    if (!supabase || !uploadProjectId || !updateTitle.trim() || !updateNotes.trim()) {
      return;
    }

    setUploadingUpdate(true);
    setAdminMessage("");
    let photoUrl: string | null = null;

    if (photoFile) {
      const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
      if (!allowedTypes.includes(photoFile.type)) {
        setUploadingUpdate(false);
        setAdminMessage("Only JPG, PNG, or WebP images are allowed.");
        return;
      }

      const filePath = `${uploadProjectId}/${Date.now()}-${photoFile.name.replace(/\s+/g, "-")}`;
      const { error: uploadErr } = await supabase.storage
        .from("project-photos")
        .upload(filePath, photoFile);

      if (uploadErr) {
        setUploadingUpdate(false);
        setAdminMessage(
          `Photo upload failed: ${uploadErr.message}. Ensure the 'project-photos' storage bucket exists.`
        );
        return;
      }

      const { data: urlData } = supabase.storage
        .from("project-photos")
        .getPublicUrl(filePath);
      photoUrl = urlData.publicUrl;
    }

    const {
      data: { user },
    } = await supabase.auth.getUser();

    const { error } = await supabase.from("project_updates").insert({
      project_id: uploadProjectId,
      author_id: user?.id || null,
      title: updateTitle.trim(),
      notes: updateNotes.trim(),
      photo_url: photoUrl,
    });

    setUploadingUpdate(false);
    if (!error) {
      setUpdateTitle("");
      setUpdateNotes("");
      setPhotoFile(null);
      setAdminMessage("Project update & photo saved successfully.");
    } else {
      setAdminMessage(error.message);
    }
  };

  const handleAddTestimonial = async (e: FormEvent) => {
    e.preventDefault();
    const supabase = getSupabaseClient();
    if (!supabase || !revName.trim() || !revText.trim()) return;

    const { data, error } = await supabase
      .from("testimonials")
      .insert({
        customer_name: revName.trim(),
        rating: revRating,
        review_text: revText.trim(),
        published: true,
      })
      .select("id, customer_name, rating, review_text, published")
      .single();

    if (!error && data) {
      setTestimonials((prev) => [data, ...prev]);
      setRevName("");
      setRevText("");
      setAdminMessage("Testimonial added.");
    } else {
      setAdminMessage(error?.message || "Failed to add testimonial.");
    }
  };

  const handleDeleteTestimonial = async (id: string) => {
    const supabase = getSupabaseClient();
    if (!supabase) return;
    const { error } = await supabase.from("testimonials").delete().eq("id", id);
    if (!error) {
      setTestimonials((prev) => prev.filter((t) => t.id !== id));
    }
  };

  const filteredEnquiries = enquiries.filter((e) => {
    const matchesService =
      serviceFilter === "All" || e.service === serviceFilter;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      e.full_name.toLowerCase().includes(q) ||
      e.phone.includes(q) ||
      (e.location || "").toLowerCase().includes(q);
    return matchesService && matchesSearch;
  });

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-20 pb-16 bg-light-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {!isSupabaseConfigured ? (
            <div className="max-w-2xl mx-auto bg-white rounded-2xl p-8 border border-navy/10 shadow-sm mt-8 space-y-4">
              <div className="flex items-center gap-3 text-amber-700 font-bold text-lg">
                <AlertTriangle size={22} className="text-amber-600" />
                Admin Dashboard Requires Supabase Configuration
              </div>
              <p className="text-sm text-muted leading-relaxed">
                Configure <code>NEXT_PUBLIC_SUPABASE_URL</code> and{" "}
                <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> in{" "}
                <code>.env.local</code> and apply <code>supabase/schema.sql</code>{" "}
                to manage enquiries, projects, clients, and documents.
              </p>
              <Link
                href="/"
                className="inline-block bg-navy text-white px-5 py-2.5 rounded-xl text-sm font-semibold"
              >
                Return Home
              </Link>
            </div>
          ) : loading ? (
            <div className="py-20 text-center text-muted text-sm">
              Loading admin dashboard...
            </div>
          ) : !authorized ? (
            <div className="max-w-lg mx-auto bg-white rounded-2xl p-8 border border-navy/10 text-center mt-8">
              <h1 className="text-xl font-bold text-navy mb-2">
                Admin Access Required
              </h1>
              <p className="text-sm text-muted mb-5">
                Your account does not have Admin or Project Manager permissions.
              </p>
              <Link
                href="/portal"
                className="bg-navy text-white px-5 py-2.5 rounded-xl text-sm font-semibold"
              >
                Go to Client Portal
              </Link>
            </div>
          ) : (
            <div className="space-y-8">
              {/* Top Bar */}
              <div className="bg-white rounded-2xl p-6 border border-navy/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold text-orange uppercase tracking-wider">
                    Management Console
                  </span>
                  <h1 className="text-2xl font-bold text-navy mt-1">
                    D.S. Construction Admin Dashboard
                  </h1>
                </div>
                <div className="flex items-center gap-3">
                  <Link
                    href="/portal"
                    className="text-xs font-semibold text-navy hover:text-orange px-3 py-2 rounded-lg border border-navy/15"
                  >
                    Client View
                  </Link>
                  <button
                    onClick={handleSignOut}
                    className="inline-flex items-center gap-1.5 bg-navy text-white px-4 py-2 rounded-xl text-xs font-semibold"
                  >
                    <LogOut size={14} /> Sign Out
                  </button>
                </div>
              </div>

              {/* Summary Cards */}
              <div className="grid sm:grid-cols-3 gap-4">
                <div className="bg-white rounded-2xl p-5 border border-navy/10 flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-orange/10 flex items-center justify-center">
                    <Mail size={20} className="text-orange" />
                  </div>
                  <div>
                    <p className="text-xs text-muted">Total Enquiries</p>
                    <p className="text-2xl font-bold text-navy">
                      {enquiries.length}
                    </p>
                  </div>
                </div>
                <div className="bg-white rounded-2xl p-5 border border-navy/10 flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-orange/10 flex items-center justify-center">
                    <FolderKanban size={20} className="text-orange" />
                  </div>
                  <div>
                    <p className="text-xs text-muted">Active Projects</p>
                    <p className="text-2xl font-bold text-navy">
                      {projects.length}
                    </p>
                  </div>
                </div>
                <div className="bg-white rounded-2xl p-5 border border-navy/10 flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-orange/10 flex items-center justify-center">
                    <Users size={20} className="text-orange" />
                  </div>
                  <div>
                    <p className="text-xs text-muted">New Leads</p>
                    <p className="text-2xl font-bold text-navy">
                      {enquiries.filter((e) => e.status === "New").length}
                    </p>
                  </div>
                </div>
              </div>

              {/* Enquiries Management */}
              <div className="bg-white rounded-2xl p-6 border border-navy/10 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <h2 className="text-lg font-bold text-navy">
                    Enquiry & Lead Management
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    <div className="relative">
                      <Search
                        size={15}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                      />
                      <input
                        type="search"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search name, phone..."
                        className="pl-9 pr-3 py-2 rounded-xl border border-navy/15 text-xs outline-none focus:border-orange"
                      />
                    </div>
                    <select
                      value={serviceFilter}
                      onChange={(e) => setServiceFilter(e.target.value)}
                      className="px-3 py-2 rounded-xl border border-navy/15 text-xs bg-white outline-none"
                    >
                      <option value="All">All Services</option>
                      <option value="Civil Construction">Civil Construction</option>
                      <option value="Mechanical Work">Mechanical Work</option>
                      <option value="Decoration Work">Decoration Work</option>
                    </select>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-navy/10 text-muted">
                        <th className="py-3 pr-4">Name</th>
                        <th className="py-3 pr-4">Phone</th>
                        <th className="py-3 pr-4">Service</th>
                        <th className="py-3 pr-4">Location</th>
                        <th className="py-3">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredEnquiries.length === 0 ? (
                        <tr>
                          <td colSpan={5} className="py-6 text-center text-muted">
                            No enquiries found.
                          </td>
                        </tr>
                      ) : (
                        filteredEnquiries.map((enq) => (
                          <tr
                            key={enq.id}
                            className="border-b border-navy/5 last:border-0"
                          >
                            <td className="py-3 pr-4 font-semibold text-navy">
                              {enq.full_name}
                            </td>
                            <td className="py-3 pr-4">{enq.phone}</td>
                            <td className="py-3 pr-4">{enq.service}</td>
                            <td className="py-3 pr-4">{enq.location || "—"}</td>
                            <td className="py-3">
                              <select
                                value={enq.status}
                                onChange={(e) =>
                                  updateLeadStatus(enq.id, e.target.value)
                                }
                                className="px-2.5 py-1.5 rounded-lg border border-navy/15 bg-light-bg text-navy font-medium"
                              >
                                {LEAD_STATUSES.map((st) => (
                                  <option key={st} value={st}>
                                    {st}
                                  </option>
                                ))}
                              </select>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Projects Management */}
              <div className="bg-white rounded-2xl p-6 border border-navy/10 space-y-6">
                <h2 className="text-lg font-bold text-navy">
                  Project Stage Management
                </h2>
                {adminMessage && (
                  <div className="text-xs bg-light-bg border border-navy/10 text-navy rounded-xl px-4 py-2.5">
                    {adminMessage}
                  </div>
                )}

                {/* Create New Project */}
                <form
                  onSubmit={handleCreateProject}
                  className="grid sm:grid-cols-4 gap-3 bg-light-bg p-4 rounded-xl border border-navy/5"
                >
                  <input
                    type="text"
                    required
                    value={newProjectName}
                    onChange={(e) => setNewProjectName(e.target.value)}
                    placeholder="New project name"
                    className="px-3 py-2 rounded-lg border border-navy/15 bg-white text-xs outline-none"
                  />
                  <select
                    value={newProjectCategory}
                    onChange={(e) => setNewProjectCategory(e.target.value)}
                    className="px-3 py-2 rounded-lg border border-navy/15 bg-white text-xs outline-none"
                  >
                    <option value="Civil Work">Civil Work</option>
                    <option value="Mechanical Work">Mechanical Work</option>
                    <option value="Decoration Work">Decoration Work</option>
                  </select>
                  <input
                    type="text"
                    value={newProjectLocation}
                    onChange={(e) => setNewProjectLocation(e.target.value)}
                    placeholder="Location (e.g. Jamshedpur)"
                    className="px-3 py-2 rounded-lg border border-navy/15 bg-white text-xs outline-none"
                  />
                  <button
                    type="submit"
                    disabled={creatingProject}
                    className="bg-orange hover:bg-orange-dark text-white px-4 py-2 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5"
                  >
                    <PlusCircle size={14} />
                    {creatingProject ? "Creating..." : "Add Project"}
                  </button>
                </form>

                {/* Upload Progress Photo & Update */}
                <form
                  onSubmit={handleUploadProjectUpdate}
                  className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3 bg-light-bg p-4 rounded-xl border border-navy/5"
                >
                  <select
                    required
                    value={uploadProjectId}
                    onChange={(e) => setUploadProjectId(e.target.value)}
                    className="px-3 py-2 rounded-lg border border-navy/15 bg-white text-xs outline-none"
                  >
                    <option value="">Select project for update</option>
                    {projects.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    required
                    value={updateTitle}
                    onChange={(e) => setUpdateTitle(e.target.value)}
                    placeholder="Update title"
                    className="px-3 py-2 rounded-lg border border-navy/15 bg-white text-xs outline-none"
                  />
                  <input
                    type="text"
                    required
                    value={updateNotes}
                    onChange={(e) => setUpdateNotes(e.target.value)}
                    placeholder="Progress notes"
                    className="px-3 py-2 rounded-lg border border-navy/15 bg-white text-xs outline-none"
                  />
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={(e) => setPhotoFile(e.target.files?.[0] || null)}
                    className="text-xs text-muted file:mr-2 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-navy file:text-white file:text-xs"
                  />
                  <button
                    type="submit"
                    disabled={uploadingUpdate}
                    className="bg-navy hover:bg-navy-light text-white px-4 py-2 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5"
                  >
                    <Upload size={14} />
                    {uploadingUpdate ? "Uploading..." : "Post Update & Photo"}
                  </button>
                </form>

                <div className="space-y-3">
                  {projects.length === 0 ? (
                    <p className="text-xs text-muted">No projects found.</p>
                  ) : (
                    projects.map((proj) => (
                      <div
                        key={proj.id}
                        className="p-4 rounded-xl bg-light-bg border border-navy/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div>
                          <p className="font-semibold text-navy text-sm">
                            {proj.name}
                          </p>
                          <p className="text-xs text-muted">{proj.category}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <select
                            value={proj.status}
                            onChange={(e) =>
                              updateProjectStatus(
                                proj.id,
                                e.target.value,
                                proj.progress
                              )
                            }
                            className="px-3 py-1.5 rounded-lg border border-navy/15 bg-white text-xs text-navy"
                          >
                            {PROJECT_STAGES.map((stage) => (
                              <option key={stage} value={stage}>
                                {stage}
                              </option>
                            ))}
                          </select>
                          <input
                            type="number"
                            min={0}
                            max={100}
                            value={proj.progress}
                            onChange={(e) =>
                              updateProjectStatus(
                                proj.id,
                                proj.status,
                                Math.min(
                                  100,
                                  Math.max(0, Number(e.target.value) || 0)
                                )
                              )
                            }
                            className="w-16 px-2 py-1.5 rounded-lg border border-navy/15 bg-white text-xs text-navy text-center"
                            aria-label="Progress percentage"
                          />
                          <span className="text-xs text-muted">%</span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Testimonials Management */}
              <div className="bg-white rounded-2xl p-6 border border-navy/10 space-y-4">
                <h2 className="text-lg font-bold text-navy">
                  Manage Customer Testimonials
                </h2>
                <form
                  onSubmit={handleAddTestimonial}
                  className="grid sm:grid-cols-4 gap-3 bg-light-bg p-4 rounded-xl border border-navy/5"
                >
                  <input
                    type="text"
                    required
                    value={revName}
                    onChange={(e) => setRevName(e.target.value)}
                    placeholder="Customer name"
                    className="px-3 py-2 rounded-lg border border-navy/15 bg-white text-xs outline-none"
                  />
                  <select
                    value={revRating}
                    onChange={(e) => setRevRating(Number(e.target.value))}
                    className="px-3 py-2 rounded-lg border border-navy/15 bg-white text-xs outline-none"
                  >
                    {[5, 4, 3, 2, 1].map((r) => (
                      <option key={r} value={r}>
                        {r} Stars
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    required
                    value={revText}
                    onChange={(e) => setRevText(e.target.value)}
                    placeholder="Verified customer review"
                    className="px-3 py-2 rounded-lg border border-navy/15 bg-white text-xs outline-none"
                  />
                  <button
                    type="submit"
                    className="bg-orange hover:bg-orange-dark text-white px-4 py-2 rounded-lg text-xs font-semibold"
                  >
                    Add Testimonial
                  </button>
                </form>

                {testimonials.length === 0 ? (
                  <p className="text-xs text-muted">No testimonials stored yet.</p>
                ) : (
                  <div className="space-y-2">
                    {testimonials.map((t) => (
                      <div
                        key={t.id}
                        className="p-3 rounded-xl bg-light-bg flex items-center justify-between gap-4 text-xs"
                      >
                        <div>
                          <span className="font-bold text-navy">
                            {t.customer_name}
                          </span>{" "}
                          <span className="text-orange">({t.rating}★)</span>
                          <p className="text-muted mt-0.5">{t.review_text}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteTestimonial(t.id)}
                          className="text-red-600 hover:underline shrink-0 font-medium"
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
