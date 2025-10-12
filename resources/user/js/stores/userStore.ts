import { defineStore } from 'pinia';

interface User {
  id: number;
  name: string;
  email: string;
}

interface UserState {
  user: User | null;
  isAuthenticated: boolean;
  activityCount: number;
}

export const useUserStore = defineStore('user', {
  state: (): UserState => ({
    user: null,
    isAuthenticated: false,
    activityCount: 0,
  }),
  getters: {
    getUserName: (state): string => state.user?.name || 'Guest',
    isActive: (state): boolean => state.activityCount > 0,
  },
  actions: {
    setUser(user: User): void {
      this.user = user;
      this.isAuthenticated = true;
    },
    logout(): void {
      this.user = null;
      this.isAuthenticated = false;
      this.activityCount = 0;
    },
    incrementActivity(): void {
      this.activityCount++;
    },
  },
});
