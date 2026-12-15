import { Directive, ElementRef, inject, AfterViewInit } from "@angular/core";
@Directive({
  selector: "canvas[artwork]",
  host: { "(pointermove)": "move($event)" },
})
export class Artwork implements AfterViewInit {
  private canvas =
    inject<ElementRef<HTMLCanvasElement>>(ElementRef).nativeElement;
  ngAfterViewInit() {
    this.canvas.width = this.canvas.height = 1100;
    this.canvas.getContext("2d")?.translate(550, 550);
    this.draw(-0.56);
  }
  move(e: PointerEvent) {
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
      this.draw(-0.56 + 0.24 * (e.offsetX / this.canvas.clientWidth - 0.5));
  }
  private draw(angle: number) {
    const ctx = this.canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(-550, -550, 1100, 1100);
    for (let i = 0; i < 240; i++) {
      let t = (i * Math.PI) / 120,
        r = 290 + 117 * Math.cos(3 * t),
        x = r * Math.cos(2 * t + angle),
        y = r * Math.sin(2 * t + angle),
        z = Math.sin(3 * t);
      ctx.beginPath();
      ctx.ellipse(
        x,
        y * 0.92 + z * 70,
        111 + z * 18,
        48 + z * 26,
        2 * t + angle + 0.65 * Math.sin(3 * t),
        0,
        Math.PI * 2,
      );
      ctx.strokeStyle =
        "hsla(" +
        (165 + 32 * z) +
        ",86%," +
        (67 + 14 * z) +
        "%," +
        (0.49 + 0.27 * z) +
        ")";
      ctx.lineWidth = 1.65;
      ctx.stroke();
    }
  }
}
