import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { LineChart, BarChart, PieChart } from 'react-native-chart-kit';
import { colors, spacing, borderRadius, shadows } from '../config/theme';
import { mockAnalyticsData, mockProfileStats } from '../data/mockData';

interface AnalyticsScreenProps {
  navigation: any;
}

const { width } = Dimensions.get('window');
const CHART_WIDTH = width - spacing.lg * 2;

export const AnalyticsScreen: React.FC<AnalyticsScreenProps> = ({ navigation }) => {
  const [selectedPeriod, setSelectedPeriod] = useState('7d');

  const periods = [
    { id: '7d', label: '7 Days' },
    { id: '30d', label: '30 Days' },
    { id: '90d', label: '90 Days' },
  ];

  const chartConfig = {
    backgroundColor: colors.surface,
    backgroundGradientFrom: colors.surface,
    backgroundGradientTo: colors.surface,
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(225, 48, 108, ${opacity})`,
    labelColor: () => colors.textSecondary,
    style: {
      borderRadius: borderRadius.md,
    },
    propsForDots: {
      r: '4',
      strokeWidth: '2',
      stroke: colors.primary,
    },
  };

  const followerData = {
    labels: mockAnalyticsData.map(d => d.date.slice(0, 3)),
    datasets: [
      {
        data: mockAnalyticsData.map(d => d.followers / 1000),
        strokeWidth: 3,
      },
    ],
  };

  const engagementData = {
    labels: ['Likes', 'Comments', 'Shares', 'Saves'],
    datasets: [
      {
        data: [
          mockAnalyticsData[6].likes,
          mockAnalyticsData[6].comments * 10,
          mockAnalyticsData[6].shares * 10,
          mockAnalyticsData[6].saves,
        ],
      },
    ],
  };

  const reachData = {
    labels: mockAnalyticsData.map(d => d.date.slice(0, 3)),
    datasets: [
      {
        data: mockAnalyticsData.map(d => d.reach / 1000),
      },
    ],
  };

  const pieData = [
    {
      name: 'Likes',
      population: 1650,
      color: colors.primary,
      legendFontColor: colors.text,
      legendFontSize: 12,
    },
    {
      name: 'Comments',
      population: 140,
      color: colors.primaryDark,
      legendFontColor: colors.text,
      legendFontSize: 12,
    },
    {
      name: 'Shares',
      population: 130,
      color: colors.primaryLight,
      legendFontColor: colors.text,
      legendFontSize: 12,
    },
    {
      name: 'Saves',
      population: 290,
      color: colors.success,
      legendFontColor: colors.text,
      legendFontSize: 12,
    },
  ];

  const MetricCard = ({ label, value, change, icon }: { label: string; value: string; change: string; icon: string }) => (
    <View style={styles.metricCard}>
      <View style={styles.metricHeader}>
        <Text style={styles.metricIcon}>{icon}</Text>
        <Text style={styles.metricLabel}>{label}</Text>
      </View>
      <Text style={styles.metricValue}>{value}</Text>
      <View style={styles.metricChange}>
        <Text style={[styles.metricChangeText, { color: change.startsWith('+') ? colors.success : colors.error }]}>
          {change}
        </Text>
        <Text style={styles.metricChangeLabel}> vs last period</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[colors.primary, colors.primaryDark]}
        style={styles.header}
      >
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Analytics</Text>
        <Text style={styles.headerSubtitle}>Track your Instagram performance</Text>
        
        <View style={styles.periodSelector}>
          {periods.map((period) => (
            <TouchableOpacity
              key={period.id}
              style={[
                styles.periodButton,
                selectedPeriod === period.id && styles.periodButtonActive,
              ]}
              onPress={() => setSelectedPeriod(period.id)}
            >
              <Text style={[
                styles.periodLabel,
                selectedPeriod === period.id && styles.periodLabelActive,
              ]}>
                {period.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.metricsGrid}>
          <MetricCard 
            label="Followers" 
            value="12.5K" 
            change="+25%" 
            icon="👥" 
          />
          <MetricCard 
            label="Engagement" 
            value="4.8%" 
            change="+12%" 
            icon="📈" 
          />
          <MetricCard 
            label="Total Reach" 
            value="9.5K" 
            change="+32%" 
            icon="👁️" 
          />
          <MetricCard 
            label="Profile Visits" 
            value="2.8K" 
            change="+18%" 
            icon="🔍" 
          />
        </View>

        <View style={styles.chartCard}>
          <Text style={styles.chartTitle}>Follower Growth</Text>
          <LineChart
            data={followerData}
            width={CHART_WIDTH}
            height={200}
            chartConfig={chartConfig}
            bezier={true}
            style={styles.chart}
            withDots={true}
            withInnerLines={false}
            withOuterLines={false}
            withVerticalLabels={true}
            withHorizontalLabels={true}
          />
        </View>

        <View style={styles.chartCard}>
          <Text style={styles.chartTitle}>Reach Over Time</Text>
          <BarChart
            data={reachData}
            width={CHART_WIDTH}
            height={200}
            chartConfig={chartConfig}
            style={styles.chart}
            showValuesOnTopOfBars={true}
            withInnerLines={false}
            yAxisSuffix="K"
            yAxisLabel=""
          />
        </View>

        <View style={styles.chartCard}>
          <Text style={styles.chartTitle}>Engagement Breakdown</Text>
          <PieChart
            data={pieData}
            width={CHART_WIDTH}
            height={200}
            chartConfig={chartConfig}
            accessor="population"
            backgroundColor="transparent"
            paddingLeft="15"
            absolute={true}
          />
        </View>

        <View style={styles.statsCard}>
          <Text style={styles.chartTitle}>Profile Statistics</Text>
          <View style={styles.statsList}>
            <View style={styles.statRow}>
              <Text style={styles.statLabel}>Total Posts</Text>
              <Text style={styles.statValue}>{mockProfileStats.posts}</Text>
            </View>
            <View style={styles.statRow}>
              <Text style={styles.statLabel}>Average Likes</Text>
              <Text style={styles.statValue}>{mockProfileStats.avgLikes.toLocaleString()}</Text>
            </View>
            <View style={styles.statRow}>
              <Text style={styles.statLabel}>Average Comments</Text>
              <Text style={styles.statValue}>{mockProfileStats.avgComments}</Text>
            </View>
            <View style={styles.statRow}>
              <Text style={styles.statLabel}>Engagement Rate</Text>
              <Text style={styles.statValue}>{mockProfileStats.engagementRate}%</Text>
            </View>
            <View style={styles.statRow}>
              <Text style={styles.statLabel}>Best Post Time</Text>
              <Text style={styles.statValue}>{mockProfileStats.bestPostTime}</Text>
            </View>
          </View>
        </View>

        <View style={styles.hashtagsCard}>
          <Text style={styles.chartTitle}>Top Performing Hashtags</Text>
          <View style={styles.hashtagsList}>
            {mockProfileStats.topHashtags.map((tag, index) => (
              <View key={index} style={styles.hashtagItem}>
                <Text style={styles.hashtagRank}>#{index + 1}</Text>
                <Text style={styles.hashtagText}>{tag}</Text>
                <Text style={styles.hashtagPerformance}>
                  {['+45%', '+38%', '+32%', '+28%', '+22%'][index]}
                </Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.insightCard}>
          <Text style={styles.insightTitle}>💡 AI Insight</Text>
          <Text style={styles.insightText}>
            Your Reels are performing 3x better than static posts! Consider creating 
            more video content to boost your reach. Posts with questions in captions 
            get 2x more comments.
          </Text>
        </View>
      </ScrollView>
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
    paddingBottom: spacing.lg,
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
    marginBottom: spacing.lg,
  },
  periodSelector: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: borderRadius.full,
    padding: 4,
  },
  periodButton: {
    flex: 1,
    paddingVertical: spacing.sm,
    alignItems: 'center',
    borderRadius: borderRadius.full,
  },
  periodButtonActive: {
    backgroundColor: colors.surface,
  },
  periodLabel: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 13,
    fontWeight: '600',
  },
  periodLabelActive: {
    color: colors.primary,
  },
  content: {
    flex: 1,
    padding: spacing.lg,
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
  },
  metricCard: {
    width: (width - spacing.lg * 3) / 2,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
    ...shadows.sm,
  },
  metricHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  metricIcon: {
    fontSize: 16,
    marginRight: spacing.xs,
  },
  metricLabel: {
    color: colors.textSecondary,
    fontSize: 12,
  },
  metricValue: {
    color: colors.text,
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: spacing.xs,
  },
  metricChange: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metricChangeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  metricChangeLabel: {
    color: colors.textSecondary,
    fontSize: 11,
  },
  chartCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.lg,
    ...shadows.md,
  },
  chartTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: spacing.md,
  },
  chart: {
    borderRadius: borderRadius.md,
    marginLeft: -spacing.md,
  },
  statsCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    ...shadows.md,
  },
  statsList: {},
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  statLabel: {
    color: colors.textSecondary,
    fontSize: 14,
  },
  statValue: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '600',
  },
  hashtagsCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    ...shadows.md,
  },
  hashtagsList: {},
  hashtagItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  hashtagRank: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: 'bold',
    width: 30,
  },
  hashtagText: {
    color: colors.text,
    fontSize: 14,
    flex: 1,
  },
  hashtagPerformance: {
    color: colors.success,
    fontSize: 13,
    fontWeight: '600',
  },
  insightCard: {
    backgroundColor: colors.warning + '15',
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.xl,
    borderLeftWidth: 4,
    borderLeftColor: colors.warning,
  },
  insightTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: spacing.sm,
  },
  insightText: {
    color: colors.text,
    fontSize: 14,
    lineHeight: 20,
  },
});
