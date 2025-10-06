import { useContext } from "react"
import AuthCOntext from "../AuthContext"
import TodoPage from "./ToDoList";
const Dashboard = () => {
    const{user} = useContext(AuthCOntext);
  return (
    <div>
        <h2>{user.name}</h2>
        <TodoPage />
    </div>
  )
}

export default Dashboard;
