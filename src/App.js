import React from "react";
import "./App.css";

import StudentProfile from "./StudentProfile";
import FriendList from "./FriendList";

function App() {
    return (
        <div className="container">
            <StudentProfile />
            <FriendList />
        </div>
    );
}

export default App;