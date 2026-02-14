import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch, Alert, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, borderRadius, shadows } from '../config/theme';
import { useAuth } from '../context/AuthContext';

interface SettingsScreenProps {
  navigation: any;
}

export const SettingsScreen: React.FC<SettingsScreenProps> = ({ navigation }) => {
  const { isAuthenticated, user, login, logout, isLoading } = useAuth();
  const [notifications, setNotifications] = React.useState(true);
  const [emailUpdates, setEmailUpdates] = React.useState(false);
  const [darkMode, setDarkMode] = React.useState(false);

  const SettingItem = ({ 
    icon, 
    title, 
    subtitle, 
    hasSwitch, 
    switchValue, 
    onSwitchChange,
    onPress,
    showArrow,
    danger,
  }: { 
    icon: string; 
    title: string; 
    subtitle?: string; 
    hasSwitch?: boolean;
    switchValue?: boolean;
    onSwitchChange?: (value: boolean) => void;
    onPress?: () => void;
    showArrow?: boolean;
    danger?: boolean;
  }) => (
    <TouchableOpacity 
      style={styles.settingItem}
      onPress={onPress}
      disabled={hasSwitch}
    >
      <View style={[styles.settingIcon, danger && styles.settingIconDanger]}>
        <Text style={styles.settingIconText}>{icon}</Text>
      </View>
      <View style={styles.settingContent}>
        <Text style={[styles.settingTitle, danger && styles.settingTitleDanger]}>{title}</Text>
        {subtitle && <Text style={styles.settingSubtitle}>{subtitle}</Text>}
      </View>
      {hasSwitch ? (
        <Switch
          value={switchValue}
          onValueChange={onSwitchChange}
          trackColor={{ false: colors.border, true: colors.primary + '60' }}
          thumbColor={switchValue ? colors.primary : colors.textLight}
        />
      ) : showArrow && (
        <Text style={styles.settingArrow}>›</Text>
      )}
    </TouchableOpacity>
  );

  const handleLogout = () => {
    Alert.alert(
      'Log Out',
      'Are you sure you want to log out?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Log Out', style: 'destructive', onPress: () => {} },
      ]
    );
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
        <Text style={styles.headerTitle}>Settings</Text>
        <Text style={styles.headerSubtitle}>Manage your app preferences</Text>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {isAuthenticated && user ? (
          <View style={styles.profileSection}>
            <Image 
              source={{ uri: user.profilePicture }} 
              style={styles.profileAvatarImage}
            />
            <View style={styles.profileInfo}>
              <Text style={styles.profileName}>@{user.username}</Text>
              <Text style={styles.profileEmail}>{user.name}</Text>
              <View style={styles.igStatsRow}>
                <Text style={styles.igStatText}>
                  {user.followersCount.toLocaleString()} followers
                </Text>
                <Text style={styles.igStatDot}>•</Text>
                <Text style={styles.igStatText}>
                  {user.mediaCount} posts
                </Text>
              </View>
            </View>
            <TouchableOpacity 
              style={styles.disconnectButton}
              onPress={() => {
                Alert.alert(
                  'Disconnect Instagram',
                  'Are you sure you want to disconnect your Instagram account?',
                  [
                    { text: 'Cancel', style: 'cancel' },
                    { text: 'Disconnect', style: 'destructive', onPress: logout },
                  ]
                );
              }}
            >
              <Text style={styles.disconnectButtonText}>Disconnect</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.profileSection}>
            <View style={styles.profileAvatar}>
              <Text style={styles.profileInitial}>JD</Text>
            </View>
            <View style={styles.profileInfo}>
              <Text style={styles.profileName}>John Doe</Text>
              <Text style={styles.profileEmail}>john.doe@email.com</Text>
            </View>
            <TouchableOpacity 
              style={styles.connectButton}
              onPress={login}
              disabled={isLoading}
            >
              <Text style={styles.connectButtonText}>
                {isLoading ? 'Connecting...' : 'Connect IG'}
              </Text>
            </TouchableOpacity>
          </View>
        )}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account</Text>
          <View style={styles.sectionCard}>
            <SettingItem 
              icon="👤" 
              title="Profile Settings" 
              subtitle="Update your account details"
              showArrow
            />
            <SettingItem 
              icon="📊" 
              title={isAuthenticated ? "Instagram Connected" : "Connect Instagram"} 
              subtitle={isAuthenticated ? `@${user?.username}` : "Link your Instagram account"}
              onPress={isAuthenticated ? undefined : login}
              showArrow={!isAuthenticated}
            />
            <SettingItem 
              icon="🔒" 
              title="Privacy & Security" 
              subtitle="Manage your data and privacy"
              showArrow
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Preferences</Text>
          <View style={styles.sectionCard}>
            <SettingItem 
              icon="🔔" 
              title="Push Notifications" 
              subtitle="Receive growth and engagement alerts"
              hasSwitch
              switchValue={notifications}
              onSwitchChange={setNotifications}
            />
            <SettingItem 
              icon="📧" 
              title="Email Updates" 
              subtitle="Weekly performance reports"
              hasSwitch
              switchValue={emailUpdates}
              onSwitchChange={setEmailUpdates}
            />
            <SettingItem 
              icon="🌙" 
              title="Dark Mode" 
              subtitle="Coming soon"
              hasSwitch
              switchValue={darkMode}
              onSwitchChange={setDarkMode}
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Support</Text>
          <View style={styles.sectionCard}>
            <SettingItem 
              icon="❓" 
              title="Help Center" 
              subtitle="FAQs and support articles"
              showArrow
            />
            <SettingItem 
              icon="💬" 
              title="Contact Support" 
              subtitle="Get help from our team"
              showArrow
            />
            <SettingItem 
              icon="⭐" 
              title="Rate the App" 
              subtitle="Help us improve"
              showArrow
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Legal</Text>
          <View style={styles.sectionCard}>
            <SettingItem 
              icon="📄" 
              title="Terms of Service" 
              showArrow
            />
            <SettingItem 
              icon="🔐" 
              title="Privacy Policy" 
              showArrow
            />
            <SettingItem 
              icon="📋" 
              title="Community Guidelines" 
              showArrow
            />
          </View>
        </View>

        <View style={styles.section}>
          <SettingItem 
            icon="🚪" 
            title="Log Out" 
            onPress={handleLogout}
            danger
          />
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>InstaBoost v1.0.0</Text>
          <Text style={styles.footerSubtext}>Made with ❤️ for creators</Text>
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
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    ...shadows.md,
  },
  profileAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileAvatarImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  profileInitial: {
    color: colors.surface,
    fontSize: 22,
    fontWeight: 'bold',
  },
  profileInfo: {
    flex: 1,
    marginLeft: spacing.md,
  },
  profileName: {
    color: colors.text,
    fontSize: 18,
    fontWeight: 'bold',
  },
  profileEmail: {
    color: colors.textSecondary,
    fontSize: 13,
    marginTop: 2,
  },
  igStatsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.xs,
  },
  igStatText: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: '600',
  },
  igStatDot: {
    color: colors.textSecondary,
    marginHorizontal: spacing.xs,
  },
  connectButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.primary + '20',
    borderRadius: borderRadius.full,
  },
  connectButtonText: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: '600',
  },
  disconnectButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.error + '15',
    borderRadius: borderRadius.full,
  },
  disconnectButtonText: {
    color: colors.error,
    fontSize: 13,
    fontWeight: '600',
  },
  editButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.primary + '20',
    borderRadius: borderRadius.full,
  },
  editButtonText: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: '600',
  },
  section: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    color: colors.textSecondary,
    fontSize: 13,
    fontWeight: '600',
    marginBottom: spacing.sm,
    marginLeft: spacing.xs,
    textTransform: 'uppercase',
  },
  sectionCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    ...shadows.sm,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  settingIcon: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.md,
    backgroundColor: colors.primary + '15',
    justifyContent: 'center',
    alignItems: 'center',
  },
  settingIconDanger: {
    backgroundColor: colors.error + '15',
  },
  settingIconText: {
    fontSize: 18,
  },
  settingContent: {
    flex: 1,
    marginLeft: spacing.md,
  },
  settingTitle: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '500',
  },
  settingTitleDanger: {
    color: colors.error,
  },
  settingSubtitle: {
    color: colors.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  settingArrow: {
    color: colors.textSecondary,
    fontSize: 24,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
  },
  footerText: {
    color: colors.textSecondary,
    fontSize: 14,
  },
  footerSubtext: {
    color: colors.textLight,
    fontSize: 12,
    marginTop: spacing.xs,
  },
});
