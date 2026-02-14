import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Dimensions, Modal } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, borderRadius, shadows } from '../config/theme';
import { mockContentSuggestions, ContentSuggestion } from '../data/mockData';

interface DiscoveryScreenProps {
  navigation: any;
}

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - spacing.lg * 3) / 2;

export const DiscoveryScreen: React.FC<DiscoveryScreenProps> = ({ navigation }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedContent, setSelectedContent] = useState<ContentSuggestion | null>(null);

  const categories = [
    { id: 'all', label: 'All', icon: '🔥' },
    { id: 'photography', label: 'Photo', icon: '📷' },
    { id: 'travel', label: 'Travel', icon: '✈️' },
    { id: 'food', label: 'Food', icon: '🍕' },
    { id: 'art', label: 'Art', icon: '🎨' },
    { id: 'fashion', label: 'Fashion', icon: '👗' },
  ];

  const trendingTopics = [
    { tag: '#photography', posts: '2.4M' },
    { tag: '#travelgram', posts: '1.8M' },
    { tag: '#foodie', posts: '1.5M' },
    { tag: '#artwork', posts: '980K' },
    { tag: '#nature', posts: '850K' },
  ];

  const ContentCard = ({ item }: { item: ContentSuggestion }) => (
    <TouchableOpacity 
      style={styles.contentCard}
      onPress={() => setSelectedContent(item)}
    >
      <Image source={{ uri: item.imageUrl }} style={styles.contentImage} />
      <View style={styles.contentInfo}>
        <Text style={styles.contentUsername}>{item.username}</Text>
        <View style={styles.contentStats}>
          <Text style={styles.contentStat}>❤️ {Math.round(item.likes / 1000)}K</Text>
          <Text style={styles.contentStat}>💬 {item.comments}</Text>
        </View>
        {item.isRepostSafe && (
          <View style={styles.safeBadge}>
            <Text style={styles.safeBadgeText}>✓ Safe to Repost</Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );

  const RepostModal = () => (
    <Modal
      visible={!!selectedContent}
      animationType="slide"
      transparent={true}
      onRequestClose={() => setSelectedContent(null)}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          {selectedContent && (
            <>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Content Details</Text>
                <TouchableOpacity onPress={() => setSelectedContent(null)}>
                  <Text style={styles.modalClose}>✕</Text>
                </TouchableOpacity>
              </View>

              <Image 
                source={{ uri: selectedContent.imageUrl }} 
                style={styles.modalImage}
                resizeMode="cover"
              />

              <Text style={styles.modalUsername}>{selectedContent.username}</Text>
              <Text style={styles.modalCaption}>"{selectedContent.caption}"</Text>

              <View style={styles.modalStats}>
                <View style={styles.modalStatItem}>
                  <Text style={styles.modalStatValue}>
                    {Math.round(selectedContent.likes / 1000)}K
                  </Text>
                  <Text style={styles.modalStatLabel}>Likes</Text>
                </View>
                <View style={styles.modalStatItem}>
                  <Text style={styles.modalStatValue}>{selectedContent.comments}</Text>
                  <Text style={styles.modalStatLabel}>Comments</Text>
                </View>
                <View style={styles.modalStatItem}>
                  <Text style={styles.modalStatValue}>
                    {selectedContent.isRepostSafe ? 'Yes' : 'No'}
                  </Text>
                  <Text style={styles.modalStatLabel}>Safe to Repost</Text>
                </View>
              </View>

              <View style={styles.creditSection}>
                <Text style={styles.creditLabel}>Credit Template:</Text>
                <View style={styles.creditBox}>
                  <Text style={styles.creditText}>{selectedContent.creditTemplate}</Text>
                </View>
                <TouchableOpacity style={styles.copyButton}>
                  <Text style={styles.copyButtonText}>Copy Credit</Text>
                </TouchableOpacity>
              </View>

              <TouchableOpacity style={styles.repostButton}>
                <Text style={styles.repostButtonText}>Open in Instagram</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </View>
    </Modal>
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
        <Text style={styles.headerTitle}>Content Discovery</Text>
        <Text style={styles.headerSubtitle}>Find trending content in your niche</Text>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.categoriesContainer}
        >
          {categories.map((category) => (
            <TouchableOpacity
              key={category.id}
              style={[
                styles.categoryButton,
                selectedCategory === category.id && styles.categoryButtonActive,
              ]}
              onPress={() => setSelectedCategory(category.id)}
            >
              <Text style={styles.categoryIcon}>{category.icon}</Text>
              <Text style={[
                styles.categoryLabel,
                selectedCategory === category.id && styles.categoryLabelActive,
              ]}>
                {category.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Trending Topics</Text>
          <View style={styles.trendingGrid}>
            {trendingTopics.map((topic, index) => (
              <TouchableOpacity key={index} style={styles.trendingItem}>
                <Text style={styles.trendingTag}>{topic.tag}</Text>
                <Text style={styles.trendingPosts}>{topic.posts} posts</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Suggested Content</Text>
          <Text style={styles.sectionSubtitle}>Tap to see details and credit info</Text>
          <View style={styles.contentGrid}>
            {mockContentSuggestions.map((item) => (
              <ContentCard key={item.id} item={item} />
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Repost Best Practices</Text>
          <View style={styles.tipsCard}>
            <View style={styles.tipItem}>
              <Text style={styles.tipIcon}>✓</Text>
              <Text style={styles.tipText}>Always credit the original creator</Text>
            </View>
            <View style={styles.tipItem}>
              <Text style={styles.tipIcon}>✓</Text>
              <Text style={styles.tipText}>Ask permission when possible</Text>
            </View>
            <View style={styles.tipItem}>
              <Text style={styles.tipIcon}>✓</Text>
              <Text style={styles.tipText}>Add your unique value to the content</Text>
            </View>
            <View style={styles.tipItem}>
              <Text style={styles.tipIcon}>✓</Text>
              <Text style={styles.tipText}>Don't modify watermarks or tags</Text>
            </View>
          </View>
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
  categoriesContainer: {
    marginBottom: spacing.lg,
  },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    marginRight: spacing.sm,
    ...shadows.sm,
  },
  categoryButtonActive: {
    backgroundColor: colors.primary,
  },
  categoryIcon: {
    fontSize: 16,
    marginRight: spacing.xs,
  },
  categoryLabel: {
    color: colors.text,
    fontSize: 13,
    fontWeight: '600',
  },
  categoryLabelActive: {
    color: colors.surface,
  },
  section: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  sectionSubtitle: {
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },
  trendingGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  trendingItem: {
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    ...shadows.sm,
  },
  trendingTag: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: '600',
  },
  trendingPosts: {
    color: colors.textSecondary,
    fontSize: 11,
  },
  contentGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  contentCard: {
    width: CARD_WIDTH,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    marginBottom: spacing.md,
    overflow: 'hidden',
    ...shadows.sm,
  },
  contentImage: {
    width: '100%',
    height: CARD_WIDTH,
  },
  contentInfo: {
    padding: spacing.sm,
  },
  contentUsername: {
    color: colors.text,
    fontSize: 13,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  contentStats: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  contentStat: {
    color: colors.textSecondary,
    fontSize: 11,
  },
  safeBadge: {
    backgroundColor: colors.success + '20',
    paddingHorizontal: spacing.xs,
    paddingVertical: 2,
    borderRadius: borderRadius.sm,
    alignSelf: 'flex-start',
    marginTop: spacing.xs,
  },
  safeBadgeText: {
    color: colors.success,
    fontSize: 10,
    fontWeight: '600',
  },
  tipsCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    ...shadows.sm,
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  tipIcon: {
    color: colors.success,
    fontSize: 16,
    marginRight: spacing.sm,
    fontWeight: 'bold',
  },
  tipText: {
    color: colors.text,
    fontSize: 14,
    flex: 1,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: borderRadius.xl,
    borderTopRightRadius: borderRadius.xl,
    padding: spacing.lg,
    paddingBottom: spacing.xl * 2,
    maxHeight: '90%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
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
  modalImage: {
    width: '100%',
    height: 250,
    borderRadius: borderRadius.md,
    marginBottom: spacing.md,
  },
  modalUsername: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  modalCaption: {
    color: colors.textSecondary,
    fontSize: 14,
    fontStyle: 'italic',
    marginBottom: spacing.md,
  },
  modalStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: spacing.lg,
  },
  modalStatItem: {
    alignItems: 'center',
  },
  modalStatValue: {
    color: colors.text,
    fontSize: 18,
    fontWeight: 'bold',
  },
  modalStatLabel: {
    color: colors.textSecondary,
    fontSize: 12,
  },
  creditSection: {
    marginBottom: spacing.lg,
  },
  creditLabel: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '600',
    marginBottom: spacing.sm,
  },
  creditBox: {
    backgroundColor: colors.background,
    padding: spacing.md,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  creditText: {
    color: colors.text,
    fontSize: 14,
  },
  copyButton: {
    alignSelf: 'flex-start',
    marginTop: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    backgroundColor: colors.primary + '20',
    borderRadius: borderRadius.sm,
  },
  copyButtonText: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: '600',
  },
  repostButton: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.md,
    alignItems: 'center',
  },
  repostButtonText: {
    color: colors.surface,
    fontSize: 16,
    fontWeight: 'bold',
  },
});
