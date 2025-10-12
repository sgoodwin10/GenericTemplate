import { defineStore } from 'pinia';

interface Admin {
  id: number;
  name: string;
  email: string;
  permissions?: string[];
}

interface AdminStats {
  totalUsers: number;
  activeLeagues: number;
  totalRaces: number;
}

interface AdminState {
  admin: Admin | null;
  isAuthenticated: boolean;
  stats: AdminStats;
}

export const useAdminStore = defineStore('admin', {
  state: (): AdminState => ({
    admin: null,
    isAuthenticated: false,
    stats: {
      totalUsers: 0,
      activeLeagues: 0,
      totalRaces: 0,
    },
  }),
  getters: {
    adminName: (state): string => state.admin?.name || 'Administrator',
    hasPermission: (state) => (permission: string): boolean => {
      return state.admin?.permissions?.includes(permission) || false;
    },
  },
  actions: {
    setAdmin(admin: Admin): void {
      this.admin = admin;
      this.isAuthenticated = true;
    },
    logout(): void {
      this.admin = null;
      this.isAuthenticated = false;
      this.stats = {
        totalUsers: 0,
        activeLeagues: 0,
        totalRaces: 0,
      };
    },
    refreshStats(): void {
      // Simulate API call - replace with actual API call
      this.stats.totalUsers = Math.floor(Math.random() * 1000);
      this.stats.activeLeagues = Math.floor(Math.random() * 50);
      this.stats.totalRaces = Math.floor(Math.random() * 500);
    },
  },
});
