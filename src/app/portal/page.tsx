"use client";
import { useEffect, useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  LogOut,
  FileText,
  MessageSquare,
  Calendar,
  AlertTriangle,
  Send,
  CheckCircle2,
  FolderKanban,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  getSupabaseClient,
  isSupabaseConfigured,
  PROJECT_STAGES,
} from "@/lib/supabase";

interface ProjectRecord {
  id: string;
  name: string;
  category: string;
  status: string;
  progress: number;
  start_date: string | null;
  expected_completion_date: string | null;
  location: string | null;
  description: string | null;
}

interface UpdateRecord {
  id: string;
  title: string;
  notes: string;
  photo_url: string | null;
  created_at: string;
}

interface DocumentRecord {
  id: string;
  title: string;
  doc_type: string;
  file_path: string;
  created_at: string;
}

interface MessageRecord {
  id: string;
  message: string;
  is_announcement: boolean;
  created_at: string;
}

export default function ClientPortalPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [userName, setUserName] = useState("");
  const [projects, setProjects] = useState<ProjectRecord[]>([]);
  const [selectedProjectId, setSelectedProjectId] = useState<string>("");
  const [updates, setUpdates] = useState<UpdateRecord[]>([]);
  const [documents, setDocuments] = useState<DocumentRecord[]>([]);
  const [messages, setMessages] = useState<MessageRecord[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [sending, setSending] = useState(false);

  useEffect(() => {
    const loadPortal = async () => {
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
        .select("full_name, role")
        .eq("id", user.id)
        .single();

      setUserName(profile?.full_name || user.email || "Client");

      const { data: projectList } = await supabase
        .from("projects")
        .select("*")
        .order("created_at", { ascending: false });

      if (projectList && projectList.length > 0) {
        setProjects(projectList);
        setSelectedProjectId(projectList[0].id);
      }

      setLoading(false);
    };

    loadPortal();
  }, [router]);

  useEffect(() => {
    const loadProjectDetails = async () => {
      const supabase = getSupabaseClient();
      if (!supabase || !selectedProjectId) return;

      const [updRes, docRes, msgRes] = await Promise.all([
        supabase
          .from("project_updates")
          .select("*")
          .eq("project_id", selectedProjectId)
          .order("created_at", { ascending: false }),
        supabase
          .from("project_documents")
          .select("*")
          .eq("project_id", selectedProjectId)
          .order("created_at", { ascending: false }),
        supabase
          .from("project_messages")
          .select("*")
          .eq("project_id", selectedProjectId)
          .order("created_at", { ascending: true }),
      ]);

      setUpdates(updRes.data || []);
      setDocuments(docRes.data || []);
      setMessages(msgRes.data || []);
    };

    loadProjectDetails();
  }, [selectedProjectId]);

  const handleSendMessage = async (e: FormEvent) => {
    e.preventDefault();
    const supabase = getSupabaseClient();
    if (!supabase || !selectedProjectId || !newMessage.trim()) return;

    setSending(true);
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return;

    const { data } = await supabase
      .from("project_messages")
      .insert({
        project_id: selectedProjectId,
        sender_id: user.id,
        message: newMessage.trim(),
      })
      .select()
      .single();

    if (data) {
      setMessages((prev) => [...prev, data]);
      setNewMessage("");
    }
    setSending(false);
  };

  const handleSignOut = async () => {
    const supabase = getSupabaseClient();
    if (supabase) await supabase.auth.signOut();
    router.push("/portal/login");
  };

  const activeProject = projects.find((p) => p.id === selectedProjectId);

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-20 pb-16 bg-light-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {!isSupabaseConfigured ? (
            <div className="max-w-2xl mx-auto bg-white rounded-2xl p-8 border border-navy/10 shadow-sm mt-8 space-y-4">
              <div className="flex items-center gap-3 text-amber-700 font-bold text-lg">
                <AlertTriangle size={22} className="text-amber-600" />
                Client Portal Requires Supabase Configuration
              </div>
              <p className="text-sm text-muted leading-relaxed">
                This portal connects to Supabase for real authentication,
                Row-Level Security, project tracking, document downloads, and
                client messaging. No fake client data is shown.
              </p>
              <div className="bg-light-bg rounded-xl p-4 text-xs text-navy space-y-1.5">
                <p className="font-semibold">Setup Checklist:</p>
                <p>1. Create a Supabase project and run <code>supabase/schema.sql</code>.</p>
                <p>2. Copy <code>.env.example</code> to <code>.env.local</code> and add your Supabase URL &amp; Anon Key.</p>
                <p>3. Create client/admin users in Supabase Auth and assign roles in <code>profiles</code>.</p>
              </div>
              <Link
                href="/portal/login"
                className="inline-block bg-navy text-white px-5 py-2.5 rounded-xl text-sm font-semibold"
              >
                Go to Login Page
              </Link>
            </div>
          ) : loading ? (
            <div className="py-20 text-center text-muted text-sm">
              Loading your project dashboard...
            </div>
          ) : (
            <div className="space-y-8">
              {/* Header */}
              <div className="bg-white rounded-2xl p-6 border border-navy/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold text-orange uppercase tracking-wider">
                    Client Portal
                  </span>
                  <h1 className="text-2xl font-bold text-navy mt-1">
                    Welcome, {userName}
                  </h1>
                </div>
                <div className="flex items-center gap-3">
                  <Link
                    href="/admin"
                    className="text-xs font-semibold text-navy hover:text-orange px-3 py-2 rounded-lg border border-navy/15"
                  >
                    Admin / PM View
                  </Link>
                  <button
                    onClick={handleSignOut}
                    className="inline-flex items-center gap-1.5 bg-navy text-white px-4 py-2 rounded-xl text-xs font-semibold hover:bg-navy-light"
                  >
                    <LogOut size={14} /> Sign Out
                  </button>
                </div>
              </div>

              {projects.length === 0 ? (
                <div className="bg-white rounded-2xl p-10 text-center border border-navy/10">
                  <FolderKanban size={36} className="text-navy/30 mx-auto mb-3" />
                  <h2 className="font-bold text-navy mb-1">
                    No Projects Assigned Yet
                  </h2>
                  <p className="text-sm text-muted">
                    Once your project is created by our team, it will appear here.
                  </p>
                </div>
              ) : (
                activeProject && (
                  <>
                    {/* Project Selector */}
                    {projects.length > 1 && (
                      <div className="flex flex-wrap gap-2">
                        {projects.map((p) => (
                          <button
                            key={p.id}
                            onClick={() => setSelectedProjectId(p.id)}
                            className={`px-4 py-2 rounded-xl text-sm font-medium ${
                              p.id === selectedProjectId
                                ? "bg-navy text-white"
                                : "bg-white text-navy border border-navy/10"
                            }`}
                          >
                            {p.name}
                          </button>
                        ))}
                      </div>
                    )}

                    {/* Project Overview & 6-Stage Progress */}
                    <div className="bg-white rounded-2xl p-6 border border-navy/10 space-y-6">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                          <span className="text-xs font-bold bg-orange/10 text-orange px-3 py-1 rounded-full">
                            {activeProject.category}
                          </span>
                          <h2 className="text-2xl font-bold text-navy mt-2">
                            {activeProject.name}
                          </h2>
                          {activeProject.location && (
                            <p className="text-sm text-muted mt-1">
                              Location: {activeProject.location}
                            </p>
                          )}
                        </div>
                        <div className="flex flex-wrap gap-4 text-xs text-muted">
                          {activeProject.start_date && (
                            <div className="bg-light-bg px-4 py-2.5 rounded-xl flex items-center gap-2">
                              <Calendar size={14} className="text-orange" />
                              Start: {activeProject.start_date}
                            </div>
                          )}
                          {activeProject.expected_completion_date && (
                            <div className="bg-light-bg px-4 py-2.5 rounded-xl flex items-center gap-2">
                              <Calendar size={14} className="text-orange" />
                              Target: {activeProject.expected_completion_date}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Progress Bar */}
                      <div>
                        <div className="flex justify-between text-sm font-semibold text-navy mb-2">
                          <span>Status: {activeProject.status}</span>
                          <span>{activeProject.progress}% Complete</span>
                        </div>
                        <div className="w-full h-3 bg-light-bg rounded-full overflow-hidden">
                          <div
                            className="h-full bg-orange transition-all duration-500"
                            style={{ width: `${activeProject.progress}%` }}
                          />
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 mt-4">
                          {PROJECT_STAGES.map((stage) => {
                            const isCurrent = stage === activeProject.status;
                            return (
                              <div
                                key={stage}
                                className={`text-xs p-2.5 rounded-xl border flex items-center gap-1.5 ${
                                  isCurrent
                                    ? "bg-orange/10 border-orange text-navy font-semibold"
                                    : "bg-light-bg/60 border-navy/5 text-muted"
                                }`}
                              >
                                <CheckCircle2
                                  size={13}
                                  className={
                                    isCurrent ? "text-orange" : "text-navy/25"
                                  }
                                />
                                <span className="truncate">{stage}</span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Updates, Documents, Communication */}
                    <div className="grid lg:grid-cols-3 gap-6">
                      {/* Project Updates */}
                      <div className="bg-white rounded-2xl p-6 border border-navy/10">
                        <h3 className="font-bold text-navy text-lg mb-4">
                          Project Updates
                        </h3>
                        {updates.length === 0 ? (
                          <p className="text-xs text-muted">
                            No updates posted yet.
                          </p>
                        ) : (
                          <div className="space-y-4">
                            {updates.map((u) => (
                              <div
                                key={u.id}
                                className="p-4 rounded-xl bg-light-bg border border-navy/5"
                              >
                                <p className="font-semibold text-navy text-sm">
                                  {u.title}
                                </p>
                                <p className="text-xs text-muted mt-1">
                                  {u.notes}
                                </p>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Documents */}
                      <div className="bg-white rounded-2xl p-6 border border-navy/10">
                        <h3 className="font-bold text-navy text-lg mb-4">
                          Authorized Documents
                        </h3>
                        {documents.length === 0 ? (
                          <p className="text-xs text-muted">
                            No documents uploaded yet.
                          </p>
                        ) : (
                          <div className="space-y-3">
                            {documents.map((d) => (
                              <a
                                key={d.id}
                                href={d.file_path}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-between p-3 rounded-xl bg-light-bg hover:bg-navy/5 transition-colors"
                              >
                                <div className="flex items-center gap-2.5">
                                  <FileText size={16} className="text-orange" />
                                  <div>
                                    <p className="text-sm font-medium text-navy">
                                      {d.title}
                                    </p>
                                    <p className="text-xs text-muted">
                                      {d.doc_type}
                                    </p>
                                  </div>
                                </div>
                                <span className="text-xs font-semibold text-orange">
                                  View
                                </span>
                              </a>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Communication */}
                      <div className="bg-white rounded-2xl p-6 border border-navy/10 flex flex-col">
                        <h3 className="font-bold text-navy text-lg mb-4 flex items-center gap-2">
                          <MessageSquare size={18} className="text-orange" />
                          Project Messages
                        </h3>
                        <div className="flex-1 space-y-3 max-h-72 overflow-y-auto mb-4">
                          {messages.length === 0 ? (
                            <p className="text-xs text-muted">
                              No messages yet. Start a conversation with your
                              project manager.
                            </p>
                          ) : (
                            messages.map((m) => (
                              <div
                                key={m.id}
                                className={`p-3 rounded-xl text-xs ${
                                  m.is_announcement
                                    ? "bg-orange/10 border border-orange/20 text-navy"
                                    : "bg-light-bg text-dark-text"
                                }`}
                              >
                                {m.message}
                              </div>
                            ))
                          )}
                        </div>
                        <form onSubmit={handleSendMessage} className="flex gap-2">
                          <input
                            type="text"
                            value={newMessage}
                            onChange={(e) => setNewMessage(e.target.value)}
                            placeholder="Write a message..."
                            className="flex-1 px-3 py-2 rounded-xl border border-navy/15 text-xs outline-none focus:border-orange"
                          />
                          <button
                            type="submit"
                            disabled={sending || !newMessage.trim()}
                            className="bg-orange hover:bg-orange-dark disabled:opacity-50 text-white px-3 py-2 rounded-xl"
                            aria-label="Send message"
                          >
                            <Send size={15} />
                          </button>
                        </form>
                      </div>
                    </div>
                  </>
                )
              )}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
