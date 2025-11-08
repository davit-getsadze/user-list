import React, { useEffect, useState } from "react";
import PostCard from "./PostCard";

function PostList({ userId }) {
    const [posts, setPosts] = useState([]);

    // bullshit api :>
    useEffect(() => {
        fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`)
            .then(res => res.json())
            .then(data => setPosts(data))
            .catch(err => console.error("Error fetching posts:", err));
    }, [userId]);


    // ( same shit as UserList ) mapping em posts
    return (
        <div className="post-list">
            <h3>User {userId} Posts:</h3>
            {posts.map(post => (
                <PostCard key={post.id} post={post} />
            ))}
        </div>
    );
}

export default PostList;

