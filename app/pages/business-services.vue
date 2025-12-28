<script setup>
const printingServices = [
  { name: 'Black & White Copy/Print', price: '$0.25 / sheet' },
  { name: 'Color Copy/Print', price: '$0.75 / sheet' },
  { name: 'Document Scanning', price: '$0.05 / sheet' },
  { name: 'Fax Services', price: '$1.00 / page' },
  { name: 'Secure Shredding', price: '$1.00 / lb', note: '10 lb minimum' }
]

const notaryServices = [
  { name: 'Standard Notary', price: '$5.00', note: 'Free for members' },
  { name: 'Certified Copies', price: '$1.00 / page', note: '$3.00 minimum' },
  { name: 'Traveling Notary', price: '$35.00 base', note: 'Under 10 miles' },
  { name: 'After-hours Notary', price: '$40.00' }
]

const photoPrinting = [
  { name: '4 x 6', price: '$0.15' },
  { name: '8 x 10', price: '$2.90' },
  { name: '11 x 14', price: '$7.90' },
  { name: '12 x 18', price: '$10.90' }
]

const specialtyPrinting = [
  { name: 'Postcards (5.5 x 4)', price: '$0.80' },
  { name: 'Folded Greeting Cards', price: '$1.50' },
  { name: 'Tri-fold Brochures', price: '$1.70' },
  { name: 'Wire Binding', price: '$3.00' }
]

const whyBusinessServices = [
  {
    title: 'Local and accountable',
    description: 'Your work is handled here, by people you can talk to.',
    icon: 'i-lucide-users'
  },
  {
    title: 'Straightforward and practical',
    description: 'No upselling. No confusing options.',
    icon: 'i-lucide-check-circle'
  },
  {
    title: 'Built for everyday needs',
    description: 'From one copy to ongoing printing, we’re here to help.',
    icon: 'i-lucide-briefcase'
  }
]

useHead({
  title: 'Business Services | Moore Business Center',
  meta: [
    { name: 'description', content: 'Professional printing, notary, and document services in Greenfield, Missouri.' }
  ]
})
</script>

