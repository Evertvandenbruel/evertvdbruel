import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  connect() {
    const d = new Date()
    const m = d.getMonth()
    const seasons = [
      [[11, 0, 1], "winter"],
      [[2, 3, 4],  "spring"],
      [[5, 6, 7],  "summer"],
      [[8, 9, 10], "autumn"],
    ]
    let season = "spring"
    for (const [months, name] of seasons) {
      if (months.includes(m)) { season = name; break }
    }
    this.element.textContent = `${season} ${d.getFullYear()}`
  }
}
