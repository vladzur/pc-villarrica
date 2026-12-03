<script setup>
import MilitancyCard from '@/components/MilitancyCard.vue'
import { PARTY_CELLS } from '@/config/party'
</script>

<template>
  <v-container>
    <v-card>
      <v-card-title>Acerca de nosotros</v-card-title>
      <v-card-text>
        <p>
          Somos el Partido Comunista de Chile en Villarrica. Nuestra historia y nuestra acción se
          sostienen en dos células: “{{ PARTY_CELLS.historical }}”, con un aporte histórico
          fundamental al desarrollo del Partido en la comuna, y “{{ PARTY_CELLS.active }}”, que hoy
          participa activamente en los procesos políticos de Villarrica y la región.
        </p>
        <p class="mt-3">
          Este sitio es un espacio de encuentro, información y organización. Aquí compartimos
          nuestras ideas, noticias y actividades, y abrimos las puertas a quienes quieran sumarse.
        </p>
      </v-card-text>
    </v-card>
    <section aria-label="Militancia">
      <MilitancyCard class="mt-6" />
    </section>
  </v-container>
</template>
