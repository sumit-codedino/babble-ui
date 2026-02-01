export interface Respondent {
    id: string;
    name: string;
    email: string;
    sessionsCount: number;
    lastActive: string;
    status: "active" | "inactive";
}

export const mockRespondents: Respondent[] = [
    {
        id: "R001",
        name: "Vivek Tandel",
        email: "vivek@example.com",
        sessionsCount: 5,
        lastActive: "25 Jan 2024",
        status: "active",
    },
    {
        id: "R002",
        name: "Sarang Tandel",
        email: "sarang@example.com",
        sessionsCount: 8,
        lastActive: "26 Jan 2024",
        status: "active",
    },
    {
        id: "R003",
        name: "John Doe",
        email: "john@example.com",
        sessionsCount: 3,
        lastActive: "24 Jan 2024",
        status: "active",
    },
    {
        id: "R004",
        name: "Jane Smith",
        email: "jane@example.com",
        sessionsCount: 12,
        lastActive: "27 Jan 2024",
        status: "active",
    },
    {
        id: "R005",
        name: "Bob Johnson",
        email: "bob@example.com",
        sessionsCount: 6,
        lastActive: "20 Jan 2024",
        status: "inactive",
    },
    {
        id: "R006",
        name: "Alice Williams",
        email: "alice@example.com",
        sessionsCount: 9,
        lastActive: "28 Jan 2024",
        status: "active",
    },
];


