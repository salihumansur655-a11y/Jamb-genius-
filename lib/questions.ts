export type PracticeQuestion = {
  id: string;
  subject: string;
  question: string;
  options: string[];
  answer: string;
};

export const practiceQuestions: PracticeQuestion[] = [
  {
    id: "eng-001",
    subject: "English",
    question: "Choose the word nearest in meaning to 'Abundant'.",
    options: ["Scarce", "Plentiful", "Empty", "Small"],
    answer: "Plentiful",
  },
  {
    id: "mth-001",
    subject: "Mathematics",
    question: "What is 15% of 200?",
    options: ["20", "25", "30", "35"],
    answer: "30",
  },
  {
    id: "bio-001",
    subject: "Biology",
    question: "Which organ is responsible for pumping blood?",
    options: ["Lungs", "Kidney", "Heart", "Liver"],
    answer: "Heart",
  },
  {
    id: "chm-001",
    subject: "Chemistry",
    question: "What is the chemical symbol for water?",
    options: ["CO2", "H2O", "O2", "NaCl"],
    answer: "H2O",
  },
];

export function findPracticeQuestion(id: string) {
  return practiceQuestions.find((question) => question.id === id);
}
