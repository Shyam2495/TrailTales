import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const BlogPost = () => {
  const [bloglist, setBloglist] = useState([]);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then((response) => response.json())
      .then((json) => {
        setBloglist(json.slice(0, 10)); // limit to 10 for demo
      });
  }, []);

  return (
    <section className="blog-sec">
      <div className="container">
        <div className="blog-list-wrap">
          {bloglist.map((blog) => (
            <div key={blog.id} className="blog-list">
              <h2>{blog.title}</h2>
              <p>{blog.body}</p>
              <Link to={`/blog/${blog.id}`}>
                <button>Read More</button>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogPost;
