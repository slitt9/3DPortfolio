export const studies = {
  "game-of-liars": {
    question:
      "What happens to a room full of players when a question takes too long to generate?",
    constraint:
      "Players share one round, but the question generator is an external service. If it stalls, everyone waits. The same risk comes back when the game checks an answer.",
    design:
      "I built the lobby and session system with Node.js and Express. JWTs identify players, Socket.IO carries live events between the React client and the server, and MongoDB stores application data.",
    choice:
      "I put time limits and fallback paths around Gemini question generation and answer validation. That gives up the option of waiting indefinitely for a better answer in exchange for keeping the round moving.",
    result:
      "In its first month, the game drew more than 125 unique visitors and hosted over 150 games.",
    next: "I’d measure the time players spend waiting at each stage, then compare completion rates for rounds that did and didn’t use a fallback.",
    flow: ["React client", "Socket.IO sessions", "Question & answer checks"],
  },
  dispatch: {
    question:
      "When a booking changes, which dispatch record should change with it?",
    constraint:
      "A shipment can span two months. The same container can appear on different jobs, and a follow-up email may include only one changed date. Treating every message as a complete booking would overwrite useful information.",
    design:
      "I designed a review workflow that considers an email and its attachments together. The proposed system uses Make, document recognition and an AI extraction step to prepare editable changes for the dispatcher’s existing spreadsheets.",
    choice:
      "A container number alone is a weak match. The design checks shipment references and context, preserves fields omitted from an update, and shows the previous and proposed values side by side. Approval adds a step, but keeps an uncertain match from silently changing the wrong job.",
    result:
      "The workflow specification covers new bookings, amendments and cancellations. It also defines when an ambiguous destination or a conflicting date needs human review.",
    next: "I’d test the matching rules against anonymized booking revisions and measure how often dispatchers correct a proposed match.",
    flow: [
      "Email & documents",
      "Proposed changes",
      "Dispatcher review",
      "Dispatch record",
    ],
  },
  "sikhya-punjab": {
    question:
      "How can learners hear the difference between their pronunciation and a reference?",
    constraint:
      "Recognizing a written letter and being able to say it are different skills. A learner needs a way to move between a symbol, its sound and their own attempt.",
    design:
      "I worked on a React and Vite learning application that pairs searchable Punjabi letter cards with phonetics, listening exercises and speaking practice. The interface uses styled-components.",
    choice:
      "The speaking exercise lets learners record and replay their voice alongside a reference. A waveform gives visual feedback while recording. Learners make the comparison themselves, so the interface avoids presenting a waveform as a pronunciation score.",
    result:
      "The app combines reading, speaking and listening practice with games and material on Punjabi history and culture.",
    next: "I’d test whether learners can find the right reference sound after getting a letter wrong, then shorten that path.",
    flow: ["Letter & phonetics", "Reference audio", "Record & compare"],
  },
  souvenote: {
    question:
      "How does a card move from an editable draft to a delivery request?",
    constraint:
      "The editor needs immediate feedback while the service needs a consistent record of the card, its owner and the delivery request.",
    design:
      "I developed card creation and delivery APIs in NestJS, built PostgreSQL schemas and migrations, and integrated Cognito and OAuth. The Next.js frontend uses Zustand for editor state. The wider product includes payment integration.",
    choice:
      "I separated the service layer from the editor. It adds a boundary to maintain, but delivery logic can change without being tied to the layout of the card editor. Database migrations make changes to stored records explicit.",
    result:
      "My RiipenUp work covered the creation and delivery endpoints, authentication and the database structure behind them.",
    next: "I’d test repeated delivery requests after a connection drops and verify that a retry cannot send a second card.",
    flow: ["Next.js editor", "NestJS services", "PostgreSQL"],
  },
  goodcode: {
    question: "Which parts of a pull request review should follow fixed rules?",
    constraint:
      "A formatting issue and a risky change in application logic need different kinds of review. Mixing them together makes it harder to see what deserves a closer look.",
    design:
      "I worked on a GitHub App that analyzes pull requests with Ruff, Black and Gemini. The tool brings Python linting, formatting checks and contextual feedback into the review process.",
    choice:
      "Ruff and Black handle repeatable checks. Gemini can flag issues that depend on context, but those findings need a reviewer’s judgment. A model suggestion carries less certainty than a failed formatting check.",
    result:
      "Reviewers can see potential security issues and technical debt alongside style findings before merging a change.",
    next: "I’d track which findings reviewers dismiss and use those examples to reduce repetitive feedback.",
    flow: ["Pull request", "Rule & model checks", "Review feedback"],
  },
};
export const featured = Object.keys(studies);
