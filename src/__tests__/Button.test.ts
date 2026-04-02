import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Button from '../components/Button/Button.vue'

describe('Button', () => {
  it('renders slot content', () => {
    const wrapper = mount(Button, {
      slots: { default: 'Click me' },
    })
    expect(wrapper.text()).toBe('Click me')
  })

  it('renders as a <button> element', () => {
    const wrapper = mount(Button, {
      slots: { default: 'Test' },
    })
    expect(wrapper.element.tagName).toBe('BUTTON')
  })

  it('defaults to variant="default" and size="md"', () => {
    const wrapper = mount(Button, {
      slots: { default: 'Test' },
    })
    const el = wrapper.element as HTMLElement
    expect(el.className).toContain('bg-brand-default')
    expect(el.className).toContain('px-btn-x')
    expect(el.className).toContain('py-btn-y')
  })

  it('applies variant="primary" classes', () => {
    const wrapper = mount(Button, {
      props: { variant: 'primary' },
      slots: { default: 'Test' },
    })
    expect(wrapper.element.className).toContain('bg-primary')
  })

  it('applies variant="outline" classes', () => {
    const wrapper = mount(Button, {
      props: { variant: 'outline' },
      slots: { default: 'Test' },
    })
    expect(wrapper.element.className).toContain('border')
    expect(wrapper.element.className).toContain('bg-transparent')
  })

  it('applies variant="special" classes', () => {
    const wrapper = mount(Button, {
      props: { variant: 'special' },
      slots: { default: 'Test' },
    })
    expect(wrapper.element.className).toContain('border-primary')
    expect(wrapper.element.className).toContain('text-primary')
  })

  it('applies variant="danger" classes', () => {
    const wrapper = mount(Button, {
      props: { variant: 'danger' },
      slots: { default: 'Test' },
    })
    expect(wrapper.element.className).toContain('bg-danger')
  })

  it('applies variant="danger-outline" classes', () => {
    const wrapper = mount(Button, {
      props: { variant: 'danger-outline' },
      slots: { default: 'Test' },
    })
    expect(wrapper.element.className).toContain('border-danger')
    expect(wrapper.element.className).toContain('text-danger')
  })

  it('applies variant="basic" classes', () => {
    const wrapper = mount(Button, {
      props: { variant: 'basic' },
      slots: { default: 'Test' },
    })
    expect(wrapper.element.className).toContain('bg-brand-basic')
  })

  it('applies size="sm" classes', () => {
    const wrapper = mount(Button, {
      props: { size: 'sm' },
      slots: { default: 'Test' },
    })
    expect(wrapper.element.className).toContain('px-btn-sm-x')
    expect(wrapper.element.className).toContain('py-btn-sm-y')
  })

  it('sets disabled attribute when disabled=true', () => {
    const wrapper = mount(Button, {
      props: { disabled: true },
      slots: { default: 'Test' },
    })
    expect(wrapper.attributes('disabled')).toBeDefined()
  })

  it('applies disabled styling classes', () => {
    const wrapper = mount(Button, {
      props: { disabled: true },
      slots: { default: 'Test' },
    })
    expect(wrapper.element.className).toContain('cursor-not-allowed')
  })

  it('renders icon slot before label', () => {
    const wrapper = mount(Button, {
      slots: {
        default: 'Add',
        icon: '<svg data-testid="icon"></svg>',
      },
    })
    const html = wrapper.html()
    const iconPos = html.indexOf('data-testid="icon"')
    const textPos = html.indexOf('Add')
    expect(iconPos).toBeLessThan(textPos)
  })

  it('passes through native button attributes', () => {
    const wrapper = mount(Button, {
      attrs: { type: 'submit', 'aria-label': 'Submit form' },
      slots: { default: 'Submit' },
    })
    expect(wrapper.attributes('type')).toBe('submit')
    expect(wrapper.attributes('aria-label')).toBe('Submit form')
  })
})
