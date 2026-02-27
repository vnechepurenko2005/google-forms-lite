import { QuestionType } from "../app/api/generatedApi";
import { useFormBuilder } from "../hooks/useFormBuilder"

export const FormBuilderPage = () => {
  const builder = useFormBuilder();

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      <h2>Creating a new form</h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '30px' }}>
        <input
          value={builder.title}
          onChange={event => builder.setTitle(event.target.value)}
          placeholder="Form name"
          style={{ fontSize: '24px', padding: '10px' }}
        />
        <textarea
          value={builder.description}
          onChange={event => builder.setDescription(event.target.value)}
          placeholder="Description of the form"
          style={{ padding: '10px', minHeight: '60px' }}
        />
      </div>

      {builder.questions.map((q, qIndex) => (
        <div key={qIndex} style={{ border: '1px solid #ccc', padding: '15px', marginBottom: '15px', borderRadius: '8px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
            <input
              value={q.text}
              onChange={event => builder.updateQuestionText(qIndex, event.target.value)}
              style={{ fontWeight: 'bold', width: '70%' }}
            />
            <button onClick={() => builder.removeQuestion(qIndex)} style={{ color: 'red' }}>Remove</button>
          </div>

          <p style={{ fontSize: '12px', color: '#666' }}>Type: {q.type}</p>

          {(q.type === QuestionType.MultipleChoice || q.type === QuestionType.Checkbox) && (
            <div style={{ marginLeft: '10px', marginTop: '10px' }}>
              {q.options?.map((opt, optIndex) => (
                <div key={optIndex} style={{ marginBottom: '5px' }}>
                  <span style={{ marginRight: '10px'}}>{q.type === QuestionType.Checkbox ? '☐' : '○'}</span>
                  <input
                    value={opt}
                    onChange={event => builder.updateOption(qIndex, optIndex, event.target.value)}
                  />
                </div>
              ))}

              <button onClick={() => builder.addOption(qIndex)} style={{ marginTop: '10px', fontSize: '12px' }}>
                Add option
              </button>
            </div>
          )}
        </div>
      ))}

      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '30px' }}>
        <button onClick={() => builder.addQuestion(QuestionType.Text)}>+ Text</button>
        <button onClick={() => builder.addQuestion(QuestionType.MultipleChoice)}>+ One of the list</button>
        <button onClick={() => builder.addQuestion(QuestionType.Checkbox)}>+ A few from the list</button>
        <button onClick={() => builder.addQuestion(QuestionType.Date)}>+ Date</button>
      </div>

      <hr />

      <button
        onClick={builder.handleSave}
        disabled={builder.isSaving}
        style={{ padding: '10px 20px', background: 'blue', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '16px' }}
      >
        {builder.isSaving ? 'Saving...' : 'Save'}
      </button>
    </div>
  );
}