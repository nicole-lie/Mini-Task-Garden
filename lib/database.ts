import * as SQLite from 'expo-sqlite';

export type Task = {
    id: number;
    title: string;
    description: string;
    status: "pending" | "in-progress" | "done" | "cancelled";
};

//sync Method
const db = SQLite.openDatabaseSync("tasks.db");

export function initDatabase(){

    try{
        db.execSync(`
            CREATE TABLE IF NOT EXISTS tasks(
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                title TEXT NOT NULL,
                description TEXT,
                status TEXT NOT NULL
            );
        `);

    } catch (error){
        console.error("There was a problem initializing database", error);
        throw error;
    }
}


//function for addTask
export function addTask(
    title: string,
    description: string,
    status: "pending" | "in-progress" | "done" | "cancelled"
){

    try{

        db.runSync(
            "INSERT INTO tasks(title, description, status) VALUES (?, ?, ?)",
            [title, description, status]
        );

    } catch (error){

        console.error("Error Adding tasks", error);
        throw error;
    }
}


//function for deleteTask
export function deleteTask(id: number){

    try{

        db.runSync(
            "DELETE FROM tasks WHERE id = ?",
            [id]
        );

    } catch (error){

        console.error("Error Deleting tasks", error);
        throw error;
    }
}


//function for updateTask
export function updateTask(
    id: number,
    title: string,
    description: string,
    status: "pending" | "in-progress" | "done" | "cancelled"
){

    try{

        db.runSync(
            "UPDATE tasks SET title = ?, description = ?, status = ? WHERE id = ?",
            [title, description, status, id]
        );

    } catch (error){

        console.error("Error Updating tasks", error);
        throw error;
    }
}

//function for getTask
export function getTask(): Task[]{

    try{

        return db.getAllSync<Task>(
            "SELECT * FROM tasks ORDER BY id DESC"
        );

    } catch (error){

        console.error("Error Getting tasks", error);
        throw error;
    }
}