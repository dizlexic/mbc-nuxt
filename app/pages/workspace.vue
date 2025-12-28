<script setup>
const workspaceOptions = [
  {
    title: 'Private Offices',
    price: '$435 / month',
    description: 'For business owners and professionals who need privacy and consistency.',
    features: [
      'Private, lockable office',
      'Physical business address',
      'Mailbox services included',
      '6 hours of meeting room time/mo',
      'Access to shared kitchen & common areas'
    ],
    cta: 'Check Availability',
    icon: 'i-lucide-door-closed'
  },
  {
    title: 'Coworking Space',
    price: '$125 / month',
    description: 'For flexible schedules and independent work.',
    features: [
      '24/7 access to shared workspace',
      'Physical business address',
      'Mailbox services included',
      '6 hours of meeting room time/mo',
      '10% discount on printing & services',
      'Monthly billing for services'
    ],
    cta: 'Join Coworking',
    icon: 'i-lucide-monitor'
  },
  {
    title: 'Day Pass',
    price: '$20 / day',
    description: 'For short-term or occasional use during business hours.',
    features: [
      'One full day of workspace access',
      'High-speed internet',
      'Access to common areas',
      'No long-term commitment'
    ],
    cta: 'Get a Day Pass',
    icon: 'i-lucide-calendar'
  }
]

const faqs = [
  {
    label: 'What is coworking?',
    content: 'Coworking is shared professional workspace you can use without signing a traditional office lease. It gives you access to desks, internet, and business amenities on a flexible, month-to-month basis.'
  },
  {
    label: 'Is this like a coffee shop?',
    content: 'No. Our workspace is quiet, professional, and designed for focused work. It’s a place to work—not socialize.'
  },
  {
    label: 'Do I get a real business address?',
    content: 'Yes. Coworking and private office members receive a physical business address and mailbox services.'
  },
  {
    label: 'Can I come and go whenever I want?',
    content: 'Coworking members have 24-hour access. Day pass users have access during posted business hours.'
  },
  {
    label: 'Do I have to sign a long-term contract?',
    content: 'No. Workspace memberships are month-to-month.'
  },
  {
    label: 'Can I try it before committing?',
    content: 'Yes. Day passes are available if you want to test the space for a day.'
  }
]

const whyWorkspace = [
  {
    title: 'Professional, not corporate',
    description: 'You get a serious work environment without unnecessary formality.',
    icon: 'i-lucide-briefcase'
  },
  {
    title: 'Flexible, not complicated',
    description: 'Month-to-month options with clear pricing and no long-term commitments.',
    icon: 'i-lucide-refresh-cw'
  },
  {
    title: 'Local and dependable',
    description: 'We’re here, on-site, and invested in supporting local businesses.',
    icon: 'i-lucide-home'
  }
]

useHead({
  title: 'Workspace & Offices | Moore Business Center',
  meta: [
    { name: 'description', content: 'Private offices and coworking space in Greenfield, Missouri. Flexible, professional, and local.' }
  ]
})
</script>

