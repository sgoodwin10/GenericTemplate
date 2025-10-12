import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import { createPinia } from 'pinia';
import App from '@user/components/App.vue';

describe('User Dashboard - App Component', () => {
  it('renders user dashboard properly', () => {
    const wrapper = mount(App, {
      global: {
        plugins: [createPinia()],
      },
    });
    expect(wrapper.text()).toContain('User Dashboard');
    expect(wrapper.text()).toContain('SimRacingLeagues');
  });

  it('displays welcome message', () => {
    const wrapper = mount(App, {
      global: {
        plugins: [createPinia()],
      },
    });
    expect(wrapper.text()).toContain('Welcome to User Dashboard');
  });

  it('increments counter on button click', async () => {
    const wrapper = mount(App, {
      global: {
        plugins: [createPinia()],
      },
    });

    const button = wrapper.find('button');
    expect(button.text()).toContain('Counter: 0');

    await button.trigger('click');
    expect(button.text()).toContain('Counter: 1');
  });
});
