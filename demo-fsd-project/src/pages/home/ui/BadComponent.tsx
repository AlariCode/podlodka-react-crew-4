// ⚠️ ДЕМО: Этот компонент намеренно нарушает правила FSD
// Используется для демонстрации рефакторинга на конференции

import { useState, useEffect } from 'react';
// ❌ Прямой импорт мимо public API
import { UserAvatar } from '@/entities/user/ui/UserAvatar';
// ❌ Feature импортирует из другой feature
import { useAuth } from '@/features/auth/model/useAuth';

interface Post {
  id: string;
  title: string;
  body: string;
  authorName: string;
  authorAvatar: string;
  likes: number;
  createdAt: string;
}

// ❌ God-компонент: логика + UI + стили + API — всё в одном
export const PostFeed = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [newPostTitle, setNewPostTitle] = useState('');
  const [newPostBody, setNewPostBody] = useState('');
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('date');
  const { user } = useAuth();

  // ❌ Бизнес-логика прямо в компоненте
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        // ❌ Хардкод URL вместо использования shared/api
        const response = await fetch('https://api.example.com/posts');
        const data = await response.json();
        setPosts(data);
      } catch (e) {
        setError('Ошибка загрузки');
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  // ❌ Логика фильтрации в компоненте
  const filteredPosts = posts.filter(post => {
    if (filter === 'my') return post.authorName === user?.name;
    return true;
  });

  // ❌ Логика сортировки в компоненте
  const sortedPosts = [...filteredPosts].sort((a, b) => {
    if (sortBy === 'likes') return b.likes - a.likes;
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  // ❌ Логика создания поста в компоненте
  const handleCreatePost = async () => {
    try {
      const response = await fetch('https://api.example.com/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: newPostTitle, body: newPostBody }),
      });
      const newPost = await response.json();
      setPosts([newPost, ...posts]);
      setNewPostTitle('');
      setNewPostBody('');
    } catch (e) {
      setError('Ошибка создания поста');
    }
  };

  if (loading) return <div style={{ padding: '20px', textAlign: 'center' }}>Загрузка...</div>;
  if (error) return <div style={{ padding: '20px', color: 'red' }}>{error}</div>;

  return (
    // ❌ Инлайн-стили вместо CSS-токенов
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      {/* ❌ Форма создания поста прямо здесь, а не отдельная feature */}
      {user && (
        <div style={{
          background: '#1E1F29',
          borderRadius: '12px',
          padding: '20px',
          marginBottom: '24px',
          border: '1px solid #2E2D3D'
        }}>
          <h3 style={{ color: '#fff', marginBottom: '12px' }}>Новый пост</h3>
          <input
            value={newPostTitle}
            onChange={e => setNewPostTitle(e.target.value)}
            placeholder="Заголовок"
            // ❌ Хардкод стилей
            style={{
              width: '100%',
              padding: '10px',
              background: '#16171D',
              border: '1px solid #4D5064',
              borderRadius: '8px',
              color: '#fff',
              marginBottom: '8px'
            }}
          />
          <textarea
            value={newPostBody}
            onChange={e => setNewPostBody(e.target.value)}
            placeholder="Текст поста..."
            style={{
              width: '100%',
              padding: '10px',
              background: '#16171D',
              border: '1px solid #4D5064',
              borderRadius: '8px',
              color: '#fff',
              minHeight: '80px',
              marginBottom: '12px',
              resize: 'vertical'
            }}
          />
          {/* ❌ Кастомная кнопка вместо shared/ui Button */}
          <button
            onClick={handleCreatePost}
            style={{
              background: '#6C38CC',
              color: '#fff',
              border: 'none',
              padding: '10px 24px',
              borderRadius: '8px',
              cursor: 'pointer'
            }}
          >
            Опубликовать
          </button>
        </div>
      )}

      {/* ❌ Фильтры и сортировка — отдельная feature, а не часть компонента */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '20px' }}>
        <select
          value={filter}
          onChange={e => setFilter(e.target.value)}
          style={{ padding: '8px', background: '#1E1F29', color: '#fff', border: '1px solid #4D5064', borderRadius: '8px' }}
        >
          <option value="all">Все посты</option>
          <option value="my">Мои посты</option>
        </select>
        <select
          value={sortBy}
          onChange={e => setSortBy(e.target.value)}
          style={{ padding: '8px', background: '#1E1F29', color: '#fff', border: '1px solid #4D5064', borderRadius: '8px' }}
        >
          <option value="date">По дате</option>
          <option value="likes">По лайкам</option>
        </select>
      </div>

      {/* Список постов */}
      {sortedPosts.map(post => (
        // ❌ Кастомная карточка вместо shared/ui Card и entities/post
        <div
          key={post.id}
          style={{
            background: '#1E1F29',
            borderRadius: '12px',
            padding: '20px',
            marginBottom: '16px',
            border: '1px solid #2E2D3D'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <UserAvatar name={post.authorName} size="sm" />
            <div>
              <div style={{ color: '#fff', fontWeight: 600 }}>{post.authorName}</div>
              <div style={{ color: '#AFB2BF', fontSize: '12px' }}>{post.createdAt}</div>
            </div>
          </div>
          <h3 style={{ color: '#fff', marginBottom: '8px' }}>{post.title}</h3>
          <p style={{ color: '#AFB2BF', lineHeight: 1.6 }}>{post.body}</p>
          <div style={{ marginTop: '12px', color: '#E47AD5' }}>♥ {post.likes}</div>
        </div>
      ))}
    </div>
  );
};
