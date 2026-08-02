import { Component, EventEmitter, Input, Output } from '@angular/core'
import { CommonModule } from '@angular/common'
import { CloseButton } from '../close-button/close-button'
import { FeedbackType } from '../../@types/feedback-type'

@Component({
  selector: 'app-feedback-type-step',
  imports: [CommonModule, CloseButton],
  templateUrl: './feedback-type-step.html'
})
export class FeedbackTypeStep {
  @Input() feedbackTypes!: Record<string, FeedbackType>
  @Output() setFeedbackType = new EventEmitter<FeedbackType>()
  @Output() closeWidget = new EventEmitter<void>()

  handleCloseWidget(): void {
    this.closeWidget.emit()
  }

  onFeedbackTypeChanged(value: FeedbackType): void {
    this.setFeedbackType.emit(value)
  }
}
