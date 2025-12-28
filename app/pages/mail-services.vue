<script setup>
const mailboxPlans = [
  {
    title: 'Virtual Mailbox',
    price: '$15 / month',
    description: 'Secure mail and package receiving at our Greenfield location.',
    features: [
      'Physical business mailing address',
      'Secure, on-site storage',
      'Local handling by staff',
      'Free shredding',
      'Pickup during business hours'
    ],
    cta: 'Get Started',
    icon: 'i-lucide-box'
  },
  {
    title: 'Virtual Office',
    price: '$45 / month',
    description: 'A more robust option for businesses needing a local presence.',
    features: [
      'Physical business address',
      'Local phone number',
      'Secure mail & package receiving',
      'Free shredding',
      'Increased scanning limits',
      'Reduced storage fees'
    ],
    cta: 'Get Started',
    icon: 'i-lucide-building'
  }
]

const optionalServices = [
  { name: 'Mail Forwarding', price: '$2.95 + postage' },
  { name: 'Check Deposit', price: '$3.95 + postage' },
  { name: 'Mail Scanning', price: '$0.25 / page', note: 'After 50/100 pages' },
  { name: 'Mail Storage', price: '$1.00 / item / month', note: 'After 90 days' },
  { name: 'Package Storage', price: '$0.10 / lb / day', note: 'After 30/90 days' }
]

const mailFaqs = [
  {
    label: 'Can I use this for personal mail?',
    content: 'Yes. Virtual mailboxes can be used for personal, household, or non-business mail as well as business correspondence.'
  },
  {
    label: 'Can I use this address for my bank or EIN?',
    content: 'No. Financial institutions and government agencies typically require a physical office address. For those needs, a coworking membership or private office is required.'
  },
  {
    label: 'Can I receive packages?',
    content: 'Yes. We accept mail and packages from all carriers and notify you when items arrive.'
  },
  {
    label: 'Do you open my mail?',
    content: 'No. Mail is never opened unless you specifically request scanning or check deposit services.'
  },
  {
    label: 'How do I get started?',
    content: 'You’ll complete USPS-required CMRA paperwork and provide two forms of identification. Once approved, your mailbox is active.'
  }
]

useHead({
  title: 'Mail Services | Moore Business Center',
  meta: [
    { name: 'description', content: 'Secure virtual mailbox and mail handling services in Greenfield, Missouri. Official CMRA registered.' }
  ]
})
</script>

