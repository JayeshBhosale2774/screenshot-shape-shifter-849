import { createFileRoute } from "@tanstack/react-router";
import { QuizMasterPage, quizMasterHead } from "../components/quizmaster/quizmaster-ui";

export const Route = createFileRoute("/student/attempts")({
  head: () => quizMasterHead("My Attempts"),
  component: () => <QuizMasterPage page="student-attempts" />,
});