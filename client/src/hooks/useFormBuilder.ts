import { useNavigate } from "react-router-dom"
import { QuestionType, useCreateFormMutation, type QuestionInput } from "../app/api/generatedApi";
import { useState } from "react";

export const useFormBuilder = () => {
  const navigate = useNavigate();
  const [createForm, { isLoading }] = useCreateFormMutation();

  const [title, setTitle] = useState('New form');
  const [description, setDescription] = useState('');
  const [questions, setQuestions] = useState<QuestionInput[]>([]);

  const addQuestion = (type: QuestionType) => {
    const newQuestion: QuestionInput = {
      type,
      text: 'New question',
      options: type === QuestionType.MultipleChoice || type === QuestionType.Checkbox ? ['Option 1'] : [],
    };

    setQuestions([...questions, newQuestion]);
  };

  const updateQuestionText = (index: number, text: string) => {
    const updated = [...questions];

    updated[index].text = text;
    setQuestions(updated);
  };

  const removeQuestion = (index: number) => {
    setQuestions(questions.filter((_, i) => i !== index));
  };

  const addOption = (questionIndex: number) => {
    const updated = [...questions];
    const currentOptions = updated[questionIndex].options || [];

    updated[questionIndex].options = [...currentOptions, `Option ${currentOptions.length + 1}`];
    setQuestions(updated);
  };

  const updateOption = (questionIndex: number, optionIndex: number, text: string) => {
    const updated = [...questions];
    const currentOptions = [...(updated[questionIndex].options || [])];

    currentOptions[optionIndex] = text;
    updated[questionIndex].options = currentOptions;
    setQuestions(updated);
  };

  const handleSave = async () => {
    if (!title.trim()) {
      alert('Please enter a name for the form.');

      return;
    }

    if (questions.length === 0) {
      alert('The form must contain at least one question.');

      return;
    }

    for (let i = 0; i < questions.length; i++) {
      const q = questions[i];

      if (!q.text.trim()) {
        alert(`Question text #${i + 1} cannot be empty.`);

        return;
      }

      if (q.type === QuestionType.MultipleChoice || q.type === QuestionType.Checkbox) {
        if (!q.options || q.options.length === 0) {
          alert(`Question "${q.text}" must contain at least one answer option.`);

          return;
        }

        const hasEmptyOption = q.options.some(opt => !opt.trim());

        if (hasEmptyOption) {
          alert(`The question "${q.text}" contains empty answer options.`);

          return;
        }
      }
    }

    try {
      await createForm({ title, description, questions }).unwrap();

      navigate('/');
    } catch (error) {
      console.error('Error saving form:', error);
      alert('Failed to save form');
    }
  };

  return {
    title,
    setTitle,
    description,
    setDescription,
    questions,
    addQuestion,
    updateQuestionText,
    removeQuestion,
    addOption,
    updateOption,
    handleSave,
    isSaving: isLoading,
  };
};