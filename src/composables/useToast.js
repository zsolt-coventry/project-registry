import { reactive } from "vue";

const state = reactive({ visible: false, text: "", type: "info" });

export function useToast() {
  function show(t, type = "info") {
    state.text = t;
    state.type = type;
    state.visible = true;
    setTimeout(() => (state.visible = false), 3000);
  }
  function success(t) {
    show(t, "success");
  }
  function error(t) {
    show(t, "error");
  }
  function info(t) {
    show(t, "info");
  }
  return { state, success, error, info };
}
