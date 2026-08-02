import { Component, EventEmitter, Output } from '@angular/core'

@Component({
  selector: 'app-close-button',
  imports: [],
  templateUrl: './close-button.html'
})
export class CloseButton {
  @Output() closeWidget = new EventEmitter<void>()

  handleCloseWidget(): void {
    this.closeWidget.emit()
  }
}
