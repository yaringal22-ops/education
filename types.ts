
import React from 'react';

export type SubjectKey = 
    | 'cs' 
    | 'math' 
    | 'bio' 
    | 'physics' 
    | 'chemistry' 
    | 'humanities'
    | 'arab'
    | 'literature'
    | 'hebrew'
    | 'geography'
    | 'history'
    | 'cinema'
    | 'philosophy'
    | 'art'
    | 'communication'
    | 'civics'
    | 'social';

export interface SubjectData {
    title: string;
    desc: string;
    icon: React.ReactNode;
    color: string;
    subTopics?: string[];
    benefits?: string[];
}

export interface SubjectsMap {
    [key: string]: SubjectData;
}

export interface Feature {
    title: string;
    desc: string;
    icon: React.ReactNode;
}

export interface Testimonial {
    quote: string;
    name: string;
    role: string;
    initial: string;
}

export interface FaqItem {
    question: string;
    answer: string;
}
