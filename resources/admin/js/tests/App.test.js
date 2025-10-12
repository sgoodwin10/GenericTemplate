import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import { createPinia } from 'pinia';
import App from '@admin/components/App.vue';

describe('Admin Dashboard - App Component', () => {
  it('renders admin dashboard properly', () => {
    const wrapper = mount(App, {
      global: {
        plugins: [createPinia()],
      },
    });
    expect(wrapper.text()).toContain('SimRacingLeagues Admin');
    expect(wrapper.text()).toContain('Admin Panel');
  });

  it('displays admin dashboard title', () => {
    const wrapper = mount(App, {
      global: {
        plugins: [createPinia()],
      },
    });
    expect(wrapper.text()).toContain('Admin Dashboard');
  });

  it('displays sidebar navigation', () => {
    const wrapper = mount(App, {
      global: {
        plugins: [createPinia()],
      },
    });
    expect(wrapper.text()).toContain('Dashboard');
    expect(wrapper.text()).toContain('Users');
    expect(wrapper.text()).toContain('Leagues');
    expect(wrapper.text()).toContain('Settings');
  });

  it('displays stats cards', () => {
    const wrapper = mount(App, {
      global: {
        plugins: [createPinia()],
      },
    });
    expect(wrapper.text()).toContain('Total Users');
    expect(wrapper.text()).toContain('Active Leagues');
    expect(wrapper.text()).toContain('Total Races');
  });
});
