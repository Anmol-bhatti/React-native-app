import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const TaskInput = ({ onAddTask }) => {
    const [task, setTask] = useState('');

    const handlePress = () => {
        if (task.trim()) {
            onAddTask(task);
            setTask('');
        }
    };

    return (
        <View style={styles.inputContainer}>
            <TextInput
                style={styles.input}
                placeholder="What needs to be done?"
                value={task}
                onChangeText={setTask}
            />
            <TouchableOpacity onPress={handlePress} style={styles.addButton}>
                <Icon name="add" size={24} color="#fff" />
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    inputContainer: {
        flexDirection: 'row',
        marginBottom: 20,
    },
    input: {
        flex: 1,
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        padding: 10,
        fontSize: 16,
    },
    addButton: {
        marginLeft: 10,
        backgroundColor: '#2196F3',
        borderRadius: 8,
        padding: 10,
        justifyContent: 'center',
        alignItems: 'center',
    }
});

export default TaskInput;