import React from "react";
import friends from "./data/friends";
import FriendItem from "./FriendItem";

function FriendList() {
    return (
        <div className="friend-list">
            <h2>My Friends ({friends.length})</h2>

            <div className="friends-container">
                {friends.map((friend) => (
                    <FriendItem
                        key={friend.id}
                        friend={friend}
                    />
                ))}
            </div>
        </div>
    );
}

export default FriendList;