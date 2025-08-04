import firestore from '@react-native-firebase/firestore';
import auth from '@react-native-firebase/auth';

// Collection name for storing tasks
const TASKS_COLLECTION = 'tasks';

// Function to handle anonymous sign-in
export const signInAnonymously = async () => {
    try {
        await auth().signInAnonymously();
    } catch (error) {
        console.error("Anonymous sign-in failed:", error);
        throw error;
    }
};

// Function to add a new task to Firestore
export const addTask = async (title) => {
    try {
        await firestore().collection(TASKS_COLLECTION).add({
            title,
            completed: false,
            createdAt: firestore.FieldValue.serverTimestamp(),
        });
    } catch (error) {
        console.error("Failed to add task:", error);
        throw error;
    }
};

// Function to get real-time task updates using onSnapshot
export const getTasksRealtime = (callback) => {
    return firestore()
        .collection(TASKS_COLLECTION)
        .orderBy('createdAt', 'desc')
        .onSnapshot(querySnapshot => {
            const tasks = [];
            querySnapshot.forEach(documentSnapshot => {
                tasks.push({
                    id: documentSnapshot.id,
                    ...documentSnapshot.data(),
                });
            });
            callback(tasks);
        }, error => {
            console.error("Error fetching tasks:", error);
        });
};

// Function to toggle a task's completion status
export const toggleTaskCompleted = async (taskId, isCompleted) => {
    try {
        await firestore().collection(TASKS_COLLECTION).doc(taskId).update({
            completed: !isCompleted,
        });
    } catch (error) {
        console.error("Failed to update task status:", error);
        throw error;
    }
};

// Function to delete a task from Firestore
export const deleteTask = async (taskId) => {
    try {
        await firestore().collection(TASKS_COLLECTION).doc(taskId).delete();
    } catch (error) {
        console.error("Failed to delete task:", error);
        throw error;
    }
};