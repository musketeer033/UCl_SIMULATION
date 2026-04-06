import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000",
});

export const getTeams = () => api.get("/teams");

export const simulateTournament = (round_of_16: number[][]) =>
  api.post("/simulate", {
    round_of_16,
    simulations: 500,
  });



