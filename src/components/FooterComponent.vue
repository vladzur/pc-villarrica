<script setup>
const socialLinks = [
  {
    label: 'Instagram',
    icon: 'mdi-instagram',
    href: 'https://www.instagram.com/partido.comunista.villarrica/'
  },
  {
    label: 'Facebook',
    icon: 'mdi-facebook',
    href: 'https://www.facebook.com/people/PC-Villarrica/61552411023948/'
  },
  {
    label: 'YouTube',
    icon: 'mdi-youtube',
    href: 'https://www.youtube.com/@PCVillarrica'
  }
]
</script>

<template>
  <v-footer color="red-darken-4" height="auto" class="text-center text-white">
    <v-row class="align-center justify-center">
      <v-col cols="12" class="py-4">
        <v-btn
          v-for="link in socialLinks"
          :key="link.label"
          :icon="link.icon"
          :href="link.href"
          :aria-label="link.label"
          variant="text"
          color="white"
          target="_blank"
          rel="noopener noreferrer"
        />
      </v-col>
      <v-col cols="12" class="py-4">
        <span>&copy; {{ new Date().getFullYear() }} - PC Villarrica</span>
      </v-col>
      <v-col cols="12" class="py-4">
        <v-icon icon="mdi-hammer-sickle" color="white" class="mx-2" />
      </v-col>
    </v-row>
  </v-footer>
</template>
