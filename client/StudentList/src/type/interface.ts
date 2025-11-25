export interface Student {
    id: number;
    name: string;
    age: number;
    gender: string;
    className: string;
}   
export type initialStudentState = {
    status: "idle" | "pending" | "success" | "failed";
    data:Student[];
    error:null|undefined|string
}