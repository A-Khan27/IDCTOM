import { useEffect, useMemo, useState } from "react";

type MatchStatus = "Scheduled" | "Live" | "Completed";

type Player = {
  id: string;
  name: string;
  role: string;
  year: string;
  hometown: string;
  jersey: number;
  image?: string;
};

type Team = {
  id: string;
  name: string;
  captain: string;
  viceCaptain: string;
  coach: string;
  slogan: string;
  color: string;
  accent: string;
  players: Player[];
};

type Match = {
  id: string;
  stage: string;
  date: string;
  time: string;
  venue: string;
  teamA: string;
  teamB: string;
  status: MatchStatus;
  scoreA: string;
  scoreB: string;
  result: string;
  winner?: string;
  playerOfMatch: string;
};

type TournamentData = {
  title: string;
  subtitle: string;
  edition: string;
  notice: string;
  teams: Team[];
  matches: Match[];
};

type StandingRow = {
  teamId: string;
  played: number;
  won: number;
  lost: number;
  tied: number;
  points: number;
};

const STORAGE_KEY = "math-cricket-tournament-dashboard";
const ADMIN_CODE = "Created#by#ahsan";

const ROLE_TEMPLATES = [
  "Captain • Opening Batter",
  "Wicketkeeper • Batter",
  "Batting All-Rounder",
  "Spin All-Rounder",
  "Fast Bowler",
  "Middle-Order Batter",
  "Leg-Spin Bowler",
  "Opening Batter",
  "Seam Bowling All-Rounder",
  "Left-Arm Spinner",
  "Finisher Batter",
  "Pace Bowler",
  "Utility All-Rounder",
  "Death Overs Specialist",
  "Reserve Batter",
];

const YEAR_TEMPLATES = [
  "MSc Final",
  "MSc Final",
  "MSc Final",
  "MSc Final",
  "4th Year",
  "4th Year",
  "4th Year",
  "4th Year",
  "3rd Year",
  "3rd Year",
  "3rd Year",
  "2nd Year",
  "2nd Year",
  "1st Year",
  "1st Year",
];

const HOMETOWNS = [
  "Dhaka",
  "Rajshahi",
  "Khulna",
  "Chattogram",
  "Sylhet",
  "Cumilla",
  "Barishal",
  "Rangpur",
  "Mymensingh",
  "Bogura",
  "Jashore",
  "Pabna",
  "Noakhali",
  "Kushtia",
  "Faridpur",
];

const inputClasses =
  "w-full rounded-2xl border border-white/16 bg-white/10 px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/50 focus:border-emerald-300/70 focus:bg-white/14";

const panelClasses =
  "rounded-[2rem] border border-white/16 bg-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.22)] backdrop-blur-xl";

const createPlayers = (teamId: string, names: string[]): Player[] =>
  names.map((name, index) => ({
    id: `${teamId}-player-${index + 1}`,
    name,
    role: ROLE_TEMPLATES[index % ROLE_TEMPLATES.length],
    year: YEAR_TEMPLATES[index % YEAR_TEMPLATES.length],
    hometown: HOMETOWNS[index % HOMETOWNS.length],
    jersey: index + 1,
  }));

const buildInitialData = (): TournamentData => ({
  title: "Intra Department Cricket Tournament of Mathematics",
  subtitle:
    "Official squad list, match schedule, live scores, results and points table for the Mathematics Department cricket festival.",
  edition: "Spring 2026 • Department of Mathematics",
  notice:
    "Demo data is preloaded. Open the admin panel to update team names, player lists, scores, venues and result announcements instantly.",
  teams: [
    {
      id: "algebra",
      name: "Algebra Avengers",
      captain: "Tanvir Hossain",
      viceCaptain: "Rafid Hasan",
      coach: "Dr. M. Rahman",
      slogan: "Sharp calculations, sharper boundaries.",
      color: "#0c8f53",
      accent: "#da1f3d",
      players: createPlayers("algebra", [
        "Tanvir Hossain",
        "Rafid Hasan",
        "Naimul Islam",
        "Siam Ahmed",
        "Mahadi Rahman",
        "Abir Chowdhury",
        "Sabbir Hossain",
        "Ishtiaq Noor",
        "Jahid Hasan",
        "Sakib Mahmud",
        "Rahat Karim",
        "Shahriar Islam",
        "Farhan Arefin",
        "Nafis Zaman",
        "Arian Kabir",
      ]),
    },
    {
      id: "calculus",
      name: "Calculus Chargers",
      captain: "Fahim Anan",
      viceCaptain: "Ratul Das",
      coach: "Prof. N. Akter",
      slogan: "Always accelerating toward the target.",
      color: "#0b6b45",
      accent: "#ef3340",
      players: createPlayers("calculus", [
        "Fahim Anan",
        "Ratul Das",
        "Saif Rahman",
        "Mehedi Hasan",
        "Niloy Sarker",
        "Arif Hossain",
        "Touhid Islam",
        "Rakibul Hasan",
        "Ashik Mahmud",
        "Ridwan Karim",
        "Muntasir Zubair",
        "Shuvo Paul",
        "Tasin Rahat",
        "Miraz Hossain",
        "Yasin Kabir",
      ]),
    },
    {
      id: "geometry",
      name: "Geometry Giants",
      captain: "Imran Habib",
      viceCaptain: "Arafat Khan",
      coach: "Dr. S. Bashar",
      slogan: "Angles perfect, fielding precise.",
      color: "#0f7b4b",
      accent: "#c91d37",
      players: createPlayers("geometry", [
        "Imran Habib",
        "Arafat Khan",
        "Shadman Islam",
        "Rafi Bin Noor",
        "Towfiq Hasan",
        "Parvez Hasan",
        "Asif Mahin",
        "Shafin Ahmed",
        "Naeem Huda",
        "Zihan Chowdhury",
        "Jubayer Alam",
        "Turjo Hasan",
        "Tahmid Anan",
        "Riad Ibne Hasan",
        "Omi Rahat",
      ]),
    },
    {
      id: "statistics",
      name: "Statistics Strikers",
      captain: "Nadim Islam",
      viceCaptain: "Adnan Karim",
      coach: "Lecturer A. Hasan",
      slogan: "Every run counted, every wicket measured.",
      color: "#117a55",
      accent: "#ff3354",
      players: createPlayers("statistics", [
        "Nadim Islam",
        "Adnan Karim",
        "Mahfuz Rahman",
        "Sajid Hossain",
        "Hasib Arefin",
        "Ahsan Habib",
        "Riyan Ahmed",
        "Labib Hasan",
        "Shakil Rahman",
        "Ashraful Islam",
        "Zubair Hossain",
        "Mahedi Kabir",
        "Fardin Rahat",
        "Tamim Hasan",
        "Rafsan Islam",
      ]),
    },
  ],
  matches: [
    {
      id: "match-1",
      stage: "League Match 1",
      date: "2026-04-10",
      time: "09:30",
      venue: "Math Ground, University Campus",
      teamA: "algebra",
      teamB: "calculus",
      status: "Completed",
      scoreA: "148/6 (20)",
      scoreB: "142/8 (20)",
      result: "Algebra Avengers won by 6 runs",
      winner: "algebra",
      playerOfMatch: "Tanvir Hossain",
    },
    {
      id: "match-2",
      stage: "League Match 2",
      date: "2026-04-10",
      time: "14:00",
      venue: "Math Ground, University Campus",
      teamA: "geometry",
      teamB: "statistics",
      status: "Completed",
      scoreA: "136/7 (20)",
      scoreB: "129/9 (20)",
      result: "Geometry Giants won by 7 runs",
      winner: "geometry",
      playerOfMatch: "Imran Habib",
    },
    {
      id: "match-3",
      stage: "League Match 3",
      date: "2026-04-12",
      time: "10:00",
      venue: "Math Ground, University Campus",
      teamA: "algebra",
      teamB: "statistics",
      status: "Completed",
      scoreA: "151/5 (20)",
      scoreB: "154/4 (19.1)",
      result: "Statistics Strikers won by 6 wickets",
      winner: "statistics",
      playerOfMatch: "Nadim Islam",
    },
    {
      id: "match-4",
      stage: "League Match 4",
      date: "2026-04-13",
      time: "13:30",
      venue: "Math Ground, University Campus",
      teamA: "calculus",
      teamB: "geometry",
      status: "Live",
      scoreA: "121/4 (16.2)",
      scoreB: "Yet to bat",
      result: "Calculus Chargers are batting first",
      winner: "",
      playerOfMatch: "TBD",
    },
    {
      id: "match-5",
      stage: "League Match 5",
      date: "2026-04-15",
      time: "09:30",
      venue: "Math Ground, University Campus",
      teamA: "algebra",
      teamB: "geometry",
      status: "Scheduled",
      scoreA: "—",
      scoreB: "—",
      result: "Fixture published",
      winner: "",
      playerOfMatch: "TBD",
    },
    {
      id: "match-6",
      stage: "League Match 6",
      date: "2026-04-15",
      time: "14:00",
      venue: "Math Ground, University Campus",
      teamA: "calculus",
      teamB: "statistics",
      status: "Scheduled",
      scoreA: "—",
      scoreB: "—",
      result: "Fixture published",
      winner: "",
      playerOfMatch: "TBD",
    },
  ],
});

