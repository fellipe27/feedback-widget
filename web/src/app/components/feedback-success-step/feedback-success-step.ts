import { Component, EventEmitter, Output } from '@angular/core'
import { CloseButton } from '../close-button/close-button'

@Component({
  selector: 'app-feedback-success-step',
  imports: [CloseButton],
  templateUrl: './feedback-success-step.html'
})
export class FeedbackSuccessStep {
  @Output() resetFeedbackSent = new EventEmitter<void>()
  @Output() closeWidget = new EventEmitter<void>()

  handleCloseWidget(): void {
    this.closeWidget.emit()
  }

  onFeedbackRestartRequested(): void {
    this.resetFeedbackSent.emit()
  }
}
