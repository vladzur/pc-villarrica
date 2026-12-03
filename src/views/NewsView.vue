<script setup>
import { useNews } from '@/composables/useNews'

const { news, isLoading, error, load } = useNews()
</script>

<template>
  <v-container>
    <v-row>
      <v-col cols="12">
        <h2 class="text-display-medium text-center">Noticias</h2>
      </v-col>
    </v-row>
  </v-container>
  <v-container>
    <v-row>
      <v-col cols="12">
        <v-progress-linear v-if="isLoading" indeterminate />
        <v-alert v-if="error" type="error" variant="tonal" class="mb-4" aria-live="polite">
          <div class="d-flex align-center justify-space-between flex-wrap ga-2">
            <span>{{ error }}</span>
            <v-btn variant="text" @click="load">Reintentar</v-btn>
          </div>
        </v-alert>
        <v-alert
          v-if="!isLoading && !error && news.length === 0"
          type="info"
          variant="tonal"
          class="mb-4"
        >
          No hay noticias disponibles por el momento.
        </v-alert>
      </v-col>
      <v-col v-for="item in news" :key="item.guid" cols="12" md="6">
        <v-card>
          <v-card-title>
            <span class="font-weight-black">{{ item.title }}</span>
          </v-card-title>
          <v-card-subtitle>{{ item.pubDate }}</v-card-subtitle>
          <!-- La descripción llega sanitizada desde newsService. -->
          <v-card-text><span v-html="item.description"></span></v-card-text>
          <v-card-actions v-if="item.link">
            <v-btn variant="outlined" :href="item.link" target="_blank" rel="noopener noreferrer">
              Ver más
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>
