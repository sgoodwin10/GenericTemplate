import { describe, it, expect, beforeEach } from 'vitest';
import { setActivePinia, createPinia } from 'pinia';
import { useUserStore } from '@user/stores/userStore';

describe('User Store', () => {
  beforeEach(() => {
    setActivePinia(createPinia());
  });

  it('initializes with default values', () => {
    const store = useUserStore();
    expect(store.user).toBeNull();
    expect(store.isAuthenticated).toBe(false);
    expect(store.activityCount).toBe(0);
  });

  it('sets user and authentication', () => {
    const store = useUserStore();
    const user = { id: 1, name: 'Test User' };

    store.setUser(user);
    expect(store.user).toEqual(user);
    expect(store.isAuthenticated).toBe(true);
    expect(store.getUserName).toBe('Test User');
  });

  it('increments activity count', () => {
    const store = useUserStore();
    expect(store.activityCount).toBe(0);

    store.incrementActivity();
    expect(store.activityCount).toBe(1);
    expect(store.isActive).toBe(true);
  });

  it('logs out user', () => {
    const store = useUserStore();
    store.setUser({ id: 1, name: 'Test User' });
    store.incrementActivity();

    store.logout();
    expect(store.user).toBeNull();
    expect(store.isAuthenticated).toBe(false);
    expect(store.activityCount).toBe(0);
  });
});
