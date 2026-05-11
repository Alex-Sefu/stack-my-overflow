import { TagPill } from '../components/TagPill';
import { mockQuestions } from '../mockData';
import './Home.css';

export function Home() {
  return (
    <div className="home">
      <h1 className="home-title">Questions</h1>
      <ul className="question-list">
        {mockQuestions.map((q) => (
          <li key={q.id} className="question-item">
            <div className="question-meta">
              <span>{q.vote_count} votes</span>
              <span className={q.is_solved ? 'answers answers--solved' : 'answers'}>
                {q.answers.length} answers
              </span>
            </div>
            <div className="question-body">
              <a href={`/questions/${q.id}`} className="question-title">{q.title}</a>
              <div className="question-tags">
                {q.question_tags.map((qt) => (
                  <TagPill key={qt.tag.name} tag={qt.tag} />
                ))}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