<template>
  <div>
    <UPageHero
      title="A better place to work."
      description="Professional workspace in Greenfield for small businesses, freelancers, and remote workers."
      :links="[{
        label: 'View Pricing',
        to: '#pricing',
        size: 'xl'
      }, {
        label: 'Schedule a Tour',
        to: '#contact',
        size: 'xl',
        color: 'neutral',
        variant: 'subtle'
      }]"
      class="bg-neutral-50"
    />

    <UPageSection
      title="Where you work matters."
      description="We created our workspace to give local professionals a reliable place to focus, meet, and run their business—without distractions, long-term leases, or unnecessary complexity."
    >
      <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div class="bg-neutral-100 rounded-2xl aspect-[4/3] flex items-center justify-center border border-mbc-border/50 overflow-hidden group">
          <UIcon name="i-lucide-layout" class="w-32 h-32 text-neutral-300 group-hover:scale-110 transition-transform duration-500" />
        </div>
        <div class="space-y-6">
          <h3 class="text-2xl font-bold font-heading text-mbc-dark">
            Built for focused work.
          </h3>
          <p class="text-lg text-neutral-700 leading-relaxed">
            Every workspace option includes high-speed internet, a professional environment, and access to on-site business services. You can start small, upgrade when needed, and keep everything under one roof.
          </p>
          <ul class="space-y-3">
            <li class="flex items-center gap-3">
              <UIcon name="i-lucide-check-circle-2" class="text-primary w-5 h-5 flex-shrink-0" />
              <span class="text-neutral-600 font-medium">High-speed internet</span>
            </li>
            <li class="flex items-center gap-3">
              <UIcon name="i-lucide-check-circle-2" class="text-primary w-5 h-5 flex-shrink-0" />
              <span class="text-neutral-600 font-medium">Professional environment</span>
            </li>
            <li class="flex items-center gap-3">
              <UIcon name="i-lucide-check-circle-2" class="text-primary w-5 h-5 flex-shrink-0" />
              <span class="text-neutral-600 font-medium">Local, on-site support</span>
            </li>
          </ul>
        </div>
      </div>
    </UPageSection>

    <UPageSection
      id="pricing"
      title="Choose how you work."
      description="Flexible options designed to fit your business, whether you're here every day or just once in a while."
      variant="subtle"
      class="bg-neutral-50/50"
    >
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <UCard v-for="option in workspaceOptions" :key="option.title" class="flex flex-col h-full hover:shadow-lg transition-shadow duration-300">
          <template #header>
            <div class="flex items-center gap-4 mb-4">
              <div class="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <UIcon :name="option.icon" class="w-6 h-6 text-primary" />
              </div>
              <div>
                <h4 class="text-xl font-bold font-heading text-mbc-dark">
                  {{ option.title }}
                </h4>
                <div class="text-primary font-bold">
                  {{ option.price }}
                </div>
              </div>
            </div>
            <p class="text-sm text-neutral-600">
              {{ option.description }}
            </p>
          </template>

          <ul class="space-y-3 mb-6 flex-grow">
            <li v-for="feature in option.features" :key="feature" class="flex items-start gap-3 text-sm">
              <UIcon name="i-lucide-check" class="text-primary w-4 h-4 mt-0.5 shrink-0" />
              <span class="text-neutral-700">{{ feature }}</span>
            </li>
          </ul>

          <template #footer>
            <UButton to="/#contact" block size="lg">
              {{ option.cta }}
            </UButton>
          </template>
        </UCard>
      </div>
    </UPageSection>

    <UPageSection
      title="Meeting Room"
      description="A dedicated space for client meetings, interviews, and collaborative work."
    >
      <div class="max-w-2xl mx-auto bg-white border border-mbc-border/20 rounded-2xl p-8 shadow-sm flex flex-col md:flex-row items-center gap-8">
        <div class="flex-1 space-y-4">
          <h4 class="text-2xl font-bold font-heading text-mbc-dark">
            Need a professional meeting space?
          </h4>
          <p class="text-neutral-600">
            Our meeting room is available by the hour for both members and non-members.
          </p>
          <div class="text-2xl font-bold text-primary">
            $20 / hour
          </div>
          <p class="text-xs text-neutral-500 italic">
            * 2-hour minimum booking
          </p>
          <UButton to="/#contact" variant="subtle">
            Book Meeting Room
          </UButton>
        </div>
        <div class="w-full md:w-1/3 aspect-square bg-neutral-50 rounded-xl flex items-center justify-center border border-mbc-border/10">
          <UIcon name="i-lucide-users" class="w-16 h-16 text-neutral-200" />
        </div>
      </div>
    </UPageSection>

    <UPageSection
      title="Common Questions"
      description="Everything you need to know about working at Moore Business Center."
      variant="subtle"
    >
      <div class="max-w-3xl mx-auto">
        <UAccordion :items="faqs" variant="ghost" size="lg" />
      </div>
    </UPageSection>

    <UPageSection
      title="Why this works"
      variant="subtle"
      class="bg-primary/5"
    >
      <div class="grid grid-cols-1 md:grid-cols-3 gap-12">
        <div v-for="reason in whyWorkspace" :key="reason.title" class="text-center space-y-4">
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
      title="Ready to see the space?"
      description="Schedule a tour or ask us any questions about our workspace options."
      align="center"
    >
      <UButton to="/#contact" size="xl">
        Schedule a Tour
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
