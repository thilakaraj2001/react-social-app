import { createContext, useEffect,useState } from "react";
import { useNavigate } from "react-router-dom";
import { format } from "date-fns";
import useWindowSize from "../hooks/useWindowSize";
import useAxiosFetch from "../hooks/useAxiosFetch";
import api from '../api/Posts';
import React from "react";




const DataContext = createContext({});

export const DataProvider = ({ children }) => {
    const [search, setSearch] = useState('');
  const [posts, setPosts] = useState([]);
  const [searchResults, setSearchResults] = useState([]);
  const [postTitle, setPostTitle] = useState('');
  const [postBody, setPostBody] = useState('');
  const [editTitle, setEditTitle] = useState('');
  const [editBody, setEditBody] = useState('');
  const navigate = useNavigate();
  const { width } = useWindowSize();
  
  const { data, fetchError, isLoading } = useAxiosFetch('http://localhost:3500/posts');

  useEffect(() => {
    if (data) {
      setPosts(data);
    }
  }, [data]);

  useEffect(() => {
    const filteredResults = posts.filter(post => 
      post.body.toLowerCase().includes(search.toLowerCase()) ||
      post.title.toLowerCase().includes(search.toLowerCase())
    );
    setSearchResults(filteredResults.reverse());
  }, [posts, search]);
  const handleSubmit = async (e) => {
    e.preventDefault();
    const id = posts.length ? posts[posts.length - 1].id + 1 : 1;
    const datetime = format(new Date(), 'yyyy-MM-dd HH:mm:ss');
    const newPost = { id, title: postTitle, datetime, body: postBody };
    try {
    const response = await api.post('/posts', newPost);
    setPosts([...posts, newPost]);
    setPostTitle('');
    setPostBody('');
    navigate('/'); // Navigate back to the home page after submission
    } catch (err) {
      console.log(`Error: ${err.message}`);
    }
  };
  const handleEdit = async (id) => {
    const datetime = format(new Date(), 'yyyy-MM-dd HH:mm:ss');
    const updatedPost = { id, title: editTitle, datetime, body: editBody };
    try {
    const response = await api.put(`/posts/${id}`, updatedPost);
    setPosts(posts.map(post => post.id === id ? { ...response.data } : post));
    setEditTitle('');
    setEditBody('');
    navigate('/'); // Navigate back to the home page after submission
    } catch (err) {
      console.log(`Error: ${err.message}`);
    }
  };
  const handleDelete = async (id) => {
    const postsList = posts.filter(post => post.id !== id);
    try{
    const response = await api.delete(`/posts/${id}`);
    setPosts(postsList);
    navigate('/'); // Navigate back to the home page after deletion
    } catch (err) {
      console.log(`Error: ${err.message}`);
    }
  };
    return (
        <DataContext.Provider value={{
            width,
            fetchError,
            isLoading,
            search,
            setSearch,
            posts,
            setPosts,
            searchResults,
            setSearchResults,
            postTitle,
            setPostTitle,
            postBody,
            setPostBody,
            editTitle,
            setEditTitle,
            editBody,
            setEditBody,
            handleSubmit,
            handleEdit,
            handleDelete
        }}>
            {children}
        </DataContext.Provider>
    )
}       
export default DataContext;