import React, { useState } from "react";
import { nanoid } from "@reduxjs/toolkit";
import { useDispatch } from "react-redux";
import { postAdded } from "./postsSlice";

const AddPostForm = () => {
  const dispatch = useDispatch();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const onTitleChange = (e) => setTitle(e.target.value);
  const onContentChange = (e) => setContent(e.target.value);

  const onSavePostClick = () => {
    if (title && content) {
      dispatch(postAdded({ id: nanoid(), title, content }));
      setContent("");
      setTitle("");
    }
  };

  return (
    <section>
      <h2>Add a New Post</h2>
      <form>
        <label>Post Title</label>
        <input type="text" value={title} onChange={onTitleChange} />
        <label>Content:</label>
        <textarea name="" id="" value={content} onChange={onContentChange} />
        <button type="button" onClick={onSavePostClick}>
          Save
        </button>
      </form>
    </section>
  );
};

export default AddPostForm;
