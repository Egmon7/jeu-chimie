// Le robot réfléchit 
import { chooseMove } from "./ai.js";

self.onmessage = (event) => {
  const { id, game, level } = event.data || {};
  let move = null;
  try {
    move = chooseMove(game, level);
  } catch {
    move = null;
  }
  self.postMessage({ id, move });
};
