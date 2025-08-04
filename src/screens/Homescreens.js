import React, { useState, useEffect } from 'react';
import { View, FlatList, StyleSheet, ActivityIndicator, Alert, SafeAreaView } from 'react-native';
import TaskItem from '../components/TaskItem';
import TaskInput from '../components/TaskInput';
import {
    getTasksRealtime,
    addTask,
    toggleTaskCompleted,
    deleteTask,
    signInAnonymously,
} from '../services/firebaseService';

const HomeScreen = () => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Authenticate anonymously on app start
        signInAnonymously().catch(e => Alert.alert("Auth Error", "Could not sign in anonymously."));

        const unsubscribe = getTasksRealtime(tasksData => {
            setTasks(tasksData);
            if (loading) setLoading(false);
        });

        // Clean up the listener on component unmount
        return () => unsubscribe();
    }, []);

    const handleAddTask = (title) => {
        if (title.trim()) {
            addTask(title);
        }
    };

    const handleToggleCompleted = (taskId, isCompleted) => {
        toggleTaskCompleted(taskId, isCompleted);
    };

    const handleDeleteTask = (taskId) => {
        Alert.alert(
            "Delete Task",
            "Are you sure you want to delete this task?",
            [
                { text: "Cancel" },
                { text: "Delete", onPress: () => deleteTask(taskId) }
            ]
        );
    };

    if (loading) {
        return (
            <SafeAreaView style={styles.loaderContainer}>
                <ActivityIndicator size="large" color="#2196F3" />
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <TaskInput onAddTask={handleAddTask} />
            <FlatList
                data={tasks}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <TaskItem
                        task={item}
                        onToggleCompleted={() => handleToggleCompleted(item.id, item.completed)}
                        onDelete={() => handleDeleteTask(item.id)}
                    />
                )}
                contentContainerStyle={styles.list}
            />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        padding: 20,
    },
    loaderContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    list: {
        paddingBottom: 20,
    }
});

export default HomeScreen;