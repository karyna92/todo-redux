import {Routes, Route,} from 'react-router-dom'
import Layout from "./components/layout/layout";
import Home from "./pages/home/homePage";
import Todo from "./pages/todo/todoPage";


function App() {
  return (
    <>
      <Layout>
        <h2>Welcome to my app!</h2>
       <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/todo" element={<Todo />} />

       </Routes>
      </Layout>
    </>
  );
}

export default App;
