export interface Listener {
    id: string;
    name: string;
    email: string;
    sessionsCount: number;
    lastActive: string;
    status: "active" | "inactive";
}

export const mockListeners: Listener[] = [
    {
        id: "L001",
        name: "Vivek Tandel",
        email: "vivek@example.com",
        sessionsCount: 10,
        lastActive: "28 Jan 2024",
        status: "active",
    },
    {
        id: "L002",
        name: "Sarang Tandel",
        email: "sarang@example.com",
        sessionsCount: 7,
        lastActive: "27 Jan 2024",
        status: "active",
    },
    {
        id: "L003",
        name: "Mike Brown",
        email: "mike@example.com",
        sessionsCount: 15,
        lastActive: "29 Jan 2024",
        status: "active",
    },
    {
        id: "L004",
        name: "Sarah Davis",
        email: "sarah@example.com",
        sessionsCount: 4,
        lastActive: "22 Jan 2024",
        status: "inactive",
    },
    {
        id: "L005",
        name: "Tom Wilson",
        email: "tom@example.com",
        sessionsCount: 8,
        lastActive: "26 Jan 2024",
        status: "active",
    },
];


