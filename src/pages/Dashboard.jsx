import { useEffect, useMemo, useState } from 'react';
import StatCard from '../components/StatCard';

function Dashboard() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchPosts() {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts');

        if (!response.ok) {
          throw new Error('Data load nahi hua');
        }

        const data = await response.json();
        setPosts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchPosts();
  }, []);

  const stats = useMemo(() => {
    return {
      totalPosts: posts.length,
      activeProjects: posts.slice(0, 30).length,
      pendingTasks: posts.slice(30, 70).length,
    };
  }, [posts]);

  if (loading) return <p>Loading dashboard data...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <section>
      <h2>Dashboard Overview</h2>

      <div className="cards">
        <StatCard title="Total Reports" value={stats.totalPosts} />
        <StatCard title="Active Projects" value={stats.activeProjects} />
        <StatCard title="Pending Tasks" value={stats.pendingTasks} />
      </div>

      <div className="panel">
        <h3>Recent Reports</h3>

        {posts.slice(0, 5).map((post) => (
          <div className="report" key={post.id}>
            <h4>{post.title}</h4>
            <p>{post.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Dashboard;