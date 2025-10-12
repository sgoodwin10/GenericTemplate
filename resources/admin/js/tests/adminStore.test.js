import { describe, it, expect, beforeEach } from 'vitest';
import { setActivePinia, createPinia } from 'pinia';
import { useAdminStore } from '@admin/stores/adminStore';

describe('Admin Store', () => {
  beforeEach(() => {
    setActivePinia(createPinia());
  });

  it('initializes with default values', () => {
    const store = useAdminStore();
    expect(store.admin).toBeNull();
    expect(store.isAuthenticated).toBe(false);
    expect(store.stats.totalUsers).toBe(0);
    expect(store.stats.activeLeagues).toBe(0);
    expect(store.stats.totalRaces).toBe(0);
  });

  it('sets admin and authentication', () => {
    const store = useAdminStore();
    const admin = { id: 1, name: 'Admin User', permissions: ['manage_users'] };

    store.setAdmin(admin);
    expect(store.admin).toEqual(admin);
    expect(store.isAuthenticated).toBe(true);
    expect(store.adminName).toBe('Admin User');
  });

  it('checks permissions correctly', () => {
    const store = useAdminStore();
    const admin = { id: 1, name: 'Admin User', permissions: ['manage_users', 'manage_leagues'] };

    store.setAdmin(admin);
    expect(store.hasPermission('manage_users')).toBe(true);
    expect(store.hasPermission('manage_leagues')).toBe(true);
    expect(store.hasPermission('manage_settings')).toBe(false);
  });

  it('refreshes stats', () => {
    const store = useAdminStore();
    expect(store.stats.totalUsers).toBe(0);

    store.refreshStats();
    expect(store.stats.totalUsers).toBeGreaterThanOrEqual(0);
    expect(store.stats.activeLeagues).toBeGreaterThanOrEqual(0);
    expect(store.stats.totalRaces).toBeGreaterThanOrEqual(0);
  });

  it('logs out admin', () => {
    const store = useAdminStore();
    store.setAdmin({ id: 1, name: 'Admin User' });
    store.refreshStats();

    store.logout();
    expect(store.admin).toBeNull();
    expect(store.isAuthenticated).toBe(false);
    expect(store.stats.totalUsers).toBe(0);
    expect(store.stats.activeLeagues).toBe(0);
    expect(store.stats.totalRaces).toBe(0);
  });
});
