<script setup lang="ts">
import { Button } from '@/components/Button'
</script>

<template>
  <div class="p-8 font-sans max-w-4xl mx-auto">
    <h1 class="text-2xl font-medium mb-8 text-ink">Component Package — Playground</h1>

    <section class="mb-12">
      <h2 class="text-lg font-medium mb-4 text-ink">Button Variants</h2>
      <div class="flex flex-wrap gap-4 items-center">
        <Button>Default</Button>
        <Button variant="primary">Primary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="special">Special</Button>
        <Button variant="danger">Danger</Button>
        <Button variant="danger-outline">Danger Outline</Button>
        <Button variant="basic">Basic</Button>
      </div>
    </section>

    <section class="mb-12">
      <h2 class="text-lg font-medium mb-4 text-ink">With Icons</h2>
      <div class="flex flex-wrap gap-4 items-center">
        <Button variant="primary">
          <template #icon>
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M6 1V11M1 6H11" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </template>
          Add Item
        </Button>
        <Button variant="special">
          <template #icon>
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M6 1V11M1 6H11" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </template>
          Special
        </Button>
        <Button variant="outline">
          <template #icon>
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M6 1V11M1 6H11" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </template>
          Outline
        </Button>
      </div>
    </section>

    <section class="mb-12">
      <h2 class="text-lg font-medium mb-4 text-ink">Small Size</h2>
      <div class="flex flex-wrap gap-4 items-center">
        <Button size="sm">Default SM</Button>
        <Button variant="primary" size="sm">Primary SM</Button>
        <Button variant="basic" size="sm">
          <template #icon>
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M6 1V11M1 6H11" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </template>
          Basic SM
        </Button>
      </div>
    </section>

    <section class="mb-12">
      <h2 class="text-lg font-medium mb-4 text-ink">Disabled</h2>
      <div class="flex flex-wrap gap-4 items-center">
        <Button disabled>Default</Button>
        <Button variant="primary" disabled>Primary</Button>
        <Button variant="outline" disabled>Outline</Button>
        <Button variant="special" disabled>Special</Button>
        <Button variant="danger" disabled>Danger</Button>
        <Button variant="danger-outline" disabled>Danger Outline</Button>
        <Button variant="basic" disabled>Basic</Button>
      </div>
    </section>
  </div>
</template>