const getInitials = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("") || "P";

const getShortName = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 3)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("") || "TEAM";

const createAvatar = (name: string, primary: string, accent: string) => {
  const initials = getInitials(name);
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${primary}"/>
          <stop offset="100%" stop-color="${accent}"/>
        </linearGradient>
      </defs>
      <rect width="120" height="120" rx="36" fill="url(#g)"/>
      <circle cx="60" cy="45" r="22" fill="rgba(255,255,255,0.22)"/>
      <path d="M28 99c5-18 20-29 32-29s27 11 32 29" fill="rgba(255,255,255,0.2)"/>
      <text x="60" y="106" text-anchor="middle" font-size="24" font-family="Arial, sans-serif" font-weight="700" fill="white">${initials}</text>
    </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

const readFileAsDataUrl = (file: File) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result ?? ""));
    reader.onerror = () => reject(new Error("Could not read image file."));
    reader.readAsDataURL(file);
  });

const resizeImageDataUrl = (dataUrl: string, maxSize = 480, quality = 0.86) =>
  new Promise<string>((resolve, reject) => {
    const image = new Image();
    image.onload = () => {
      const ratio = Math.min(maxSize / image.width, maxSize / image.height, 1);
      const width = Math.max(1, Math.round(image.width * ratio));
      const height = Math.max(1, Math.round(image.height * ratio));
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const context = canvas.getContext("2d");

      if (!context) {
        reject(new Error("Could not prepare image canvas."));
        return;
      }

      context.drawImage(image, 0, 0, width, height);
      resolve(canvas.toDataURL("image/jpeg", quality));
    };
    image.onerror = () => reject(new Error("Selected file is not a valid image."));
    image.src = dataUrl;
  });

