"use client"
import React from "react"
import { BauhausCard } from "./bauhaus-card"

const skillsData = [
  {
    id: "1",
    accentColor: "#156ef6",
    topInscription: "Core Skill",
    mainText: "UI/UX Design",
    subMainText: "Beautiful interfaces & user experience",
    progressBarInscription: "Expertise:",
    progress: 95,
    progressValue: "95%",
    filledButtonInscription: "Learn More",
    outlinedButtonInscription: "Portfolio",
  },
  {
    id: "2",
    accentColor: "#24d200",
    topInscription: "Specialization",
    mainText: "Frontend Development",
    subMainText: "React, TypeScript & Modern JS",
    progressBarInscription: "Proficiency:",
    progress: 98,
    progressValue: "98%",
    filledButtonInscription: "View Code",
    outlinedButtonInscription: "Projects",
  },
  {
    id: "13",
    accentColor: "#e63946",
    topInscription: "Soft Skill",
    mainText: "Team Collaboration",
    subMainText: "Effective teamwork and communication in cross-functional groups.",
    progressBarInscription: "Collaboration:",
    progress: 92,
    progressValue: "92%",
    filledButtonInscription: "Learn More",
    outlinedButtonInscription: "Examples",
  },
  {
    id: "14",
    accentColor: "#457b9d",
    topInscription: "Technical Skill",
    mainText: "API Integration",
    subMainText: "Connecting and consuming RESTful and GraphQL APIs.",
    progressBarInscription: "Integration:",
    progress: 94,
    progressValue: "94%",
    filledButtonInscription: "Learn More",
    outlinedButtonInscription: "Projects",
  },
  {
    id: "3",
    accentColor: "#fc6800",
    topInscription: "Expertise",
    mainText: "Web Optimization",
    subMainText: "Performance & SEO optimization",
    progressBarInscription: "Knowledge:",
    progress: 85,
    progressValue: "85%",
    filledButtonInscription: "See Results",
    outlinedButtonInscription: "Details",
  },
  {
    id: "4",
    accentColor: "#8f10f6",
    topInscription: "Advanced",
    mainText: "Brand Strategy",
    subMainText: "Visual identity & design systems",
    progressBarInscription: "Leadership:",
    progress: 90,
    progressValue: "90%",
    filledButtonInscription: "Explore",
    outlinedButtonInscription: "Cases",
  },
]

export default function SkillsCards() {
  return (
    <div className="w-full py-20 bg-gradient-to-b from-transparent via-violet-500/5 to-transparent">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-violet-400 via-cyan-300 to-violet-400 bg-clip-text text-transparent mb-4">
            Professional Skills
          </h2>
          <p className="text-slate-300 text-lg">
            Expertise in design, development, and optimization
          </p>
        </div>
        <div className="flex flex-wrap gap-8 items-center justify-center">
          {skillsData.map((skill) => (
            <BauhausCard
              key={skill.id}
              id={skill.id}
              accentColor={skill.accentColor}
              backgroundColor="var(--bauhaus-card-bg, #151419)"
              separatorColor="var(--bauhaus-card-separator, #2F2B2A)"
              borderRadius="2em"
              borderWidth="2px"
              topInscription={skill.topInscription}
              mainText={skill.mainText}
              subMainText={skill.subMainText}
              progressBarInscription={skill.progressBarInscription}
              progress={skill.progress}
              progressValue={skill.progressValue}
              filledButtonInscription={skill.filledButtonInscription}
              outlinedButtonInscription={skill.outlinedButtonInscription}
              onFilledButtonClick={(id) => {
                console.log(`Filled button clicked for skill: ${id}`);
              }}
              onOutlinedButtonClick={(id) => {
                console.log(`Outlined button clicked for skill: ${id}`);
              }}
              onMoreOptionsClick={(id) => console.log(`Options clicked for skill: ${id}`)}
              textColorTop="var(--bauhaus-card-inscription-top, #bfc7d5)"
              textColorMain="var(--bauhaus-card-inscription-main, #f0f0f1)"
              textColorSub="var(--bauhaus-card-inscription-sub, #a0a1b3)"
              textColorProgressLabel="var(--bauhaus-card-inscription-progress-label, #b4c7e7)"
              textColorProgressValue="var(--bauhaus-card-inscription-progress-value, #e7e7f7)"
              progressBarBackground="var(--bauhaus-card-progress-bar-bg, #363636)"
              chronicleButtonBg="var(--bauhaus-chronicle-bg, #151419)"
              chronicleButtonFg="var(--bauhaus-chronicle-fg, #fff)"
              chronicleButtonHoverFg="var(--bauhaus-chronicle-hover-fg, #fff)"
            />
          ))}
        </div>
      </div>
    </div>
  )
}