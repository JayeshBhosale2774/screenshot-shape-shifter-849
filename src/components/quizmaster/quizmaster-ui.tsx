import { useState, type FormEvent, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  Activity,
  ArrowRight,
  Award,
  BookOpenCheck,
  ChevronRight,
  CircleHelp,
  ClipboardList,
  FileSpreadsheet,
  GraduationCap,
  LayoutDashboard,
  Menu,
  NotebookPen,
  Plus,
  Trophy,
  Users,
  X,
} from "lucide-react";

const studentItems = [
  { label: "Dashboard", to: "/student/dashboard", icon: LayoutDashboard },
  { label: "Available quizzes", to: "/student/quizzes", icon: BookOpenCheck },
  { label: "My attempts", to: "/student/attempts", icon: Activity },
  { label: "Leaderboard", to: "/student/leaderboard", icon: Trophy },
  { label: "Profile", to: "/student/profile", icon: Users },
] as const;

const teacherItems = [
  { label: "Dashboard", to: "/teacher/dashboard", icon: LayoutDashboard },
  { label: "Create quiz", to: "/teacher/create-quiz", icon: Plus },
  { label: "Manage quizzes", to: "/teacher/manage-quizzes", icon: ClipboardList },
  { label: "Add questions", to: "/teacher/add-questions", icon: NotebookPen },
  { label: "Upload questions", to: "/teacher/upload-questions", icon: FileSpreadsheet },
  { label: "Student results", to: "/teacher/results", icon: Award },
] as const;

const pageInfo = {
  "student-dashboard": {
    eyebrow: "STUDENT SPACE",
    title: "Your learning dashboard",
    description: "Find a quiz, track your attempts, and keep your learning moving forward.",
  },
  "student-quizzes": {
    eyebrow: "STUDENT SPACE",
    title: "Available quizzes",
    description: "Quizzes shared by your teachers will appear here.",
  },
  "student-attempts": {
    eyebrow: "STUDENT SPACE",
    title: "My attempts",
    description: "Review your completed and in-progress quiz attempts.",
  },
  "student-leaderboard": {
    eyebrow: "STUDENT SPACE",
    title: "Leaderboard",
    description: "See rankings when results are available to compare.",
  },
  "student-profile": {
    eyebrow: "STUDENT SPACE",
    title: "Profile",
    description: "Your account details and learning preferences will live here.",
  },
  "teacher-dashboard": {
    eyebrow: "TEACHER SPACE",
    title: "Teaching dashboard",
    description: "Create quizzes, add questions, and review student results.",
  },
  "teacher-create-quiz": {
    eyebrow: "QUIZ BUILDER",
    title: "Create a quiz",
    description: "Start a quiz draft, then add questions before sharing it with students.",
  },
  "teacher-manage-quizzes": {
    eyebrow: "QUIZ BUILDER",
    title: "Manage quizzes",
    description: "Your quiz drafts and published quizzes will appear here.",
  },
  "teacher-add-questions": {
    eyebrow: "QUESTION BANK",
    title: "Add questions",
    description: "Write multiple-choice questions and mark the correct answer.",
  },
  "teacher-upload-questions": {
    eyebrow: "QUESTION BANK",
    title: "Upload questions",
    description: "Choose an Excel question sheet to prepare it for import.",
  },
  "teacher-results": {
    eyebrow: "TEACHER SPACE",
    title: "Student results",
    description: "Quiz results will appear here after students submit attempts.",
  },
} as const;

export type QuizMasterPageId = keyof typeof pageInfo;

