import React, { useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

const experiences = [
    {
        company: "Bluestock ™",
        link: "https://bluestock.in/",
        roles: [
            {
                role: "SDE Intern",
                period: "May 2025 - July 2025",
                bullets: [
                    "Built a real-time IPO tracking platform using React.js, Node.js, Express.js, and MongoDB (Prisma ORM), supporting 1,000+ daily active users.",
                    "Designed and optimized RESTful APIs with caching and efficient database queries, achieving a 25% reduction in page load time.",
                    "DImplemented a scalable and high-availability backend architecture to handle real-time financial data reliably.",
                    "Collaborated with cross-functional teams in an Agile environment to design and deploy production-grade financial dashboards.",
                ],
                offer: null,
            },
        ],
    },
    {
        company: "SmartBridge",
        link: "https://thesmartbridge.com/",
        roles: [
            {
                role: "FullStack Developer Intern",
                period: "March 2025 - May 2025",
                bullets: [
                    "Built and deployed a full-stack MERN e-commerce application using MongoDB, Express.js, React.js, and Node.js, implementing product catalog, user authentication, and cart functionality.",
                    "Implemented secure authentication and authorization using JWT and bcrypt for password hashing, ensuring protected user sessions and data integrity.",
                    "Developed RESTful APIs with Node.js and Express.js to manage products, users, and secure payment workflows, integrating Stripe payment gateway for online transactions.",
                    "Deployed the application on Render, managing backend services, MongoDB integration, environment variables, and performance optimizations to ensure scalable, reliable, and secure production deployment.",
                ],
                offer: null,
            },
        ],
    },
    {
        company: "Innovative Origin",
        link: "",
        roles: [
            {
                role: "AWS Cloud Trainee",
                period: "August 2024 - September 2024",
                bullets: [
                    "Designed and managed scalable AWS infrastructure using EC2, S3, RDS, and 20+ AWS services to support secure and high-availability deployments.",
                    "Implemented Infrastructure as Code with CloudFormation, reducing deployment setup time and enabling repeatable, consistent environments.",
                    "Strengthened cloud security by configuring VPC networking, security groups, and IAM roles/policies following least-privilege principles.",
                    "Monitored and optimized system performance using CloudWatch dashboards, metrics, and alarms to ensure reliable application operations.",
                ],
                offer: null,
            },
        ],
    },
    // Add more companies with multiple roles if needed
];

const Experience = () => {
    const [activeTab, setActiveTab] = useState(0);

    return (
        <section
            id="experience"
            className="select-none scroll-mt-[10vh] w-full z-10 h-fit gap-16 mx-auto bg-white dark:bg-neutral-800"
        >
            <div className="bg-[#F2F4F7] dark:bg-[#0F1115] rounded-4xl w-full h-fit py-10 pb-16">
                <div className="mx-auto my-0 rounded-4xl max-w-8/10">
                    <div className="flex flex-col items-center justify-center pt-4 gap-6">
                        <motion.h1
                            className="text-black dark:text-white text-3xl sm:text-4xl md:text-5xl font-bold font-mulish text-center pl-6"
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, ease: "easeOut" }}
                            viewport={{ once: true }}
                        >
                            Work{" "}
                            <span className="text-orange-400">Experience</span>
                        </motion.h1>
                        <motion.span
                            className="h-1 bg-orange-400"
                            initial={{ width: 0 }}
                            whileInView={{ width: "7rem" }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                            viewport={{ once: true }}
                        />
                    </div>
                    <div className="w-full flex justify-center items-center px-4 py-16">
                        <div className="w-full flex flex-row gap-6 items-center justify-center">
                            <div className="flex md:flex-row  flex-col gap-6 items-start justify-center">
                                {/* Tab List */}
                                <div className="flex flex-row md:flex-col mx-auto">
                                    {experiences.map((exp, index) => {
                                        const isActive = activeTab === index;
                                        return (
                                            <button
                                                key={index}
                                                onClick={() =>
                                                    setActiveTab(index)
                                                }
                                                className={`cursor-pointer group flex items-center px-3 py-2 text-left md:text-lg tex-sm sm:tex-base transition-all duration-300 md:border-l-4 border-b-3  md:border-b-0 
                                                    ${
                                                        isActive
                                                            ? "border-orange-500 text-orange-500 font-semibold"
                                                            : "border-transparent text-gray-600 dark:text-gray-400 hover:bg-orange-100 dark:hover:bg-[#1C0E05] hover:font-semibold hover:text-orange-500 hover:border-orange-500"
                                                    }
                                                `}
                                            >
                                                {exp.company}
                                            </button>
                                        );
                                    })}
                                </div>
                                {/* Content */}
                                <motion.div
                                    key={activeTab}
                                    className="flex-1 space-y-6 max-w-xl"
                                    initial={{ opacity: 0, x: 0 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{
                                        duration: 0.6,
                                        ease: "easeOut",
                                        delay: 0.2,
                                    }}
                                    viewport={{ once: true, amount: 0.2 }}
                                >
                                    {experiences[activeTab].roles.map(
                                        (role, i) => (
                                            <motion.div
                                                key={i}
                                                initial={{ opacity: 0, y: 30 }}
                                                whileInView={{
                                                    opacity: 1,
                                                    y: 0,
                                                }}
                                                transition={{
                                                    duration: 0.6,
                                                    ease: "easeOut",
                                                    delay: i * 0.2,
                                                }}
                                                viewport={{
                                                    once: true,
                                                    amount: 0.2,
                                                }}
                                            >
                                                <h3 className="text-xl font-semibold text-black dark:text-white flex flex-wrap gap-1">
                                                    {role.role}{" "}
                                                    <span className="text-orange-400 underline hover:text-orange-500">
                                                        @
                                                        <a
                                                            href={
                                                                experiences[
                                                                    activeTab
                                                                ].link
                                                            }
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                        >
                                                            {
                                                                experiences[
                                                                    activeTab
                                                                ].company
                                                            }
                                                        </a>
                                                    </span>
                                                </h3>
                                                <p className="text-sm text-gray-500 dark:text-gray-400 mb-2 mt-1">
                                                    {role.period}
                                                </p>
                                                <ul className="list-disc list-inside space-y-2 flex flex-wrap">
                                                    {role.bullets.map(
                                                        (item, idx) => (
                                                            <li
                                                                key={idx}
                                                                className="text-gray-700 dark:text-gray-200 text-base"
                                                            >
                                                                {item}
                                                            </li>
                                                        )
                                                    )}
                                                </ul>
                                                {role.offer && (
                                                    <a
                                                        href={role.offer}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        title="Offer Letter"
                                                        className="text-sm text-orange-400 underline hover:text-orange-500"
                                                    >
                                                        View Offer Letter
                                                    </a>
                                                )}
                                            </motion.div>
                                        )
                                    )}
                                </motion.div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Experience;
