export type TeamRole = "owner" | "admin" | "editor" | "viewer";
export type InviteStatus = "active" | "invited" | "suspended";

export type TeamMember = {
  id: string;
  name: string;
  email: string;
  role: TeamRole;
  status: InviteStatus;
  lastActive: string;
  joinedAt: string;
};

export const team: TeamMember[] = [
  {
    id: "rohit-mehra",
    name: "Rohit Mehra",
    email: "rohit@phoenixmall.in",
    role: "owner",
    status: "active",
    lastActive: "Just now",
    joinedAt: "2024-01-14",
  },
  {
    id: "sandeep-joshi",
    name: "Sandeep Joshi",
    email: "sandeep@phoenixmall.in",
    role: "admin",
    status: "active",
    lastActive: "12 min ago",
    joinedAt: "2024-02-08",
  },
  {
    id: "neha-pillai",
    name: "Neha Pillai",
    email: "neha@phoenixmall.in",
    role: "editor",
    status: "active",
    lastActive: "1 h ago",
    joinedAt: "2024-05-19",
  },
  {
    id: "karan-shah",
    name: "Karan Shah",
    email: "karan.shah@phoenixmall.in",
    role: "editor",
    status: "active",
    lastActive: "Yesterday",
    joinedAt: "2025-03-02",
  },
  {
    id: "vinay-suresh",
    name: "Vinay Suresh",
    email: "vinay@phoenixmall.in",
    role: "viewer",
    status: "active",
    lastActive: "3 days ago",
    joinedAt: "2025-08-11",
  },
  {
    id: "priya-iyer",
    name: "Priya Iyer",
    email: "priya@phoenixmall.in",
    role: "editor",
    status: "invited",
    lastActive: "—",
    joinedAt: "2026-05-18",
  },
  {
    id: "faisal-khan",
    name: "Faisal Khan",
    email: "faisal@phoenixmall.in",
    role: "viewer",
    status: "suspended",
    lastActive: "2 weeks ago",
    joinedAt: "2024-11-04",
  },
];

export const roleLabel: Record<TeamRole, string> = {
  owner: "Owner",
  admin: "Admin",
  editor: "Editor",
  viewer: "Viewer",
};

export const inviteStatusLabel: Record<InviteStatus, string> = {
  active: "Active",
  invited: "Invited",
  suspended: "Suspended",
};

export const inviteStatusTone: Record<InviteStatus, "success" | "info" | "danger"> = {
  active: "success",
  invited: "info",
  suspended: "danger",
};