export function quizMasterHead(title: string) {
  const description = "Quiz and learning management for students and teachers.";
  return {
    meta: [
      { title: `${title} | QuizMaster` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | QuizMaster` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}

function NavigationPanel({
  pathname,
  onNavigate,
}: {
  pathname: string;
  onNavigate: () => void;
}) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex h-[84px] items-center gap-3 border-b border-sidebar-border px-6">
        <div className="grid size-10 place-items-center rounded-xl bg-sidebar-primary text-sidebar-primary-foreground">
          <GraduationCap className="size-5" aria-hidden="true" />
        </div>
        <div>
          <p className="text-[17px] font-bold tracking-tight">QuizMaster</p>
          <p className="mt-0.5 text-[11px] text-sidebar-foreground/60">ONLINE QUIZ MANAGEMENT</p>
        </div>
      </div>

      <nav aria-label="Main navigation" className="flex-1 overflow-y-auto px-3 py-6">
        <NavGroup
          title="STUDENT"
          items={studentItems}
          pathname={pathname}
          onNavigate={onNavigate}
        />
        <NavGroup
          title="TEACHER"
          items={teacherItems}
          pathname={pathname}
          onNavigate={onNavigate}
        />
      </nav>

      <div className="m-3 rounded-xl border border-sidebar-border bg-sidebar-accent/70 p-4">
        <div className="mb-2 flex items-center gap-2 text-sm font-medium">
          <CircleHelp className="size-4 text-sidebar-primary" aria-hidden="true" />
          Need a hand?
        </div>
        <p className="text-xs leading-relaxed text-sidebar-foreground/65">
          Your quiz workspace is ready to set up.
        </p>
      </div>
    </div>
  );
}

function NavGroup({
  title,
  items,
  pathname,
  onNavigate,
}: {
  title: string;
  items: readonly { label: string; to: string; icon: typeof LayoutDashboard }[];
  pathname: string;
  onNavigate: () => void;
}) {
  return (
    <section className="mb-7" aria-label={`${title.toLowerCase()} pages`}>
      <p className="mb-2 px-3 text-[10px] font-semibold tracking-[0.16em] text-sidebar-foreground/45">
        {title}
      </p>
      <div className="space-y-1">
        {items.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.to;
          return (
            <Link
              key={item.to}
              to={item.to}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={`group flex min-h-10 items-center gap-3 rounded-lg px-3 text-[13px] transition-colors ${
                active
                  ? "bg-sidebar-primary font-semibold text-sidebar-primary-foreground shadow-sm"
                  : "text-sidebar-foreground/75 hover:bg-sidebar-accent hover:text-sidebar-foreground"
              }`}
            >
              <Icon className="size-[17px] shrink-0" aria-hidden="true" />
              <span className="min-w-0 flex-1 truncate">{item.label}</span>
              {active && <ChevronRight className="size-3.5 opacity-70" aria-hidden="true" />}
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export function QuizMasterShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [mobileOpen, setMobileOpen] = useState(false);
  const currentPage = Object.entries(pageInfo).find(([key]) => {
    const item = [...studentItems, ...teacherItems].find((entry) => entry.to === pathname);
    return item?.label.toLowerCase().replaceAll(" ", "-") === key.split("-").slice(1).join("-");
  });
  const title = currentPage?.[1].title ?? "QuizMaster";
  const section = pathname.startsWith("/teacher") ? "Teacher workspace" : "Student workspace";

  return (
    <div className="min-h-screen bg-background text-foreground lg:grid lg:grid-cols-[252px_minmax(0,1fr)]">
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-[252px] flex-col bg-sidebar text-sidebar-foreground lg:flex">
        <NavigationPanel pathname={pathname} onNavigate={() => undefined} />
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            aria-label="Close navigation"
            className="absolute inset-0 bg-foreground/35"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="absolute inset-y-0 left-0 w-[min(85vw,300px)] bg-sidebar text-sidebar-foreground shadow-2xl">
            <div className="absolute right-3 top-5 z-10">
              <button
                aria-label="Close navigation"
                onClick={() => setMobileOpen(false)}
                className="grid size-9 place-items-center rounded-lg text-sidebar-foreground hover:bg-sidebar-accent"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>
            <NavigationPanel pathname={pathname} onNavigate={() => setMobileOpen(false)} />
          </aside>
        </div>
      )}

      <div className="min-w-0 lg:col-start-2">
        <header className="sticky top-0 z-10 flex h-[72px] items-center justify-between border-b border-border bg-card/95 px-4 backdrop-blur sm:px-7 lg:px-10">
          <div className="flex min-w-0 items-center gap-3">
            <button
              className="grid size-9 shrink-0 place-items-center rounded-lg border border-border text-foreground transition-colors hover:bg-muted lg:hidden"
              aria-label="Open navigation"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
            >
              <Menu className="size-4" aria-hidden="true" />
            </button>
            <div className="min-w-0">
              <p className="truncate text-xs text-muted-foreground">{section}</p>
              <p className="truncate text-sm font-semibold">{title}</p>
            </div>
          </div>
          <div className="ml-4 flex shrink-0 items-center gap-3">
            <span className="hidden rounded-full border border-border bg-background px-3 py-1.5 text-[11px] font-medium text-muted-foreground sm:inline-flex">
              Workspace preview
            </span>
            <span className="grid size-9 place-items-center rounded-full bg-secondary text-secondary-foreground" aria-label="QuizMaster account">
              <GraduationCap className="size-4" aria-hidden="true" />
            </span>
          </div>
        </header>
        <main className="mx-auto w-full max-w-[1320px] px-4 pb-14 pt-8 sm:px-7 sm:pt-10 lg:px-10">
          {children}
        </main>
      </div>
    </div>
  );
}

function PageHeading({ page }: { page: QuizMasterPageId }) {
  const info = pageInfo[page];
  return (
    <div className="mb-8">
      <p className="mb-2 text-[10px] font-bold tracking-[0.17em] text-primary">{info.eyebrow}</p>
      <h1 className="text-2xl font-bold tracking-tight sm:text-[30px]">{info.title}</h1>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">{info.description}</p>
    </div>
  );
}

function EmptyState({
  icon: Icon,
  title,
  description,
  action,
}: {
  icon: typeof BookOpenCheck;
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-dashed border-border bg-card px-6 py-14 text-center sm:px-10">
      <div className="mx-auto mb-4 grid size-14 place-items-center rounded-2xl bg-secondary text-primary">
        <Icon className="size-6" aria-hidden="true" />
      </div>
      <h2 className="text-base font-semibold">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">{description}</p>
      {action && <div className="mt-6 flex justify-center">{action}</div>}
    </div>
  );
}

function PrimaryLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link
      to={to}
      className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      {children}
      <ArrowRight className="size-4" aria-hidden="true" />
    </Link>
  );
}

function Dashboard({ teacher }: { teacher: boolean }) {
  if (teacher) {
    return (
      <>
        <div className="mb-7 grid gap-4 md:grid-cols-[minmax(0,1.4fr)_minmax(260px,0.8fr)]">
          <section className="overflow-hidden rounded-2xl bg-primary p-7 text-primary-foreground sm:p-9">
            <p className="text-xs font-semibold tracking-wide text-primary-foreground/75">QUIZMASTER WORKSPACE</p>
            <h2 className="mt-3 max-w-lg text-2xl font-bold tracking-tight sm:text-3xl">Build a quiz, one question at a time.</h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-primary-foreground/80">
              Your teaching tools are ready. Start a draft or add questions to your question bank.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <PrimaryLink to="/teacher/create-quiz">Create a quiz</PrimaryLink>
              <Link to="/teacher/add-questions" className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-primary-foreground/30 px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10">
                Add questions
              </Link>
            </div>
          </section>
          <div className="rounded-2xl border border-border bg-card p-6 sm:p-7">
            <p className="text-sm font-semibold">Your workspace</p>
            <p className="mt-1 text-xs text-muted-foreground">A place for your quiz activity and results.</p>
            <div className="mt-6">
              <EmptyState
                icon={ClipboardList}
                title="No quizzes yet"
                description="Create your first quiz to begin building your teaching workspace."
                action={<PrimaryLink to="/teacher/create-quiz">Create quiz</PrimaryLink>}
              />
            </div>
          </div>
        </div>
        <QuickLinks
          title="Continue setting up"
          links={[
            { label: "Manage quizzes", detail: "Review your quiz drafts", to: "/teacher/manage-quizzes", icon: ClipboardList },
            { label: "Upload questions", detail: "Prepare an Excel question sheet", to: "/teacher/upload-questions", icon: FileSpreadsheet },
            { label: "Student results", detail: "Review submitted attempts", to: "/teacher/results", icon: Award },
          ]}
        />
      </>
    );
  }

  return (
    <>
      <div className="mb-7 grid gap-4 md:grid-cols-[minmax(0,1.4fr)_minmax(260px,0.8fr)]">
        <section className="overflow-hidden rounded-2xl bg-primary p-7 text-primary-foreground sm:p-9">
          <p className="text-xs font-semibold tracking-wide text-primary-foreground/75">YOUR LEARNING SPACE</p>
          <h2 className="mt-3 max-w-lg text-2xl font-bold tracking-tight sm:text-3xl">A fresh start for your next quiz.</h2>
          <p className="mt-3 max-w-xl text-sm leading-6 text-primary-foreground/80">
            When your teacher shares a quiz, you’ll find it here and can keep track of your attempts.
          </p>
          <div className="mt-6">
            <PrimaryLink to="/student/quizzes">Browse available quizzes</PrimaryLink>
          </div>
        </section>
        <div className="rounded-2xl border border-border bg-card p-6 sm:p-7">
          <p className="text-sm font-semibold">Your activity</p>
          <p className="mt-1 text-xs text-muted-foreground">Completed and in-progress quiz attempts.</p>
          <div className="mt-6">
            <EmptyState
              icon={Activity}
              title="No activity yet"
              description="Your quiz attempts will show here after you begin a quiz."
              action={<PrimaryLink to="/student/attempts">View my attempts</PrimaryLink>}
            />
          </div>
        </div>
      </div>
      <QuickLinks
        title="Your learning tools"
        links={[
          { label: "Available quizzes", detail: "Find a quiz to take", to: "/student/quizzes", icon: BookOpenCheck },
          { label: "My attempts", detail: "Review your quiz history", to: "/student/attempts", icon: Activity },
          { label: "Leaderboard", detail: "See rankings when available", to: "/student/leaderboard", icon: Trophy },
        ]}
      />
    </>
  );
}

function QuickLinks({
  title,
  links,
}: {
  title: string;
  links: { label: string; detail: string; to: string; icon: typeof BookOpenCheck }[];
}) {
  return (
    <section>
      <div className="mb-4 flex items-end justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold">{title}</h2>
          <p className="mt-1 text-xs text-muted-foreground">Pick up where you want to go next.</p>
        </div>
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        {links.map((link) => {
          const Icon = link.icon;
          return (
            <Link key={link.to} to={link.to} className="group flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition-all hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-sm">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-secondary text-primary">
                <Icon className="size-[18px]" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-semibold">{link.label}</span>
                <span className="mt-1 block truncate text-xs text-muted-foreground">{link.detail}</span>
              </span>
              <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" aria-hidden="true" />
            </Link>
          );
        })}
      </div>
    </section>
  );
}

function QuizDraftForm() {
  const [status, setStatus] = useState("");
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("Your quiz details are ready for a preview. Saving and publishing require a connected server.");
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5 rounded-2xl border border-border bg-card p-5 sm:p-7">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium sm:col-span-2">
          Quiz title
          <input required name="title" placeholder="Enter a quiz title" className="h-11 rounded-lg border border-input bg-background px-3 text-sm font-normal outline-hidden transition focus:border-ring focus:ring-3 focus:ring-ring/20" />
        </label>
        <label className="grid gap-2 text-sm font-medium sm:col-span-2">
          Description <span className="font-normal text-muted-foreground">(optional)</span>
          <textarea name="description" rows={3} placeholder="What should students know before they begin?" className="resize-y rounded-lg border border-input bg-background px-3 py-2.5 text-sm font-normal outline-hidden transition focus:border-ring focus:ring-3 focus:ring-ring/20" />
        </label>
        <label className="grid max-w-xs gap-2 text-sm font-medium">
          Time limit <span className="font-normal text-muted-foreground">(minutes)</span>
          <input required name="duration" type="number" min="1" placeholder="e.g. 20" className="h-11 rounded-lg border border-input bg-background px-3 text-sm font-normal outline-hidden transition focus:border-ring focus:ring-3 focus:ring-ring/20" />
        </label>
      </div>
      <div className="flex flex-wrap items-center gap-3 border-t border-border pt-5">
        <button type="submit" className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90">
          Prepare quiz draft <ArrowRight className="size-4" aria-hidden="true" />
        </button>
        <Link to="/teacher/add-questions" className="inline-flex min-h-10 items-center justify-center rounded-lg border border-border bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-muted">
          Add questions
        </Link>
      </div>
      {status && <p role="status" className="rounded-lg bg-secondary px-4 py-3 text-sm text-secondary-foreground">{status}</p>}
      <p className="text-xs leading-5 text-muted-foreground">This preview doesn’t save quiz details. A connected backend is needed before drafts can be stored or shared.</p>
    </form>
  );
}

function QuestionsEditor() {
  const [question, setQuestion] = useState("");
  const [choices, setChoices] = useState(["", "", "", ""]);
  const [correct, setCorrect] = useState("0");
  const [addedCount, setAddedCount] = useState(0);
  const [status, setStatus] = useState("");

  function addQuestion(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAddedCount((count) => count + 1);
    setQuestion("");
    setChoices(["", "", "", ""]);
    setCorrect("0");
    setStatus(`Question ${addedCount + 1} added to this session’s preview. It has not been saved.`);
  }

  function updateChoice(index: number, value: string) {
    setChoices((current) => current.map((choice, choiceIndex) => choiceIndex === index ? value : choice));
  }

  return (
    <form onSubmit={addQuestion} className="rounded-2xl border border-border bg-card p-5 sm:p-7">
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <h2 className="text-base font-semibold">Multiple-choice question</h2>
          <p className="mt-1 text-xs text-muted-foreground">Add four answer options and choose the correct one.</p>
        </div>
        <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">{addedCount} in this session</span>
      </div>
      <label className="grid gap-2 text-sm font-medium">
        Question
        <textarea required value={question} onChange={(event) => setQuestion(event.target.value)} rows={3} placeholder="Write your question here" className="resize-y rounded-lg border border-input bg-background px-3 py-2.5 text-sm font-normal outline-hidden transition focus:border-ring focus:ring-3 focus:ring-ring/20" />
      </label>
      <fieldset className="mt-5 grid gap-3 sm:grid-cols-2">
        <legend className="mb-3 text-sm font-medium">Answer options</legend>
        {choices.map((choice, index) => (
          <label key={index} className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-2">
            <input type="radio" name="correct-answer" value={String(index)} checked={correct === String(index)} onChange={(event) => setCorrect(event.target.value)} aria-label={`Set option ${String.fromCharCode(65 + index)} as correct`} className="accent-primary" />
            <input required value={choice} onChange={(event) => updateChoice(index, event.target.value)} placeholder={`Option ${String.fromCharCode(65 + index)}`} aria-label={`Option ${String.fromCharCode(65 + index)}`} className="h-11 min-w-0 rounded-lg border border-input bg-background px-3 text-sm outline-hidden transition focus:border-ring focus:ring-3 focus:ring-ring/20" />
          </label>
        ))}
      </fieldset>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button type="submit" className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90">
          <Plus className="size-4" aria-hidden="true" /> Add question
        </button>
        <Link to="/teacher/upload-questions" className="inline-flex min-h-10 items-center justify-center rounded-lg border border-border px-4 py-2 text-sm font-medium hover:bg-muted">Upload an Excel sheet</Link>
      </div>
      {status && <p role="status" className="mt-4 rounded-lg bg-secondary px-4 py-3 text-sm text-secondary-foreground">{status}</p>}
      <p className="mt-4 text-xs leading-5 text-muted-foreground">Questions are held only in this page session until a connected server is available.</p>
    </form>
  );
}

function QuestionUpload() {
  const [fileName, setFileName] = useState("");
  const [message, setMessage] = useState("");
  return (
    <section className="rounded-2xl border border-border bg-card p-5 sm:p-7">
      <div className="flex flex-col items-center rounded-xl border border-dashed border-border bg-muted/40 px-5 py-12 text-center">
        <span className="mb-4 grid size-12 place-items-center rounded-xl bg-secondary text-primary"><FileSpreadsheet className="size-5" aria-hidden="true" /></span>
        <h2 className="text-base font-semibold">Choose an Excel file</h2>
        <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">Select a .xlsx or .xls file. Import and validation will be available after the question service is connected.</p>
        <label className="mt-5 inline-flex min-h-10 cursor-pointer items-center justify-center rounded-lg border border-border bg-card px-4 py-2 text-sm font-semibold transition-colors hover:bg-muted">
          Browse files
          <input type="file" accept=".xlsx,.xls" className="sr-only" onChange={(event) => {
            const file = event.currentTarget.files?.[0];
            setFileName(file?.name ?? "");
            setMessage(file ? "File selected. It has not been uploaded or imported." : "");
          }} />
        </label>
        {fileName && <p className="mt-4 max-w-full truncate text-sm font-medium">{fileName}</p>}
        {message && <p role="status" className="mt-2 text-xs text-muted-foreground">{message}</p>}
      </div>
      <div className="mt-5 rounded-lg bg-secondary/60 px-4 py-3 text-xs leading-5 text-secondary-foreground">
        <span className="font-semibold">File format:</span> use an Excel workbook with one question per row. No file is sent or saved in this preview.
      </div>
    </section>
  );
}

export function QuizMasterPage({ page }: { page: QuizMasterPageId }) {
  const info = pageInfo[page];
  let content: ReactNode;

  if (page === "student-dashboard") {
    content = <Dashboard teacher={false} />;
  } else if (page === "teacher-dashboard") {
    content = <Dashboard teacher />;
  } else if (page === "teacher-create-quiz") {
    content = <QuizDraftForm />;
  } else if (page === "teacher-add-questions") {
    content = <QuestionsEditor />;
  } else if (page === "teacher-upload-questions") {
    content = <QuestionUpload />;
  } else if (page === "student-quizzes") {
    content = <EmptyState icon={BookOpenCheck} title="No quizzes available" description="When a teacher shares a quiz with you, it will appear here." />;
  } else if (page === "student-attempts") {
    content = <EmptyState icon={Activity} title="No attempts yet" description="Your completed and in-progress attempts will appear here after you start a quiz." />;
  } else if (page === "student-leaderboard") {
    content = <EmptyState icon={Trophy} title="No rankings yet" description="Leaderboard entries will appear when real quiz results are available." />;
  } else if (page === "student-profile") {
    content = <EmptyState icon={Users} title="Profile details aren’t connected" description="Account and profile information will appear when sign-in and profile storage are set up." />;
  } else if (page === "teacher-manage-quizzes") {
    content = <EmptyState icon={ClipboardList} title="No quizzes to manage" description="Quiz drafts and published quizzes will appear here after they are saved." action={<PrimaryLink to="/teacher/create-quiz">Create a quiz</PrimaryLink>} />;
  } else {
    content = <EmptyState icon={Award} title="No results yet" description="Student results will appear here after a quiz has been completed and submitted." />;
  }

  return (
    <>
      <PageHeading page={page} />
      {content}
    </>
  );
}

export const quizMasterPages = pageInfo;