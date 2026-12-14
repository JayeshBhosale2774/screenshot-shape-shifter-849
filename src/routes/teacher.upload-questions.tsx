import { createFileRoute } from "@tanstack/react-router";
import { QuizMasterPage, quizMasterHead } from "../components/quizmaster/quizmaster-ui";

export const Route = createFileRoute("/teacher/upload-questions")({
  head: () => quizMasterHead("Upload Questions"),
  component: () => <QuizMasterPage page="teacher-upload-questions" />,
});