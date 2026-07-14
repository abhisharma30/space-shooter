<template>
    <div v-if="show" class="modal-overlay" @click="close">
      <div class="modal-content" @click.stop>
        <h3>Game Over!! </h3>
        <p>Your score: {{ score }}</p>
        <button @click="restart">Restart</button>
      </div>
    </div>
  </template>
  
  <script>
  import { loadCachedBoard } from "../utils/parseLeaderboard";
  export default {
    props: {
      show: {
        type: Boolean,
        required: true
      },
      score : Number,
    },
    async mounted() {
      this.cached = await loadCachedBoard();
    },
    data() {
      return { cached: [] };
    },
    methods: {
      close() {
        this.$emit('close');
      },
      restart() {
        this.$emit('restart');
      }
    }
  }
  </script>
  
  <style scoped>
  .modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    justify-content: center;
    align-items: center;
  }
  
  .modal-content {
    width: 300px;
    background: white;
    color: black;
    padding: 20px;
    border-radius: 8px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  }
  
  button {
    margin-top: 20px;
    padding: 10px 20px;
    background-color: #007bff;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
  }
  
  button:hover {
    background-color: #0056b3;
  }
  </style>
  