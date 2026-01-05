import { useEffect, useState } from "react";
import httpRequestTodos from "../utils/httpRequestTodo";
import { ReactSortable } from "react-sortablejs";
import { truncateByWords } from "./helpers/String"

function Propkey() {

    const [todos, setTodos] = useState([]);
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        httpRequestTodos.get("/todos")
            .then((res) => {
                console.log("API Response:", res.data);
                setTodos(res.data);
            })
            .catch((error) => {
                console.error("Lỗi API:", error);
            });
    }, []);

    useEffect(() => {
        httpRequestTodos.get("/posts")
            .then((res) => {
                console.log("API Response:", res.data);
                setPosts(res.data);
            })
            .catch((error) => {
                console.error("Lỗi API:", error);
            });
    }, []);

    return (
        <>
            <div className="flex gap-10">
                <div>
                    <h2>Todolist</h2>
                    <ul>
                        {todos.map((item, index) => (
                            <li key={index}>{item.id} , {item.title}</li>
                        ))}
                    </ul>
                </div>
                <div>
                    <h2>Postlist</h2>
                    <ul>
                        <ReactSortable list={posts} setList={setPosts}>
                            {posts.map((item) => (
                                <li key={item.id}>
                                    [{item.id}] , [{truncateByWords(item.title, 10)}]
                                </li>
                            ))}
                        </ReactSortable>
                    </ul>
                </div>
            </div>
        </>
    );
}

export default Propkey;