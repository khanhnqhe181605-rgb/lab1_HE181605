
import React from "react";

function FriendItem({ friend }) {
    return (
        <div className="friend-item">
            <div className="friend-info">
                <span>{friend.name}</span>
                <span>{friend.age}</span>
                <span>{friend.address}</span>
                <span>
                    {friend.isFollowing ? "Following" : "Not Following"}
                </span>
            </div>
        </div>
    );
}

export default FriendItem;
