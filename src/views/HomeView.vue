<script setup>
import BigBanner from '@/components/BigBanner.vue'
import MilitancyCard from '@/components/MilitancyCard.vue'
import { PARTY_CELLS } from '@/config/party'
</script>
<template>
  <BigBanner />
  <v-container fluid>
    <v-container>
      <v-row>
        <v-col>
          <v-card>
            <v-card-title
              >Bienvenidas y bienvenidos al Partido Comunista de Chile en Villarrica</v-card-title
            >
            <v-card-subtitle>
              Células “{{ PARTY_CELLS.historical }}” y “{{ PARTY_CELLS.active }}”
            </v-card-subtitle>
            <v-card-text>
              <p>
                El Partido Comunista de Chile en Villarrica se reconoce en dos células. La célula
                “{{ PARTY_CELLS.historical }}” tiene un aporte histórico fundamental en la
                construcción del Partido en la comuna. La célula “{{ PARTY_CELLS.active }}” impulsa
                hoy la participación activa en los procesos políticos de Villarrica y la región.
              </p>
              <p class="mt-3">
                Este sitio es un espacio de encuentro, información y organización. Aquí compartimos
                nuestras ideas, noticias y actividades, y abrimos las puertas a quienes quieran
                sumarse.
              </p>
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>
      <v-row>
        <v-col cols="12">
          <section id="militancia" aria-label="Militancia">
            <MilitancyCard class="mt-6" />
          </section>
        </v-col>
      </v-row>
    </v-container>
  </v-container>
</template>
