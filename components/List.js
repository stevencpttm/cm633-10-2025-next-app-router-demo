"use client";

import { useState, useEffect } from "react";

export default function ({ data }) {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    setPosts(data);
  }, [data]);

  const handleDelete = (id) => {
    setPosts(
      posts.filter((post) => {
        return id !== post.id;
      })
    );
  };

  return (
    <ul className="m-4 p-4 bg-yellow-200 rounded-2xl">
      {posts.map((post) => {
        return (
          <li key={post.id}>
            <button onClick={() => handleDelete(post.id)}>[x]</button>{" "}
            <span>{post.title}</span>
          </li>
        );
      })}
    </ul>
  );
}
