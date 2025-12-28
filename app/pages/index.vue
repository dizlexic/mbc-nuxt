<template>
  <div>
    <!-- Hero Section -->
    <UPageHero
      title="Your place to get more done."
      description="Workspace, printing, and business services built for small businesses and independent workers in Greenfield."
      :links="[{
        label: 'Get Started',
        to: '#services',
        size: 'xl',
        trailingIcon: 'i-lucide-arrow-down'
      }, {
        label: 'Contact Us',
        to: '#contact',
        size: 'xl',
        color: 'neutral',
        variant: 'subtle'
      }]"
      class="bg-neutral-50"
    />

    <!-- Value Proposition -->
    <UPageSection
      id="about"
      title="Practical services for local business."
      description="Running a business comes with enough friction already. We’re here to make the basics easier."
    >
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <UCard v-for="service in services" :key="service.title" class="flex flex-col h-full hover:shadow-lg transition-shadow duration-300">
          <template #header>
            <UIcon :name="service.icon" class="w-10 h-10 text-primary" />
            <h3 class="text-xl font-bold mt-4 font-heading text-mbc-dark">
              {{ service.title }}
            </h3>
          </template>
          <p class="text-neutral-600 flex-grow">
            {{ service.description }}
          </p>
          <template #footer>
            <UButton :to="service.to" variant="link" color="primary" trailing-icon="i-lucide-chevron-right" class="px-0">
              Learn More
            </UButton>
          </template>
        </UCard>
      </div>
    </UPageSection>

    <!-- Detailed Services -->
    <UPageSection
      id="services"
      title="Built for the way you work."
      description="We focus on practical services, clear pricing, and personal support, so you can stay focused on your work."
    >
      <div class="space-y-24">
        <div v-for="(detail, index) in serviceDetails" :key="detail.title"
             class="flex flex-col md:flex-row items-center gap-12"
             :class="{ 'md:flex-row-reverse': index % 2 !== 0 }">
          <div class="flex-1 space-y-6">
            <h3 class="text-3xl font-bold font-heading text-mbc-dark">
              {{ detail.title }}
            </h3>
            <p class="text-lg text-neutral-700 leading-relaxed">
              {{ detail.description }}
            </p>
            <ul class="space-y-3">
              <li v-for="item in detail.items" :key="item" class="flex items-center gap-3">
                <UIcon name="i-lucide-check-circle-2" class="text-primary w-5 h-5 flex-shrink-0" />
                <span class="text-neutral-600 font-medium">{{ item }}</span>
              </li>
            </ul>
            <UButton :to="detail.to" size="lg" class="mt-4">
              Explore {{ detail.title }}
            </UButton>
          </div>
          <div class="flex-1 w-full aspect-[4/3] bg-neutral-100 rounded-2xl overflow-hidden flex items-center justify-center border border-mbc-border/50 group">
            <UIcon :name="detail.imageIcon" class="w-32 h-32 text-neutral-300 group-hover:scale-110 transition-transform duration-500" />
          </div>
        </div>
      </div>
    </UPageSection>

    <!-- Why MBC -->
    <UPageSection
      title="Why Moore Business Center?"
      variant="subtle"
      class="bg-primary/5"
    >
      <div class="grid grid-cols-1 md:grid-cols-3 gap-12">
        <div v-for="reason in whyMBC" :key="reason.title" class="text-center space-y-4">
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

    <!-- Newsletter / Contact Signup -->
    <UPageSection
      id="contact"
      title="Ready to get more done?"
      description="Set up your workspace, place a print order, or explore business services today."
    >
      <UCard class="max-w-2xl mx-auto shadow-2xl ring-1 ring-mbc-border/20">
        <template #header>
          <div class="text-center py-4">
            <h3 class="text-2xl font-bold font-heading text-mbc-dark">
              Stay Connected
            </h3>
            <p class="text-neutral-500 mt-2">
              Sign up for our newsletter and get the latest updates on services and availability.
            </p>
          </div>
        </template>

        <transition name="fade" mode="out-in">
          <div v-if="submitted" class="text-center py-12 space-y-4">
            <div class="mx-auto w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
              <UIcon name="i-lucide-check" class="w-10 h-10 text-green-600" />
            </div>
            <h3 class="text-2xl font-bold text-mbc-dark">
              Thank you!
            </h3>
            <p class="text-neutral-600 max-w-sm mx-auto">
              We've received your message and will get back to you shortly.
            </p>
            <UButton variant="ghost" @click="submitted = false" class="mt-4">
              Send another message
            </UButton>
          </div>

          <UForm
            v-else
            :state="state"
            :validate="validate"
            class="space-y-6"
            @submit="handleSubmit"
          >
            <div v-if="submissionError" class="p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3 text-red-700 text-sm">
              <UIcon name="i-lucide-alert-circle" class="w-5 h-5 flex-shrink-0" />
              <p>{{ submissionError }}</p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <UFormField label="Name" name="name" required>
                <UInput v-model="state.name" placeholder="Your Name" icon="i-lucide-user" size="lg" class="w-full" />
              </UFormField>

              <UFormField label="Email" name="email" required>
                <UInput v-model="state.email" type="email" placeholder="you@example.com" icon="i-lucide-mail" size="lg" class="w-full" />
              </UFormField>
            </div>

            <UFormField label="I'm interested in:" name="interest">
              <USelect v-model="state.interest" :options="interestOptions" size="lg" class="w-full" />
            </UFormField>

            <UFormField label="Message (Optional)" name="message">
              <UTextarea v-model="state.message" placeholder="How can we help you?" size="lg" class="w-full" />
            </UFormField>

            <UButton type="submit" block size="xl" :loading="loading" class="font-bold">
              Get Started
            </UButton>
          </UForm>
        </transition>
      </UCard>
    </UPageSection>
  </div>
