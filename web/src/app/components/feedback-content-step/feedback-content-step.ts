import { Component, EventEmitter, Input, Output } from '@angular/core'
import { FeedbackType } from '../../@types/feedback-type'
import { FeedbackService } from '../../services/feedback-service'
import { CloseButton } from '../close-button/close-button'
import { Loading } from '../loading/loading'
import { ScreenshotButton } from '../screenshot-button/screenshot-button'

@Component({
  selector: 'app-feedback-content-step',
  imports: [CloseButton, Loading, ScreenshotButton],
  templateUrl: './feedback-content-step.html'
})
export class FeedbackContentStep {
  @Input() feedbackType!: FeedbackType
  @Output() onFeedbackSent = new EventEmitter<void>()
  @Output() resetFeedbackType = new EventEmitter<void>()
  @Output() closeWidget = new EventEmitter<void>()
  comment: string = ''
  isSendingFeedback: boolean = false
  screenshot: string = ''

  constructor(private feedbackService: FeedbackService) {}

  handleCloseWidget(): void {
    this.closeWidget.emit()
  }

  onFeedbackRestartRequested(): void {
    this.resetFeedbackType.emit()
  }

  onScreenshotTook(screenshot: string): void {
    this.screenshot = screenshot
  }

  setComment(event: Event): void {
    const input = event.target as HTMLInputElement
    this.comment = input.value
  }

  handleSubmitFeedback(event: Event): void {
    event.preventDefault()

    this.isSendingFeedback = true

    this.feedbackService.submitFeedback({
      type: this.feedbackType.title.toUpperCase(),
      comment: this.comment,
      screenshot: this.screenshot.trim().length > 0 ? this.screenshot : null
    }).subscribe({
      next: () => this.onFeedbackSent.emit(),
      error: (err) => console.log(err)
    })
  }
}
