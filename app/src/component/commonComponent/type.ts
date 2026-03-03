import { ReactNode } from "react";

export interface SectioTitleProps {
    title?:string;
    color?:string;
    fontSize?:number;
}

export interface CustomTableProps {
tableHeaders?:string[];
children?:ReactNode;
}