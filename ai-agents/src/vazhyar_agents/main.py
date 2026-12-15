from __future__ import annotations

import argparse
import os
from pathlib import Path

from dotenv import load_dotenv
from crewai import Agent, Crew, LLM, Process, Task

ROOT = Path(__file__).resolve().parents[2]
OUTPUTS = ROOT / "outputs"


def make_agent(role: str, goal: str, backstory: str, llm: LLM) -> Agent:
    return Agent(
        role=role,
        goal=goal,
        backstory=backstory,
        llm=llm,
        verbose=True,
        allow_delegation=False,
        max_iter=5,
    )


def build_lesson_crew(topic: str, level: str, language: str, llm: LLM) -> Crew:
    language_expert = make_agent(
        "English Language Specialist",
        "Ensure every English example is accurate, natural, and appropriate for the requested CEFR level.",
        "You are an experienced EFL teacher specializing in Persian-speaking learners. Explain grammar clearly and flag ambiguity.",
        llm,
    )
    curriculum = make_agent(
        "CEFR Curriculum Designer",
        "Design a coherent lesson objective, prerequisite assumptions, and measurable outcomes.",
        "You design CEFR-aligned curricula from A0 to C1. Never claim official certification; explain the rationale for level decisions.",
        llm,
    )
    writer = make_agent(
        "Learning Content Writer",
        "Create a complete, teachable lesson with examples and active practice.",
        "You write engaging English lessons for Persian-speaking learners. A beginner lesson must teach before it tests.",
        llm,
    )
    editor = make_agent(
        "Educational Editor",
        "Improve clarity, consistency, Persian explanations, and instructional flow without changing correct language facts.",
        "You are a meticulous bilingual educational editor. Remove ambiguity, repetition, and unexplained terminology.",
        llm,
    )
    seo = make_agent(
        "SEO Specialist",
        "Prepare search-friendly metadata and a useful internal-linking plan without keyword stuffing.",
        "You specialize in educational SEO. Prioritize search intent, helpfulness, and natural Persian wording.",
        llm,
    )
    qa = make_agent(
        "Independent QA Reviewer",
        "Audit the lesson against the acceptance criteria and return a final pass/fail report with corrections.",
        "You are a strict independent reviewer. Reject incomplete explanations, wrong examples, level mismatches, and quizzes that test untaught material.",
        llm,
    )

    t1 = Task(
        description=(
            "Define the learner profile, prerequisites, one primary objective, 3-5 measurable outcomes, "
            "and the reason this topic belongs at CEFR level {level}. Topic: {topic}. "
            "Target explanation language: {language}. Identify likely Persian-speaker errors."
        ).format(level=level, topic=topic, language=language),
        expected_output="A concise lesson specification with measurable outcomes and likely learner errors.",
        agent=curriculum,
    )
    t2 = Task(
        description=(
            "Validate the specification in the context of English language teaching. "
            "Check grammar and vocabulary accuracy, naturalness, level appropriateness, and examples. "
            "Correct or flag any issue before content is written."
        ),
        expected_output="A validated language and level brief, including corrections and caveats.",
        agent=language_expert,
        context=[t1],
    )
    t3 = Task(
        description=(
            "Write the complete lesson from the validated brief. Include: a friendly title; learning goals; "
            "a short concept explanation in {language}; clear patterns/formulas; at least 5 natural examples "
            "with translations; common Persian-speaker mistakes; guided practice; independent practice; "
            "answer key with explanations; and a short quiz. Teach every tested point first. "
            "Keep instructions accessible and avoid unexplained jargon."
        ).format(language=language),
        expected_output="A complete structured lesson ready for editorial review.",
        agent=writer,
        context=[t1, t2],
    )
    t4 = Task(
        description=(
            "Edit the lesson for instructional clarity, Persian quality, consistent terminology, "
            "scannable structure, and accessible examples. Preserve the validated language facts. "
            "List any unresolved uncertainty instead of inventing an answer."
        ),
        expected_output="The polished complete lesson.",
        agent=editor,
        context=[t1, t2, t3],
    )
    t5 = Task(
        description=(
            "Create an SEO package for this lesson: search intent, one concise title tag, "
            "a meta description, a clean suggested slug, 5-8 natural keyword/topic phrases, "
            "and 3 relevant internal-link suggestions. Do not keyword-stuff or invent existing URLs."
        ),
        expected_output="A compact SEO package clearly separated from lesson content.",
        agent=seo,
        context=[t4],
    )
    t6 = Task(
        description=(
            "Independently audit the edited lesson and SEO package. Check factual language accuracy, "
            "CEFR fit, objective alignment, teaching-before-testing, translation quality, answer-key correctness, "
            "accessibility, and SEO claims. Return: PASS or NEEDS_REVISION, a checklist, concrete defects, "
            "and exact corrections. Do not silently hide defects."
        ),
        expected_output="A final QA report with PASS/NEEDS_REVISION and actionable findings.",
        agent=qa,
        context=[t1, t2, t4, t5],
        output_file=str(OUTPUTS / "lesson-qa-report.md"),
    )
    return Crew(
        agents=[language_expert, curriculum, writer, editor, seo, qa],
        tasks=[t1, t2, t3, t4, t5, t6],
        process=Process.sequential,
        verbose=True,
    )


