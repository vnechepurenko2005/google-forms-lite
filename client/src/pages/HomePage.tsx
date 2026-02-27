import { Link } from 'react-router-dom';
import { useGetFormsQuery } from '../app/api/generatedApi';

export const HomePage = () => {
  const { data, isLoading, error } = useGetFormsQuery();

  if (isLoading) {
    return <div>Loading forms...</div>;
  }

  if (error) {
    return <div>An error occurred while loading.</div>;
  }

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Google Forms Lite</h1>

      <Link to="/forms/new">
        <button style={{ marginBottom: '20px', padding: '10px 15px', cursor: 'pointer' }}>
          Create new form
        </button>
      </Link>

      {data?.forms.length === 0 ? (
        <p>There are no forms yet. Now's the time to create your first one!</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {data?.forms.map(form => (
            <li
              key={form.id}
              style={{ border: '1px solid #ccc', padding: '15px', marginBottom: '10px', borderRadius: '8px' }}
            >
              <h3 style={{ margin: '0 0 10px 0' }}>{form.title}</h3>
              <p style={{ margin: '0 0 15px 0', color: '#666' }}>{form.description}</p>

              <div style={{ display: 'flex', gap: '15px' }}>
                <Link to={`/forms/${form.id}/fill`} style={{ color: 'blue', textDecoration: 'none' }}>
                  📝 View Form
                </Link>
                <Link to={`/forms/${form.id}/responses`} style={{ color: 'green', textDecoration: 'none' }}>
                  📊 View Responses
                </Link>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}