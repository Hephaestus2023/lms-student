export const ANSWERS_KEY = (quizId: string) => `quiz_answers_${quizId}`;
export const TIMER_KEY = (quizId: string) => `quiz_start_${quizId}`;

export const saveQuizAnswers = async (quizId: string, answers: Record<number, number>) => {
  console.log('answer', answers);

  localStorage.setItem(ANSWERS_KEY(quizId), JSON.stringify(answers));
};

export const getQuizAnswers = async (quizId: string) => {
  if (typeof window === 'undefined') return [];
  const raw = window.localStorage.getItem(ANSWERS_KEY(quizId));
  if (raw !== null) {
    const parsed = JSON.parse(raw) as Record<string, number>;
    const out: Record<number, number> = {};
    Object.entries(parsed).forEach(([k, v]) => {
      const numberKey = Number(k);
      if (Number.isFinite(numberKey) && Number.isInteger(v)) out[numberKey] = v;
    });
    return out;
  }
  return [];
};

export const clearQuizAnswers = (quizId: string) => {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(ANSWERS_KEY(quizId));
};