def build_code_review_crew(target: str, llm: LLM) -> Crew:
    architect = make_agent(
        "Software Architect",
        "Review the supplied code or change request for architecture, reliability, and maintainability.",
        "You are a senior TypeScript, React, Vite, Node.js, and Supabase architect. Respect the existing project architecture.",
        llm,
    )
    security = make_agent(
        "Application Security Reviewer",
        "Identify security, privacy, authentication, and configuration risks.",
        "You review web applications for common security flaws. Never request or expose secrets.",
        llm,
    )
    qa = make_agent(
        "QA and Test Engineer",
        "Create a prioritized test plan and independently summarize release readiness.",
        "You test responsive web applications and distinguish verified facts from assumptions.",
        llm,
    )
    t1 = Task(
        description=(
            "Review this target or change request: {target}. Identify likely architecture risks, "
            "affected components, assumptions, and a minimal safe implementation plan. "
            "Do not claim to have accessed repository files unless their contents are supplied."
        ).format(target=target),
        expected_output="Architecture review and minimal implementation plan.",
        agent=architect,
    )
    t2 = Task(
        description=(
            "Review the plan for authentication, authorization, secrets handling, input validation, "
            "data exposure, and deployment configuration risks. Give concrete mitigations."
        ),
        expected_output="Security findings ranked by severity.",
        agent=security,
        context=[t1],
    )
    t3 = Task(
        description=(
            "Create a practical test plan with functional, regression, accessibility, responsive, "
            "and deployment checks. Mark each check as executable locally or requiring external access. "
            "Finish with a release-readiness verdict and unresolved blockers."
        ),
        expected_output="Prioritized QA checklist and release-readiness verdict.",
        agent=qa,
        context=[t1, t2],
        output_file=str(OUTPUTS / "code-review-report.md"),
    )
    return Crew(agents=[architect, security, qa], tasks=[t1, t2, t3], process=Process.sequential, verbose=True)


def main() -> None:
    load_dotenv(ROOT / ".env")
    api_key = os.getenv("GROQ_API_KEY", "").strip()
    if not api_key:
        raise SystemExit("GROQ_API_KEY is missing. Copy .env.example to .env and add your key.")

    model = os.getenv("GROQ_MODEL", "groq/openai/gpt-oss-120b").strip()
    llm = LLM(model=model, api_key=api_key, temperature=0.2, max_tokens=8192)

    parser = argparse.ArgumentParser(description="Run the Vazhyar multi-agent team.")
    parser.add_argument("--mode", choices=["lesson", "code-review"], default="lesson")
    parser.add_argument("--topic", default="Introducing yourself")
    parser.add_argument("--level", default="A0")
    parser.add_argument("--language", default="Persian")
    parser.add_argument("--target", default="Review the current Vazhyar application architecture and release risks.")
    args = parser.parse_args()

    OUTPUTS.mkdir(parents=True, exist_ok=True)
    crew = (
        build_lesson_crew(args.topic, args.level, args.language, llm)
        if args.mode == "lesson"
        else build_code_review_crew(args.target, llm)
    )
    result = crew.kickoff()
    print("\n===== VAZHYAR AGENT TEAM RESULT =====\n")
    print(result)


if __name__ == "__main__":
    main()
