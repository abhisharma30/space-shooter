<template>
    <div v-if="show" class="modal-overlay" @click="close">
      <div class="modal-content" @click.stop>
        <h3>Game Over!! </h3>
        <p>Your score: {{ score }}</p>
        <button @click="restart">Restart</button>
        <button @click="share">Share score</button>
      </div>
    </div>
  </template>
  
  <script>
  import { shareScore } from "../services/shareScore";
  export default {
    props: {
      show: {
        type: Boolean,
        required: true
      },
      score : Number,
    },
    methods: {
      close() {
        this.$emit('close');
      },
      restart() {
        this.$emit('restart');
      },
      async share() {
        await shareScore(this.score, 'pilot');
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
  