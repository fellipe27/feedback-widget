import { Component, EventEmitter, Input, Output } from '@angular/core'
import html2canvas from 'html2canvas-pro'
import { Loading } from '../loading/loading'

@Component({
  selector: 'app-screenshot-button',
  imports: [Loading],
  templateUrl: './screenshot-button.html'
})
export class ScreenshotButton {
  @Input() screenshot!: string
  @Output() onScreenshotTook = new EventEmitter<string>()
  isTakingScreenshot: boolean = false

  async handleTakeScreenshot(): Promise<void> {
    this.isTakingScreenshot = true

    const canvas = await html2canvas(document.querySelector('html')!)
    const base64Image = canvas.toDataURL('image/png')

    this.onScreenshotTook.emit(base64Image)
    this.isTakingScreenshot = false
  }

  deleteScreenshot(): void {
    this.onScreenshotTook.emit('')
  }
}
