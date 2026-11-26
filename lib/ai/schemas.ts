import { z } from "zod";

export const resumeAnalysisSchema = z.object({
  summary: z.string(),

  skills: z.array(
    z.object({
      category: z.string(),
      items: z.array(z.string()),
    })
  ),

  experience: z.array(
    z.object({
      role: z.string(),
      company: z.string(),
      duration: z.string(),
      responsibilities: z.array(z.string()),
    })
  ),

  education: z.array(z.string()),
  strengths: z.array(z.string()),
  improvements: z.array(z.string()),
});

export const jobMatchSchema = z.object({
  matchScore: z.number().int().min(0).max(100),

  summary: z.string(),

  matchingSkills: z.array(z.string()),

  missingSkills: z.array(z.string()),

  experienceCompatibility: z.string(),

  suitability: z.enum([
    "Excellent",
    "Good",
    "Moderate",
    "Low",
  ]),

  recommendations: z.array(z.string()),
});

export const coverLetterSchema = z.object({
  subject: z.string(),
  content: z.string(),
});

export const interviewSchema = z.object({
  questions: z.array(
    z.object({
      question: z.string(),
      answer: z.string(),

      category: z.enum([
        "Technical",
        "Scenario",
        "Behavioral",
      ]),

      difficulty: z.enum([
        "Easy",
        "Medium",
        "Hard",
      ]),
    })
  ),

  preparationTopics: z.array(z.string()),
});

export type ResumeAnalysisResult =
  z.infer<typeof resumeAnalysisSchema>;

export type JobMatchResult =
  z.infer<typeof jobMatchSchema>;

export type CoverLetterResult =
  z.infer<typeof coverLetterSchema>;

export type InterviewResult =
  z.infer<typeof interviewSchema>;