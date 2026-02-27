import { Link } from "react-router-dom";
import { useFormResponses } from "../hooks/useFormResponses"

export const FormResponsesPage = () => {
  const { form, responses, isLoading, error, getQuestionText } = useFormResponses();

  if (isLoading) {
    return <div style={{ padding: '20px' }}>Loading answers...</div>
  }

  if (error || !form) {
    return <div style={{ padding: '20px' }}>Error loading data.</div>
  }

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      <Link to="/" style={{ textDecoration: 'none', color: 'blue', display: 'inline-block', marginBottom: '20px' }}>
        &larr; Home
      </Link>

      <h2 style={{ marginBottom: '5px' }}>Responses to the form: {form.title}</h2>
      <p style={{ color: '#666', marginTop: 0, marginBottom: '30px' }}>Total answers: {responses.length}</p>

      {responses.length === 0 ? (
        <div style={{ padding: '20px', background: '#f5f5f5', borderRadius: '8px', textAlign: 'center' }}>
          No one has filled out this form yet.
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {responses.map((response, index) => (
            <div key={response.id} style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '8px', background: '#fafafa' }}>
              <h3 style={{ marginTop: 0, borderBottom: '1px solid #ccc', paddingBottom: '10px' }}>
                Answer #{index + 1}
              </h3>

              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {response.answers.map((answer, i) => (
                  <li key={i} style={{ marginBottom: '15px' }}>
                    <div style={{ fontWeight: 'bold', marginBottom: '5px' }}>
                      {getQuestionText(answer.questionId)}
                    </div>
                    <div style={{ padding: '10px', background: 'white', border: '1px solid #eee', borderRadius: '4px' }}>
                      {answer.value.join(', ')}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};