</template>

<script setup>
const services = [
  {
    title: 'Workspace',
    description: 'Flexible desks, private offices, and meeting space designed for real work—not coffee shop noise.',
    icon: 'i-lucide-briefcase',
    to: '/workspace'
  },
  {
    title: 'Printing',
    description: 'From everyday documents to signage and promotional materials, we make printing straightforward.',
    icon: 'i-lucide-printer',
    to: '/business-services'
  },
  {
    title: 'Mail Services',
    description: 'A professional mailing address and secure mail handling for businesses that need flexibility.',
    icon: 'i-lucide-mail',
    to: '/mail-services'
  }
]

const serviceDetails = [
  {
    title: 'Workspace',
    description: 'Our coworking space is designed for freelancers, remote workers, and small businesses who need a professional environment to focus.',
    items: ['High-speed internet', 'Private offices available', '24/7 member access', 'Meeting rooms'],
    imageIcon: 'i-lucide-monitor',
    to: '/workspace'
  },
  {
    title: 'Printing & Business Services',
    description: 'We handle the basics so you don\'t have to. Professional results without the need for high-end equipment or driving out of town.',
    items: ['B&W and Color copies', 'Notary services', 'Large format printing', 'Binding & finishing'],
    imageIcon: 'i-lucide-layers',
    to: '/business-services'
  },
  {
    title: 'Virtual Mailboxes',
    description: 'Get a professional business address in Greenfield. We handle your mail securely and offer remote access when you need it.',
    items: ['CMRA registered', 'Mail scanning & forwarding', 'Package receiving', 'Check deposits'],
    imageIcon: 'i-lucide-box',
    to: '/mail-services'
  }
]

const whyMBC = [
  {
    title: 'Built for small business',
    description: 'We’re designed around the needs of sole proprietors, freelancers, and small teams.',
    icon: 'i-lucide-users'
  },
  {
    title: 'Local and personal',
    description: 'Work with people who know the community and care about your success.',
    icon: 'i-lucide-heart'
  },
  {
    title: 'Simple and transparent',
    description: 'No hidden fees, no confusing processes, and no unnecessary upsells.',
    icon: 'i-lucide-shield-check'
  }
]

const interestOptions = [
  { label: 'Coworking / Office Space', value: 'workspace' },
  { label: 'Printing Services', value: 'printing' },
  { label: 'Mail Services', value: 'mail' },
  { label: 'Notary / Other', value: 'other' }
]

const state = reactive({
  name: '',
  email: '',
  interest: 'workspace',
  message: ''
})

const validate = (state) => {
  const errors = []
  if (!state.name) errors.push({ name: 'name', message: 'Required' })
  if (!state.email) {
    errors.push({ name: 'email', message: 'Required' })
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email)) {
    errors.push({ name: 'email', message: 'Invalid email' })
  }
  return errors
}

const loading = ref(false)
const submitted = ref(false)
const submissionError = ref('')

const handleSubmit = async () => {
  loading.value = true
  submissionError.value = ''

  try {
    await $fetch('/api/signup', {
      method: 'POST',
      body: state
    })

    submitted.value = true
    state.name = ''
    state.email = ''
    state.interest = 'workspace'
    state.message = ''
  } catch (err) {
    console.error('Signup error:', err)
    submissionError.value = err.statusMessage || 'There was an error submitting your request. Please try again later.'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.font-heading {
  font-family: 'Montserrat', sans-serif;
  font-weight: 800;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
