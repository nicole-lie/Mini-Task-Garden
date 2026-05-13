import {
    Alert,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

import { router } from "expo-router";
import { useState } from "react";
import { addTask } from "../lib/database";

type TaskStatus =
  | "pending"
  | "in-progress"
  | "done";

const STATUS_OPTIONS: TaskStatus[] = [
  "pending",
  "in-progress",
  "done",
];

export default function AddTaskScreen() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] =
    useState<TaskStatus>("pending");

  const saveTask = () => {
    if (!title.trim()) {
      Alert.alert("Oops", "Task title is required.");
      return;
    }

    addTask(title, description, status);
    setTitle("");
    setDescription("");
    setStatus("pending");
    router.push("/tasks");
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.heading}>Create a Task</Text>
        <Text style={styles.subheading}>
          Keep your day bright with new plans and cute reminders.
        </Text>

        {/* TITLE */}
        <Text style={styles.label}>Title</Text>
        <TextInput
          placeholder="Enter task title"
          placeholderTextColor="#94a3b8"
          style={styles.input}
          value={title}
          onChangeText={setTitle}
        />

        {/* DESCRIPTION */}
        <Text style={styles.label}>Description</Text>
        <TextInput
          placeholder="Enter description"
          placeholderTextColor="#94a3b8"
          style={[styles.input, styles.textArea]}
          multiline
          value={description}
          onChangeText={setDescription}
        />

        {/* STATUS */}
        <Text style={styles.label}>Status</Text>
        <View style={styles.statusRow}>
          {STATUS_OPTIONS.map((item) => (
            <TouchableOpacity
              key={item}
              onPress={() => setStatus(item)}
              style={[
                styles.statusChip,
                status === item && styles.activeChip,
              ]}
            >
              <Text
                style={[
                  styles.statusText,
                  status === item && styles.activeText,
                ]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* SAVE */}
        <TouchableOpacity
          style={styles.saveBtn}
          onPress={saveTask}
        >
          <Text style={styles.saveText}>Save Task</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#eef8f5",
    padding: 18,
    justifyContent: "flex-start",
  },

  card: {
    backgroundColor: "#fff",
    padding: 24,
    borderRadius: 24,
    borderTopWidth: 6,
    borderTopColor: "#16a34a",
    shadowColor: "#0f172a",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 12 },
    shadowRadius: 20,
    elevation: 8,
    marginTop: 24,
  },

  heading: {
    fontSize: 28,
    fontWeight: "800",
    color: "#14532d",
    marginBottom: 8,
  },

  subheading: {
    color: "#475569",
    fontSize: 14,
    marginBottom: 20,
    lineHeight: 20,
  },

  label: {
    fontWeight: "600",
    color: "#334155",
    marginBottom: 6,
  },

  input: {
    backgroundColor: "#f7fdf6",
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: "#d1fae5",
    marginBottom: 16,
    color: "#134e4a",
  },

  textArea: {
    minHeight: 120,
    textAlignVertical: "top",
  },

  statusRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginBottom: 24,
  },

  statusChip: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 999,
    backgroundColor: "#dcfce7",
  },

  activeChip: {
    backgroundColor: "#16a34a",
  },

  statusText: {
    color: "#166534",
    fontWeight: "600",
    textTransform: "capitalize",
  },

  activeText: {
    color: "#fff",
  },

  saveBtn: {
    backgroundColor: "#22c55e",
    padding: 16,
    borderRadius: 18,
    alignItems: "center",
  },

  saveText: {
    color: "#fff",
    fontWeight: "800",
  },
});