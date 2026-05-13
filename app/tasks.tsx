import {
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useIsFocused } from "@react-navigation/native";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { deleteTask, getTask } from "../lib/database";

type Task = {
  id: number;
  title: string;
  description?: string;
  status: "pending" | "in-progress" | "done" | "cancelled";
};

type TaskItem = Task | { isSeparator: true; label: string };

export default function TasksScreen() {
  const [tasks, setTasks] = useState<TaskItem[]>([]);
  const isFocused = useIsFocused();

  useEffect(() => {
    if (isFocused) {
      loadTasks();
    }
  }, [isFocused]);

  const loadTasks = async () => {
    try {
      const data = await getTask();

      // IMPORTANT: ensures it's always an array
      if (Array.isArray(data)) {
        const sortedTasks = (data as Task[]).sort((a, b) => {
          if (a.status === 'done' && b.status !== 'done') return 1;
          if (a.status !== 'done' && b.status === 'done') return -1;
          return b.id - a.id; // Newer first within status
        });

        const items: TaskItem[] = [];
        let hasActiveLabel = false;
        let hasCompletedLabel = false;
        for (const task of sortedTasks) {
          if (task.status !== 'done' && !hasActiveLabel) {
            items.push({ isSeparator: true, label: 'Pending / In Progress' });
            hasActiveLabel = true;
          }
          if (task.status === 'done' && !hasCompletedLabel) {
            items.push({ isSeparator: true, label: 'Completed Tasks' });
            hasCompletedLabel = true;
          }
          items.push(task);
        }
        setTasks(items);
      } else {
        setTasks([]);
      }
    } catch (error) {
      console.log("Error loading tasks:", error);
      setTasks([]);
    }
  };

  const handleDelete = (id: number) => {
    Alert.alert(
      "Delete task",
      "Are you sure you want to remove this task?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            deleteTask(id);
            loadTasks();
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>My Tasks</Text>
          <Text style={styles.subtitle}>
            Keep track of your work with clear status cards.
          </Text>
        </View>

        <TouchableOpacity
          style={styles.addBtn}
          onPress={() => router.push("/add-tasks")}
        >
          <Text style={styles.addText}>+ New</Text>
        </TouchableOpacity>
      </View>

      {/* EMPTY STATE */}
      {tasks.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>
            No tasks yet. Create one to get started.
          </Text>
        </View>
      ) : (
        <FlatList
          data={tasks}
          keyExtractor={(item) =>
            'isSeparator' in item ? `sep-${item.label}` : (item as Task).id?.toString() ?? Math.random().toString()
          }
          renderItem={({ item }) => {
            if ('isSeparator' in item) {
              return (
                <View style={styles.separator}>
                  <Text style={styles.separatorText}>{item.label}</Text>
                </View>
              );
            }
            const task = item as Task;
            return (
              <View style={styles.card}>
                <View style={styles.cardHeaderRow}>
                  <View style={styles.cardTitleGroup}>
                    <Text style={styles.taskTitle}>{task.title}</Text>
                    <View
                      style={[
                        styles.status,
                        task.status === "done" && styles.done,
                        task.status === "pending" && styles.pending,
                        task.status === "in-progress" && styles.progress,
                        task.status === "cancelled" && styles.cancelled,
                        styles.statusInline,
                      ]}
                    >
                      <Text style={styles.statusText}>{task.status}</Text>
                    </View>
                  </View>

                  <View style={styles.cardActions}>
                    <TouchableOpacity
                      style={styles.actionBtn}
                      onPress={() =>
                        router.push(`/task-detail?id=${task.id}`)
                      }
                    >
                      <Ionicons
                        name="chevron-forward"
                        size={20}
                        color="#14532d"
                      />
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={styles.deleteBtn}
                      onPress={() => handleDelete(task.id)}
                    >
                      <Ionicons
                        name="trash"
                        size={18}
                        color="#9d174d"
                      />
                    </TouchableOpacity>
                  </View>
                </View>
                <Text style={styles.desc}>
                  {task.description || "No description"}
                </Text>
              </View>
            );
          }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#eef8f5",
    padding: 18,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 18,
    marginTop: 30,
  },

  title: {
    fontSize: 30,
    fontWeight: "800",
    color: "#14532d",
  },

  subtitle: {
    color: "#4b5563",
    fontSize: 14,
    marginTop: 4,
  },

  addBtn: {
    backgroundColor: "#22c55e",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 999,
    shadowColor: "#16a34a",
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 5,
  },

  addText: {
    color: "#fff",
    fontWeight: "700",
  },

  card: {
    backgroundColor: "#fff",
    padding: 18,
    borderRadius: 22,
    marginBottom: 14,
    shadowColor: "#0f172a",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 12 },
    shadowRadius: 20,
    elevation: 7,
  },

  cardHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 14,
  },

  cardTitleGroup: {
    flex: 1,
    marginRight: 10,
  },

  cardActions: {
    flexDirection: "row",
    gap: 10,
  },

  actionBtn: {
    backgroundColor: "#d9f7dd",
    borderRadius: 12,
    padding: 10,
  },

  deleteBtn: {
    backgroundColor: "#fce7f3",
    borderRadius: 12,
    padding: 10,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },

  taskTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#0f172a",
    flex: 1,
    marginRight: 12,
  },

  desc: {
    marginTop: 10,
    color: "#64748b",
    fontSize: 14,
    lineHeight: 20,
  },

  status: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 999,
  },

  statusInline: {
    marginTop: 8,
    alignSelf: "flex-start",
  },

  statusText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "700",
    textTransform: "capitalize",
  },

  done: { backgroundColor: "#4ade80" },
  pending: { backgroundColor: "#fcd34d" },
  progress: { backgroundColor: "#60a5fa" },
  cancelled: { backgroundColor: "#f472b6" },

  empty: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 60,
  },

  emptyText: {
    color: "#64748b",
    fontSize: 15,
    textAlign: "center",
  },

  separator: {
    backgroundColor: "#f1f5f9",
    paddingVertical: 12,
    paddingHorizontal: 18,
    marginVertical: 10,
    borderRadius: 12,
  },

  separatorText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#475569",
    textAlign: "center",
  },
});