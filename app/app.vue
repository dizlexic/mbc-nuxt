<script setup>
useHead({
  meta: [
    { name: 'viewport', content: 'width=device-width, initial-scale=1' }
  ],
  link: [
    { rel: 'icon', href: '/favicon.ico' },
    { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
    { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
    { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Lato:wght@400;700&family=Montserrat:wght@800&display=swap' }
  ],
  htmlAttrs: {
    lang: 'en'
  }
})

const title = 'Moore Business Center | Your place to get more done.'
const description = 'Workspace, printing, and business services built for small businesses and independent workers in Greenfield.'

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogImage: 'https://ui.nuxt.com/assets/templates/nuxt/starter-light.png',
  twitterImage: 'https://ui.nuxt.com/assets/templates/nuxt/starter-light.png',
  twitterCard: 'summary_large_image'
})
</script>

<template>
  <UApp>
    <UHeader>
      <template #left>
        <NuxtLink to="/" class="flex items-center">
          <AppLogo class="w-auto h-10 shrink-0" />
        </NuxtLink>
      </template>

      <template #right>
        <UNavigationMenu
          :items="[
            { label: 'Business Services', to: '/business-services' },
            { label: 'Workspace', to: '/workspace' },
            { label: 'Mail Services', to: '/mail-services' },
            { label: 'Pricing', to: '/pricing' }
          ]"
          variant="ghost"
          class="hidden md:flex"
        />

        <UColorModeButton />

        <UButton
          label="Contact"
          to="#contact"
          color="primary"
          variant="solid"
          class="hidden md:flex"
        />
      </template>
    </UHeader>

    <UMain>
      <NuxtPage />
    </UMain>

    <USeparator icon="i-simple-icons-nuxtdotjs" />

    <UFooter>
      <template #left>
        <div class="flex flex-col gap-1">
          <p class="text-sm font-bold font-heading text-mbc-dark">
            Moore Business Center
          </p>
          <p class="text-xs text-neutral-500">
            Workspace • Printing • Business Services
          </p>
          <p class="text-xs text-neutral-500">
            Greenfield, Missouri
          </p>
        </div>
      </template>

      <template #right>
        <div class="flex flex-col items-end gap-2">
          <div class="flex gap-4">
            <UButton
              icon="i-simple-icons-facebook"
              variant="ghost"
              color="neutral"
              aria-label="Facebook"
            />
            <UButton
              icon="i-simple-icons-instagram"
              variant="ghost"
              color="neutral"
              aria-label="Instagram"
            />
          </div>
          <p class="text-[10px] text-neutral-400">
            © {{ new Date().getFullYear() }} Moore Business Center. All rights reserved.
          </p>
        </div>
      </template>
    </UFooter>
  </UApp>
</template>
