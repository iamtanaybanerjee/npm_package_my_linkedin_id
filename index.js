#!/usr/bin/env node

import chalk from "chalk";
import boxen from "boxen";

const resume = `
${chalk.bold.cyan.underline("Tanay Banerjee")}
Backend Engineer with 3 years of overall experience, including 1 year of hands-on experience building scalable, secure APIs
and backend systems. Proven ability to lead development efforts and deliver reliable, production-grade software. Strong
focus on performance, maintainability, and best practices in backend architecture.

${chalk.bold.yellow("Contact:")}
Email:  tanaybanerjee94@gmail.com
Mobile: 7980941458
Address:  Kolkata, West Bengal

${chalk.bold.yellow("Social Profiles:")}
LinkedIn: https://www.linkedin.com/in/tanaybanerjeedev/
GitHub: https://github.com/iamtanaybanerjee
Hashnode: https://iamtanaybanerjee.hashnode.dev/

${chalk.bold.yellow("Skills:")}
Node.js, Express.js, PostgreSQL, MongoDB, JavaScript, Jest, Flutter

${chalk.bold.yellow("Experience:")}
- Software Developer @ Webskitters Technology Solutions Pvt Ltd (03/2024 - 10/2024) | Kolkata, West Bengal
  • Built systems from the ground up, designed scalable APIs, and managed relational and non-relational databases.
  • Handled multiple projects concurrently (up to four), ensuring on-time release of builds and updates.
  • Engaged with clients to understand needs, share ongoing updates, and ensure project direction matched their objectives.

- Senior Software Developer @ Digital Edge 360 (08/2023 - 01/2024) | Kolkata, West Bengal
  • Mentored junior developers.
  • Built and optimized backend services for web and mobile platforms, focusing on API design, performance, and data
    integrity.

- Application Developer @ ViTWO (11/2022 - 08/2023) | Kolkata, West Bengal
  • Led development on one product while actively supporting another, playing a key role in both.
  • Designed, developed, and deployed two mobile applications from the ground up, overseeing the entire development
    lifecycle from architecture to release.

- Software Engineer @ Tortalabz Innovations (01/2021 - 11/2021) | Bengaluru, Karnataka
  • Built systems from the ground up, designed scalable APIs, and managed relational and non-relational databases.
  • Handled multiple projects concurrently (up to four), ensuring on-time release of builds and updates.
  • Engaged with clients to understand needs, share ongoing updates, and ensure project direction matched their objectives.

${chalk.bold.yellow("Projects:")}
- For The Table
  • Developed the backend architecture for a social networking app centered on food discovery and sharing.
  • Implemented core backend features, including database schema design, data modeling, OAuth integration, RESTful
    APIs, file uploads, search functionality, and a real-time chat system using Socket.io.

- LCommunity
  • Developed a safe and welcoming dating app system.
  • Designed backend architecture with database schema, data modeling, RESTful APIs, and role-based access control
    (RBAC).
  • Implemented secure authentication using JWT and OAuth, as well as user profile management and search
    functionality.

- Vitwo system
  • Built a B2B eCommerce application for seamless business transactions and product management.
  • Used Riverpod Architecture to architect the application.
  • Worked on features like product listing, uploading and opening files via app, creating sales orders, deep linking, push
    notifications, and many more.
  • Increased the performance by 2x.

- Claimz
  • Worked on a Human Capital Management (HCM) mobile app.
  • Worked on domains like travel money claims, bug reporting system, attendance, iOS deployment, and tax deducted at
    source (TDS).
  
${chalk.bold.yellow("Education:")}
Netaji Subhash Engineering College | Kolkata, West Bengal
B.Tech Electrical Engineering | 03/2018
`;

console.log(
  boxen(resume, {
    padding: 1,
    margin: 1,
    borderStyle: "round",
    borderColor: "cyan",
  })
);
