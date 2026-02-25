import React, { use, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom';
import { useContext } from 'react';
import DataContext from './context/DataContext';

const EditPost = ({}) => {
  const {posts,handleEdit,editTitle,editBody,setEditTitle,setEditBody} = useContext(DataContext);
    const {id}=useParams();
    const post = posts.find(post => (post.id).toString() === id);   
    useEffect(() => {
        if (post) {
          setEditTitle(post.title);
          setEditBody(post.body);
        }   
        }, [post, setEditTitle, setEditBody]);
  return (
    <main className='NewPost'>
      {editTitle && <>
       <h2>Edit Post</h2>
       <form className="newPostForm" onSubmit={(e) =>e.preventDefault()}>   
         <label htmlFor="editTitle">Title:</label>
         <input
           id="editTitle"
           type="text"
           value={editTitle}
           onChange={(e) => setEditTitle(e.target.value)}
         />
         <label htmlFor="editBody">Body:</label>
         <textarea
           id="editBody"
           value={editBody}
           onChange={(e) => setEditBody(e.target.value)}
         />
         <button type="submit"
         onClick={() => handleEdit(id)}>Update Post</button>
       </form>
  
        </>}
        {!editTitle && <>
          <h2>Post Not Found</h2>
          <p>Well, that's disappointing.</p>    
            <p> 
                <Link to='/'>Visit Our Homepage</Link>
            </p>
        </>}
    </main>
  )
}

export default EditPost