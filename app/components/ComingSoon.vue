<template>
  <UPageSection
    :title="title"
    :description="description"
    class="min-h-[60vh] flex items-center justify-center"
  >
    <div class="text-center space-y-8 max-w-2xl mx-auto">
      <div class="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-4">
        <UIcon :name="icon" class="w-10 h-10 text-primary" />
      </div>

      <div class="p-6 border border-dashed border-mbc-border rounded-xl bg-neutral-50/50">
        <p class="text-neutral-500 font-medium uppercase tracking-widest text-sm mb-2">Status: Under Construction</p>
        <h3 class="text-2xl font-bold font-heading text-mbc-dark mb-4">Coming Soon</h3>
        <p class="text-neutral-600">
          We're currently building this page to provide you with the best experience. Check back soon for full details on our {{ pageName }}.
        </p>
      </div>

      <div v-if="features && features.length > 0" class="grid grid-cols-1 md:grid-cols-2 gap-4 text-left mt-12">
        <div v-for="feature in features" :key="feature" class="flex items-start gap-3 p-4 bg-white rounded-lg shadow-sm border border-mbc-border/10">
          <UIcon name="i-lucide-check-circle-2" class="text-primary w-5 h-5 mt-0.5 flex-shrink-0" />
          <span class="text-neutral-700 text-sm font-medium">{{ feature }}</span>
        </div>
      </div>

      <div class="pt-8">
        <UButton to="/" variant="subtle" size="lg" icon="i-lucide-arrow-left">
          Back to Homepage
        </UButton>
      </div>
    </div>
  </UPageSection>
</template>

<script setup>
defineProps({
  title: String,
  description: String,
  pageName: String,
  icon: {
    type: String,
    default: 'i-lucide-construction'
  },
  features: {
    type: Array,
    default: () => []
  }
})
</script>

<style scoped>
.font-heading {
  font-family: 'Montserrat', sans-serif;
  font-weight: 800;
}
</style>
