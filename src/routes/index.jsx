import { Route, Routes } from "react-router";
import Career from "../component/Career";
import About from "../component/About/About";
import BlogPost from "../component/BlogPost";
import HomePage from "../component/HomePage";

export const RoutesDemo = () => {
  return (
    <Routes>
      <Route index element={<HomePage />} />
      <Route path="/about" element={<About />} />
      <Route path="/career" element={<Career />} />
      <Route path="/blog" element={<BlogPost />} />
    </Routes>
  );
};
