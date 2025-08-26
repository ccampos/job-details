type ISODateString = string;

export interface Job {
    id: number;
    title: string;
    by: string;
    time: ISODateString;
    postedAt: number | null;
    url: string;
    score: number;
    type: string;
}
