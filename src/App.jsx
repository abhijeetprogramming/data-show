import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState(""); 

  const fetchPosts = async () => {
    try {
      const res = await axios.get(
        "https://jsonplaceholder.typicode.com/posts?_limit=5"
      );
      setPosts(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() || !body.trim()) return;

    try {
      const res = await axios.post(
        "https://jsonplaceholder.typicode.com/posts",
        {
          title: title,
          body: body, 
          userId: 1,
        }
      );

      setPosts([res.data, ...posts]);
      setTitle("");
      setBody(""); 
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <form
        onSubmit={handleSubmit}
        style={{
          textAlign: "center",
          marginBottom: "20px",
        }}
      >
        <input
          type="text"
          placeholder="Enter post title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{
            padding: "8px",
            width: "250px",
            marginRight: "10px",
          }}
        />

        <input
          type="text"
          placeholder="Enter post body..."
          value={body}
          onChange={(e) => setBody(e.target.value)}
          style={{
            padding: "8px",
            width: "250px",
            marginRight: "10px",
          }}
        />

        <button type="submit" style={{ padding: "8px 15px" }}>
          Add
        </button>
      </form>

      <div>
        {posts.map((post) => (
          <div
            key={post.id}
            style={{
              padding: "10px",
              border: "1px solid #ccc",
              marginBottom: "10px",
            }}
          >
            <h3 style={{ margin: 0 }}>{post.title}</h3>
            <p style={{ margin: "5px 0 0" }}>{post.body}</p> 
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;