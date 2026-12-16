
import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card';
import AddTaskForm from './features/tasks/AddTaskForm';
import TaskList from './features/tasks/TaskList';
import TaskFilters from './features/tasks/TaskFilters';

function App(){
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-2xl flex-col items-center justify-center gap-4 p-4">
      <Card>
        <CardHeader>
          <CardTitle>Task Tracker</CardTitle>
          <CardDescription>CRUD Operation</CardDescription>
        </CardHeader>

        <CardContent className="flex flex-col gap-4">
          <AddTaskForm/>
          <TaskFilters />
          <TaskList />
        </CardContent>
      </Card>
    </div>
  );
};

export default  App;

