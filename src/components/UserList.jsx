import React, { useEffect, useState } from "react";
import UserCard from "./UserCard";

function UserList() {
    const [users, setUsers] = useState([]);


    //shit from api :/

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
            .then(res => res.json())
            .then(data => setUsers(data))
            .catch(err => console.error(err));
    }, []);


    //mapping users into a list

    return (
        <div className="user-list">
            {users.map(user => (
                <UserCard key={user.id} user={user} />
            ))}
        </div>
    );
}

export default UserList;
