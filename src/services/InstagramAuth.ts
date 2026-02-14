import * as SecureStore from 'expo-secure-store';

const INSTAGRAM_APP_ID = 'YOUR_INSTAGRAM_APP_ID'; // Replace with your Instagram Basic Display API app ID
const REDIRECT_URI = 'instaboost://oauth-callback';
const SCOPES = 'user_profile,user_media';

export interface InstagramUser {
  id: string;
  username: string;
  name: string;
  profilePicture: string;
  followersCount: number;
  followsCount: number;
  mediaCount: number;
  accessToken: string;
  tokenExpiry: number;
}

const mockInstagramUser: InstagramUser = {
  id: '123456789',
  username: 'john_doe_photo',
  name: 'John Doe',
  profilePicture: 'https://picsum.photos/200',
  followersCount: 12500,
  followsCount: 890,
  mediaCount: 245,
  accessToken: 'mock_token',
  tokenExpiry: Date.now() + 3600000,
};

export const InstagramAuthService = {
  async isAuthenticated(): Promise<boolean> {
    try {
      const token = await SecureStore.getItemAsync('instagram_token');
      const expiry = await SecureStore.getItemAsync('instagram_token_expiry');
      
      if (token && expiry) {
        return Date.now() < parseInt(expiry);
      }
      return false;
    } catch {
      return false;
    }
  },

  async login(): Promise<InstagramUser> {
    // In a production app, you would:
    // 1. Open Instagram OAuth URL in browser
    // 2. Handle the callback with authorization code
    // 3. Exchange code for access token via your backend
    // 4. Fetch user profile data
    
    // For demo, simulate successful login with mock data
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    await SecureStore.setItemAsync('instagram_token', mockInstagramUser.accessToken);
    await SecureStore.setItemAsync('instagram_token_expiry', mockInstagramUser.tokenExpiry.toString());
    await SecureStore.setItemAsync('instagram_user', JSON.stringify(mockInstagramUser));
    
    return mockInstagramUser;
  },

  async getCurrentUser(): Promise<InstagramUser | null> {
    try {
      const userData = await SecureStore.getItemAsync('instagram_user');
      if (userData) {
        return JSON.parse(userData);
      }
      return null;
    } catch {
      return null;
    }
  },

  async logout(): Promise<void> {
    await SecureStore.deleteItemAsync('instagram_token');
    await SecureStore.deleteItemAsync('instagram_token_expiry');
    await SecureStore.deleteItemAsync('instagram_user');
  },

  async refreshToken(): Promise<boolean> {
    try {
      // In production, refresh the token via your backend
      return true;
    } catch {
      return false;
    }
  },

  // Get the OAuth URL for Instagram
  getOAuthUrl(): string {
    return `https://api.instagram.com/oauth/authorize?client_id=${INSTAGRAM_APP_ID}&redirect_uri=${encodeURIComponent(REDIRECT_URI)}&scope=${SCOPES}&response_type=code`;
  },
};
