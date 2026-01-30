import React, { useState } from "react";
import bgImage from "../assets/backgroundImg1.png";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

const codingProfiles = [
    {
        name: "LeetCode",
        url: "https://leetcode.com/u/Ch_Teja/",
        desc: "250+ problems*",
    },
    {
        name: "GeeksforGeeks",
        url: "https://www.geeksforgeeks.org/profile/chdtnvpkwzf4",
        desc: "150+ problems*",
    },
    {
        name: "Codeforces",
        url: "https://codeforces.com/profile/Ch_Teja_",
        desc: "Pupil, Solved 100+ problems*",
    },

    {
        name: "HackerRank",
        url: "https://www.hackerrank.com/profile/chdtnvprasad",
        desc: "4★ C++, 3★ Java",
    },
];

const certifications = [
    {
        title: "AWS Cloud Practitioner Essentials",
        issuer: "Amazon Web Services",
        link: "https://skillbuilder.aws/f097940a-56a2-44e5-9c1f-7c56640a051a",
    },
    {
        title: "MongoDB Associate Database Administrator",
        issuer: "MongoDB University",
        link: "https://www.mongodb.com/100-certification/mongodb-essential-training",
    },
    {
        title: "OCI Generative AI Professional",
        issuer: "Oracle Cloud Infrastructure",
        link: "https://catalog-education.oracle.com/pls/certview/sharebadge?id=6412F9B5F97600DF0429015ADBE708BD03F315D36E131F47565744D06D5A36B8",
    },
    {
        title: "OCI DevOps Professional",
        issuer: "Oracle Cloud Infrastructure",
        link: "https://catalog-education.oracle.com/pls/certview/sharebadge?id=0D2FD7A6704EC7E1E127D2D35A33EC9676DD54D48A431E31C855395599BE5B25",
    },
    {
        title: "JavaScript Essentials 1",
        issuer: "Cisco Networking Academy",
        link: "https://www.credly.com/earner/earned/badge/6b81e453-da7c-437c-9e2f-3c302e45c770",
    },
    {
        title: "C++ Essentials",
        issuer: "Cisco Networking Academy",
        link: "https://www.credly.com/earner/earned/badge/da2e5df2-d7a4-4d3f-b32a-f0927dfdc7b4",
    },
    {
        title: "HTML Essentials",
        issuer: "Cisco Networking Academy",
        link: "https://www.credly.com/earner/earned/badge/89ad93b6-688b-4c64-89e5-947bf831db88",
    },
    {
        title: "CSS Essentials",
        issuer: "Cisco Networking Academy",
        link: "https://www.credly.com/earner/earned/badge/f607a6b4-69b4-4373-9b74-7eac6d61e61d",
    },
    {
        title: "SQL Intermediate",
        issuer: "Hackerrank",
        link: "https://www.hackerrank.com/certificates/436950d119fa",
    },
];

const achievements = [
    "Secured an All-India Rank of 3885 in the NECT (National Engineering Competency Test)",
];

const tabs = ["Coding Profiles", "Certifications", "Achievements"];

const Achievements = () => {
    const [activeTab, setActiveTab] = useState("Coding Profiles");

    const renderContent = () => {
        switch (activeTab) {
            case "Coding Profiles":
                return (
                    <ul className="space-y-3 text-sm sm:text-base">
                        {" "}
                        {codingProfiles.map((profile, idx) => (
                            <li
                                key={idx}
                                className="flex min-w-0 flex-col sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-4 text-white"
                            >
                                <span>
                                    <span className="font-bold">
                                        {profile.name}
                                    </span>
                                    : {profile.desc}
                                </span>
                                <a
                                    href={profile.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="break-words sm:whitespace-nowrap text-orange-300 underline hover:text-orange-400 whitespace-nowrap"
                                >
                                    Challa_Teja
                                </a>
                            </li>
                        ))}
                    </ul>
                );
            case "Certifications":
                return (
                    <ul className="space-y-3 text-sm sm:text-base">
                        {certifications.map((cert, idx) => (
                            <li
                                key={idx}
                                className="flex min-w-0 flex-col sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-4 text-white"
                            >
                                <a
                                    href={cert.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="break-words sm:whitespace-nowrap whitespace-normal text-white hover:text-orange-200"
                                >
                                    <span className="font-bold">
                                        {cert.title}
                                    </span>
                                </a>
                                <span className="italic text-sm text-gray-300">
                                    {cert.issuer}
                                </span>
                            </li>
                        ))}
                    </ul>
                );
            case "Achievements":
                return (
                    <ul className="list-disc list-inside space-y-3 text-sm sm:text-base text-white">
                        {achievements.map((item, idx) => (
                            <li key={idx}>{item}</li>
                        ))}
                    </ul>
                );
            default:
                return null;
        }
    };

    return (
        <section
            id="achievements"
            className="select-none scroll-mt-[10vh] py-10 w-full max-w-full z-10 h-fit  mx-auto bg-white dark:bg-neutral-800"
        >
            <div
                style={{ backgroundImage: `url(${bgImage})` }}
                className="border-2 border-white/30 z-10 rounded-3xl h-full w-full bg-cover bg-center bg-no-repeat px-4 sm:px-8 md:px-16 py-12 sm:py-10 md:py-12 flex flex-col items-center"
            >
                {/* Title */}
                <motion.h1
                    className="text-white text-3xl sm:text-4xl md:text-5xl font-bold font-mulish text-center mb-4"
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    viewport={{ once: true }}
                >
                    Certifications &{" "}
                    <span className="text-orange-400">Achievements</span>
                </motion.h1>

                <motion.span
                    className="h-1 bg-orange-400 mb-8"
                    initial={{ width: 0 }}
                    whileInView={{ width: "7rem" }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    viewport={{ once: true }}
                />

                {/* Tab Buttons */}
                <div className="flex flex-wrap justify-center gap-3 mb-8 mt-6">
                    {tabs.map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`cursor-pointer px-4 py-2 rounded-full text-sm font-semibold transition duration-300 ${
                                activeTab === tab
                                    ? "bg-orange-400 text-white shadow-md"
                                    : "bg-white/20 text-white hover:bg-orange-300/40"
                            } backdrop-blur-lg border border-white/20`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Content Box */}
                <motion.div
                    className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl shadow-lg border border-white/20 w-full max-w-4xl min-h-[260px]"
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    viewport={{ once: true }}
                >
                    {/* <h3 className="text-orange-400 text-2xl font-bold mb-4">
                        {activeTab}
                    </h3> */}
                    {renderContent()}
                </motion.div>
            </div>
        </section>
    );
};

export default Achievements;
