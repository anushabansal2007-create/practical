import React, { useState} from 'react'
 const LikeButton =() => {
    const [liked, setliked]= usestate(false)

     return (
        <button
           onClick= {() => setliked(liked)}
            style={{ fontSize: '2rem', cursor: 'pointer', background: 'none', border: 'none' }}
    >
      {liked ? 'yes' : 'no'}
    </button>
  );
};

export default Emoji; 
     

