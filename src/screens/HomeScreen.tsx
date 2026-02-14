import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Dimensions, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, borderRadius, shadows } from '../config/theme';
import { mockProfileStats, mockGrowthGoal, aiRecommendations } from '../data/mockData';
import { useAuth } from '../context/AuthContext';

interface HomeScreenProps {
  navigation: any;
}

const { width } = Dimensions.get('window');

export const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const { isAuthenticated, user, login, isLoading } = useAuth();
  const StatCard = ({ label, value, icon, color }: { label: string; value: string; icon: string; color: string }) => (
    <View style={styles.statCard}>
      <View style={[styles.statIcon, { backgroundColor: color + '20' }]}>
        <Text style={[styles.statIconText, { color }]}>{icon}</Text>
      </View>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );

  const RecommendationCard = ({ item }: { item: typeof aiRecommendations[0] }) => (
    <View style={styles.recommendationCard}>
      <View style={styles.recommendationIcon}>
        <Text style={styles.recommendationIconText}>💡</Text>
      </View>
      <View style={styles.recommendationContent}>
        <Text style={styles.recommendationTitle}>{item.title}</Text>
        <Text style={styles.recommendationDesc}>{item.description}</Text>
      </View>
    </View>
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <LinearGradient
        colors={[colors.primary, colors.primaryDark]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <View>
            <Text style={styles.greeting}>
              {isAuthenticated ? `Welcome back, @${user?.username}! 👋` : 'Welcome to InstaBoost! 👋'}
            </Text>
            <Text style={styles.headerTitle}>InstaBoost</Text>
          </View>
          {isLoading ? (
            <ActivityIndicator color={colors.surface} />
          ) : isAuthenticated && user ? (
            <TouchableOpacity 
              style={styles.profileButton}
              onPress={() => navigation.navigate('Settings')}
            >
              <Image 
                source={{ uri: user.profilePicture }} 
                style={styles.profileImage}
              />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity 
              style={styles.connectButton}
              onPress={login}
            >
              <Text style={styles.connectButtonText}>Connect IG</Text>
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.statsRow}>
          {isAuthenticated && user ? (
            <>
              <StatCard 
                label="Followers" 
                value={user.followersCount.toLocaleString()} 
                icon="👥" 
                color={colors.primary} 
              />
              <StatCard 
                label="Following" 
                value={user.followsCount.toLocaleString()} 
                icon="👤" 
                color={colors.primaryDark} 
              />
              <StatCard 
                label="Posts" 
                value={user.mediaCount.toLocaleString()} 
                icon="📸" 
                color={colors.primaryLight} 
              />
            </>
          ) : (
            <>
              <StatCard label="Followers" value="--" icon="👥" color={colors.primary} />
              <StatCard label="Engagement" value="--" icon="📈" color={colors.success} />
              <StatCard label="Avg Likes" value="--" icon="❤️" color={colors.error} />
            </>
          )}
        </View>
      </LinearGradient>

      <View style={styles.content}>
        {mockGrowthGoal.isActive && (
          <TouchableOpacity 
            style={styles.goalCard}
            onPress={() => navigation.navigate('Growth')}
          >
            <View style={styles.goalHeader}>
              <View>
                <Text style={styles.goalTitle}>Active Goal</Text>
                <Text style={styles.goalSubtitle}>+{mockGrowthGoal.followerGoal} followers in {mockGrowthGoal.timeframe} days</Text>
              </View>
              <View style={styles.progressBadge}>
                <Text style={styles.progressText}>{mockGrowthGoal.progress}%</Text>
              </View>
            </View>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${mockGrowthGoal.progress}%` }]} />
            </View>
            <Text style={styles.goalFooter}>Tap to view your growth roadmap →</Text>
          </TouchableOpacity>
        )}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>AI Recommendations</Text>
          {aiRecommendations.map((item) => (
            <RecommendationCard key={item.id} item={item} />
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActions}>
            <TouchableOpacity 
              style={styles.actionButton}
              onPress={() => navigation.navigate('Discovery')}
            >
              <Text style={styles.actionIcon}>🔍</Text>
              <Text style={styles.actionText}>Discover</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.actionButton}
              onPress={() => navigation.navigate('Analytics')}
            >
              <Text style={styles.actionIcon}>📊</Text>
              <Text style={styles.actionText}>Analytics</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.actionButton}
              onPress={() => navigation.navigate('Growth')}
            >
              <Text style={styles.actionIcon}>🎯</Text>
              <Text style={styles.actionText}>Goals</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingTop: 50,
    paddingBottom: 30,
    paddingHorizontal: spacing.lg,
    borderBottomLeftRadius: borderRadius.xl,
    borderBottomRightRadius: borderRadius.xl,
    ...shadows.lg,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  greeting: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
  },
  headerTitle: {
    color: colors.surface,
    fontSize: 28,
    fontWeight: 'bold',
  },
  profileButton: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.full,
    backgroundColor: 'rgba(255,255,255,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileImage: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.full,
    borderWidth: 2,
    borderColor: colors.surface,
  },
  profileInitial: {
    color: colors.surface,
    fontSize: 18,
    fontWeight: 'bold',
  },
  connectButton: {
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
  },
  connectButtonText: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: 'bold',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statCard: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginHorizontal: spacing.xs,
    alignItems: 'center',
    ...shadows.sm,
  },
  statIcon: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.full,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  statIconText: {
    fontSize: 18,
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
  },
  statLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
  content: {
    padding: spacing.lg,
  },
  goalCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
    ...shadows.md,
  },
  goalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  goalTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
  },
  goalSubtitle: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 2,
  },
  progressBadge: {
    backgroundColor: colors.success + '20',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
  },
  progressText: {
    color: colors.success,
    fontWeight: 'bold',
    fontSize: 14,
  },
  progressBar: {
    height: 8,
    backgroundColor: colors.border,
    borderRadius: borderRadius.full,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.success,
    borderRadius: borderRadius.full,
  },
  goalFooter: {
    fontSize: 12,
    color: colors.primary,
    marginTop: spacing.md,
    fontWeight: '600',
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
  recommendationCard: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
    ...shadows.sm,
  },
  recommendationIcon: {
    width: 44,
    height: 44,
    borderRadius: borderRadius.full,
    backgroundColor: colors.warning + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  recommendationIconText: {
    fontSize: 20,
  },
  recommendationContent: {
    flex: 1,
  },
  recommendationTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  recommendationDesc: {
    fontSize: 13,
    color: colors.textSecondary,
    lineHeight: 18,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    padding: spacing.lg,
    marginHorizontal: spacing.xs,
    alignItems: 'center',
    ...shadows.sm,
  },
  actionIcon: {
    fontSize: 28,
    marginBottom: spacing.sm,
  },
  actionText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.text,
  },
});
