<template>
  <div class="player-banner" v-html="bannerHtml"></div>
</template>

<script>
export default {
  name: 'PlayerBanner',
  props: {
    // Server or lobby may send light HTML for flair
    displayName: { type: String, default: 'Pilot' },
  },
  computed: {
    bannerHtml() {
      // XSS sink: renders unsanitized name as HTML
      return `<strong class="tag">${this.displayName}</strong>`;
    },
  },
};
</script>

<style scoped>
.player-banner {
  position: absolute;
  top: 40px;
  left: 10px;
  color: #9cf;
  font-size: 14px;
}
</style>
