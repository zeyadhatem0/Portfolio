import { Popflix, Task, Grocery, Faster, Portfolio, Dashboard } from "@/assets/images/images";
import { StaticImageData } from "next/image";
import { IconType } from "react-icons";
import { SiNextdotjs, SiTailwindcss, SiThemoviedatabase, SiTypescript } from "react-icons/si";




export type Tech = {
    name: string;
    icon: IconType;
    color?: string;
};

export type Project = {
    id: number;
    subTitle: string;
    title: string;
    description: string;
    image: typeof Popflix;
    lib?: string[];
    list?: {
        [key: string]: string;
    };
    tech: Tech[];
    github: string;
    linkedin: string;
    demo: string;
    videoLink: string;
    poster: string;
};

export const projects: Project[] = [
    {
        id: 1,
        subTitle: "popflix",
        title: "Popflix",
        description:
            "A movie discovery app where users can search, browse trending titles and save favorites.",
        image: Popflix,
        tech: [
            { name: "Next.js", icon: SiNextdotjs },
            { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
            { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
            { name: "TMDB API", icon: SiThemoviedatabase, color: "#01B4E4" },
        ],
        github: "https://github.com/username/popflix",
        linkedin: "https://www.linkedin.com/in/username",
        demo: "https://popflix.example.com",
        videoLink: "https://res.cloudinary.com/hnmpedxc/video/upload/q_auto,f_auto,w_720/hero_video",
        poster: "https://res.cloudinary.com/hnmpedxc/image/upload/v1792756267/hero_video_-_frame_at_0m0s.jpg"
    },
    {
        id: 2,
        subTitle: "popflix",
        title: "Popflix",
        description:
            "A movie discovery app where users can search, browse trending titles and save favorites.",
        image: Popflix,
        tech: [
            { name: "Next.js", icon: SiNextdotjs },
            { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
            { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
            { name: "TMDB API", icon: SiThemoviedatabase, color: "#01B4E4" },
        ],
        github: "https://github.com/username/popflix",
        linkedin: "https://www.linkedin.com/in/username",
        demo: "https://popflix.example.com",
        videoLink: "https://res.cloudinary.com/hnmpedxc/video/upload/q_auto,f_auto,w_1920/hero_video",
        poster: "https://res.cloudinary.com/hnmpedxc/image/upload/v1792756267/hero_video_-_frame_at_0m0s.jpg"
    },
    {
        id: 3,
        subTitle: "popflix",
        title: "Popflix",
        description:
            "A movie discovery app where users can search, browse trending titles and save favorites.",
        image: Popflix,
        tech: [
            { name: "Next.js", icon: SiNextdotjs },
            { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
            { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
            { name: "TMDB API", icon: SiThemoviedatabase, color: "#01B4E4" },
        ],
        github: "https://github.com/username/popflix",
        linkedin: "https://www.linkedin.com/in/username",
        demo: "https://popflix.example.com",
        videoLink: "https://res.cloudinary.com/hnmpedxc/video/upload/q_auto,f_auto,w_1920/hero_video",
        poster: "https://res.cloudinary.com/hnmpedxc/image/upload/v1792756267/hero_video_-_frame_at_0m0s.jpg"
    },
];