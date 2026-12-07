import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import App from '../__TEST_COMPONENT__.vue'

// A first test: `__PM_RUN__ test` runs it (and watches for changes). Components mount in happy-dom, a browser-like DOM
describe('App', () => {
  it('shows the app name', () => {
    const wrapper = mount(App)
    expect(wrapper.text()).toContain('__APP_TITLE__')
  })
})
