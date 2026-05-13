import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { router, useLocalSearchParams } from "expo-router";

import { getTask, Task, updateTask } from "../lib/database";

import { useEffect, useState } from "react";

export default function TaskDetailScreen() {
  const { id } = useLocalSearchParams();
  const [task, setTask] = useState<Task | null>(null);

  useEffect(() => {
    const found = getTask().find(
      (t) => t.id === Number(id)
    );

    setTask(found || null);
  }, [id]);

  if (!task) {
    return (
      <View style={styles.container}>
        <Text style={styles.emptyText}>Task not found.</Text>
      </View>
    );
  }

  const updateStatus = (newStatus: Task["status"]) => {
    if (task) {
      updateTask(task.id, task.title, task.description, newStatus);
      setTask({ ...task, status: newStatus });
    }
  };

  const statusStyles: Record<Task["status"], any> = {
    pending: styles.pendingBadge,
    "in-progress": styles.progressBadge,
    done: styles.doneBadge,
    cancelled: styles.cancelledBadge,
  };

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.screenTitle}>Task Details</Text>
      </View>

      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <View style={styles.titleGroup}>
            <Text style={styles.label}>Task Title</Text>
            <Text style={styles.title}>{task.title}</Text>
          </View>

          <View
            style={[
              styles.statusBadge,
              statusStyles[task.status],
            ]}
          >
            <Text style={styles.statusBadgeText}>
              {task.status}
            </Text>
          </View>
        </View>

        <View style={styles.section}> 
          <Text style={styles.sectionLabel}>Task ID</Text>
          <View style={styles.idChip}>
            <Text style={styles.idText}>{task.id}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Description</Text>
          <Text style={styles.description}>
            {task.description ||
              "No description provided."}
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Status</Text>
          <View
            style={[
              styles.statusPill,
              statusStyles[task.status],
            ]}
          >
            <Text style={styles.statusPillText}>
              {task.status}
            </Text>
          </View>
          <View style={styles.statusButtons}>
            {task.status !== 'done' && (["pending", "in-progress", "done"] as Task["status"][]).map((statusOption) => (
              <TouchableOpacity
                key={statusOption}
                style={[
                  styles.statusButton,
                  task.status === statusOption && styles.activeStatusButton,
                ]}
                onPress={() => updateStatus(statusOption)}
              >
                <Text
                  style={[
                    styles.statusButtonText,
                    task.status === statusOption && styles.activeStatusButtonText,
                  ]}
                >
                  {statusOption}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#eef8f5",
    padding: 24,
  },

  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
  },

  backButton: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    backgroundColor: "rgba(15, 23, 42, 0.08)",
    borderRadius: 14,
  },

  backText: {
    color: "#0f172a",
    fontWeight: "700",
  },

  screenTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#0f172a",
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 24,
    padding: 24,
    shadowColor: "#0f172a",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 10 },
    shadowRadius: 20,
    elevation: 8,
  },

  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 22,
  },

  titleGroup: {
    flex: 1,
    paddingRight: 14,
  },

  label: {
    color: "#64748b",
    marginBottom: 8,
    fontWeight: "600",
  },

  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#0f172a",
    lineHeight: 36,
  },

  section: {
    marginBottom: 20,
  },

  sectionLabel: {
    color: "#64748b",
    marginBottom: 8,
    fontWeight: "600",
  },

  description: {
    color: "#475569",
    fontSize: 16,
    lineHeight: 24,
  },

  statusBadge: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 999,
  },

  statusBadgeText: {
    color: "#fff",
    fontWeight: "700",
    textTransform: "capitalize",
  },

  statusPill: {
    alignSelf: "flex-start",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 999,
  },

  statusPillText: {
    color: "#fff",
    fontWeight: "700",
    textTransform: "capitalize",
  },

  idChip: {
    alignSelf: "flex-start",
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 999,
    backgroundColor: "#dcfce7",
  },

  idText: {
    color: "#14532d",
    fontWeight: "700",
  },

  doneBadge: {
    backgroundColor: "#4ade80",
  },

  pendingBadge: {
    backgroundColor: "#fcd34d",
  },

  progressBadge: {
    backgroundColor: "#60a5fa",
  },

  cancelledBadge: {
    backgroundColor: "#f472b6",
  },

  emptyText: {
    color: "#475569",
    fontSize: 16,
    textAlign: "center",
  },

  statusButtons: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 12,
  },

  statusButton: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 16,
    backgroundColor: "#dcfce7",
    borderWidth: 1,
    borderColor: "#16a34a",
  },

  activeStatusButton: {
    backgroundColor: "#16a34a",
  },

  statusButtonText: {
    color: "#16a34a",
    fontWeight: "600",
    textTransform: "capitalize",
  },

  activeStatusButtonText: {
    color: "#ffffff",
  },
});