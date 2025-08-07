<template>
  <div id="loader-container" class="loader-container" v-if="isLoading">
    <dotlottie-player
      src="https://vicbc.cl/verisure/img/lottiefiles/Verisure-Logo-Loader.lottie"
      background="transparent"
      speed="1"
      style="max-width: 320px; max-height: 320px;"
      loop
      autoplay
    ></dotlottie-player>
  </div>

  <Header />

  <div class="principal-wrapper-box" v-show="!isLoading">
    <div class="title-box">
      <h2 class="fira-sans-bold section-title">Copy Colors to Clipboard</h2>
      <a class="fira-sans-bold section-title disable" href="icon-index.html">
        <h2 class="fira-sans-bold section-title disable">Copy Icons to Clipboard</h2>
      </a>
    </div>

    <div v-for="(colors, category) in groupedColors" :key="category" class="color-category-box">
      <h2 class="fira-sans-bold subsection-title category-title">{{ category }}</h2>
      <div class="underline"></div>
      <div class="layout-container">
        <ColorCard
          v-for="color in colors"
          :key="color.hex"
          :color="color"
        />
      </div>
    </div>
  </div>
  
  </template>

<script setup>
import { ref, onMounted } from 'vue';
import ColorCard from './components/ColorCard.vue';
import Header from './components/Header.vue';

const colorsData = ref([]);
const groupedColors = ref({});
const isLoading = ref(true);

const apiUrl = 'https://vicbc.cl/verisure/brand-interactive-center/backend/api.php';
const minLoadTime = 1500; // 1.5 segundos de tiempo mínimo de carga

async function fetchAndRenderColors() {
  try {
    const fetchPromise = fetch(apiUrl).then(response => {
      if (!response.ok) {
        throw new Error(`Error de red: ${response.status}`);
      }
      return response.json();
    });

    const timerPromise = new Promise(resolve => setTimeout(resolve, minLoadTime));

    // Esperamos que ambas promesas se resuelvan.
    // La desestructuración extrae el primer elemento del array, que es el resultado de la API.
    const [apiData] = await Promise.all([fetchPromise, timerPromise]);

    colorsData.value = apiData;
    groupedColors.value = groupByCategory(apiData);

  } catch (error) {
    console.error('Hubo un problema al cargar los datos de colores:', error);
  } finally {
    isLoading.value = false;
  }
}

function groupByCategory(colors) {
  return colors.reduce((acc, color) => {
    if (!acc[color.category]) {
      acc[color.category] = [];
    }
    acc[color.category].push(color);
    return acc;
  }, {});
}

onMounted(() => {
  fetchAndRenderColors();
});
</script>