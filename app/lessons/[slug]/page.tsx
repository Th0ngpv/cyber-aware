"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";

type StepOption = {
  text: string;
  correct: boolean;
  explanation: string;
};

type StepContent = {
  text?: string;
  icons?: string[];
  options?: StepOption[];
  button?: string;
  image?: string; // optional illustration
};

type Step = {
  stepNumber: number;
  title: string;
  content: StepContent;
};

type Lesson = {
  _id: string;
  title: string;
  slug: string;
  description: string;
  steps: Step[];
};

export default function LessonPage() {
  const { slug } = useParams();
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchLesson() {
      try {
        setLoading(true);
        const res = await fetch(`/api/lessons/${slug}`);
        if (!res.ok) {
          setError("Lesson not found.");
          return;
        }
        const data: Lesson = await res.json();
        setLesson(data);
        setError(null);
      } catch (err) {
        setError("Failed to load lesson.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchLesson();
  }, [slug]);

  if (loading) return <p className="text-center mt-10">Loading lesson...</p>;
  if (error) return <p className="text-center text-red-600 mt-10">{error}</p>;

  const step = lesson!.steps[currentStep];
  if (!step) return <p>Step not found.</p>;

  const nextStep = () => {
    if (currentStep < lesson!.steps.length - 1) setCurrentStep(currentStep + 1);
    else alert("You finished the lesson!");
  };

  const prevStep = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

  const progress = ((currentStep + 1) / lesson!.steps.length) * 100;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* NAVBAR */}
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <a href="/" className="text-2xl font-bold text-indigo-700 hover:animate-pulse">CyberLesson</a>
          <div className="hidden md:flex space-x-6">
            <a href="/lessons" className="text-indigo-700 font-semibold border-b-2 border-indigo-700">Lessons</a>
            <a href="/features" className="text-gray-700 hover:text-indigo-700">Features</a>
            <a href="/login" className="text-gray-700 hover:text-indigo-700">Log In</a>
            <a href="/signup" className="text-indigo-700 font-semibold hover:text-indigo-900">Sign Up</a>
          </div>
        </div>
      </nav>

      {/* PROGRESS / TITLE */}
      <div className="max-w-5xl mx-auto px-6 mt-6">
        <h1 className="text-3xl font-bold text-gray-900 text-center">{lesson!.title}</h1>
        <h2 className="text-xl font-semibold text-indigo-600 text-center mt-2">
          Step {step.stepNumber}: {step.title}
        </h2>

        {/* Step Circles Navigation */}
        <ol className="flex justify-center space-x-4 mt-4">
          {lesson!.steps.map((s, idx) => (
            <li key={idx}>
              <button
                className={`w-6 h-6 rounded-full border-2 ${idx === currentStep ? "bg-indigo-600 border-indigo-600" : "bg-white border-gray-400"
                  }`}
                onClick={() => setCurrentStep(idx)}
              ></button>
            </li>
          ))}
        </ol>
      </div>

      {/* LESSON CARD */}
      <div className="max-w-3xl mx-auto px-6 mt-6">
        <div
          onClick={nextStep}
          className="cursor-pointer bg-white rounded-xl shadow-md border border-black border-opacity-10 p-6
          pb-10 hover:border-indigo-500 hover:bg-indigo-50 transition relative"
        >
          {step.content.text && <p className="text-gray-700">
            {step.content.text}
            <img
              src="/arrow-icon.svg"
              alt="Arrow Icon"
              className="absolute right-3 bottom-3 h-7 w-7 transition-transform duration-300 group-hover:translate-x-1"
            />
          </p>}
          {step.content.icons && (
            <div className="flex justify-center gap-4 text-4xl mt-4">
              {step.content.icons.map((icon, idx) => (
                <span key={idx}>{icon}</span>
              ))}
            </div>
          )}
          {step.content.image && (
            <img src={step.content.image} alt={step.title} className="mt-4 w-full rounded-md" />
          )}
        </div>
      </div>

      {/* CONTENT SECTION */}
      <div className="max-w-5xl mx-auto px-6 mt-10 flex-1">
        <div className="bg-white p-6 rounded-xl shadow-md min-h-[300px]">
          {step.content.options ? (
            <div className="flex flex-col gap-3">
              {step.content.options.map((opt, idx) => (
                <button
                  key={idx}
                  className="w-full text-black border hover:border-indigo-500 hover:bg-indigo-50 transition rounded-lg px-4 py-3 text-left"
                  onClick={() =>
                    alert(opt.correct ? `✅ ${opt.explanation}` : `❌ ${opt.explanation}`)
                  }
                >
                  {opt.text}
                </button>
              ))}
            </div>
          ) : (
            <p className="text-gray-600">
              This section can hold <strong>images, animations, quizzes, or any custom content</strong>.
            </p>
          )}
        </div>
      </div>

      {/* FOOTER */}
      <footer className="bg-white mt-auto shadow-inner">
        <div className="max-w-7xl mx-auto px-6 py-10 text-center text-gray-500 text-sm">
          © 2025 CyberLesson Inc. All rights reserved. <br />
          Questions? Email <span className="font-semibold hover:text-gray-700">support@cyberlesson.com</span>
        </div>
      </footer>
    </div>
  );
}
