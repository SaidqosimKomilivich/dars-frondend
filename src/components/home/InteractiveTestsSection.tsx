import React from 'react';
import { HelpCircle, Clock, ArrowRight, Award, Zap } from 'lucide-react';

export interface QuizCard {
  id: string;
  title: string;
  category: string;
  questions_count: number;
  time_minutes: number;
  difficulty: "Boshlang'ich" | "O'rta" | "Murakkab";
  completed?: boolean;
}

interface InteractiveTestsSectionProps {
  quizzes?: QuizCard[];
}

export const InteractiveTestsSection: React.FC<InteractiveTestsSectionProps> = ({ quizzes }) => {
  const defaultQuizzes: QuizCard[] = [
    {
      id: 'q1',
      title: "Emotsional Intellekt va O'z-o'zini Anglash Testi",
      category: "Psixodiagnostika",
      questions_count: 15,
      time_minutes: 10,
      difficulty: "Boshlang'ich",
    },
    {
      id: 'q2',
      title: "Pedagogik Konfliktlarga Tayyorgarlik Testi",
      category: "Pedagogika",
      questions_count: 20,
      time_minutes: 15,
      difficulty: "O'rta",
    },
    {
      id: 'q3',
      title: "Stressga Chidamlilik va Depressiya Indeksi",
      category: "Ruhiy Salomatlik",
      questions_count: 25,
      time_minutes: 20,
      difficulty: "Murakkab",
    },
  ];

  const list = (quizzes && quizzes.length > 0) ? quizzes : defaultQuizzes;

  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
            <HelpCircle className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Bilimni Sinash va Testlar
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              O'zlashtirilgan bilimlarni tekshiring va natijalaringizni tahlil qiling
            </p>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {list.map((quiz) => (
          <div
            key={quiz.id}
            className="group relative rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 flex flex-col justify-between hover:border-indigo-500/50 hover:shadow-xl transition-all duration-300"
          >
            <div className="space-y-4">
              {/* Category & Badge */}
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-900/50 px-2.5 py-1 rounded-lg">
                  {quiz.category}
                </span>

                <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-md ${
                  quiz.difficulty === "Boshlang'ich"
                    ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400'
                    : quiz.difficulty === "O'rta"
                    ? 'bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400'
                    : 'bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400'
                }`}>
                  {quiz.difficulty}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                {quiz.title}
              </h3>

              {/* Meta details */}
              <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400 pt-2">
                <span className="flex items-center gap-1 font-medium">
                  <Zap className="w-3.5 h-3.5 text-amber-500" />
                  {quiz.questions_count} ta savol
                </span>

                <span className="flex items-center gap-1 font-medium">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  ~{quiz.time_minutes} min
                </span>
              </div>
            </div>

            {/* Button */}
            <div className="pt-6 mt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <span className="text-xs text-slate-400 font-medium flex items-center gap-1">
                <Award className="w-3.5 h-3.5 text-indigo-500" />
                Sertifikatli
              </span>

              <button className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs transition-all flex items-center gap-1.5 shadow-md shadow-indigo-600/20 cursor-pointer">
                <span>Testni boshlash</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
