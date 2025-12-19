import React, { useState, useEffect } from "react";

import Header from "./components/Header";
import AddTask from "./components/AddTask";
import TaskList from "./components/TaskList";
import Footer from "./components/Footer";

function App() {
  const [inputValue, setInputValue] = useState('');
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    if (saved) return JSON.parse(saved);
    return [];
  });

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  //add task
  function addTask() {
    const text = inputValue.trim();
    if (!text) return;
    
    const newTask = { id: Date.now(), text, completed: false };
    
    setTasks(prev => [...prev, newTask]); 
    setInputValue('');
  }

  //toggle task
  function toggleTask(id){
    setTasks(prev => prev.map(task => task.id === id ? { ...task, completed: !task.completed}: task));
  }

  //delete task
  function deleteTask(id){
    setTasks(prev => prev.filter(task => task.id !== id))
  }

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-8">
      <div className="max-w-2xl mx-auto">
        <Header />
  
        <AddTask 
          onAddTask={addTask} 
          inputValue={inputValue} 
          setInputValue={setInputValue} 
        />
        
        <TaskList tasks = {tasks} toggleTask = {toggleTask} deleteTask = {deleteTask}/>
        
        <Footer />
      </div>
    </div>
  );
}

export default App;