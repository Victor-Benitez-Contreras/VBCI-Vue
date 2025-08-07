<template>
  <div class="box-card" :class="[bgColorClass, textColorClass]">
    <div class="vista-color">
      <div>
        <h4 class="color-title fira-sans-bold t-center">{{ color.color_name }}</h4>
        <p class="color-subtitle fira-sans-thin t-center">{{ color.pantone }}</p>
      </div>
      <p class="color-code-p fira-sans-light t-center">HEX: <strong>{{ color.hex }}</strong></p>
      <p class="color-code-p fira-sans-light t-center">RGB: <strong>{{ formattedRgb }}</strong></p>
      <p class="color-code-p fira-sans-light t-center">CMYK: <strong>{{ formattedCmyk }}</strong></p>
    </div>
    <div class="selector">
      <select class="menu-desplegable" v-model="selectedFormat">
        <option :value="color.hex">HEX CODE</option>
        <option :value="color.rgb">RGB</option>
        <option :value="color.cmyk">CMYK</option>
      </select>
      <button class="copy-btn fira-sans-bold" :class="color.button_type" @click="copiarTextoAlPortapapeles">
        Copy
        <svg class="copy-icon-btn" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150.28 190.06">
          <path :class="svgPathClass" d="M100.06,190.06H23.13c-12.75,0-23.13-10.38-23.13-23.13V50.72c0-12.75,10.38-23.13,23.13-23.13h76.93c12.75,0,23.13,10.38,23.13,23.13v116.21c0,12.75-10.38,23.13-23.13,23.13ZM23.13,41.59c-5.03,0-9.13,4.09-9.13,9.13v116.21c0,5.03,4.09,9.13,9.13,9.13h76.93c5.03,0,9.13-4.1,9.13-9.13V50.72c0-5.03-4.1-9.13-9.13-9.13H23.13Z"/>
          <path :class="svgPathClass" d="M143.28,141.61c-3.87,0-7-3.13-7-7l-.03-99.33c0-5.7-2.23-11.06-6.27-15.08-4.02-4-9.35-6.2-15.01-6.2h-.1l-62.16.29h-.03c-3.85,0-6.98-3.11-7-6.97-.02-3.87,3.1-7.01,6.97-7.03l62.16-.29h.17c9.39,0,18.22,3.64,24.89,10.27,6.7,6.67,10.4,15.55,10.4,25l.03,99.33c0,3.87-3.13,7-7,7h0Z"/>
        </svg>
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue';

const props = defineProps({
  color: Object
});

const selectedFormat = ref(props.color.hex);

const bgColorClass = computed(() => {
  return `bg-${props.color.color_name.toLowerCase().replace(/\s/g, '-')}`;
});

const textColorClass = computed(() => {
  return props.color.text_color;
});

const svgPathClass = computed(() => {
  return props.color.button_type === 'type-2' ? 'cls-2' : 'cls-1';
});

const formattedRgb = computed(() => {
  return props.color.rgb.replace('rgb(', '').replace(')', '');
});

const formattedCmyk = computed(() => {
  return props.color.cmyk.replace('cmyk(', '').replace(')', '');
});

async function copiarTextoAlPortapapeles() {
  try {
    await navigator.clipboard.writeText(selectedFormat.value);
    console.log(`Copiado: ${selectedFormat.value}`);
    // Aquí puedes emitir un evento para mostrar un modal en el componente padre
  } catch (error) {
    console.error('Error al copiar: ', error);
  }
}
</script>