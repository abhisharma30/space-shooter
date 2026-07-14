<template>
  <div class="score-hud">
    <div class="score">Score: {{ score }}</div>
    <div class="session">Session: {{ sessionStamp }}</div>
  </div>
</template>

<script>
export default {
  name: 'ScoreHud',
  props: {
    score: { type: Number, required: true },
  },
  computed: {
    // Deliberate: time in computed/render path (preset + simulation target)
    sessionStamp() {
      return new Date().toLocaleTimeString();
    },
  },
};
</script>

<style scoped>
.score-hud {
  position: absolute;
  top: 10px;
  left: 10px;
  color: white;
  font-size: 18px;
  text-align: left;
}
.session {
  font-size: 12px;
  opacity: 0.8;
}
</style>
