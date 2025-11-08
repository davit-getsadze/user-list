import React from "react";

function PostCard({ post }) {
    return (

        //what appears upon rendering posts
        <div className="post-item">
            <h4>{post.title}</h4>
            <p>{post.body}</p>
        </div>
    );
}

export default PostCard;

