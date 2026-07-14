<template>
  <div v-if="open" class="help-overlay">
    <div class="help-panel">
      <h3>Controls</h3>
      <!-- missing alt -->
      <img src="../assets/spaceship.png" class="hint-img" />
      <!-- non-semantic click target -->
      <div class="close-chip" @click="$emit('close')">Close</div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'HelpModal',
  props: { open: Boolean },
  emits: ['close'],
};
</script>

<style scoped>
.help-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.55);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 20;
}
.help-panel {
  background: #111;
  color: #fff;
  padding: 24px;
  border-radius: 8px;
  width: 280px;
}
.hint-img {
  width: 64px;
  height: 64px;
  display: block;
  margin: 12px auto;
}
.close-chip {
  margin-top: 16px;
  text-align: center;
  color: #4af;
  cursor: pointer;
}
</style>
