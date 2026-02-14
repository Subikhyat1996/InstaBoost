import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Modal, TextInput } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, borderRadius, shadows } from '../config/theme';
import { mockGrowthGoal, GrowthGoal } from '../data/mockData';

interface GrowthScreenProps {
  navigation: any;
}

export const GrowthScreen: React.FC<GrowthScreenProps> = ({ navigation }) => {
  const [showGoalModal, setShowGoalModal] = useState(false);
  const [selectedGoal, setSelectedGoal] = useState(mockGrowthGoal);

  const followerOptions = [200, 500, 1000, 2000, 5000];
  const engagementOptions = [
    { label: 'Likes', value: 'likes' as const },
    { label: 'Comments', value: 'comments' as const },
    { label: 'Shares', value: 'shares' as const },
  ];
  const timeframeOptions = [7, 15, 30];

  const TaskItem = ({ task, index }: { task: typeof mockGrowthGoal.dailyTasks[0]; index: number }) => (
    <View style={[styles.taskItem, task.completed && styles.taskCompleted]}>
      <TouchableOpacity style={styles.checkbox}>
        <Text style={styles.checkboxText}>{task.completed ? '✓' : '○'}</Text>
      </TouchableOpacity>
      <View style={styles.taskContent}>
        <Text style={[styles.taskTitle, task.completed && styles.taskTitleCompleted]}>
          {task.title}
        </Text>
        <Text style={styles.taskDescription}>{task.description}</Text>
      </View>
      <View style={[styles.taskType, { 
        backgroundColor: task.type === 'engage' ? colors.primary + '20' : 
                         task.type === 'post' ? colors.success + '20' :
                         task.type === 'optimize' ? colors.warning + '20' : colors.primaryDark + '20'
      }]}>
        <Text style={[styles.taskTypeText, { 
          color: task.type === 'engage' ? colors.primary : 
                 task.type === 'post' ? colors.success :
                 task.type === 'optimize' ? colors.warning : colors.primaryDark
        }]}>
          {task.type.toUpperCase()}
        </Text>
      </View>
    </View>
  );

  const getTaskIcon = (type: string) => {
    switch (type) {
      case 'engage': return '💬';
      case 'post': return '📝';
      case 'optimize': return '⚡';
      case 'research': return '🔍';
      default: return '✓';
    }
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[colors.primary, colors.primaryDark]}
        style={styles.header}
      >
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Growth Planner</Text>
        <Text style={styles.headerSubtitle}>Set goals and track your Instagram growth</Text>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {selectedGoal.isActive ? (
          <>
            <View style={styles.progressCard}>
              <View style={styles.progressHeader}>
                <View>
                  <Text style={styles.progressLabel}>Goal Progress</Text>
                  <Text style={styles.progressTitle}>
                    +{selectedGoal.followerGoal} Followers
                  </Text>
                </View>
                <View style={styles.progressCircle}>
                  <Text style={styles.progressPercent}>{selectedGoal.progress}%</Text>
                </View>
              </View>
              <View style={styles.progressBarContainer}>
                <View style={[styles.progressBarFill, { width: `${selectedGoal.progress}%` }]} />
              </View>
              <View style={styles.progressStats}>
                <View style={styles.progressStat}>
                  <Text style={styles.progressStatValue}>
                    {Math.round(selectedGoal.followerGoal * selectedGoal.progress / 100)}
                  </Text>
                  <Text style={styles.progressStatLabel}>Gained</Text>
                </View>
                <View style={styles.progressStat}>
                  <Text style={styles.progressStatValue}>
                    {selectedGoal.engagementTarget}
                  </Text>
                  <Text style={styles.progressStatLabel}>Engagement Target</Text>
                </View>
                <View style={styles.progressStat}>
                  <Text style={styles.progressStatValue}>
                    {selectedGoal.timeframe - Math.floor((selectedGoal.progress / 100) * selectedGoal.timeframe)}
                  </Text>
                  <Text style={styles.progressStatLabel}>Days Left</Text>
                </View>
              </View>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Daily Tasks</Text>
              {selectedGoal.dailyTasks.map((task, index) => (
                <TaskItem key={task.id} task={task} index={index} />
              ))}
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>AI Action Plan</Text>
              <View style={styles.actionPlan}>
                <View style={styles.actionItem}>
                  <Text style={styles.actionNumber}>1</Text>
                  <View style={styles.actionContent}>
                    <Text style={styles.actionTitle}>Identify Target Audience</Text>
                    <Text style={styles.actionDesc}>Your niche: Photography & Travel</Text>
                  </View>
                </View>
                <View style={styles.actionItem}>
                  <Text style={styles.actionNumber}>2</Text>
                  <View style={styles.actionContent}>
                    <Text style={styles.actionTitle}>Manual Engagement</Text>
                    <Text style={styles.actionDesc}>Like & comment on 20 posts daily from target accounts</Text>
                  </View>
                </View>
                <View style={styles.actionItem}>
                  <Text style={styles.actionNumber}>3</Text>
                  <View style={styles.actionContent}>
                    <Text style={styles.actionTitle}>Content Optimization</Text>
                    <Text style={styles.actionDesc}>Use trending hashtags and post at optimal times</Text>
                  </View>
                </View>
                <View style={styles.actionItem}>
                  <Text style={styles.actionNumber}>4</Text>
                  <View style={styles.actionContent}>
                    <Text style={styles.actionTitle}>Consistency</Text>
                    <Text style={styles.actionDesc}>Post 1-2 times daily for maximum growth</Text>
                  </View>
                </View>
              </View>
            </View>
          </>
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>🎯</Text>
            <Text style={styles.emptyTitle}>No Active Goal</Text>
            <Text style={styles.emptyDesc}>Set a growth goal to start your journey!</Text>
            <TouchableOpacity 
              style={styles.setGoalButton}
              onPress={() => setShowGoalModal(true)}
            >
              <Text style={styles.setGoalText}>Set New Goal</Text>
            </TouchableOpacity>
          </View>
        )}

        <TouchableOpacity 
          style={styles.newGoalButton}
          onPress={() => setShowGoalModal(true)}
        >
          <Text style={styles.newGoalIcon}>+</Text>
          <Text style={styles.newGoalText}>
            {selectedGoal.isActive ? 'Update Goal' : 'Set New Goal'}
          </Text>
        </TouchableOpacity>
      </ScrollView>

      <Modal
        visible={showGoalModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowGoalModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Set Growth Goal</Text>
              <TouchableOpacity onPress={() => setShowGoalModal(false)}>
                <Text style={styles.modalClose}>✕</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.modalLabel}>Target Follower Growth</Text>
            <View style={styles.optionsRow}>
              {followerOptions.map((option) => (
                <TouchableOpacity 
                  key={option} 
                  style={styles.optionButton}
                >
                  <Text style={styles.optionText}>+{option}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.modalLabel}>Engagement Goal</Text>
            <View style={styles.optionsRow}>
              {engagementOptions.map((option) => (
                <TouchableOpacity 
                  key={option.value} 
                  style={styles.optionButton}
                >
                  <Text style={styles.optionText}>{option.label}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.modalLabel}>Timeframe</Text>
            <View style={styles.optionsRow}>
              {timeframeOptions.map((option) => (
                <TouchableOpacity 
                  key={option} 
                  style={styles.optionButton}
                >
                  <Text style={styles.optionText}>{option} days</Text>
                </TouchableOpacity>
              ))}
            </View>

            <TouchableOpacity 
              style={styles.createButton}
              onPress={() => setShowGoalModal(false)}
            >
              <Text style={styles.createButtonText}>Create Goal</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingTop: 50,
    paddingBottom: spacing.xl,
    paddingHorizontal: spacing.lg,
  },
  backButton: {
    marginBottom: spacing.md,
  },
  backText: {
    color: colors.surface,
    fontSize: 24,
  },
  headerTitle: {
    color: colors.surface,
    fontSize: 28,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
    marginTop: spacing.xs,
  },
  content: {
    flex: 1,
    padding: spacing.lg,
  },
  progressCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    ...shadows.md,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  progressLabel: {
    color: colors.textSecondary,
    fontSize: 12,
  },
  progressTitle: {
    color: colors.text,
    fontSize: 20,
    fontWeight: 'bold',
  },
  progressCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.success + '20',
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressPercent: {
    color: colors.success,
    fontSize: 16,
    fontWeight: 'bold',
  },
  progressBarContainer: {
    height: 10,
    backgroundColor: colors.border,
    borderRadius: borderRadius.full,
    overflow: 'hidden',
    marginBottom: spacing.md,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: colors.success,
    borderRadius: borderRadius.full,
  },
  progressStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  progressStat: {
    alignItems: 'center',
  },
  progressStatValue: {
    color: colors.text,
    fontSize: 18,
    fontWeight: 'bold',
  },
  progressStatLabel: {
    color: colors.textSecondary,
    fontSize: 11,
    marginTop: 2,
  },
  section: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.md,
  },
  taskItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
    ...shadows.sm,
  },
  taskCompleted: {
    opacity: 0.7,
  },
  checkbox: {
    width: 28,
    height: 28,
    borderRadius: borderRadius.full,
    borderWidth: 2,
    borderColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  checkboxText: {
    color: colors.primary,
    fontWeight: 'bold',
    fontSize: 14,
  },
  taskContent: {
    flex: 1,
  },
  taskTitle: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '600',
  },
  taskTitleCompleted: {
    textDecorationLine: 'line-through',
    color: colors.textSecondary,
  },
  taskDescription: {
    color: colors.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  taskType: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  taskTypeText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  actionPlan: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    ...shadows.sm,
  },
  actionItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  actionNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.primary,
    color: colors.surface,
    textAlign: 'center',
    lineHeight: 28,
    fontWeight: 'bold',
    marginRight: spacing.md,
  },
  actionContent: {
    flex: 1,
  },
  actionTitle: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '600',
  },
  actionDesc: {
    color: colors.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: spacing.xl * 2,
  },
  emptyIcon: {
    fontSize: 60,
    marginBottom: spacing.md,
  },
  emptyTitle: {
    color: colors.text,
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: spacing.sm,
  },
  emptyDesc: {
    color: colors.textSecondary,
    fontSize: 14,
    marginBottom: spacing.lg,
  },
  setGoalButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.full,
  },
  setGoalText: {
    color: colors.surface,
    fontWeight: 'bold',
    fontSize: 16,
  },
  newGoalButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    borderWidth: 2,
    borderColor: colors.primary,
    borderStyle: 'dashed',
    marginBottom: spacing.xl,
  },
  newGoalIcon: {
    color: colors.primary,
    fontSize: 20,
    marginRight: spacing.sm,
  },
  newGoalText: {
    color: colors.primary,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: borderRadius.xl,
    borderTopRightRadius: borderRadius.xl,
    padding: spacing.lg,
    paddingBottom: spacing.xl * 2,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  modalTitle: {
    color: colors.text,
    fontSize: 20,
    fontWeight: 'bold',
  },
  modalClose: {
    color: colors.textSecondary,
    fontSize: 20,
  },
  modalLabel: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '600',
    marginBottom: spacing.sm,
    marginTop: spacing.md,
  },
  optionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  optionButton: {
    backgroundColor: colors.background,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    borderWidth: 1,
    borderColor: colors.border,
  },
  optionText: {
    color: colors.text,
    fontSize: 14,
  },
  createButton: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    marginTop: spacing.lg,
  },
  createButtonText: {
    color: colors.surface,
    fontSize: 16,
    fontWeight: 'bold',
  },
});
