import {useState} from 'react';

export default function Content(){

    const [tasks, setTasks] = useState([]);
    const [taskInput, setTaskInput] = useState('');

    const addTask = () => {
        if (taskInput.trim() === "" ){return;}

        const newTask = {
            id: crypto.randomUUID(),
            text: taskInput,
            isEditing: false,
            editvalue: taskInput,
        }

        setTasks([...tasks, newTask]);
        setTaskInput("");

    }

    const deleteTask = (id) => {
        setTasks(tasks.filter(task => task.id !== id))
    }

    const editTask = (id) => {
        setTasks(tasks.map((task) => {
            if(task.id === id){
               return {...task,isEditing: true, editValue: task.text};
            }
            return task;
        }))
    }

    const saveTask = (id) => {
        setTasks(tasks.map((task) => {
            if (task.id === id) {
                return {
                    ...task,
                    text: task.editValue,
                    isEditing: false,
                };
            }
            return task;
    }));
        }

    return(
        <div className='main-content'>
            <h2 style={{borderRadius: '16px', backgroundColor: 'white', color: 'black', alignItems: 'center', textAlign: 'center'}}>
                Current Task: </h2> 
            <div className='task-list'>
                {tasks.length === 0 ? 
                (<ul>
                    <li>
                        No Task yet!
                    </li>
                </ul>) :
                (tasks.map((task) => (
                    task.isEditing ? (
                        <li>
                           <input 
                           className='edit-task'
                           type='text' 
                           value={task.editValue} 
                           onChange={(e) => {
                            setTasks(tasks.map(t => t.id === task.id ? {...t,editValue:e.target.value} : t));
                           }}/>
                            <button onClick={() => saveTask(task.id)}> Save </button> 
                        </li>
                    ): (
                        <li key={task.id}>
                            {task.text}
                            <button onClick={() => editTask(task.id)}>Edit Task</button>
                            <button onClick={() => deleteTask(task.id)}> Delete Task</button>
                        </li>
                    )
                )))  
                }    
            </div>

            <div className='add-task'>
                <h2 style={{color: 'black', marginBottom: '10px'}}> Add task now!</h2>
                <input 
                type='text' 
                value={taskInput} 
                onChange={(e) => setTaskInput(e.target.value)}></input>
            </div>

            <div className='add-task-btn'>
                <button onClick={addTask}> 
                    Add task
                </button>
            </div> 
        </div>
    );
}