export type Event = {
    id: number;
    ownerId: number;
    title: string;
    description?: string | null;
    startsAt: string;
    endsAt: string;
    location?: string | null;
}