<template>
  <div>
    <UPageHero
      title="Practical business services, handled locally."
      description="Printing, notary, and everyday document services for individuals and small businesses in Greenfield."
      :links="[{
        label: 'View Pricing',
        to: '#pricing',
        size: 'xl'
      }, {
        label: 'Contact Us',
        to: '#contact',
        size: 'xl',
        color: 'neutral',
        variant: 'subtle'
      }]"
      class="bg-neutral-50"
    />

    <UPageSection
      title="Simple, accessible, and reliable."
      description="Not everything needs to be ordered online or driven out of town. We provide local business services designed to handle everyday needs without confusion or unnecessary steps."
    >
      <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div class="space-y-6">
          <h3 class="text-2xl font-bold font-heading text-mbc-dark">
            Local printing you can rely on.
          </h3>
          <p class="text-lg text-neutral-700 leading-relaxed">
            From a single copy to finished materials, we handle printing on-site with clear pricing and no minimums. You don’t need to know print terms or file specs—if you’re not sure what you need, we’ll help you figure it out.
          </p>
          <div class="flex flex-wrap gap-4">
            <UButton to="/printing" icon="i-lucide-upload" size="lg">
              Order Online
            </UButton>
            <UButton to="#pricing" variant="outline" color="neutral" size="lg">
              See Price List
            </UButton>
          </div>
        </div>
        <div class="bg-neutral-100 rounded-2xl aspect-video flex items-center justify-center border border-mbc-border/50 group">
          <UIcon name="i-lucide-printer" class="w-32 h-32 text-neutral-300 group-hover:scale-110 transition-transform duration-500" />
        </div>
      </div>
    </UPageSection>

    <UPageSection
      id="pricing"
      title="Clear, posted pricing."
      description="No hidden fees or surprises. Members receive discounts and monthly billing; non-members pay per service."
      variant="subtle"
      class="bg-neutral-50/50"
    >
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <UCard>
          <template #header>
            <h4 class="font-bold font-heading text-mbc-dark">
              Printing & Document
            </h4>
          </template>
          <div class="space-y-3">
            <div v-for="s in printingServices" :key="s.name" class="flex flex-col border-b border-neutral-100 pb-2 last:border-0">
              <div class="flex justify-between gap-2">
                <span class="text-sm text-neutral-700">{{ s.name }}</span>
                <span class="text-sm font-bold shrink-0">{{ s.price }}</span>
              </div>
              <span v-if="s.note" class="text-[10px] text-neutral-500 italic">{{ s.note }}</span>
            </div>
          </div>
        </UCard>

        <UCard>
          <template #header>
            <h4 class="font-bold font-heading text-mbc-dark">
              Notary Services
            </h4>
          </template>
          <div class="space-y-3">
            <div v-for="s in notaryServices" :key="s.name" class="flex flex-col border-b border-neutral-100 pb-2 last:border-0">
              <div class="flex justify-between gap-2">
                <span class="text-sm text-neutral-700">{{ s.name }}</span>
                <span class="text-sm font-bold shrink-0">{{ s.price }}</span>
              </div>
              <span v-if="s.note" class="text-[10px] text-neutral-500 italic">{{ s.note }}</span>
            </div>
          </div>
        </UCard>

        <UCard>
          <template #header>
            <h4 class="font-bold font-heading text-mbc-dark">
              Photo Printing
            </h4>
          </template>
          <div class="space-y-3">
            <div v-for="s in photoPrinting" :key="s.name" class="flex justify-between gap-2 border-b border-neutral-100 pb-2 last:border-0">
              <span class="text-sm text-neutral-700">{{ s.name }}</span>
              <span class="text-sm font-bold shrink-0">{{ s.price }}</span>
            </div>
          </div>
        </UCard>

        <UCard>
          <template #header>
            <h4 class="font-bold font-heading text-mbc-dark">
              Specialty & Design
            </h4>
          </template>
          <div class="space-y-3">
            <div v-for="s in specialtyPrinting" :key="s.name" class="flex justify-between gap-2 border-b border-neutral-100 pb-2 last:border-0">
              <span class="text-sm text-neutral-700">{{ s.name }}</span>
              <span class="text-sm font-bold shrink-0">{{ s.price }}</span>
            </div>
            <div class="pt-2">
              <div class="flex justify-between gap-2">
                <span class="text-sm text-neutral-700 font-medium">Design Services</span>
                <span class="text-sm font-bold shrink-0">$45 / hr</span>
              </div>
              <p class="text-[10px] text-neutral-500 mt-1 italic">
                Setup, cleanup, and basic layout
              </p>
            </div>
          </div>
        </UCard>
      </div>
    </UPageSection>

    <UPageSection
      title="How it Works"
      align="center"
    >
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div class="space-y-2">
          <div class="text-primary font-bold text-2xl">
            01
          </div>
          <h5 class="font-bold font-heading">
            Stop In or Order Online
          </h5>
          <p class="text-sm text-neutral-600">
            Walk-ins are always welcome during business hours.
          </p>
        </div>
        <div class="space-y-2">
          <div class="text-primary font-bold text-2xl">
            02
          </div>
          <h5 class="font-bold font-heading">
            Clear Options
          </h5>
          <p class="text-sm text-neutral-600">
            No minimum print orders and clear, posted pricing.
          </p>
        </div>
        <div class="space-y-2">
          <div class="text-primary font-bold text-2xl">
            03
          </div>
          <h5 class="font-bold font-heading">
            Expert Help
          </h5>
          <p class="text-sm text-neutral-600">
            If you're unsure what you need, we'll help you figure it out.
          </p>
        </div>
        <div class="space-y-2">
          <div class="text-primary font-bold text-2xl">
            04
          </div>
          <h5 class="font-bold font-heading">
            Pick Up Locally
          </h5>
          <p class="text-sm text-neutral-600">
            Collect your items right here in Greenfield.
          </p>
        </div>
      </div>
    </UPageSection>

    <UPageSection
      title="Why use Moore Business Center?"
      variant="subtle"
      class="bg-primary/5"
    >
      <div class="grid grid-cols-1 md:grid-cols-3 gap-12">
        <div v-for="reason in whyBusinessServices" :key="reason.title" class="text-center space-y-4">
          <div class="mx-auto w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-md border border-mbc-border/20">
            <UIcon :name="reason.icon" class="w-8 h-8 text-primary" />
          </div>
          <h4 class="text-xl font-bold font-heading text-mbc-dark">
            {{ reason.title }}
          </h4>
          <p class="text-neutral-600">
            {{ reason.description }}
          </p>
        </div>
      </div>
    </UPageSection>

    <UPageSection
      id="contact"
      title="Ready to get started?"
      description="Stop in, check pricing, or contact us with questions."
      align="center"
    >
      <UButton to="/#contact" size="xl">
        Contact Us
      </UButton>
    </UPageSection>
  </div>
</template>

<style scoped>
.font-heading {
  font-family: 'Montserrat', sans-serif;
  font-weight: 800;
}
</style>
