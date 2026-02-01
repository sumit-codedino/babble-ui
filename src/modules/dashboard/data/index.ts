import { Step, Question } from "../types";

export const homeSteps: Step[] = [
    {
        id: 1,
        label: "AI Guided Q & A",
        description:
            "AI moderates the flow of questions and responses, ensuring clarity, relevance, and consistent insights.",
    },
    {
        id: 2,
        label: "Approx. 1 hr",
        description:
            "A carefully structured session designed to deliver meaningful insights within approximately one hour.",
    },
    {
        id: 3,
        label: "100% Confidential",
        description:
            "Built with strict data protection practices so every session remains private, secure, and compliant.",
    },
];

export const sampleQuestions: Question[] = [
    { text: "What brand do you trust more?" },
    { text: "Tell us about your last user experience." },
    { text: "Would you recommend it to a friend?" },
];
