// Browsers share session history across the entire tab. history.back() in
// one iframe can therefore rewind its sibling. Keep a short, in-memory URL
// list per pane instead, and only navigate the chosen frame.
export class PaneHistory {
  #entries = [];
  #index = -1;

  get current() {
    return this.#entries[this.#index];
  }

  record(url, replace = false) {
    if (!url || url === this.current) return;
    if (replace && this.#index >= 0) {
      this.#entries[this.#index] = url;
      return;
    }
    this.#entries.splice(this.#index + 1, Infinity, url);
    if (this.#entries.length > 80) this.#entries.shift();
    this.#index = this.#entries.length - 1;
  }

  canGo(delta) {
    return Boolean(this.#entries[this.#index + delta]);
  }

  go(frame, delta) {
    if (!this.canGo(delta)) return;
    // Hash changes can dispatch currententrychange synchronously inside
    // replace(). Advance first so that callback cannot overwrite the old URL.
    this.#index += delta;
    try {
      frame.contentWindow.location.replace(this.current);
    } catch (error) {
      this.#index -= delta;
      throw error;
    }
  }
}
