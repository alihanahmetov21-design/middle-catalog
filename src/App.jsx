import { useState, useEffect, useRef } from 'react';

const initialCourses = [
  { id: 'react', title: 'React-интерфейсы', category: 'frontend', seats: 12, version: 1 },
  { id: 'typescript', title: 'Типизация данных', category: 'frontend', seats: 0, version: 1 },
  { id: 'next', title: 'Серверный rendering', category: 'fullstack', seats: 8, version: 1 },
  { id: 'testing', title: 'Проверка поведения UI', category: 'quality', seats: 5, version: 1 },
];

function CourseCard({ title }) {
  const cardRef = useRef(null);

  console.log('[RENDER] Вызов функции CourseCard. Текущий title:', title);

  useEffect(() => {
    const node = cardRef.current;
    if (!node) return;

    console.log('[EFFECT] Подписка MutationObserver создана');

    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        console.log(
          '[DOM MUTATION] Изменение в DOM:',
          mutation.type,
          'Новое значение:',
          mutation.target.textContent
        );
      });
    });

    observer.observe(node, {
      childList: true,
      characterData: true,
      subtree: true,
    });

    return () => {
      observer.disconnect();
      console.log('[CLEANUP] Подписка MutationObserver отключена');
    };
  }, []);

  return (
    <div ref={cardRef} style={{ padding: '12px', border: '1px solid #888', marginTop: '12px' }}>
      <h3>Курс: {title}</h3>
      <p>Постоянный текст: Программа обучения актуальна для текущего потока.</p>
    </div>
  );
}

export default function App() {
  const [count, setCount] = useState(0);
  const [courseIndex, setCourseIndex] = useState(0);
  const [mountKey, setMountKey] = useState(0);

  const currentCourse = initialCourses[courseIndex];

  const handleNextCourse = () => {
    setCourseIndex((prev) => (prev + 1) % initialCourses.length);
  };

  return (
    <div style={{ fontFamily: 'sans-serif', padding: '20px' }}>
      <h2>Счётчик родителя: {count}</h2>

      <div style={{ display: 'flex', gap: '8px' }}>
        <button type="button" onClick={() => setCount((c) => c + 1)}>
          Изменить счётчик родителя (+1)
        </button>

        <button type="button" onClick={handleNextCourse}>
          Изменить prop title ребёнка
        </button>

        <button type="button" onClick={() => setMountKey((k) => k + 1)}>
          Перемонтировать ребёнка (Remount)
        </button>
      </div>

      <CourseCard key={mountKey} title={currentCourse.title} />
    </div>
  );
}