import React from 'react'
import Feed from './Feed'
import { useContext } from 'react';
import DataContext from './context/DataContext';

const Home = ({}) => {
  const {searchResults, isLoading, fetchError} = useContext(DataContext);
  return (
    <main className='Home'>
        {!isLoading && fetchError && <p style={{color:'red'}}>Error: {fetchError}</p>}
        {isLoading && <p>Loading posts...</p>}
        {!isLoading && !fetchError &&
        searchResults.length ? (
          <Feed posts={searchResults} />
        ) : (

          <p style={{marginTop:'2rem'}}>No posts available.</p>
        )}
        
    </main>
   
  )
}

export default Home