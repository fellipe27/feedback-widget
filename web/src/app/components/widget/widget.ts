import { Component, EventEmitter, Input, Output } from '@angular/core'
import { WidgetForm } from '../widget-form/widget-form'

@Component({
  selector: 'app-widget',
  imports: [WidgetForm],
  templateUrl: './widget.html'
})
export class Widget {
  @Input() isWidgetOpen!: boolean
  @Output() changeWidgetOpenState = new EventEmitter<void>()

  handleCloseWidget(event: MouseEvent): void {
    if (event.target == event.currentTarget) {
      this.changeWidgetOpenState.emit()
    }
  }

  handleChangeWidgetOpenState(): void {
    this.changeWidgetOpenState.emit()
  }
}
