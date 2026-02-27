import { QuestionType } from "../app/api/generatedApi";
import { useFormFiller } from "../hooks/useFormFiller"

export const FormFillerPage = () => {
  const { form, isLoading, error, handleAnswerChange, handleSubmit, isSubmitting } = useFormFiller();

  if (isLoading) {
    return <div style={{ padding: '20px' }}>Loading form...</div>
  }

  if (error || !form) {
    return <div style={{ padding: '20px' }}>Error: Form not found</div>
  }

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      <h1 style={{ marginBottom: '10px' }}>{form.title}</h1>
      {form.description && <p style={{ color: '#666', marginBottom: '30px' }}>{form.description}</p>}

      <form onSubmit={handleSubmit}>
        {form.questions.map(q => (
          <div key={q.id} style={{ border: '1px solid #ccc', padding: '15px', marginBottom: '20px', borderRadius: '8px' }}>
            <p style={{ fontWeight: 'bold', marginBottom: '15px' }}>{q.text}</p>

            {q.type === QuestionType.Text && (
              <input
                type="text"
                style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
                onChange={event => handleAnswerChange(q.id, event.target.value)}
              />
            )}

            {q.type === QuestionType.Date && (
              <input
                type="date"
                style={{ padding: '8px' }}
                onChange={event => handleAnswerChange(q.id, event.target.value)}
              />
            )}

            {q.type === QuestionType.MultipleChoice && q.options?.map((opt, i) => (
              <label key={i} style={{ display: 'block', margin: '8px 0', cursor: 'pointer' }}>
                <input
                  type="radio"
                  name={`question_${q.id}`}
                  value={opt}
                  onChange={event => handleAnswerChange(q.id, event.target.value)}
                  style={{ marginRight: '10px' }}
                />
                {opt}
              </label>
            ))}

            {q.type === QuestionType.Checkbox && q.options?.map((opt, i) => (
              <label key={i} style={{ display: 'block', margin: '8px 0', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  value={opt}
                  onChange={event => handleAnswerChange(q.id, event.target.value, true)}
                  style={{ marginRight: '10px' }}
                />
                {opt}
              </label>
            ))}
          </div>
        ))}

        <button
          type="submit"
          disabled={isSubmitting}
          style={{ padding: '12px 24px', background: 'green', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '16px', width: '100%' }}
        >
          {isSubmitting ? 'Sending...' : 'Submit'}
        </button>
      </form>
    </div>
  );
};