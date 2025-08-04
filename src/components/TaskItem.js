import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const TaskItem = ({ task, onToggleCompleted, onDelete }) => {
    return (
        <View style={styles.taskContainer}>
            <TouchableOpacity onPress={onToggleCompleted} style={styles.checkboxContainer}>
                <Icon
                    name={task.completed ? 'check-box' : 'check-box-outline-blank'}
                    size={24}
                    color={task.completed ? '#4CAF50' : '#777'}
                />
            </TouchableOpacity>
            <Text style={[styles.taskTitle, task.completed && styles.completedTitle]}>
                {task.title}
            </Text>
            <TouchableOpacity onPress={onDelete} style={styles.deleteButton}>
                <Icon name="delete" size={24} color="#F44336" />
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    taskContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 15,
        backgroundColor: '#f9f9f9',
        borderRadius: 8,
        marginBottom: 10,
        elevation: 2,
    },
    checkboxContainer: {
        marginRight: 10,
    },
    taskTitle: {
        flex: 1,
        fontSize: 16,
    },
    completedTitle: {
        textDecorationLine: 'line-through',
        color: '#aaa',
    },
    deleteButton: {
        marginLeft: 10,
    }
});

export default TaskItem;