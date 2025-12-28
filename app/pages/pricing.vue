<script setup>
const workspacePricing = [
  { name: 'Private Office', price: '$435 / mo', note: 'Limited availability' },
  { name: 'Coworking Membership', price: '$125 / mo', note: '24/7 access' },
  { name: 'Day Pass', price: '$20 / day', note: 'Business hours' },
  { name: 'Meeting Room', price: '$20 / hr', note: '2-hour minimum' }
]

const mailPricing = [
  { name: 'Virtual Mailbox', price: '$15 / mo', note: 'CMRA registered' },
  { name: 'Virtual Office', price: '$45 / mo', note: 'Includes phone & more' }
]

const businessServices = [
  { name: 'B&W Copy/Print', price: '$0.25 / sheet' },
  { name: 'Color Copy/Print', price: '$0.75 / sheet' },
  { name: 'Document Scanning', price: '$0.05 / sheet' },
  { name: 'Fax Services', price: '$1.00 / page' },
  { name: 'Secure Shredding', price: '$1.00 / lb', note: '10 lb minimum' },
  { name: 'Notary Service', price: '$5.00', note: 'Free for members' }
]

const memberBenefits = [
  {
    title: 'Free Notary',
    description: 'Basic in-office notary services are included with all memberships.',
    icon: 'i-lucide-award'
  },
  {
    title: 'Printing Discounts',
    description: 'Coworking and office members receive 10% off all printing services.',
    icon: 'i-lucide-percent'
  },
  {
    title: 'Monthly Billing',
    description: 'Services are added to your account and billed monthly—no micro-transactions.',
    icon: 'i-lucide-calendar-check'
  },
  {
    title: 'Meeting Room Time',
    description: 'Monthly members receive 6 hours of meeting room time included each month.',
    icon: 'i-lucide-clock'
  }
]

useHead({
  title: 'Pricing & Memberships | Moore Business Center',
  meta: [
    { name: 'description', content: 'Straightforward pricing for workspace, offices, and business services in Greenfield, Missouri. No hidden fees or long-term contracts.' }
  ]
})
</script>

<template>
  <div>
    <UPageHero
      title="Straightforward pricing for real work."
      description="Clear options for workspace, offices, and business services—no surprises."
      class="bg-neutral-50"
    />

    <UPageSection
      title="Transparent and Practical."
      description="We believe pricing should be easy to understand and easy to explain. Whether you need a full-time office or a single copy, our pricing is posted up front."
    >
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <UCard class="flex flex-col h-full">
          <template #header>
            <h3 class="text-xl font-bold font-heading text-mbc-dark flex items-center gap-2">
              <UIcon name="i-lucide-briefcase" class="text-primary" /> Workspace
            </h3>
          </template>
          <div class="space-y-4 flex-grow">
            <div v-for="item in workspacePricing" :key="item.name" class="flex flex-col border-b border-neutral-100 pb-2 last:border-0">
              <div class="flex justify-between items-center">
                <span class="text-neutral-700">{{ item.name }}</span>
                <span class="font-bold text-mbc-dark">{{ item.price }}</span>
              </div>
              <span class="text-[10px] text-neutral-500 italic">{{ item.note }}</span>
            </div>
          </div>
          <template #footer>
            <UButton to="/workspace" variant="link" color="primary" class="px-0">
              Workspace Details
            </UButton>
          </template>
        </UCard>

        <UCard class="flex flex-col h-full">
          <template #header>
            <h3 class="text-xl font-bold font-heading text-mbc-dark flex items-center gap-2">
              <UIcon name="i-lucide-mail" class="text-primary" /> Mail Services
            </h3>
          </template>
          <div class="space-y-4 flex-grow">
            <div v-for="item in mailPricing" :key="item.name" class="flex flex-col border-b border-neutral-100 pb-2 last:border-0">
              <div class="flex justify-between items-center">
                <span class="text-neutral-700">{{ item.name }}</span>
                <span class="font-bold text-mbc-dark">{{ item.price }}</span>
              </div>
              <span class="text-[10px] text-neutral-500 italic">{{ item.note }}</span>
            </div>
          </div>
          <template #footer>
            <UButton to="/mail-services" variant="link" color="primary" class="px-0">
              Mail Details
            </UButton>
          </template>
        </UCard>

        <UCard class="flex flex-col h-full">
          <template #header>
            <h3 class="text-xl font-bold font-heading text-mbc-dark flex items-center gap-2">
              <UIcon name="i-lucide-printer" class="text-primary" /> Business Services
            </h3>
          </template>
          <div class="space-y-4 flex-grow">
            <div v-for="item in businessServices" :key="item.name" class="flex flex-col border-b border-neutral-100 pb-2 last:border-0">
              <div class="flex justify-between items-center">
                <span class="text-neutral-700">{{ item.name }}</span>
                <span class="font-bold text-mbc-dark">{{ item.price }}</span>
              </div>
              <span v-if="item.note" class="text-[10px] text-neutral-500 italic">{{ item.note }}</span>
            </div>
          </div>
          <template #footer>
            <UButton to="/business-services" variant="link" color="primary" class="px-0">
              All Business Services
            </UButton>
          </template>
        </UCard>
      </div>
    </UPageSection>

    <UPageSection
      title="Member Benefits"
      description="Memberships are month-to-month and designed to save you time and money."
      variant="subtle"
      class="bg-primary/5"
    >
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div v-for="benefit in memberBenefits" :key="benefit.title" class="bg-white p-6 rounded-2xl shadow-sm border border-mbc-border/10">
          <UIcon :name="benefit.icon" class="w-8 h-8 text-primary mb-4" />
          <h4 class="font-bold font-heading text-mbc-dark mb-2">
            {{ benefit.title }}
          </h4>
          <p class="text-sm text-neutral-600 leading-relaxed">
            {{ benefit.description }}
          </p>
        </div>
      </div>
    </UPageSection>

    <UPageSection
      title="Transparency"
      align="center"
    >
      <div class="max-w-2xl mx-auto space-y-4">
        <p class="text-lg text-neutral-700">
          Pricing is posted and consistent. Workspace memberships are month-to-month. Printing and specialty services are pay-per-use unless billed to a membership account.
        </p>
        <p class="text-neutral-500 italic">
          No hidden fees. No long-term contracts. No surprises.
        </p>
      </div>
    </UPageSection>

    <UPageSection
      id="contact"
      title="Have questions about our pricing?"
      description="We're happy to walk you through our options and help you find the best fit."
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
