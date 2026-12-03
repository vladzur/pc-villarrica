<script setup>
import { SERVEL_MILITANCY_URL } from '@/config/party'
</script>

<template>
  <v-card color="red-darken-4" theme="dark" elevation="2" class="text-white">
    <v-card-title class="d-flex align-center text-headline-small">
      <v-icon icon="mdi-account-plus" class="me-2" aria-hidden="true" />
      Militancia
    </v-card-title>
    <v-card-subtitle>Súmate al Partido Comunista de Chile</v-card-subtitle>
    <v-card-text>
      <p>
        Si compartes la lucha por una sociedad más justa, igualitaria y solidaria, puedes solicitar
        tu afiliación al Partido Comunista de Chile.
      </p>
      <p class="mt-3">
        El trámite se realiza en línea en el Portal de Afiliación a Partidos Políticos del Servel.
        Al ingresar, selecciona “Afiliación a partido político constituido” y elige Partido
        Comunista de Chile.
      </p>
      <p class="mt-3 text-body-small">Necesitas ClaveÚnica. El trámite no tiene costo.</p>
    </v-card-text>
    <v-card-actions>
      <v-btn
        :href="SERVEL_MILITANCY_URL"
        target="_blank"
        rel="noopener noreferrer"
        color="white"
        variant="flat"
        size="large"
        class="text-none"
        append-icon="mdi-open-in-new"
      >
        Inscribirme en el Servel
      </v-btn>
    </v-card-actions>
  </v-card>
</template>
