import { message } from 'antd';
import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

function BlogDetail() {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    console.log(id);
    fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setBlog(data);
        setLoading(false);
      })
      .catch((error) => {
        setLoading(false);
        message.error(error.message);
      });
  }, [id]);

  if (loading) return <p>Loading blog details...</p>;
  if (!blog) return <p>Blog not found</p>;

  return (
    <div className="blog-detail">
      <h1>{blog.title}</h1>
      <p>{blog.body}</p>
      <Link to="/blog">
        <button>← Back to Blog List</button>
      </Link>
    </div>
  );
}

export default BlogDetail;
