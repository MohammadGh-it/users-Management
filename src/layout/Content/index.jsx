import { Route, Routes } from "react-router";
import UsersPage from "../../pages/Users";
import PostsPage from "../../pages/Posts";
import CommentsPage from "../../pages/Comments";
import TasksPage from "../../pages/Tasks";
import GalleryPage from "../../pages/Gallery";
import { Navigate } from "react-router";
import AddUserPage from "../../pages/Users/addUSER";


const Content = () => {
    return (
        <div className=" bg-gray-100  dark:bg-gray-700 fixed top-0 left-0 h-screen w-full pr-64 pt-16">
            <div className="p-4 h-full w-full ">
                <Routes>
                    <Route path="/users" element={<UsersPage />} />
                    <Route path="/posts" element={<PostsPage />} />
                    <Route path="/comments" element={<CommentsPage />} />
                    <Route path="/tasks" element={<TasksPage />} />
                    <Route path="/gallery" element={<GalleryPage />} />
                    <Route path="/" element={<Navigate to="/users" />} />
                    <Route path="/users/add" element={<AddUserPage/>} />
                </Routes>
            </div>
        </div>
    );
};

export default Content;
