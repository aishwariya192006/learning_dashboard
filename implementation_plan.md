# Goal: Structured Lesson UI and Prompt Update

## User Review Required

> [!IMPORTANT]
> The new lesson rendering introduces a navigation bar, glassmorphic cards, syntax highlighting, and a sandbox button. Please confirm:
> - Preferred gradient colors for chapter headers (default: indigo→purple).
> - Whether to reuse existing `CodeSandbox` component for the "Start in Sandbox" action or create a new modal.
> - If the navigation bar should be sticky at top of the lesson view.

## Open Questions

> [!CAUTION]
> - Should the "Mark as Complete" button directly call the existing progress endpoint (currently `onProgressUpdate` expects a percentage) or a new API?
> - Do you want the practice exercise hint to be collapsible by default (closed) or expanded?
> - Confirm that the `courseTitle` is available on the `doc` object in the backend (LearningPath or Course). If not, should we fetch it separately?

## Proposed Changes

---
### Backend
- **File:** [lessonRoutes.js](file:///c:/Users/abiaj/Desktop/learning%20path%20dashboard/backend/routes/lessonRoutes.js)
- Ensure `courseTitle` is derived safely (`doc.title ?? doc.name ?? ''`).
- Updated prompt to the structured JSON schema with `max_tokens: 2000`.
- No other files touched.

---
### Frontend Component
- **File:** [AILessonViewer.jsx](file:///c:/Users/abiaj/Desktop/learning%20path%20dashboard/frontend/src/components/AILessonViewer.jsx) (replace existing content).
- Add a **ChapterNavigationBar** with pill buttons (Intro, Concepts, Code, Mistakes, Practice, Summary) that scroll to respective sections.
- Refactor lesson rendering into six chapter components (IntroChapter, ConceptsChapter, CodeWalkthroughChapter, MistakesChapter, PracticeChapter, SummaryChapter).
- Each chapter wrapped in a glassmorphic card (`bg-white/5 backdrop-blur-md border border-white/10 rounded-xl shadow-lg`).
- Use `react-syntax-highlighter` for code blocks with a dark theme.
- Render icons from `lucide-react` (Rocket for intro, BookOpen for concepts, Code2 for code, AlertTriangle for mistakes, Lightbulb for practice, CheckCircle for summary).
- Add smooth scroll behavior (`scroll-behavior: smooth;`).
- Implement "Start in Sandbox" button that copies the `practiceExercise.task` into the existing `CodeSandbox` component via a new prop `initialCode` (reuse component).
- Add "Mark as Complete" button that calls `onProgressUpdate(100)` and shows a toast.
- Update progress HUD to reflect new milestones (read intro, run code, complete practice, finish).
- Ensure mobile responsive: stack navigation pills vertically on small screens, cards take full width.

---
### Styles
- Extend `index.css` (or a new `LessonViewer.css`) with glassmorphic utilities and gradient header text (`bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-purple-500`).
- Add CSS for sticky navigation bar and pill button active state.

## Verification Plan

### Automated Tests
- Run `npm run dev` for both backend and frontend.
- Use the existing mock lesson (since API key may be missing) to verify JSON fields map to UI components.
- Check that navigation pills scroll to correct sections.
- Ensure sandbox button populates `CodeSandbox` with the practice code.
- Verify progress percentages update at 25%, 50%, 75%, 100%.

### Manual Verification
- Open a course module in the browser.
- Confirm each chapter displays correctly with icons and glass effect.
- Test navigation bar clicking.
- Run the code example and ensure sandbox appears.
- Complete the practice exercise and click "Mark as Complete"; observe a toast and progress bar reach 100%.
- Test on mobile viewport (responsive).
