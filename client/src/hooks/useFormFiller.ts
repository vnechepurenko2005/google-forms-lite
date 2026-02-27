import { useNavigate, useParams } from "react-router-dom"
import { useGetFormByIdQuery, useSubmitResponseMutation } from "../app/api/generatedApi";
import { useState } from "react";

export const useFormFiller = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { data, isLoading, error } = useGetFormByIdQuery({ id: id! }, { skip: !id });
  const [submitResponse, { isLoading: isSubmitting }] = useSubmitResponseMutation();

  const [answers, setAnswers] = useState<Record<string, string[]>>({});

  const handleAnswerChange = (questionId: string, value: string, isCheckbox: boolean = false) => {
    setAnswers(prev => {
      if (isCheckbox) {
        const currentAnswers = prev[questionId] || [];

        if (currentAnswers.includes(value)) {
          return {...prev, [questionId]: currentAnswers.filter(v => v !== value)};
        } else {
          return {...prev, [questionId]: [value]};
        }
      }

      return {...prev, [questionId]: [value]};
    });
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!id || !data?.form) {
      return;
    }

    for (const q of data.form.questions) {
      const answer = answers[q.id];

      if (!answer || answer.length === 0 || (answer.length === 1 && !answer[0].trim())) {
        alert(`Please answer the required question: "${q.text}"`);

        return;
      }
    }

    const formattedAnswers = Object.entries(answers).map(([questionId, value]) => ({
      questionId,
      value,
    }));

    try {
      await submitResponse({ formId: id, answers: formattedAnswers }).unwrap();
      alert('Form submitted successfully!');
      navigate('/');
    } catch (err) {
      console.error('Error sending:', err);
      alert('Failed to send responses');
    }
  };

  return {
    form: data?.form,
    isLoading,
    error,
    handleAnswerChange,
    handleSubmit,
    isSubmitting,
  };
};