<template>
  <div>
    <UPageHero
      title="Mail you can access from anywhere."
      description="Secure mailbox service with remote access, handled locally through a registered Commercial Mail Receiving Agency (CMRA)."
      :links="[{
        label: 'Get a Virtual Mailbox',
        to: '#plans',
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
      title="Secure, Professional, and Local."
      description="If you need a dependable place to receive mail, it should be handled correctly, securely, and by people you can reach."
    >
      <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div class="space-y-6">
          <p class="text-lg text-neutral-700 leading-relaxed">
            We operate an official Commercial Mail Receiving Agency (CMRA), providing mailbox services that meet USPS requirements and are managed on-site in Greenfield. Our virtual mailbox service is designed for secure mail receiving and handling, with optional scanning and forwarding.
          </p>
          <div class="p-6 bg-primary/5 rounded-xl border border-primary/10">
            <h4 class="font-bold font-heading text-mbc-dark mb-2">
              Registered CMRA
            </h4>
            <p class="text-sm text-neutral-600">
              Before service begins, USPS-required paperwork is completed and identification is verified to ensure full compliance with postal regulations.
            </p>
          </div>
        </div>
        <div class="bg-neutral-100 rounded-2xl aspect-video flex items-center justify-center border border-mbc-border/50 group">
          <UIcon name="i-lucide-mail" class="w-32 h-32 text-neutral-300 group-hover:scale-110 transition-transform duration-500" />
        </div>
      </div>
    </UPageSection>

    <UPageSection
      id="plans"
      title="Mailbox Plans"
      description="Choose the level of service that fits your needs."
      variant="subtle"
      class="bg-neutral-50/50"
    >
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        <UCard v-for="plan in mailboxPlans" :key="plan.title" class="flex flex-col h-full hover:shadow-lg transition-shadow duration-300">
          <template #header>
            <div class="flex items-center gap-4 mb-4">
              <div class="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <UIcon :name="plan.icon" class="w-6 h-6 text-primary" />
              </div>
              <div>
                <h4 class="text-xl font-bold font-heading text-mbc-dark">
                  {{ plan.title }}
                </h4>
                <div class="text-primary font-bold">
                  {{ plan.price }}
                </div>
              </div>
            </div>
            <p class="text-sm text-neutral-600">
              {{ plan.description }}
            </p>
          </template>

          <ul class="space-y-3 mb-6 flex-grow">
            <li v-for="feature in plan.features" :key="feature" class="flex items-start gap-3 text-sm">
              <UIcon name="i-lucide-check" class="text-primary w-4 h-4 mt-0.5 shrink-0" />
              <span class="text-neutral-700">{{ feature }}</span>
            </li>
          </ul>

          <template #footer>
            <UButton to="/#contact" block size="lg">
              {{ plan.cta }}
            </UButton>
          </template>
        </UCard>
      </div>
    </UPageSection>

    <UPageSection
      title="Optional Mail Services"
      description="Available as needed for both plans."
    >
      <div class="max-w-3xl mx-auto">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div v-for="service in optionalServices" :key="service.name" class="p-4 border border-neutral-100 rounded-lg flex flex-col justify-center">
            <div class="flex justify-between items-center">
              <span class="font-medium text-mbc-dark">{{ service.name }}</span>
              <span class="font-bold text-primary">{{ service.price }}</span>
            </div>
            <span v-if="service.note" class="text-[10px] text-neutral-500 italic mt-1">{{ service.note }}</span>
          </div>
        </div>
      </div>
    </UPageSection>

    <UPageSection
      title="What it is (and isn't)"
      variant="subtle"
    >
      <div class="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
        <div class="space-y-4">
          <h4 class="font-bold font-heading text-mbc-dark text-lg">
            Works well for:
          </h4>
          <ul class="space-y-2 text-neutral-600">
            <li class="flex items-center gap-2">
              <UIcon name="i-lucide-check" class="text-green-500" /> Business correspondence
            </li>
            <li class="flex items-center gap-2">
              <UIcon name="i-lucide-check" class="text-green-500" /> Home-based or remote businesses
            </li>
            <li class="flex items-center gap-2">
              <UIcon name="i-lucide-check" class="text-green-500" /> Travelers or seasonal residents
            </li>
            <li class="flex items-center gap-2">
              <UIcon name="i-lucide-check" class="text-green-500" /> Separating personal & business mail
            </li>
          </ul>
        </div>
        <div class="space-y-4">
          <h4 class="font-bold font-heading text-mbc-dark text-lg">
            Not intended for:
          </h4>
          <ul class="space-y-2 text-neutral-600">
            <li class="flex items-center gap-2">
              <UIcon name="i-lucide-x" class="text-red-500" /> Banking verification
            </li>
            <li class="flex items-center gap-2">
              <UIcon name="i-lucide-x" class="text-red-500" /> Google Business Profile listings
            </li>
            <li class="flex items-center gap-2">
              <UIcon name="i-lucide-x" class="text-red-500" /> Situations requiring a physical office
            </li>
          </ul>
          <p class="text-xs text-neutral-500 italic mt-4">
            * For these uses, a coworking membership or private office is required.
          </p>
        </div>
      </div>
    </UPageSection>

    <UPageSection
      title="Mailbox FAQ"
      description="Common questions about our mailbox services."
    >
      <div class="max-w-3xl mx-auto">
        <UAccordion :items="mailFaqs" variant="ghost" size="lg" />
      </div>
    </UPageSection>

    <UPageSection
      id="contact"
      title="Ready to get started?"
      description="Contact us to begin your mailbox setup or ask any questions."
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
