import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  beforeLoad: () => {
    throw redirect({ to: "/student/dashboard" });
  },
  head: () => ({
    meta: [
      { title: "QuizMaster — Online Quiz Management" },
      { name: "description", content: "Quiz and learning management for students and teachers." },
      { property: "og:title", content: "QuizMaster — Online Quiz Management" },
      { property: "og:description", content: "Quiz and learning management for students and teachers." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});