const formatDate = (date: string) => {
  if (!date) return "TBD";
  const value = new Date(`${date}T00:00:00`);
  if (Number.isNaN(value.getTime())) return date;

  return value.toLocaleDateString("en-BD", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

const formatTime = (time: string) => {
  if (!time) return "TBD";
  const [hours, minutes] = time.split(":").map(Number);
  if (Number.isNaN(hours) || Number.isNaN(minutes)) return time;

  const value = new Date();
  value.setHours(hours, minutes, 0, 0);
  return value.toLocaleTimeString("en-BD", {
    hour: "numeric",
    minute: "2-digit",
  });
};

const getStatusClasses = (status: MatchStatus) => {
  if (status === "Completed") {
    return "bg-emerald-500/15 text-emerald-200 ring-1 ring-emerald-400/30";
  }

  if (status === "Live") {
    return "bg-red-500/15 text-red-200 ring-1 ring-red-400/30";
  }

  return "bg-white/10 text-white/80 ring-1 ring-white/15";
};

export default function App() {
  const [data, setData] = useState<TournamentData>(() => {
    if (typeof window === "undefined") {
      return buildInitialData();
    }

    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (!saved) {
      return buildInitialData();
    }

    try {
      return JSON.parse(saved) as TournamentData;
    } catch {
      return buildInitialData();
    }
  });
  const [adminOpen, setAdminOpen] = useState(false);
  const [adminUnlocked, setAdminUnlocked] = useState(false);
  const [adminCodeInput, setAdminCodeInput] = useState("");
  const [adminMessage, setAdminMessage] = useState("");

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  useEffect(() => {
    const syncAdminFromHash = () => {
      setAdminOpen(window.location.hash === "#admin");
    };

    syncAdminFromHash();
    window.addEventListener("hashchange", syncAdminFromHash);

    return () => window.removeEventListener("hashchange", syncAdminFromHash);
  }, []);

  const teamMap = useMemo(
    () => new Map(data.teams.map((team) => [team.id, team])),
    [data.teams],
  );

  const sortedMatches = useMemo(
    () =>
      [...data.matches].sort((first, second) => {
        const firstValue = `${first.date}T${first.time}`;
        const secondValue = `${second.date}T${second.time}`;
        return firstValue.localeCompare(secondValue);
      }),
    [data.matches],
  );

  const completedMatches = sortedMatches.filter((match) => match.status === "Completed");
  const liveMatches = sortedMatches.filter((match) => match.status === "Live");
  const upcomingMatches = sortedMatches.filter((match) => match.status === "Scheduled");
  const nextMatch = liveMatches[0] ?? upcomingMatches[0] ?? null;

  const standings = useMemo<StandingRow[]>(() => {
    const base = new Map<string, StandingRow>(
      data.teams.map((team) => [
        team.id,
        {
          teamId: team.id,
          played: 0,
          won: 0,
          lost: 0,
          tied: 0,
          points: 0,
        },
      ]),
    );

    data.matches.forEach((match) => {
      if (match.status !== "Completed") return;

      const rowA = base.get(match.teamA);
      const rowB = base.get(match.teamB);
      if (!rowA || !rowB) return;

      rowA.played += 1;
      rowB.played += 1;

      if (match.winner === match.teamA) {
        rowA.won += 1;
        rowA.points += 2;
        rowB.lost += 1;
      } else if (match.winner === match.teamB) {
        rowB.won += 1;
        rowB.points += 2;
        rowA.lost += 1;
      } else {
        rowA.tied += 1;
        rowB.tied += 1;
        rowA.points += 1;
        rowB.points += 1;
      }
    });

    return [...base.values()].sort((first, second) => {
      if (second.points !== first.points) return second.points - first.points;
      if (second.won !== first.won) return second.won - first.won;
      return (teamMap.get(first.teamId)?.name ?? "").localeCompare(teamMap.get(second.teamId)?.name ?? "");
    });
  }, [data.matches, data.teams, teamMap]);

  const totalPlayers = data.teams.reduce((sum, team) => sum + team.players.length, 0);

  const headlineCards = [
    {
      label: "Published Teams",
      value: `${data.teams.length}`,
      detail: "Four mathematics squads ready for battle",
    },
    {
      label: "Registered Players",
      value: `${totalPlayers}`,
      detail: "15 players listed under each team",
    },
    {
      label: "Results Published",
      value: `${completedMatches.length}`,
      detail: "Completed match reports available below",
    },
    {
      label: "Upcoming Fixtures",
      value: `${upcomingMatches.length}`,
      detail: "Next matches scheduled for the tournament",
    },
  ];

  const leadingTeam = standings[0] ? teamMap.get(standings[0].teamId) : null;

  const updateTournamentField = <K extends keyof TournamentData>(
    field: K,
    value: TournamentData[K],
  ) => {
    setData((current) => ({ ...current, [field]: value }));
  };

  const updateMatchField = <K extends keyof Match>(id: string, field: K, value: Match[K]) => {
    setData((current) => ({
      ...current,
      matches: current.matches.map((match) =>
        match.id === id
          ? {
              ...match,
              [field]: value,
            }
          : match,
      ),
    }));
  };

  const updateTeamField = <K extends keyof Team>(id: string, field: K, value: Team[K]) => {
    setData((current) => ({
      ...current,
      teams: current.teams.map((team) =>
        team.id === id
          ? {
              ...team,
              [field]: value,
            }
          : team,
      ),
    }));
  };

  const updateRosterText = (teamId: string, text: string) => {
    setData((current) => ({
      ...current,
      teams: current.teams.map((team) => {
        if (team.id !== teamId) return team;
 
        const lines = text
          .split("\n")
          .map((line) => line.trim())
          .filter(Boolean)
          .slice(0, 15);
 
        const players = Array.from({ length: 15 }, (_, index) => {
          const existing = team.players[index] ?? {
            id: `${team.id}-player-${index + 1}`,
            name: `Player ${index + 1}`,
            role: ROLE_TEMPLATES[index % ROLE_TEMPLATES.length],
            year: YEAR_TEMPLATES[index % YEAR_TEMPLATES.length],
            hometown: HOMETOWNS[index % HOMETOWNS.length],
            jersey: index + 1,
          };
 
          return {
            ...existing,
            name: lines[index] ?? existing.name,
          };
        });
 
        return {
          ...team,
          players,
        };
      }),
    }));
  };

  const updatePlayerField = <K extends keyof Player>(
    teamId: string,
    playerId: string,
    field: K,
    value: Player[K],
  ) => {
    setData((current) => ({
      ...current,
      teams: current.teams.map((team) =>
        team.id === teamId
          ? {
              ...team,
              players: team.players.map((player) =>
                player.id === playerId
                  ? {
                      ...player,
                      [field]: value,
                    }
                  : player,
              ),
            }
          : team,
      ),
    }));
  };

  const handlePlayerImageUpload = async (teamId: string, playerId: string, file?: File | null) => {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setAdminMessage("Please upload a valid image file for the player photo.");
      return;
    }

    try {
      setAdminMessage("Uploading and optimizing player photo...");
      const dataUrl = await readFileAsDataUrl(file);
      const optimizedImage = await resizeImageDataUrl(dataUrl);
      updatePlayerField(teamId, playerId, "image", optimizedImage);
      setAdminMessage("Player photo uploaded successfully.");
    } catch (error) {
      setAdminMessage(error instanceof Error ? error.message : "Could not upload player photo.");
    }
  };

  const removePlayerImage = (teamId: string, playerId: string) => {
    updatePlayerField(teamId, playerId, "image", undefined);
    setAdminMessage("Player photo removed. Default avatar restored.");
  };
 
  const handleUnlockAdmin = () => {
    if (adminCodeInput.trim() === ADMIN_CODE) {
      setAdminUnlocked(true);
      setAdminMessage("Admin panel unlocked. Changes are saved automatically in this browser.");
      return;
    }

    setAdminMessage("Wrong password. Enter the correct admin password to continue.");
  };

  const handleReset = () => {
    const fresh = buildInitialData();
    setData(fresh);
    window.localStorage.removeItem(STORAGE_KEY);
    setAdminMessage("Tournament data reset to the original demo version.");
  };

  const closeAdminPanel = () => {
    window.location.hash = "";
    setAdminOpen(false);
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#05150f] text-white">
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute left-[-8rem] top-[-8rem] h-80 w-80 rounded-full bg-emerald-500/18 blur-3xl" />
        <div className="absolute right-[-6rem] top-[8rem] h-72 w-72 rounded-full bg-red-500/18 blur-3xl" />
        <div className="absolute bottom-[-10rem] left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-emerald-400/12 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_28%),linear-gradient(180deg,rgba(255,255,255,0.04),transparent_18%),linear-gradient(120deg,#03120d,#072116_55%,#041009)]" />
      </div>

      <header className="sticky top-0 z-30 border-b border-white/8 bg-[#04110d]/75 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#05633c] shadow-[0_12px_30px_rgba(0,0,0,0.35)]">
              <div className="absolute inset-y-0 left-0 w-full bg-gradient-to-r from-[#006a4e] via-[#006a4e] to-[#006a4e]" />
              <div className="absolute h-5 w-5 rounded-full bg-[#f42a41] shadow-[0_0_20px_rgba(244,42,65,0.75)]" />
              <span className="relative text-xs font-black tracking-[0.3em] text-white">M</span>
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-emerald-200/80">Math Cricket</p>
              <h1 className="text-sm text-white/80 sm:text-base">Tournament Dashboard</h1>
            </div>
          </div>

          {/* UPDATED NAV WITH DEVELOPER CREDIT */}
          <nav className="hidden items-center gap-6 text-sm text-white/75 md:flex">
            <a className="transition hover:text-white" href="#schedule">
              Schedule
            </a>
            <a className="transition hover:text-white" href="#results">
              Results
            </a>
            <a className="transition hover:text-white" href="#teams">
              Teams
            </a>
            <a className="transition hover:text-white" href="#standings">
              Points Table
            </a>
            <a className="transition hover:text-white" href="#admin">
              Admin
            </a>
            <span className="ml-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-emerald-200">
              Developed By Ahsan Khan (9th Batch)
            </span>
          </nav>

          <div className="flex items-center gap-3">
            <div className="rounded-full border border-white/10 bg-white/8 px-4 py-2 text-sm font-semibold text-white/75">
              Mathematics Department
            </div>
            {/* Mobile Developer Credit - visible on smaller screens */}
            <div className="block rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-2 text-[10px] font-semibold text-emerald-200 md:hidden">
              By Ahsan Khan
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <section className="grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/8 px-4 py-2 text-xs font-medium uppercase tracking-[0.25em] text-white/80">
              <span className="h-2 w-2 rounded-full bg-red-400 shadow-[0_0_16px_rgba(248,81,104,0.9)]" />
              {data.edition}
            </div>

            <div className="space-y-4">
              <h2 className="max-w-3xl text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
                {data.title}
              </h2>
              <p className="max-w-2xl text-base leading-7 text-white/75 sm:text-lg">{data.subtitle}</p>
            </div>

            <div className={`${panelClasses} max-w-3xl p-5`}>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-red-200/80">Notice Board</p>
                  <p className="mt-2 text-sm leading-7 text-white/80 sm:text-base">{data.notice}</p>
                </div>
                <div className="rounded-3xl border border-red-400/20 bg-red-500/10 px-4 py-3 text-sm font-semibold text-red-100">
                  Red &amp; Green Championship Theme
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="#schedule"
                className="rounded-full bg-gradient-to-r from-red-500 to-red-400 px-6 py-3 text-sm font-semibold text-white shadow-[0_18px_35px_rgba(220,38,38,0.35)] transition hover:-translate-y-0.5"
              >
                View Schedule
              </a>
              <a
                href="#teams"
                className="rounded-full border border-white/15 bg-white/8 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/12"
              >
                Published Team List
              </a>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {headlineCards.map((card) => (
                <div key={card.label} className={`${panelClasses} p-5`}>
                  <p className="text-xs uppercase tracking-[0.25em] text-white/55">{card.label}</p>
                  <p className="mt-3 text-3xl font-black text-white">{card.value}</p>
                  <p className="mt-2 text-sm leading-6 text-white/65">{card.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 rounded-[2.25rem] bg-gradient-to-br from-emerald-500/20 via-transparent to-red-500/25 blur-2xl" />
            <div className={`${panelClasses} scene-card relative overflow-hidden rounded-[2.25rem] p-4 sm:p-6`}>
              <div className="pitch-grid relative h-[27rem] overflow-hidden rounded-[1.75rem] border border-white/10 bg-gradient-to-br from-[#0a3e28] via-[#0d5d3a] to-[#08311f] p-5">
                <div className="absolute inset-x-6 bottom-6 h-24 rounded-[999px] bg-gradient-to-r from-emerald-700 via-emerald-400 to-emerald-700 opacity-90 shadow-[0_24px_50px_rgba(4,120,87,0.55)]" />
                <div className="absolute left-1/2 top-[58%] h-32 w-16 -translate-x-1/2 -translate-y-1/2 rounded-3xl border border-white/15 bg-[#c69c6d]/85 shadow-[0_20px_35px_rgba(0,0,0,0.35)]" />
                <div className="absolute left-1/2 top-[58%] flex -translate-x-1/2 -translate-y-[4.7rem] gap-2">
                  {[0, 1, 2].map((stump) => (
                    <div
                      key={stump}
                      className="h-16 w-3 rounded-full bg-[#f5deb3] shadow-[0_10px_20px_rgba(0,0,0,0.25)]"
                    />
                  ))}
                </div>

                <div className="float-slow absolute left-5 top-6 rounded-[2rem] border border-white/10 bg-black/20 p-3 shadow-[0_25px_40px_rgba(0,0,0,0.25)] backdrop-blur-md">
                  <div className="spin-ball h-24 w-24 rounded-full bg-[radial-gradient(circle_at_28%_28%,#ff8896_0%,#f4435c_38%,#b90b2e_68%,#620919_100%)] shadow-[inset_-10px_-12px_20px_rgba(0,0,0,0.25),0_28px_35px_rgba(0,0,0,0.35)]">
                    <svg viewBox="0 0 120 120" className="h-full w-full">
                      <path
                        d="M41 10c10 18 14 34 14 50s-4 32-14 50"
                        fill="none"
                        stroke="rgba(255,255,255,0.9)"
                        strokeWidth="5"
                        strokeLinecap="round"
                      />
                      <path
                        d="M79 10c-10 18-14 34-14 50s4 32 14 50"
                        fill="none"
                        stroke="rgba(255,255,255,0.9)"
                        strokeWidth="5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                </div>

                <div className="float-reverse absolute bottom-20 right-8 rotate-[26deg]">
                  <div className="relative h-44 w-20">
                    <div className="absolute left-1/2 top-0 h-32 w-16 -translate-x-1/2 rounded-[1.5rem] border border-white/20 bg-gradient-to-b from-[#e0bf8d] to-[#b68554] shadow-[0_24px_35px_rgba(0,0,0,0.35)]" />
                    <div className="absolute bottom-0 left-1/2 h-20 w-4 -translate-x-1/2 rounded-full bg-[#7c5533] shadow-[0_12px_25px_rgba(0,0,0,0.35)]" />
                  </div>
                </div>

                <div className="absolute right-4 top-4 max-w-[17rem] rounded-[1.5rem] border border-white/10 bg-[#071b13]/70 p-4 shadow-[0_18px_35px_rgba(0,0,0,0.28)] backdrop-blur-xl">
                  <p className="text-xs uppercase tracking-[0.25em] text-white/60">Tournament Pulse</p>
                  <p className="mt-3 text-xl font-black text-white">
                    {leadingTeam ? `${leadingTeam.name} currently lead the table` : "Standings will appear after results"}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-white/70">
                    Published squads, fixtures, match results and standings are available across this website.
                  </p>
                  {nextMatch ? (
                    <div className="mt-4 rounded-[1.25rem] border border-white/10 bg-white/5 p-3 text-sm text-white/75">
                      <p className="font-medium text-white">Upcoming Fixture</p>
                      <p className="mt-2">
                        {teamMap.get(nextMatch.teamA)?.name} vs {teamMap.get(nextMatch.teamB)?.name}
                      </p>
                      <p className="mt-1">{formatDate(nextMatch.date)} • {formatTime(nextMatch.time)}</p>
                      <p className="mt-1">{nextMatch.venue}</p>
                    </div>
                  ) : (
                    <p className="mt-4 text-sm text-white/70">All fixtures have been completed.</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="standings" className="grid gap-6 lg:grid-cols-[0.88fr_1.12fr]">
          <div className={`${panelClasses} p-6`}>
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-emerald-200/80">Points Table</p>
                <h3 className="mt-2 text-2xl font-black">League Standings</h3>
              </div>
              <div className="rounded-full border border-white/10 bg-white/8 px-4 py-2 text-sm text-white/70">
                Top 2 qualify
              </div>
            </div>

            <div className="mt-6 overflow-hidden rounded-[1.5rem] border border-white/10 bg-black/10">
              <div className="grid grid-cols-[1.6fr_repeat(5,minmax(0,1fr))] gap-2 border-b border-white/10 bg-white/6 px-4 py-3 text-xs font-semibold uppercase tracking-[0.22em] text-white/55">
                <span>Team</span>
                <span className="text-center">P</span>
                <span className="text-center">W</span>
                <span className="text-center">L</span>
                <span className="text-center">T</span>
                <span className="text-center">Pts</span>
              </div>

              {standings.map((row, index) => {
                const team = teamMap.get(row.teamId);
                if (!team) return null;

                return (
                  <div
                    key={row.teamId}
                    className="grid grid-cols-[1.6fr_repeat(5,minmax(0,1fr))] items-center gap-2 border-b border-white/8 px-4 py-4 last:border-b-0"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div
                        className="flex h-11 w-11 items-center justify-center rounded-2xl text-sm font-black text-white shadow-[0_10px_25px_rgba(0,0,0,0.25)]"
                        style={{ background: `linear-gradient(135deg, ${team.color}, ${team.accent})` }}
                      >
                        {index + 1}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-white">{team.name}</p>
                        <p className="text-xs uppercase tracking-[0.22em] text-white/45">{getShortName(team.name)}</p>
                      </div>
                    </div>
                    <p className="text-center text-sm text-white/75">{row.played}</p>
                    <p className="text-center text-sm text-white/75">{row.won}</p>
                    <p className="text-center text-sm text-white/75">{row.lost}</p>
                    <p className="text-center text-sm text-white/75">{row.tied}</p>
                    <p className="text-center text-lg font-black text-emerald-200">{row.points}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {[
              {
                label: "Current Leader",
                title: leadingTeam?.name ?? "TBD",
                text: leadingTeam
                  ? `${leadingTeam.captain} is leading the standings right now.`
                  : "Standings will appear automatically once match results are entered.",
                tone: "from-emerald-400/30 via-emerald-300/12 to-white/8",
              },
              {
                label: "Fixture Focus",
                title: upcomingMatches.length ? `${upcomingMatches.length} Upcoming Matches` : "Fixtures Published",
                text: "Check the published schedule section for dates, times, venues and match pairings.",
                tone: "from-red-400/30 via-red-300/12 to-white/8",
              },
              {
                label: "Tournament Ready",
                title: `${data.teams.length} Teams • ${totalPlayers} Players`,
                text: "Squads, fixtures, results and points table are all published in one brighter dashboard.",
                tone: "from-amber-300/25 via-emerald-300/12 to-white/8",
              },
            ].map((item) => (
              <div
                key={item.label}
                className={`${panelClasses} overflow-hidden bg-gradient-to-br ${item.tone} p-6`}
              >
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/70">{item.label}</p>
                <h3 className="mt-3 text-2xl font-black text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/78">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="schedule" className="space-y-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-emerald-200/80">Fixture Center</p>
              <h3 className="mt-2 text-3xl font-black">Published Match Schedule</h3>
            </div>
            <p className="max-w-2xl text-sm leading-7 text-white/65">
              All scheduled, live and completed games are listed here so students can quickly follow the tournament flow.
            </p>
          </div>

          <div className="grid gap-5 xl:grid-cols-2">
            {sortedMatches.map((match) => {
              const teamA = teamMap.get(match.teamA);
              const teamB = teamMap.get(match.teamB);
              if (!teamA || !teamB) return null;

              return (
                <article key={match.id} className={`${panelClasses} group p-6 transition duration-300 hover:-translate-y-1`}>
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/50">{match.stage}</p>
                      <h4 className="mt-2 text-2xl font-black text-white">{teamA.name} vs {teamB.name}</h4>
                    </div>
                    <span className={`inline-flex w-fit items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] ${getStatusClasses(match.status)}`}>
                      {match.status === "Live" && <span className="h-2 w-2 rounded-full bg-red-300 shadow-[0_0_14px_rgba(252,165,165,0.9)]" />}
                      {match.status}
                    </span>
                  </div>

                  <div className="mt-5 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
                    <div className="rounded-[1.5rem] border border-white/10 bg-black/10 p-4">
                      {[teamA, teamB].map((team, index) => {
                        const score = index === 0 ? match.scoreA : match.scoreB;
                        return (
                          <div key={team.id} className="flex items-center justify-between gap-3 border-b border-white/8 py-3 last:border-b-0 last:pb-0 first:pt-0">
                            <div className="flex items-center gap-3">
                              <div
                                className="h-11 w-11 rounded-2xl shadow-[0_10px_25px_rgba(0,0,0,0.25)]"
                                style={{ background: `linear-gradient(135deg, ${team.color}, ${team.accent})` }}
                              />
                              <div>
                                <p className="font-semibold text-white">{team.name}</p>
                                <p className="text-xs uppercase tracking-[0.22em] text-white/45">Captain {team.captain}</p>
                              </div>
                            </div>
                            <p className="text-right text-sm font-semibold text-white/80">{score}</p>
                          </div>
                        );
                      })}
                    </div>

                    <div className="rounded-[1.5rem] border border-white/10 bg-white/6 p-4 text-sm text-white/75">
                      <div className="space-y-2">
                        <p><span className="text-white/45">Date:</span> {formatDate(match.date)}</p>
                        <p><span className="text-white/45">Time:</span> {formatTime(match.time)}</p>
                        <p><span className="text-white/45">Venue:</span> {match.venue}</p>
                      </div>
                      <div className="mt-4 rounded-[1.25rem] border border-red-400/15 bg-red-500/10 p-3 text-sm text-red-50">
                        {match.result}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section id="results" className="space-y-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-red-200/80">Result Desk</p>
              <h3 className="mt-2 text-3xl font-black">Published Results</h3>
            </div>
            <p className="max-w-2xl text-sm leading-7 text-white/65">
              Match outcomes, score summaries and player of the match highlights are displayed after completion.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {completedMatches.map((match) => {
              const winner = match.winner ? teamMap.get(match.winner) : null;
              const teamA = teamMap.get(match.teamA);
              const teamB = teamMap.get(match.teamB);
              if (!teamA || !teamB) return null;

              return (
                <article key={match.id} className={`${panelClasses} p-6`}>
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/50">{match.stage}</p>
                    <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-emerald-200 ring-1 ring-emerald-400/25">
                      Completed
                    </span>
                  </div>
                  <h4 className="mt-3 text-xl font-black text-white">{teamA.name} vs {teamB.name}</h4>
                  <p className="mt-2 text-sm text-white/55">{formatDate(match.date)} • {match.venue}</p>

                  <div className="mt-5 space-y-3 rounded-[1.5rem] border border-white/10 bg-black/10 p-4 text-sm text-white/75">
                    <div className="flex items-center justify-between gap-3">
                      <span>{teamA.name}</span>
                      <span className="font-semibold text-white">{match.scoreA}</span>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <span>{teamB.name}</span>
                      <span className="font-semibold text-white">{match.scoreB}</span>
                    </div>
                  </div>

                  <div className="mt-4 rounded-[1.35rem] border border-red-400/15 bg-red-500/10 p-4">
                    <p className="text-sm font-semibold text-red-50">{match.result}</p>
                    <p className="mt-2 text-xs uppercase tracking-[0.22em] text-red-100/75">
                      Winner: {winner?.name ?? "Tied Match"}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3 rounded-[1.25rem] border border-white/10 bg-white/6 p-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.22em] text-white/45">Player of the Match</p>
                      <p className="mt-1 font-semibold text-white">{match.playerOfMatch}</p>
                    </div>
                    <div className="rounded-full bg-emerald-500/12 px-3 py-2 text-xs font-semibold text-emerald-100">
                      Result published
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section id="teams" className="space-y-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-emerald-200/80">Squad Publication</p>
              <h3 className="mt-2 text-3xl font-black">4 Teams • 15 Players Each</h3>
            </div>
            <p className="max-w-2xl text-sm leading-7 text-white/65">
              Every player is shown with a photo or picture-style avatar, role, jersey number and academic batch for a polished published roster.
            </p>
          </div>

          <div className="grid gap-6 xl:grid-cols-2">
            {data.teams.map((team) => (
              <article key={team.id} className={`${panelClasses} overflow-hidden`}>
                <div
                  className="relative overflow-hidden border-b border-white/10 px-6 py-6"
                  style={{ background: `linear-gradient(135deg, ${team.color}22, ${team.accent}18)` }}
                >
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.14),transparent_32%)]" />
                  <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/65">Mathematics Department Squad</p>
                      <h4 className="mt-2 text-3xl font-black text-white">{team.name}</h4>
                      <p className="mt-2 max-w-xl text-sm leading-7 text-white/75">{team.slogan}</p>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-3 lg:min-w-[22rem]">
                      {[
                        ["Captain", team.captain],
                        ["Vice Captain", team.viceCaptain],
                        ["Coach", team.coach],
                      ].map(([label, value]) => (
                        <div key={label} className="rounded-[1.25rem] border border-white/10 bg-black/12 px-4 py-3 backdrop-blur-md">
                          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-white/45">{label}</p>
                          <p className="mt-1 font-semibold text-white">{value}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid gap-3 p-4 sm:grid-cols-2 xl:grid-cols-3">
                  {team.players.map((player) => (
                    <div
                      key={player.id}
                      className="rounded-[1.4rem] border border-white/10 bg-white/6 p-3 transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/10"
                    >
                      <div className="flex items-start gap-3">
                        <img
                          src={player.image || createAvatar(player.name, team.color, team.accent)}
                          alt={player.name}
                          className="h-16 w-16 rounded-2xl border border-white/10 object-cover shadow-[0_14px_28px_rgba(0,0,0,0.25)]"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <p className="truncate font-semibold text-white">{player.name}</p>
                              <p className="mt-1 text-xs uppercase tracking-[0.22em] text-white/45">Jersey #{player.jersey}</p>
                            </div>
                            <span className="rounded-full bg-red-500/12 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-red-100">
                              {getInitials(player.name)}
                            </span>
                          </div>
                          <p className="mt-2 text-sm text-white/70">{player.role}</p>
                          <div className="mt-3 flex flex-wrap gap-2 text-[11px] uppercase tracking-[0.18em] text-white/45">
                            <span className="rounded-full border border-white/10 px-2 py-1">{player.year}</span>
                            <span className="rounded-full border border-white/10 px-2 py-1">{player.hometown}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={`${panelClasses} overflow-hidden p-6 sm:p-8`}>
          <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-red-200/80">Tournament Info</p>
              <h3 className="mt-2 text-3xl font-black">Official Publication Board</h3>
              <p className="mt-4 max-w-xl text-sm leading-7 text-white/70">
                This website works as the official publication board of the Mathematics Department cricket tournament. Students can check squad lists, fixture dates, match results and current standings in one place.
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {[
                  ["Published Squads", "Each of the 4 teams includes 15 listed players with profile-style visuals."],
                  ["Fixture Board", "The complete tournament schedule is published for all viewers."],
                  ["Result Desk", "Completed matches show score summaries and winner details."],
                  ["Bangladesh Theme", "Bright red and green styling keeps the tournament identity strong."],
                ].map(([title, text]) => (
                  <div key={title} className="rounded-[1.35rem] border border-white/10 bg-white/6 p-4">
                    <p className="font-semibold text-white">{title}</p>
                    <p className="mt-2 text-sm leading-6 text-white/65">{text}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#08462d] via-[#0b5c39] to-[#082c1b] p-6">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(255,255,255,0.18),transparent_22%),radial-gradient(circle_at_85%_20%,rgba(244,42,65,0.26),transparent_26%)]" />
              <div className="relative space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/65">At A Glance</p>
                <div className="rounded-[1.5rem] border border-white/10 bg-[#05140e]/45 p-5 backdrop-blur-lg">
                  <p className="text-sm text-white/55">Tournament edition</p>
                  <p className="mt-1 text-3xl font-black text-white">{data.edition}</p>
                  <p className="mt-4 text-sm leading-7 text-white/70">
                    Follow the tournament from the opening fixture to the final published result with a clean public dashboard experience.
                  </p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-[1.5rem] border border-white/10 bg-white/8 p-4">
                    <p className="text-sm text-white/55">Published teams</p>
                    <p className="mt-2 text-2xl font-black text-white">{data.teams.length}</p>
                  </div>
                  <div className="rounded-[1.5rem] border border-white/10 bg-white/8 p-4">
                    <p className="text-sm text-white/55">Published fixtures</p>
                    <p className="mt-2 text-2xl font-black text-white">{data.matches.length}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* UPDATED FOOTER WITH DEVELOPER CREDIT */}
      <footer className="border-t border-white/8 bg-black/15">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 text-sm text-white/55 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <p>Mathematics Department Intra Cricket Tournament • Published website dashboard</p>
          <div className="flex flex-col items-start gap-1 text-left lg:items-end lg:text-right">
            <p className="font-semibold text-emerald-200">Developed By Ahsan Khan (9th Batch)</p>
            
            <a href="#admin" className="text-emerald-200/80 transition hover:text-white">
              Admin Panel
            </a>
          </div>
        </div>
      </footer>

      {adminOpen && (
        <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm">
          <div className="absolute inset-y-0 right-0 flex w-full max-w-3xl">
            <div className="admin-scroll flex-1 overflow-y-auto border-l border-white/10 bg-[#07160f]/96 p-5 shadow-[0_0_0_1px_rgba(255,255,255,0.05),-30px_0_80px_rgba(0,0,0,0.35)] backdrop-blur-2xl sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-emerald-200/80">Admin Panel</p>
                  <h3 className="mt-2 text-3xl font-black text-white">Tournament Control Desk</h3>
                  <p className="mt-2 max-w-xl text-sm leading-7 text-white/65">
                    Manage tournament title, notice, match status, results and published player lists. All changes are saved in this browser automatically.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={closeAdminPanel}
                  className="rounded-full border border-white/10 bg-white/8 px-4 py-2 text-sm font-semibold text-white transition hover:border-white/20 hover:bg-white/12"
                >
                  Close
                </button>
              </div>

              {!adminUnlocked ? (
                <div className="mt-8 space-y-6 rounded-[2rem] border border-white/10 bg-white/6 p-6">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.28em] text-red-200/80">Protected Entry</p>
                    <h4 className="mt-2 text-2xl font-black text-white">Unlock admin controls</h4>
                    <p className="mt-3 text-sm leading-7 text-white/65">
                      This admin area is password protected. Use the password <span className="font-semibold text-white">Created#by#ahsan</span> to edit the tournament dashboard.
                    </p>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-[1fr_auto]">
                    <input
                      value={adminCodeInput}
                      onChange={(event) => setAdminCodeInput(event.target.value)}
                      placeholder="Enter admin password"
                      className={inputClasses}
                    />
                    <button
                      type="button"
                      onClick={handleUnlockAdmin}
                      className="rounded-2xl bg-gradient-to-r from-emerald-500 to-emerald-400 px-6 py-3 text-sm font-semibold text-[#052012] shadow-[0_18px_35px_rgba(16,185,129,0.35)]"
                    >
                      Unlock Panel
                    </button>
                  </div>
                  {adminMessage && (
                    <p className="rounded-2xl border border-white/10 bg-white/6 px-4 py-3 text-sm text-white/75">{adminMessage}</p>
                  )}
                </div>
              ) : (
                <div className="mt-8 space-y-8 pb-10">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full border border-emerald-400/25 bg-emerald-500/12 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-emerald-100">
                      Admin unlocked
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/8 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-white/65">
                      Auto-save active
                    </span>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="rounded-full border border-red-400/25 bg-red-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-red-100 transition hover:bg-red-500/15"
                    >
                      Reset demo data
                    </button>
                  </div>

                  {adminMessage && (
                    <p className="rounded-2xl border border-white/10 bg-white/6 px-4 py-3 text-sm text-white/75">{adminMessage}</p>
                  )}

                  <section className="space-y-5 rounded-[2rem] border border-white/10 bg-white/6 p-5">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-emerald-200/80">Tournament setup</p>
                      <h4 className="mt-2 text-2xl font-black text-white">Headlines &amp; notice</h4>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="sm:col-span-2">
                        <label className="mb-2 block text-sm text-white/70">Tournament title</label>
                        <input
                          value={data.title}
                          onChange={(event) => updateTournamentField("title", event.target.value)}
                          className={inputClasses}
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="mb-2 block text-sm text-white/70">Subtitle</label>
                        <textarea
                          value={data.subtitle}
                          onChange={(event) => updateTournamentField("subtitle", event.target.value)}
                          rows={3}
                          className={inputClasses}
                        />
                      </div>
                      <div>
                        <label className="mb-2 block text-sm text-white/70">Edition label</label>
                        <input
                          value={data.edition}
                          onChange={(event) => updateTournamentField("edition", event.target.value)}
                          className={inputClasses}
                        />
                      </div>
                      <div>
                        <label className="mb-2 block text-sm text-white/70">Main notice</label>
                        <input
                          value={data.notice}
                          onChange={(event) => updateTournamentField("notice", event.target.value)}
                          className={inputClasses}
                        />
                      </div>
                    </div>
                  </section>

                  <section className="space-y-5 rounded-[2rem] border border-white/10 bg-white/6 p-5">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-red-200/80">Fixtures &amp; results</p>
                      <h4 className="mt-2 text-2xl font-black text-white">Match management</h4>
                    </div>

                    <div className="space-y-5">
                      {data.matches.map((match) => {
                        const teamA = teamMap.get(match.teamA);
                        const teamB = teamMap.get(match.teamB);
                        if (!teamA || !teamB) return null;

                        return (
                          <div key={match.id} className="rounded-[1.75rem] border border-white/10 bg-black/10 p-5">
                            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                              <div>
                                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/45">{match.id}</p>
                                <h5 className="mt-1 text-xl font-black text-white">{teamA.name} vs {teamB.name}</h5>
                              </div>
                              <span className={`inline-flex w-fit rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] ${getStatusClasses(match.status)}`}>
                                {match.status}
                              </span>
                            </div>

                            <div className="mt-5 grid gap-4 sm:grid-cols-2">
                              <div>
                                <label className="mb-2 block text-sm text-white/70">Stage</label>
                                <input
                                  value={match.stage}
                                  onChange={(event) => updateMatchField(match.id, "stage", event.target.value)}
                                  className={inputClasses}
                                />
                              </div>
                              <div>
                                <label className="mb-2 block text-sm text-white/70">Status</label>
                                <select
                                  value={match.status}
                                  onChange={(event) =>
                                    updateMatchField(match.id, "status", event.target.value as MatchStatus)
                                  }
                                  className={inputClasses}
                                >
                                  <option className="bg-[#0a1812]" value="Scheduled">
                                    Scheduled
                                  </option>
                                  <option className="bg-[#0a1812]" value="Live">
                                    Live
                                  </option>
                                  <option className="bg-[#0a1812]" value="Completed">
                                    Completed
                                  </option>
                                </select>
                              </div>
                              <div>
                                <label className="mb-2 block text-sm text-white/70">Date</label>
                                <input
                                  type="date"
                                  value={match.date}
                                  onChange={(event) => updateMatchField(match.id, "date", event.target.value)}
                                  className={inputClasses}
                                />
                              </div>
                              <div>
                                <label className="mb-2 block text-sm text-white/70">Time</label>
                                <input
                                  type="time"
                                  value={match.time}
                                  onChange={(event) => updateMatchField(match.id, "time", event.target.value)}
                                  className={inputClasses}
                                />
                              </div>
                              <div className="sm:col-span-2">
                                <label className="mb-2 block text-sm text-white/70">Venue</label>
                                <input
                                  value={match.venue}
                                  onChange={(event) => updateMatchField(match.id, "venue", event.target.value)}
                                  className={inputClasses}
                                />
                              </div>
                              <div>
                                <label className="mb-2 block text-sm text-white/70">{teamA.name} score</label>
                                <input
                                  value={match.scoreA}
                                  onChange={(event) => updateMatchField(match.id, "scoreA", event.target.value)}
                                  className={inputClasses}
                                />
                              </div>
                              <div>
                                <label className="mb-2 block text-sm text-white/70">{teamB.name} score</label>
                                <input
                                  value={match.scoreB}
                                  onChange={(event) => updateMatchField(match.id, "scoreB", event.target.value)}
                                  className={inputClasses}
                                />
                              </div>
                              <div>
                                <label className="mb-2 block text-sm text-white/70">Winner</label>
                                <select
                                  value={match.winner ?? ""}
                                  onChange={(event) => updateMatchField(match.id, "winner", event.target.value)}
                                  className={inputClasses}
                                >
                                  <option className="bg-[#0a1812]" value="">
                                    No winner / tie / not decided
                                  </option>
                                  <option className="bg-[#0a1812]" value={teamA.id}>
                                    {teamA.name}
                                  </option>
                                  <option className="bg-[#0a1812]" value={teamB.id}>
                                    {teamB.name}
                                  </option>
                                </select>
                              </div>
                              <div>
                                <label className="mb-2 block text-sm text-white/70">Player of the match</label>
                                <input
                                  value={match.playerOfMatch}
                                  onChange={(event) => updateMatchField(match.id, "playerOfMatch", event.target.value)}
                                  className={inputClasses}
                                />
                              </div>
                              <div className="sm:col-span-2">
                                <label className="mb-2 block text-sm text-white/70">Published result text</label>
                                <textarea
                                  value={match.result}
                                  onChange={(event) => updateMatchField(match.id, "result", event.target.value)}
                                  rows={3}
                                  className={inputClasses}
                                />
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </section>

                  <section className="space-y-5 rounded-[2rem] border border-white/10 bg-white/6 p-5">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-emerald-200/80">Squad management</p>
                      <h4 className="mt-2 text-2xl font-black text-white">Team information &amp; player list</h4>
                    </div>

                    <div className="space-y-5">
                      {data.teams.map((team) => (
                        <div key={team.id} className="rounded-[1.75rem] border border-white/10 bg-black/10 p-5">
                          <div className="flex items-center gap-3">
                            <div
                              className="h-12 w-12 rounded-2xl shadow-[0_10px_25px_rgba(0,0,0,0.25)]"
                              style={{ background: `linear-gradient(135deg, ${team.color}, ${team.accent})` }}
                            />
                            <div>
                              <p className="text-xs uppercase tracking-[0.22em] text-white/45">{team.id}</p>
                              <h5 className="text-xl font-black text-white">{team.name}</h5>
                            </div>
                          </div>

                          <div className="mt-5 grid gap-4 sm:grid-cols-2">
                            <div className="sm:col-span-2">
                              <label className="mb-2 block text-sm text-white/70">Team name</label>
                              <input
                                value={team.name}
                                onChange={(event) => updateTeamField(team.id, "name", event.target.value)}
                                className={inputClasses}
                              />
                            </div>
                            <div>
                              <label className="mb-2 block text-sm text-white/70">Captain</label>
                              <input
                                value={team.captain}
                                onChange={(event) => updateTeamField(team.id, "captain", event.target.value)}
                                className={inputClasses}
                              />
                            </div>
                            <div>
                              <label className="mb-2 block text-sm text-white/70">Vice captain</label>
                              <input
                                value={team.viceCaptain}
                                onChange={(event) => updateTeamField(team.id, "viceCaptain", event.target.value)}
                                className={inputClasses}
                              />
                            </div>
                            <div>
                              <label className="mb-2 block text-sm text-white/70">Coach</label>
                              <input
                                value={team.coach}
                                onChange={(event) => updateTeamField(team.id, "coach", event.target.value)}
                                className={inputClasses}
                              />
                            </div>
                            <div>
                              <label className="mb-2 block text-sm text-white/70">Slogan</label>
                              <input
                                value={team.slogan}
                                onChange={(event) => updateTeamField(team.id, "slogan", event.target.value)}
                                className={inputClasses}
                              />
                            </div>
                            <div className="sm:col-span-2">
                              <label className="mb-2 block text-sm text-white/70">
                                Player list (15 names, one per line)
                              </label>
                              <textarea
                                value={team.players.map((player) => player.name).join("\n")}
                                onChange={(event) => updateRosterText(team.id, event.target.value)}
                                rows={8}
                                className={inputClasses}
                              />
                            </div>
                          </div>

                          <div className="mt-5 rounded-[1.5rem] border border-white/10 bg-white/6 p-4">
                            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                              <div>
                                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-red-200/80">Player photos</p>
                                <p className="mt-1 text-sm text-white/60">
                                  Upload an image for each player. Photos are saved in this browser automatically.
                                </p>
                              </div>
                            </div>

                            <div className="mt-4 grid gap-3 lg:grid-cols-2">
                              {team.players.map((player) => (
                                <div
                                  key={player.id}
                                  className="rounded-[1.25rem] border border-white/10 bg-black/10 p-3"
                                >
                                  <div className="flex items-center gap-3">
                                    <img
                                      src={player.image || createAvatar(player.name, team.color, team.accent)}
                                      alt={player.name}
                                      className="h-14 w-14 rounded-2xl border border-white/10 object-cover shadow-[0_14px_28px_rgba(0,0,0,0.25)]"
                                    />
                                    <div className="min-w-0 flex-1">
                                      <p className="truncate font-semibold text-white">{player.name}</p>
                                      <p className="text-xs uppercase tracking-[0.22em] text-white/45">Jersey #{player.jersey}</p>
                                    </div>
                                  </div>

                                  <div className="mt-3 flex flex-wrap gap-2">
                                    <label className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-white/10 bg-white/8 px-3 py-2 text-xs font-semibold text-white transition hover:border-white/20 hover:bg-white/12">
                                      Upload Photo
                                      <input
                                        type="file"
                                        accept="image/*"
                                        className="hidden"
                                        onChange={(event) => {
                                          void handlePlayerImageUpload(team.id, player.id, event.target.files?.[0]);
                                          event.currentTarget.value = "";
                                        }}
                                      />
                                    </label>
                                    {player.image && (
                                      <button
                                        type="button"
                                        onClick={() => removePlayerImage(team.id, player.id)}
                                        className="rounded-xl border border-red-400/20 bg-red-500/10 px-3 py-2 text-xs font-semibold text-red-100 transition hover:border-red-300/35 hover:bg-red-500/16"
                                      >
                                        Remove Photo
                                      </button>
                                    )}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}