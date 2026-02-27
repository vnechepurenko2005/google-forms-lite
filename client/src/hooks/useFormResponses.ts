import { useParams } from "react-router-dom"
import { useGetFormByIdQuery, useGetFormResponsesQuery } from "../app/api/generatedApi";

export const useFormResponses = () => {
  const { id } = useParams<{ id: string }>();

  const { data: formData, isLoading: isFormLoading, error: formError } = useGetFormByIdQuery(
    { id: id! },
    { skip: !id }
  );

  const { data: responsesData, isLoading: isResponsesLoading, error: responsesError } = useGetFormResponsesQuery(
    { formId: id! },
    { skip: !id }
  );

  const isLoading = isFormLoading || isResponsesLoading;
  const error = formError || responsesError;

  const getQuestionText = (questionId: string) => {
    const question = formData?.form?.questions.find(q => q.id === questionId);

    return question ? question.text : 'Unknown question';
  };

  return {
    form: formData?.form,
    responses: responsesData?.responses || [],
    isLoading,
    error,
    getQuestionText,
  };
};